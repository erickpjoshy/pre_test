import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDownIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar-rac";
import { getLocalTimeZone, today } from "@internationalized/date";
import type { DateValue } from "react-aria-components";
import { ExamsEligibilityModal } from "./ExamsEligibilityModal";
import { Skeleton } from "@/components/ui/skeleton";

// Types
type FilterOption = {
  id: string;
  label: string;
  value: string;
};

type CustomDropdownProps = {
  label: string;
  options?: FilterOption[];
  value: string;
  displayValue: string;
  onChange: (value: string, label: string) => void;
  isDatePicker?: boolean;
};

type ModalState = {
  isOpen: boolean;
  isEligible: boolean;
};

type FormState = {
  education: {
    id: string;
    title: string;
  };
  dob: string;
  category: {
    id: string;
    title: string;
  };
};

type Qualification = {
  id: number;
  title: string;
};

type BackgroundCategory = {
  id: number;
  title: string;
};

type ExamEligibilityFilterProps = {
  qualificationList: Qualification[];
  backgroundCategoryList: BackgroundCategory[];
  formState: FormState;
  setFormState: React.Dispatch<React.SetStateAction<FormState>>;
  onCheckEligibility: () => void;
  modalState: ModalState;
  setModalState: React.Dispatch<React.SetStateAction<ModalState>>;
  isLoading?: boolean;
};

// Format date to DD-MM-YYYY
const formatDate = (dateValue: DateValue): string => {
  const day = dateValue.day.toString().padStart(2, "0");
  const month = dateValue.month.toString().padStart(2, "0");
  const year = dateValue.year.toString();
  return `${day}-${month}-${year}`;
};

// Utility function to transform lists into options
const transformListToOptions = (list: { id: number; title: string }[], defaultLabel: string): FilterOption[] => {
  return list.length > 0
    ? list.map((item) => ({
        id: item.id.toString(),
        label: item.title,
        value: item.id.toString(),
      }))
    : [{ id: "default", label: defaultLabel, value: "" }];
};

// Custom Dropdown Component
const CustomDropdown = ({
  label,
  options = [],
  value,
  displayValue,
  onChange,
  isDatePicker = false,
}: CustomDropdownProps) => {
  const [date, setDate] = useState<DateValue | null>(today(getLocalTimeZone()));
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleDateChange = (date: DateValue) => {
    setDate(date);
    onChange(formatDate(date), formatDate(date));
    setIsCalendarOpen(false);
  };

  const handleOptionSelect = (value: string) => {
    const selectedOption = options.find((option) => option.value === value);
    if (selectedOption) {
      onChange(value, selectedOption.label);
    }
  };

  return (
    <div className="relative w-full col-span-2">
      <p className="text-sm text-gray-400 mb-2">{label}</p>
      <DropdownMenu onOpenChange={(open) => isDatePicker && setIsCalendarOpen(open)}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={cn("w-full flex justify-between text-gray-500", "h-12")}
            aria-label={`Select ${label}`}
          >
            {displayValue}
            <ChevronDownIcon
              className="-me-1 opacity-60"
              size={16}
              aria-hidden="true"
            />
          </Button>
        </DropdownMenuTrigger>
        {isDatePicker ? (
          <div className={isCalendarOpen ? "absolute z-50 mt-2 bg-white border rounded-lg shadow-lg" : "hidden"}>
            <Calendar
              className="rounded-md p-2"
              value={date}
              onChange={handleDateChange}
            />
          </div>
        ) : (
          <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
            <DropdownMenuRadioGroup value={value} onValueChange={handleOptionSelect}>
              {options.map((option) => (
                <DropdownMenuRadioItem key={option.id} value={option.value}>
                  {option.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        )}
      </DropdownMenu>
    </div>
  );
};

// Main Component
export default function ExamEligibilityFilter({
  qualificationList = [],
  backgroundCategoryList = [],
  formState,
  setFormState,
  onCheckEligibility,
  modalState,
  setModalState,
  isLoading = false,
}: ExamEligibilityFilterProps) {

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-6 py-8 absolute -bottom-[46%] md:-bottom-[28%] left-0 right-0 shadow-[0px_4px_21px_-3px_rgba(0,_0,_0,_0.1)]">
        <Skeleton className="h-6 w-64 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 mt-8 items-center">
          <div className="col-span-2">
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="col-span-2">
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="col-span-2">
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-12 w-full" />
          </div>
          <Skeleton className="col-span-1 h-12 w-full" />
        </div>
      </div>
    );
  }

  const educationOptions = transformListToOptions(qualificationList, "Select Your Education Qualification");
  const backgroundCategoryOptions = transformListToOptions(backgroundCategoryList, "Select Your Background Category");

  const handleChange = (field: keyof FormState) => (value: string, label: string) => {
    setFormState((prev) => ({
      ...prev,
      [field]: field === "dob" ? value : { id: value, title: label },
    }));
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  const handleCheckEligibility = () => {
    if (!formState.education.id || !formState.dob || !formState.category.id) {
      alert("Please fill in all the fields");
      return;
    }

    onCheckEligibility();
  };

  return (
    <>
      <div className="bg-white rounded-xl p-6 py-8 absolute -bottom-[46%] md:-bottom-[28%] left-0 right-0 shadow-[0px_4px_21px_-3px_rgba(0,_0,_0,_0.1)]">
        <p className="text-xl font-semibold">Check Exam Eligibility</p>
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 mt-8 items-center">
          <CustomDropdown
            label="Education Qualification"
            options={educationOptions}
            value={formState.education.id || ""}
            displayValue={formState.education.title || "Select Your Education Qualification"}
            onChange={handleChange("education")}
          />
          <CustomDropdown
            label="DOB"
            value={formState.dob}
            displayValue={formState.dob || "Select Your Date of Birth"}
            onChange={handleChange("dob")}
            isDatePicker
          />
          <CustomDropdown
            label="Category"
            options={backgroundCategoryOptions}
            value={formState.category.id || ""}
            displayValue={formState.category.title || "Select Your Background Category"}
            onChange={handleChange("category")}
          />
          <button
            className="col-span-1 bg-primary text-white text-center whitespace-nowrap py-4 px-20 rounded-xl text-sm font-semibold flex items-center justify-center self-end hover:bg-primary/90 transition-colors"
            onClick={handleCheckEligibility}
          >
            Check Eligibility
          </button>
        </div>
      </div>
      <ExamsEligibilityModal
        isOpen={modalState.isOpen}
        handleClose={handleCloseModal}
        isEligible={modalState.isEligible}
      />
    </>
  );
}