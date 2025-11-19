import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";
import { PiPencilSimple } from "react-icons/pi";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRegister, useStateAndDistrictList } from "@/services/api";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useStateStore } from "@/stores/stateStore";
import { toast } from "sonner";

// Define the validation schema using Yup
const validationSchema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  phone_number: yup
    .string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Please enter a valid Indian phone number"),
  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email"),
  qualification: yup
    .string()
    .required("Education qualification is required")
    .oneOf(["10th", "12th", "Degree"], "Please select a valid qualification"),
  pincode: yup
    .string()
    .required("Pincode is required")
    .matches(/^[1-9][0-9]{5}$/, "Please enter a valid pincode"),
  state_id: yup.string().required("State is required"),
  district_id: yup.string().required("District is required"),
  address: yup
    .string()
    .required("Address is required")
    .min(10, "Address must be at least 10 characters"),
});

interface RegisterComponentProps {
  isRegisterModalOpen: boolean;
  toggleRegisterModal: () => void;
  toggleLoginModal: () => void;
}

type FormData = {
  name: string;
  phone_number: string;
  email: string;
  qualification: string;
  pincode: string;
  state_id: string;
  district_id: string;
  address: string;
};

export default function RegisterComponent({
  isRegisterModalOpen,
  toggleRegisterModal,
  toggleLoginModal,
}: RegisterComponentProps) {
  // Get states and districts
  const { data: statesList } = useStateAndDistrictList();
  const { mutate, isPending } = useRegister();
  const { setLoginScreen, userInputPhone, setUserInputPhone } = useStateStore();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      name: "",
      phone_number: userInputPhone || "",
      email: "",
      qualification: "",
      pincode: "",
      state_id: "",
      district_id: "",
      address: "",
    },
  });

  useEffect(() => {
    if (userInputPhone) {
      setValue("phone_number", userInputPhone);
    }
  }, [userInputPhone]);

  const selectedStateId = watch("state_id");
  const selectedState = statesList?.find(
    (state: any) => state.id.toString() === selectedStateId
  );
  const districts = selectedState?.districts || [];

  useEffect(() => {
    if (isRegisterModalOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isRegisterModalOpen]);

  // Reset district when state changes
  useEffect(() => {
    if (selectedStateId) {
      setValue("district_id", "");
    }
  }, [selectedStateId, setValue]);

  const onSubmit = (data: FormData) => {
    if (!isPending) {
      mutate(data, {
        onSuccess: () => {
          reset();
          toggleRegisterModal();
          setLoginScreen(1);
          setUserInputPhone("");
        },
        onError: (error: any) => {
          if (error.response?.data?.error?.includes("already exists")) {
            toast.error(error.response.data.error);
          } else {
            toast.error("Registration failed. Please try again.");
          }
        },
      });
    }
  };

  return (
    <AnimatePresence>
      {isRegisterModalOpen && (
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
            className="absolute top-0 bottom-0 h-full w-full sm:h-[100dvh] bg-white right-0 z-30 shadow-custom sm:w-[40rem] p-8"
            style={{
              backgroundImage: "url('/assets/login/loginbg.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="relative h-full">
              <div className="absolute px-10 w-full flex justify-end">
                <div
                  className="rounded-full bg-secondary p-2 cursor-pointer"
                  onClick={toggleRegisterModal}
                >
                  <IoCloseOutline className="text-xl" />
                </div>
              </div>
              <div className="mt-2 sm:mt-0 sm:px-10">
                <p className="text-[#595959] text-2xl sm:text-4xl mb-8">
                  SignUp
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700">
                        Name
                      </label>
                      <input
                        {...register("name")}
                        className="mt-1 block w-full px-2 sm:px-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-xs sm:text-sm"
                        placeholder="Enter your name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <div
                        className="flex gap-1 items-center text-sm cursor-pointer justify-between"
                        onClick={() => {
                          toggleRegisterModal();
                          toggleLoginModal();
                          setLoginScreen(1);
                        }}
                      >
                        <label className="block text-xs sm:text-sm font-medium text-gray-700">
                          Phone No.
                        </label>
                        <div className="flex gap-1 items-center">
                          <PiPencilSimple />
                          <p>Edit</p>
                        </div>
                      </div>

                      <input
                        {...register("phone_number")}
                        className="mt-1 block w-full px-2 sm:px-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-xs sm:text-sm"
                        placeholder={userInputPhone}
                        value={userInputPhone}
                        disabled
                        // inputMode="numeric"
                        // maxLength={10}
                        // onInput={(e: React.FormEvent<HTMLInputElement>) => {
                        //   const target = e.currentTarget;
                        //   target.value = target.value
                        //     .replace(/\D/g, "")
                        //     .slice(0, 10);
                        // }}
                      />

                      {errors.phone_number && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.phone_number.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      <input
                        {...register("email")}
                        className="mt-1 block w-full px-2 sm:px-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-xs sm:text-sm"
                        placeholder="username@gmail.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700">
                        Education Qualification
                      </label>
                      <Controller
                        name="qualification"
                        control={control}
                        render={({ field }) => (
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-3 sm:py-4 mt-1 rounded-xl sm:rounded-2xl border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                              <SelectValue placeholder="Choose your Educational Qualification" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="10th">10th</SelectItem>
                              <SelectItem value="12th">12th</SelectItem>
                              <SelectItem value="Degree">Degree</SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.qualification && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.qualification.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700">
                        Pincode
                      </label>
                      <input
                        {...register("pincode")}
                        inputMode="numeric"
                        maxLength={6}
                        onInput={(e: React.FormEvent<HTMLInputElement>) => {
                          const target = e.currentTarget;
                          target.value = target.value
                            .replace(/\D/g, "")
                            .slice(0, 6);
                        }}
                        className="mt-1 block w-full px-2 sm:px-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-xs sm:text-sm"
                        placeholder="Pincode"
                      />
                      {errors.pincode && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.pincode.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700">
                        State
                      </label>
                      <Controller
                        name="state_id"
                        control={control}
                        render={({ field }) => (
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-3 sm:py-4 mt-1 rounded-xl sm:rounded-2xl border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                              <SelectValue placeholder="Select State" />
                            </SelectTrigger>
                            <SelectContent>
                              {statesList?.map((state: any) => (
                                <SelectItem
                                  key={state.id}
                                  value={state.id.toString()}
                                >
                                  {state.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.state_id && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.state_id.message}
                        </p>
                      )}
                    </div>
                    <div className="hidden sm:block">
                      <label className="block text-xs sm:text-sm font-medium text-gray-700">
                        District
                      </label>
                      <Controller
                        name="district_id"
                        control={control}
                        render={({ field }) => (
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                            disabled={!selectedStateId}
                          >
                            <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-3 sm:py-4 mt-1 rounded-xl sm:rounded-2xl border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                              <SelectValue placeholder="Select District" />
                            </SelectTrigger>
                            <SelectContent>
                              {districts.map((district: any) => (
                                <SelectItem
                                  key={district.id}
                                  value={district.id.toString()}
                                >
                                  {district.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.district_id && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.district_id.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="block sm:hidden">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700">
                      District
                    </label>
                    <Controller
                      name="district_id"
                      control={control}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          disabled={!selectedStateId}
                        >
                          <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-3 sm:py-4 mt-1 rounded-xl sm:rounded-2xl border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                            <SelectValue placeholder="Select District" />
                          </SelectTrigger>
                          <SelectContent>
                            {districts.map((district: any) => (
                              <SelectItem
                                key={district.id}
                                value={district.id.toString()}
                              >
                                {district.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.district_id && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.district_id.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700">
                      Address
                    </label>
                    <textarea
                      {...register("address")}
                      className="mt-1 block w-full px-2 sm:px-4 py-3 sm:py-4 border border-gray-300 rounded-xl sm:rounded-2xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-xs sm:text-sm"
                      placeholder="Enter your Address"
                    />
                    {errors.address && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.address.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full flex justify-center p-2 sm:p-4 border border-transparent rounded-xl sm:rounded-2xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    disabled={isPending}
                  >
                    {isPending ? "Signing up..." : "Sign up"}
                  </button>
                </form>

                <div className="absolute w-full text-center bottom-0">
                  <p className="text-base text-gray-600 font-medium">
                    Already have an Account?
                    <a
                      onClick={() => {
                        toggleRegisterModal();
                        toggleLoginModal();
                      }}
                      className="font-medium text-primary hover:text-primary-dark cursor-pointer ml-1"
                    >
                      Login
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
