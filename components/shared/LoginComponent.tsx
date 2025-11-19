import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";
import { PiPencilSimple } from "react-icons/pi";
import { useLogin } from "@/services/api";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";
import { useStateStore } from "@/stores/stateStore";
import { useAuthStore } from "@/stores/authStore"; // Import the auth store

// Types and Interfaces
interface LoginComponentProps {
  isLoginModalOpen: boolean;
  toggleLoginModal: () => void;
  toggleRegisterModal: () => void;
}

type PhoneFormData = {
  phone_number: string;
};

interface OtpFormData {
  otp: [string, string, string, string];
}

type OtpFieldName = "otp.0" | "otp.1" | "otp.2" | "otp.3";

// Updated phone validation to strictly allow only numbers
const phoneSchema = yup.object().shape({
  phone_number: yup
    .string()
    .required("Phone number is required")
    .matches(/^(\+91)?[6-9]\d{9}$/, "Please enter a valid Indian phone number")
    .transform((value) => value.replace(/[^\d+]/g, "")), // Strip non-numeric characters except +
});

const otpSchema = yup.object().shape({
  otp: yup.tuple([
    yup.string().required("Required").matches(/^\d$/, "Must be a digit"),
    yup.string().required("Required").matches(/^\d$/, "Must be a digit"),
    yup.string().required("Required").matches(/^\d$/, "Must be a digit"),
    yup.string().required("Required").matches(/^\d$/, "Must be a digit"),
  ]),
});

// Utility Functions
const maskPhoneNumber = (phoneNumber: string): string => {
  const countryCode = phoneNumber.slice(0, 3);
  const restOfNumber = phoneNumber.slice(3);

  const maskedNumber = restOfNumber
    .split("")
    .map((char, index) => (index <= 6 && char !== " " ? "*" : char))
    .join("");

  return `${countryCode}${maskedNumber}`;
};

export default function LoginComponent({
  isLoginModalOpen,
  toggleLoginModal,
  toggleRegisterModal,
}: LoginComponentProps) {
  // State declarations
  const { loginScreen, setLoginScreen, setUserInputPhone } = useStateStore();
  const { setToken } = useAuthStore(); // Get setToken from auth store
  const [responseToken, setResponseToken] = useState<string>("");
  const [responseOtp, setResponseOtp] = useState<string>("");
  const login = useLogin();
  const [userValid, setUserValid] = useState(false);
  const [otpTimer, setOtpTimer] = useState<number>(0);

  // Phone Form setup
  const {
    register: registerPhone,
    handleSubmit: handlePhoneSubmit,
    formState: { errors: phoneErrors },
    getValues: getPhoneValues,
    reset: resetPhoneForm,
  } = useForm<PhoneFormData>({
    resolver: yupResolver(phoneSchema),
    defaultValues: {
      phone_number: "",
    },
  });

  // OTP Form setup
  const {
    register: registerOtp,
    handleSubmit: handleOtpSubmit,
    setValue: setOtpValue,
    formState: { errors: otpErrors },
    reset: resetOtpForm,
  } = useForm<OtpFormData>({
    resolver: yupResolver(otpSchema) as any,
    defaultValues: {
      otp: ["", "", "", ""] as [string, string, string, string],
    },
  });

  // Effects
  useEffect(() => {
    if (isLoginModalOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isLoginModalOpen]);

  // OTP Input handlers
  const handleOtpChange = (index: 0 | 1 | 2 | 3, value: string) => {
    // Only allow single digits
    if (/^\d?$/.test(value)) {
      setOtpValue(`otp.${index}`, value);

      if (value && index < 3) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) {
          nextInput.focus();
        }
      }
    }
  };

  const handleOtpPaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    index: 0 | 1 | 2 | 3
  ) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const numbers = pastedData.match(/\d/g); // Extract only numbers

    if (numbers) {
      // Fill in as many OTP fields as we have numbers, starting from the current index
      numbers.slice(0, 4 - index).forEach((num, i) => {
        const targetIndex = (index + i) as 0 | 1 | 2 | 3;
        if (targetIndex < 4) {
          setOtpValue(`otp.${targetIndex}`, num);
          // Focus the next empty field
          if (targetIndex < 3) {
            const nextInput = document.getElementById(`otp-${targetIndex + 1}`);
            if (nextInput) {
              nextInput.focus();
            }
          }
        }
      });
    }
  };

  const handleOtpKeyDown = (
    index: 0 | 1 | 2 | 3,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();

      const currentValue = e.currentTarget.value;
      if (currentValue) {
        setOtpValue(`otp.${index}`, "");
      } else if (index > 0) {
        setOtpValue(`otp.${(index - 1) as 0 | 1 | 2 | 3}`, "");
        const prevInput = document.getElementById(`otp-${index - 1}`);
        if (prevInput) {
          prevInput.focus();
        }
      }
    } else if (e.key === "Delete") {
      e.preventDefault();
      setOtpValue(`otp.${index}`, "");
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
      }
    } else if (e.key === "ArrowRight" && index < 3) {
      e.preventDefault();
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [otpTimer]);

  // Form submission handlers
  const onPhoneSubmit = async (data: PhoneFormData) => {
    try {
      const response = await login.mutateAsync({
        phone_number: data.phone_number,
      });
      setResponseOtp(response.otp);
      setResponseToken(response.access_token);
      setOtpTimer(150); // Start 2:30 timer
      resetOtpForm();

      if (!response.user) {
        setUserInputPhone(data.phone_number);
        setUserValid(false);
        setLoginScreen(2);
        resetPhoneForm();
        return;
      }

      setUserValid(true);
      setLoginScreen(2);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to send OTP. Please try again."
      );
    }
  };

  // Fixed: Added a separate function for resending OTP
  const handleResendOtp = async () => {
    const phoneNumber = getPhoneValues("phone_number");
    if (phoneNumber && otpTimer === 0) {
      try {
        const response = await login.mutateAsync({
          phone_number: phoneNumber,
        });
        setResponseOtp(response.otp);
        setResponseToken(response.access_token);
        setOtpTimer(150); // Restart the timer
        toast.success("OTP resent successfully!");
      } catch (error: any) {
        toast.error(
          error.response?.data?.message ||
            "Failed to resend OTP. Please try again."
        );
      }
    }
  };

  const onOtpSubmit = async (data: OtpFormData) => {
    const enteredOtp = data.otp.join("");

    if (enteredOtp === responseOtp) {
      try {
        if (userValid) {
          // Use the Zustand store setToken method instead of direct localStorage
          setToken(responseToken);
          toggleLoginModal();
          resetForms();
          toast.success("Login successful!");
        } else {
          toast.error("User does not exist. Please sign up.");
          toggleLoginModal();
          toggleRegisterModal();
        }
      } catch (error: any) {
        toast.error("Failed to complete login. Please try again.");
      }
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  };

  const resetForms = () => {
    setLoginScreen(1);
    resetPhoneForm();
    resetOtpForm();
    setResponseToken("");
    setResponseOtp("");
    setOtpTimer(0);
  };

  return (
    <AnimatePresence>
      {isLoginModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-black/50 z-30"
        >
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.5 }}
            className="absolute top-0 bottom-0 h-[100dvh] bg-white right-0 z-30 shadow-custom w-full md:w-[40rem] md:p-8"
            style={{
              backgroundImage: "url('/assets/login/loginbg.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="mt-32 md:mt-48 px-10 w-full flex justify-end">
              <div
                className="rounded-full bg-secondary md:p-2 cursor-pointer"
                onClick={() => {
                  toggleLoginModal();
                  resetForms();
                }}
              >
                <IoCloseOutline className="text-xl" />
              </div>
            </div>

            {loginScreen === 1 && (
              <div>
                <div className="mt-4 px-10">
                  <p className="text-[#595959] text-2xl md:text-4xl mb-8">
                    Login to your account
                  </p>
                  <form
                    className="space-y-6"
                    onSubmit={handlePhoneSubmit(onPhoneSubmit)}
                  >
                    <div>
                      <label
                        htmlFor="phone_number"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Phone No.
                      </label>
                      <input
                        type="tel"
                        id="phone_number"
                        {...registerPhone("phone_number")}
                        inputMode="numeric"
                        maxLength={10}
                        onInput={(e: React.FormEvent<HTMLInputElement>) => {
                          const target = e.currentTarget;
                          target.value = target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                        }}
                        className="mt-1 block w-full px-2 sm:px-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-xs sm:text-sm"
                        placeholder="Enter your phone number"
                      />
                      {phoneErrors.phone_number && (
                        <p className="mt-1 text-sm text-red-600">
                          {phoneErrors.phone_number.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <button
                        type="submit"
                        disabled={login.isPending}
                        className="w-full flex justify-center p-2 sm:p-4 border border-transparent rounded-xl sm:rounded-2xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
                      >
                        {login.isPending ? "Sending OTP..." : "Login"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {loginScreen === 2 && (
              <div>
                <div className="px-10">
                  <div className="mb-4">
                    <p className="text-[#595959] text-2xl sm:text-4xl">
                      Verify Your Identity
                    </p>
                    <p className="text-sm sm:text-base mt-2">
                      Enter the OTP sent to your registered phone number.
                    </p>
                    <div className="flex justify-between mt-4">
                      <div className="text-[#8C8C8C] text-xs sm:text-lg">
                        Please enter the 4-digit code we sent to{" "}
                      </div>
                      <div
                        className="flex gap-1 items-center text-sm cursor-pointer"
                        onClick={() => setLoginScreen(1)}
                      >
                        <PiPencilSimple />
                        <p>Edit</p>
                      </div>
                    </div>
                    <p>{maskPhoneNumber(getPhoneValues("phone_number"))}</p>
                  </div>
                  <form
                    className="space-y-6"
                    onSubmit={handleOtpSubmit(onOtpSubmit)}
                  >
                    <div className="flex gap-4">
                      {[0, 1, 2, 3].map((index) => {
                        // Create the field name in a type-safe way
                        const fieldName: OtpFieldName =
                          `otp.${index}` as OtpFieldName;

                        return (
                          <input
                            key={index}
                            id={`otp-${index}`}
                            type="text"
                            inputMode="numeric"
                            pattern="\d*"
                            onInput={(e: React.FormEvent<HTMLInputElement>) => {
                              const target = e.currentTarget;
                              target.value = target.value.replace(/\D/g, "");
                            }}
                            {...registerOtp(fieldName)}
                            onChange={(e) =>
                              handleOtpChange(
                                index as 0 | 1 | 2 | 3,
                                e.target.value
                              )
                            }
                            onKeyDown={(e) =>
                              handleOtpKeyDown(index as 0 | 1 | 2 | 3, e)
                            }
                            onPaste={(e) =>
                              handleOtpPaste(e, index as 0 | 1 | 2 | 3)
                            }
                            className="w-12 sm:w-16 h-12 sm:h-16 text-center text-2xl border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            maxLength={1}
                            autoComplete="off"
                          />
                        );
                      })}
                    </div>
                    {otpErrors.otp && (
                      <p className="text-sm text-red-600">
                        Please enter a valid OTP
                      </p>
                    )}
                    <p className="text-sm sm:text-base">
                      Didn't receive the code?{" "}
                      {otpTimer > 0 ? (
                        <span className="text-gray-500">
                          Resend OTP in {Math.floor(otpTimer / 60)}:
                          {(otpTimer % 60).toString().padStart(2, "0")}
                        </span>
                      ) : (
                        <span
                          className="text-primary cursor-pointer"
                          onClick={handleResendOtp}
                        >
                          Resend OTP
                        </span>
                      )}
                    </p>
                    {/* <p className="text-xs text-red-500">
                      OTP: <span className="font-semibold">{responseOtp}</span>
                    </p> */}
                    <div>
                      <button
                        type="submit"
                        disabled={login.isPending}
                        className="w-full flex justify-center p-4 border border-transparent rounded-2xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
                      >
                        {login.isPending ? "Verifying..." : "Verify OTP"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* <div className="absolute w-full text-center bottom-4">
              <p className="text-base text-gray-600 font-medium">
                New here?{" "}
                <a
                  onClick={() => {
                    toggleRegisterModal();
                    toggleLoginModal();
                    resetForms();
                  }}
                  className="font-medium text-primary hover:text-primary-dark cursor-pointer"
                >
                  Sign Up
                </a>{" "}
                to create an account
              </p>
            </div> */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
