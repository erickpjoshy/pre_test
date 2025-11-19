"use client";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import SparkleButton from "@/components/shared/SparkleButton";
import { PiArrowRightBold } from "react-icons/pi";
import { useGetAdminDetails, useSendEnquiry } from "@/services/api";
import { toast } from "sonner";

// Define the validation schema using yup
const schema = yup.object().shape({
  name: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone_number: yup
    .string()
    .matches(/^[0-9]+$/, "Phone number must be only digits")
    .length(10, "Phone number must be 10 digits")
    .required("Phone number is required"),
  message: yup.string().required("Message is required"),
});

// Define the type for the form data
interface FormData {
  name: string;
  email: string;
  phone_number: string;
  message: string;
}

function FormSection() {
  const { mutate: sendEnquiry } = useSendEnquiry();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    sendEnquiry(data, {
      onSuccess: () => {
        toast.success("Enquiry sent successfully!");
        reset();
      },
      onError: () => {
        toast.error("Failed to send enquiry. Please try again.");
      },
    });
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numericValue = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
    e.target.value = numericValue.slice(0, 10); // Limit to 10 digits
    return numericValue;
  };

  return (
    <div className="flex flex-col w-full p-6 border border-gray-200 rounded-2xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="text-sm text-gray-600 font-medium">
            Enter your full name
          </label>
          <Controller
            name="name"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <input
                {...field}
                type="text"
                placeholder="Name"
                className="w-full mt-3 px-3 py-2 bg-stone-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-sm"
              />
            )}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600 font-medium">
              Enter your email address
            </label>
            <Controller
              name="email"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <input
                  {...field}
                  type="email"
                  placeholder="Email"
                  className="w-full mt-3 px-3 py-2 bg-stone-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-sm"
                />
              )}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label className="text-sm text-gray-600 font-medium">
              Enter your phone number
            </label>
            <Controller
              name="phone_number"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <input
                  {...field}
                  type="tel"
                  placeholder="Phone number"
                  className="w-full mt-3 px-3 py-2 bg-stone-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-sm"
                  onChange={(e) => {
                    const numericValue = handlePhoneNumberChange(e);
                    field.onChange(numericValue);
                  }}
                  maxLength={10}
                />
              )}
            />
            {errors.phone_number && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone_number.message}
              </p>
            )}
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-600 font-medium">
            Message/Query
          </label>
          <Controller
            name="message"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <textarea
                {...field}
                placeholder="Type your message or query here"
                rows={4}
                className="w-full mt-3 px-3 py-2 bg-stone-100 rounded-md focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-sm"
              />
            )}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">
              {errors.message.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-primary text-sm text-white rounded-xl hover:bg-primary/80 transition-colors flex items-center gap-2"
        >
          Send Message
          <PiArrowRightBold className="text-lg" />
        </button>
      </form>
    </div>
  );
}

export default function ContactForm() {
  const { data: userData } = useGetAdminDetails();
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 md:gap-y-0 md:mt-10 mb-10 items-center">
        <div className="flex items-start flex-col">
          <SparkleButton text="Success stories" border={false} />
          <p className="text-4xl md:text-5xl font-semibold mt-4 leading-[3rem] md:leading-[4rem] max-w-sm">
            We'd Love to Hear From You
          </p>
          <h1 className="text-sm text-left text-secondary_text font-normal mt-2 leading-6 max-w-lg">
            Have questions or need assistance? Reach out to us anytime.
          </h1>
          <div className="flex flex-col mt-10 gap-6">
            <div className="flex flex-col gap-2">
              <p>Phone Number</p>
              <a href="tel:+91-123456798" className="hover:underline">
                {userData?.phone_number}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <p>Email Address</p>
              <a href="mailto:company@gmail.com" className="hover:underline">
                {userData?.email}
              </a>
            </div>
          </div>
        </div>

        <div className="w-full flex md:pl-10">
          <FormSection />
        </div>
      </div>
    </div>
  );
}
