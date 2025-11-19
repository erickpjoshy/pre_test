"use client";
import { useaddAddress, useStateAndDistrictList } from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { Modal } from "antd";
import { useState, useRef, useEffect } from "react";

interface State {
  id: number;
  name: string;
  districts: District[];
}

interface District {
  id: number;
  name: string;
}

interface PostAddressData {
  address: string;
  country: string;
  state: number | null;
  district: number | null;
  pincode: string;
}

interface AddAddressModalProps {
  isAddressModalOpen: boolean;
  handleClose: () => void;
  queryKey: string;
}

// Custom Select Component
interface CustomSelectProps {
  placeholder: string;
  value?: number | string;
  onChange: (value: number | string) => void;
  options: { value: number | string; label: string }[];
  disabled?: boolean;
  showSearch?: boolean;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  placeholder,
  value,
  onChange,
  options,
  disabled = false,
  showSearch = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  const filteredOptions = showSearch
    ? options.filter((option) =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: number | string) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        ref={selectRef}
        className={`
          mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm 
          focus:outline-none focus:ring-primary focus:border-primary sm:text-sm cursor-pointer
          ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}
        `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className={selectedOption ? "text-black" : "text-gray-500"}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="float-right">
          <svg
            className={`w-4 h-4 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-hidden">
          {showSearch && (
            <div className="p-2 border-b">
              <input
                type="text"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-2 text-gray-500 text-sm">
                No options found
              </div>
            ) : (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={`
                    px-3 py-2 cursor-pointer text-sm hover:bg-gray-100
                    ${
                      option.value === value
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-900"
                    }
                  `}
                  onClick={() => handleSelect(option.value)}
                >
                  {option.label}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default function AddAddressModal({
  isAddressModalOpen,
  handleClose,
  queryKey,
}: AddAddressModalProps) {
  const { data: statesList } = useStateAndDistrictList();
  const [postAddressData, setPostAddressData] = useState<PostAddressData>({
    address: "",
    country: "",
    state: null,
    district: null,
    pincode: "",
  });
  const queryClient = useQueryClient();
  const { mutate: addAddress } = useaddAddress(postAddressData);

  const getStateOptions = () => {
    if (!statesList) return [];
    return statesList?.map((state: State) => ({
      value: state.id,
      label: state.name,
    }));
  };

  const getDistrictOptions = () => {
    if (!statesList && !postAddressData.state) {
      return [];
    }
    const selectedState = statesList?.find(
      (state: State) => state.id === postAddressData.state
    );
    if (!selectedState) {
      return [];
    }
    return selectedState.districts.map((district: District) => ({
      value: district.id,
      label: district.name,
    }));
  };

  const onChange = (value: string | number, key: string) => {
    if (key === "state") {
      setPostAddressData((prev) => ({
        ...prev,
        [key]: Number(value),
        district: null,
      }));
    } else if (key === "district") {
      setPostAddressData({
        ...postAddressData,
        [key]: Number(value),
      });
    } else {
      setPostAddressData({
        ...postAddressData,
        [key]: value,
      });
    }
  };

  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!postAddressData.address) {
      errors.address = "Address is required";
    }
    if (!postAddressData.country) {
      errors.country = "Country is required";
    }
    if (!postAddressData.state) {
      errors.state = "State is required";
    }
    if (!postAddressData.district) {
      errors.district = "District is required";
    }
    if (!postAddressData.pincode) {
      errors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(postAddressData.pincode)) {
      errors.pincode = "Pincode must be 6 digits";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddAddress = () => {
    if (validateForm()) {
      addAddress(undefined, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [queryKey] });
          handleClose();
          setPostAddressData({
            address: "",
            country: "",
            state: null,
            district: null,
            pincode: "",
          });
          setValidationErrors({});
        },
        onError: (error: any) => {
          console.error("Error Adding Address", error);
        },
      });
    }
  };

  return (
    <div>
      <Modal
        open={isAddressModalOpen}
        onCancel={handleClose}
        width={720}
        footer={null}
        closable={false}
        centered
        destroyOnHidden
      >
        <div className="p-2">
          <div className="flex justify-between items-center font-semibold">
            <p className="text-2xl">Add Address</p>
            <p className="text-sm cursor-pointer" onClick={handleClose}>
              Close
            </p>
          </div>
          <div className="mt-4">
            <form>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Enter Address
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="Enter your address"
                  value={postAddressData.address}
                  onChange={(e) => onChange(e.target.value, "address")}
                />
                {validationErrors.address && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.address}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Select Country
                </label>
                <CustomSelect
                  placeholder="Select a country"
                  value={postAddressData.country}
                  onChange={(value) => onChange(value, "country")}
                  options={[
                    {
                      value: "India",
                      label: "India",
                    },
                  ]}
                />
                {validationErrors.country && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.country}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Select State
                </label>
                <CustomSelect
                  placeholder="Select a state"
                  value={postAddressData.state || undefined}
                  onChange={(value) => onChange(value, "state")}
                  options={getStateOptions()}
                  showSearch
                />
                {validationErrors.state && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.state}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Select Area
                </label>
                <CustomSelect
                  placeholder="Select area"
                  value={postAddressData.district || undefined}
                  onChange={(value) => onChange(value, "district")}
                  options={getDistrictOptions()}
                  disabled={!postAddressData.state}
                  showSearch
                />
                {validationErrors.district && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.district}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Pincode
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  placeholder="Enter your pincode"
                  value={postAddressData.pincode}
                  onChange={(e) => onChange(e.target.value, "pincode")}
                />
                {validationErrors.pincode && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.pincode}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="bg-primary text-white px-4 rounded-xl hover:bg-primary/90 w-full py-3 mt-2"
                onClick={handleAddAddress}
              >
                Save Address
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
}
