import {
  useaddAddress,
  useeditAddress,
  useStateAndDistrictList,
} from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { Modal, Select } from "antd";
import { useEffect, useState } from "react";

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
  editingAddress: any | null;
}

export default function AddProfileAddress({
  isAddressModalOpen,
  handleClose,
  editingAddress,
}: AddAddressModalProps) {
  console.log(editingAddress, "editingAddress");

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
  const { mutate: editAddress } = useeditAddress({
    id: editingAddress?.id,
    data: postAddressData,
  });

  // Initialize form with editing address data if available
  useEffect(() => {
    if (editingAddress) {
      setPostAddressData({
        address: editingAddress.address,
        country: editingAddress.country,
        state: editingAddress.state,
        district: editingAddress.district,
        pincode: editingAddress.pincode,
      });
    } else {
      setPostAddressData({
        address: "",
        country: "",
        state: null,
        district: null,
        pincode: "",
      });
    }
  }, [editingAddress]);

  const getStateOptions = () => {
    if (!statesList) return [];
    return statesList?.map((state: State) => ({
      value: state.id,
      label: state.name,
    }));
  };

  const getDistrictOptions = () => {
    if (!statesList || !postAddressData.state) {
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
        district: null, // Reset district when state changes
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

  const handleSubmit = () => {
    if (validateForm()) {
      const mutationOptions = {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["userAddressList"] });
          handleClose();
          setValidationErrors({});
        },
        onError: (error: any) => {
          console.error("Error with address operation", error);
        },
      };

      if (editingAddress) {
        editAddress(undefined, mutationOptions);
      } else {
        addAddress(undefined, mutationOptions);
      }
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
            <p className="text-2xl">
              {editingAddress ? "Edit" : "Add"} Address
            </p>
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
                <Select
                  placeholder="Select a country"
                  className="w-full mt-1"
                  optionFilterProp="label"
                  value={postAddressData.country || undefined}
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
                <Select
                  placeholder="Select a state"
                  className="w-full mt-1"
                  optionFilterProp="label"
                  value={postAddressData.state || undefined}
                  onChange={(value) => onChange(value, "state")}
                  options={getStateOptions()}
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
                <Select
                  placeholder="Select area"
                  value={postAddressData.district || undefined}
                  className="w-full mt-1"
                  optionFilterProp="label"
                  onChange={(value) => onChange(value, "district")}
                  options={getDistrictOptions()}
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
                onClick={handleSubmit}
              >
                {editingAddress ? "Update" : "Save"} Address
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
}
