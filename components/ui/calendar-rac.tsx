import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { getLocalTimeZone, today, CalendarDate } from "@internationalized/date";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown as ChevronDownIcon,
} from "lucide-react";
import {
  Button as AriaButton,
  CalendarCell as CalendarCellRac,
  CalendarGridBody as CalendarGridBodyRac,
  CalendarGridHeader as CalendarGridHeaderRac,
  CalendarGrid as CalendarGridRac,
  CalendarHeaderCell as CalendarHeaderCellRac,
  Calendar as CalendarRac,
  DateValue,
  Heading as HeadingRac,
  RangeCalendar as RangeCalendarRac,
  composeRenderProps,
} from "react-aria-components";

// Import missing UI components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface BaseCalendarProps {
  className?: string;
  maxDate?: CalendarDate;
  defaultMonth?: number;
  defaultYear?: number;
}

type CalendarProps = React.ComponentProps<typeof CalendarRac> &
  BaseCalendarProps;
type RangeCalendarProps = React.ComponentProps<typeof RangeCalendarRac> &
  BaseCalendarProps;

const MonthYearSelector = ({
  isOpen,
  onClose,
  onSelect,
  currentDate,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (month: number, year: number) => void;
  currentDate: CalendarDate;
}) => {
  // Initialize selected year state with the current date's year
  const [selectedYear, setSelectedYear] = useState(currentDate.year);
  const [viewYears, setViewYears] = useState(false);
  const [yearPage, setYearPage] = useState(0);

  // Update selectedYear when currentDate changes
  useEffect(() => {
    setSelectedYear(currentDate.year);
    // Calculate what page the current year would be on
    const todayYear = today(getLocalTimeZone()).year;
    const yearDiff = todayYear - currentDate.year;
    const newPage = Math.max(0, Math.floor(yearDiff / 12));
    setYearPage(newPage);
  }, [currentDate, isOpen]);

  if (!isOpen) return null;

  const todayDate = today(getLocalTimeZone());
  const currentYear = todayDate.year;

  const yearsPerPage = 12;
  const startYear = currentYear - yearPage * yearsPerPage - (yearsPerPage - 1);
  const years = Array.from({ length: yearsPerPage }, (_, i) => startYear + i);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="absolute z-50 bg-white border rounded-lg shadow-lg p-2 top-12 left-0 right-0 max-h-64 overflow-y-auto">
      {viewYears ? (
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-3 flex justify-between items-center mb-2">
            <button
              className="p-2 text-sm hover:bg-accent rounded-md"
              onClick={() => setYearPage(yearPage + 1)}
              aria-label="Show older years"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              className="p-2 text-sm font-medium hover:bg-accent rounded-md"
              onClick={() => setViewYears(false)}
            >
              Back to Months
            </button>
            <button
              className="p-2 text-sm hover:bg-accent rounded-md"
              onClick={() => setYearPage(Math.max(0, yearPage - 1))}
              disabled={yearPage === 0}
              aria-label="Show more recent years"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          {years.map((year) => (
            <button
              key={year}
              className={cn(
                "p-2 text-sm rounded-md hover:bg-accent",
                selectedYear === year && "bg-primary text-primary-foreground",
                year > currentYear && "text-gray-300 cursor-not-allowed"
              )}
              onClick={() => {
                if (year <= currentYear) {
                  setSelectedYear(year);
                  setViewYears(false);
                }
              }}
              disabled={year > currentYear}
            >
              {year}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          <button
            className="col-span-3 p-2 mb-2 text-sm font-medium hover:bg-accent rounded-md flex items-center justify-center"
            onClick={() => setViewYears(true)}
          >
            {selectedYear} ▾
          </button>
          {months.map((month, index) => {
            const monthNum = index + 1;
            const isDisabled =
              selectedYear === currentYear && monthNum > todayDate.month;

            return (
              <button
                key={month}
                className={cn(
                  "p-2 text-sm rounded-md hover:bg-accent",
                  currentDate.month === monthNum &&
                    currentDate.year === selectedYear &&
                    "bg-primary text-primary-foreground",
                  isDisabled && "text-gray-300 cursor-not-allowed"
                )}
                onClick={() => {
                  if (!isDisabled) {
                    onSelect(monthNum, selectedYear);
                    onClose();
                  }
                }}
                disabled={isDisabled}
              >
                {month}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const CalendarHeader = ({
  onMonthYearClick,
}: {
  onMonthYearClick: () => void;
  currentDate: CalendarDate;
}) => (
  <header className="flex w-full items-center gap-1 pb-1">
    <AriaButton
      slot="previous"
      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground/80 outline-offset-2 transition-colors hover:bg-accent hover:text-foreground focus:outline-none data-[focus-visible]:outline data-[focus-visible]:outline-2 data-[focus-visible]:outline-ring/70"
    >
      <ChevronLeft size={16} strokeWidth={2} />
    </AriaButton>
    <button
      className="grow text-center text-sm font-medium hover:bg-accent rounded-md py-1"
      onClick={onMonthYearClick}
    >
      <HeadingRac />
    </button>
    <AriaButton
      slot="next"
      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground/80 outline-offset-2 transition-colors hover:bg-accent hover:text-foreground focus:outline-none data-[focus-visible]:outline data-[focus-visible]:outline-2 data-[focus-visible]:outline-ring/70"
    >
      <ChevronRight size={16} strokeWidth={2} />
    </AriaButton>
  </header>
);

const CalendarGridComponent = ({
  isRange = false,
  maxDate,
}: {
  isRange?: boolean;
  maxDate?: CalendarDate;
}) => {
  const now = today(getLocalTimeZone());

  return (
    <CalendarGridRac>
      <CalendarGridHeaderRac>
        {(day) => (
          <CalendarHeaderCellRac className="size-9 rounded-lg p-0 text-xs font-medium text-muted-foreground/80">
            {day}
          </CalendarHeaderCellRac>
        )}
      </CalendarGridHeaderRac>
      <CalendarGridBodyRac className="[&_td]:px-0">
        {(date) => {
          const isFutureDate = maxDate ? date.compare(maxDate) > 0 : false;

          return (
            <CalendarCellRac
              date={date}
              className={cn(
                "relative flex size-9 items-center justify-center whitespace-nowrap rounded-lg border border-transparent p-0 text-sm font-normal text-foreground outline-offset-2 duration-150 [transition-property:color,background-color,border-radius,box-shadow] focus:outline-none data-[disabled]:pointer-events-none data-[unavailable]:pointer-events-none data-[focus-visible]:z-10 data-[hovered]:bg-accent data-[selected]:bg-primary data-[hovered]:text-foreground data-[selected]:text-primary-foreground data-[unavailable]:line-through data-[disabled]:opacity-30 data-[unavailable]:opacity-30 data-[focus-visible]:outline data-[focus-visible]:outline-2 data-[focus-visible]:outline-ring/70",
                isRange &&
                  "data-[selected]:rounded-none data-[selection-end]:rounded-e-lg data-[selection-start]:rounded-s-lg data-[invalid]:bg-red-100 data-[selected]:bg-accent data-[selected]:text-foreground data-[invalid]:data-[selection-end]:[&:not([data-hover])]:bg-destructive data-[invalid]:data-[selection-start]:[&:not([data-hover])]:bg-destructive data-[selection-end]:[&:not([data-hover])]:bg-primary data-[selection-start]:[&:not([data-hover])]:bg-primary data-[invalid]:data-[selection-end]:[&:not([data-hover])]:text-destructive-foreground data-[invalid]:data-[selection-start]:[&:not([data-hover])]:text-destructive-foreground data-[selection-end]:[&:not([data-hover])]:text-primary-foreground data-[selection-start]:[&:not([data-hover])]:text-primary-foreground",
                date.compare(now) === 0 &&
                  cn(
                    "after:pointer-events-none after:absolute after:bottom-1 after:start-1/2 after:z-10 after:size-[3px] after:-translate-x-1/2 after:rounded-full after:bg-primary",
                    isRange
                      ? "data-[selection-end]:[&:not([data-hover])]:after:bg-background data-[selection-start]:[&:not([data-hover])]:after:bg-background"
                      : "data-[selected]:after:bg-background"
                  ),
                isFutureDate && "pointer-events-none opacity-30"
              )}
            />
          );
        }}
      </CalendarGridBodyRac>
    </CalendarGridRac>
  );
};

const Calendar = ({
  className,
  value,
  onChange,
  maxDate,
  defaultMonth,
  defaultYear,
  ...props
}: CalendarProps) => {
  const [isMonthYearSelectorOpen, setIsMonthYearSelectorOpen] = useState(false);
  const todayDate = today(getLocalTimeZone());

  // Create an initial date for the calendar based on the value or defaults
  let initialDate: CalendarDate;
  if (value) {
    initialDate = value as CalendarDate;
  } else if (defaultMonth && defaultYear) {
    initialDate = new CalendarDate(defaultYear, defaultMonth, 1);
  } else {
    initialDate = todayDate;
  }

  // Use state to track the visible month/year in the calendar
  const [visibleDate, setVisibleDate] = useState<CalendarDate>(initialDate);

  // Update visible date when value changes
  useEffect(() => {
    if (value) {
      setVisibleDate(value as CalendarDate);
    }
  }, [value]);

  const effectiveMaxDate = maxDate || todayDate;

  const handleMonthYearSelect = (month: number, year: number) => {
    if (onChange && value) {
      let day = (value as CalendarDate).day;
      const daysInMonth = new Date(year, month, 0).getDate();
      if (day > daysInMonth) {
        day = daysInMonth;
      }

      const newDate = new CalendarDate(year, month, day);
      onChange(newDate as DateValue);
      setVisibleDate(newDate);
    }
  };

  return (
    <div className="relative">
      <CalendarRac
        {...props}
        value={value as CalendarDate}
        onChange={onChange}
        maxValue={effectiveMaxDate}
        focusedValue={visibleDate}
        onFocusChange={(date) => setVisibleDate(date as CalendarDate)}
        className={composeRenderProps(className, (className) =>
          cn("w-fit", className)
        )}
      >
        <CalendarHeader
          onMonthYearClick={() =>
            setIsMonthYearSelectorOpen(!isMonthYearSelectorOpen)
          }
          currentDate={visibleDate}
        />
        <CalendarGridComponent maxDate={effectiveMaxDate} />
      </CalendarRac>

      <MonthYearSelector
        isOpen={isMonthYearSelectorOpen}
        onClose={() => setIsMonthYearSelectorOpen(false)}
        onSelect={handleMonthYearSelect}
        currentDate={visibleDate}
      />
    </div>
  );
};

const RangeCalendar = ({
  className,
  maxDate,
  defaultMonth,
  defaultYear,
  ...props
}: RangeCalendarProps) => {
  const [isMonthYearSelectorOpen, setIsMonthYearSelectorOpen] = useState(false);
  const todayDate = today(getLocalTimeZone());

  // Create an initial date for the calendar based on the range value or defaults
  let initialDate: CalendarDate;
  if (props.value?.start) {
    initialDate = props.value.start as CalendarDate;
  } else if (defaultMonth && defaultYear) {
    initialDate = new CalendarDate(defaultYear, defaultMonth, 1);
  } else {
    initialDate = todayDate;
  }

  // Use state to track the visible month/year in the calendar
  const [visibleDate, setVisibleDate] = useState<CalendarDate>(initialDate);

  // Update visible date when value changes
  useEffect(() => {
    if (props.value?.start) {
      setVisibleDate(props.value.start as CalendarDate);
    }
  }, [props.value]);

  const effectiveMaxDate = maxDate || todayDate;

  const handleMonthYearSelect = (month: number, year: number) => {
    if (props.onChange && props.value) {
      let day = (props.value.start as CalendarDate).day;
      const daysInMonth = new Date(year, month, 0).getDate();
      if (day > daysInMonth) {
        day = daysInMonth;
      }

      const newStart = new CalendarDate(year, month, day);
      const dayDifference = props.value.end.compare(props.value.start);
      const newEnd = newStart.add({ days: dayDifference });
      props.onChange({ start: newStart, end: newEnd });
      setVisibleDate(newStart);
    }
  };

  return (
    <div className="relative">
      <RangeCalendarRac
        {...props}
        maxValue={effectiveMaxDate}
        focusedValue={visibleDate}
        onFocusChange={(date) => setVisibleDate(date as CalendarDate)}
        className={composeRenderProps(className, (className) =>
          cn("w-fit", className)
        )}
      >
        <CalendarHeader
          onMonthYearClick={() =>
            setIsMonthYearSelectorOpen(!isMonthYearSelectorOpen)
          }
          currentDate={visibleDate}
        />
        <CalendarGridComponent isRange maxDate={effectiveMaxDate} />
      </RangeCalendarRac>

      <MonthYearSelector
        isOpen={isMonthYearSelectorOpen}
        onClose={() => setIsMonthYearSelectorOpen(false)}
        onSelect={handleMonthYearSelect}
        currentDate={visibleDate}
      />
    </div>
  );
};

interface CustomDropdownProps {
  label: string;
  options?: { id: string; label: string; value: string }[];
  value: string;
  displayValue: string;
  onChange: (value: string, label: string) => void;
  isDatePicker?: boolean;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  options = [],
  value,
  displayValue,
  onChange,
  isDatePicker = false,
}) => {
  // Parse the initial date if one exists
  let initialDate: CalendarDate | null = null;
  if (value && isDatePicker) {
    // Parse from DD-MM-YYYY format
    const [day, month, year] = value.split("-").map((num) => parseInt(num, 10));
    if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
      initialDate = new CalendarDate(year, month, day);
    }
  }

  const [date, setDate] = useState<CalendarDate>(
    initialDate || today(getLocalTimeZone())
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Format date to DD-MM-YYYY
  const formatDate = (dateValue: CalendarDate): string => {
    const day = dateValue.day.toString().padStart(2, "0");
    const month = dateValue.month.toString().padStart(2, "0");
    const year = dateValue.year.toString();
    return `${day}-${month}-${year}`;
  };

  const handleDateChange = (date: DateValue) => {
    if (date instanceof CalendarDate) {
      setDate(date);
      onChange(formatDate(date), formatDate(date));
      setIsCalendarOpen(false);
    } else {
      console.warn('Received non-CalendarDate:', date);
    }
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
      <DropdownMenu
        onOpenChange={(open) => isDatePicker && setIsCalendarOpen(open)}
      >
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
          <div
            className={
              isCalendarOpen
                ? "absolute z-50 mt-2 bg-white border rounded-lg shadow-lg"
                : "hidden"
            }
          >
            <Calendar
              className="rounded-md p-2"
              value={date}
              onChange={handleDateChange}
              maxDate={today(getLocalTimeZone())}
            />
          </div>
        ) : (
          <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
            <DropdownMenuRadioGroup
              value={value}
              onValueChange={handleOptionSelect}
            >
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

export { Calendar, RangeCalendar, CustomDropdown };
