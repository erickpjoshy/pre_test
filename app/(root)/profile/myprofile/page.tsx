'use client';
import {
  useGetProfileDetails,
  useStateAndDistrictList,
  useUpdateUser,
} from '@/services/api';
import { useEffect, useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface ProfileData {
  user: {
    name: string;
    email: string;
    phone_number: string;
  };
  pincode: string;
  address: string;
  qualification: string;
  state: string;
  district: string;
  state_id: number;
  district_id: number;
}

interface State {
  id: number;
  name: string;
  districts: District[];
}

interface District {
  id: number;
  name: string;
}

export default function MyProfile() {
  const { data: profileData } = useGetProfileDetails();
  const { data: statesList } = useStateAndDistrictList();
  const { mutate: updateUser } = useUpdateUser();
  const queryClient = useQueryClient();
  const [updateData, setUpdateData] = useState(() => {
    // Try to get cached data first
    const cachedData = queryClient.getQueryData<ProfileData>([
      'profileDetails',
    ]);
    return {
      address: cachedData?.address || '',
      pincode: cachedData?.pincode || '',
      state: cachedData?.state_id || 0,
      district: cachedData?.district_id || 0,
      qualification: cachedData?.qualification || '',
      name: cachedData?.user?.name || '',
      phone_number: cachedData?.user?.phone_number || '',
      email: cachedData?.user?.email || '',
    };
  });

  const [selectedStateId, setSelectedStateId] = useState(
    queryClient
      .getQueryData<ProfileData>(['profileDetails'])
      ?.state_id?.toString() || ''
  );

  const [selectedDistrictId, setSelectedDistrictId] = useState(
    queryClient
      .getQueryData<ProfileData>(['profileDetails'])
      ?.district_id?.toString() || ''
  );

  // Populate updateData when profileData is available
  useEffect(() => {
    if (profileData) {
      setUpdateData(prev => ({
        ...prev,
        name: profileData.user.name || prev.name,
        email: profileData.user.email || prev.email,
        phone_number: profileData.user.phone_number || prev.phone_number,
        pincode: profileData.pincode || prev.pincode,
        address: profileData.address || prev.address,
        qualification: profileData.qualification || prev.qualification,
        state: profileData.state_id || prev.state,
        district: profileData.district_id || prev.district,
      }));

      if (profileData.state_id) {
        setSelectedStateId(profileData.state_id.toString());
      }
    }
  }, [profileData]);

  useEffect(() => {
    if (profileData?.district_id && selectedStateId && statesList) {
      // Check if the district exists in the currently selected state's districts
      const state = statesList.find(
        (s: State) => s.id.toString() === selectedStateId
      );
      if (state) {
        const districtExists = state.districts.some(
          (d: District) => d.id === profileData.district_id
        );
        if (districtExists) {
          setSelectedDistrictId(profileData.district_id.toString());
        }
      }
    }
  }, [profileData, selectedStateId, statesList]);

  const fieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    key: string
  ) => {
    setUpdateData({ ...updateData, [key]: e.target.value });
  };

  const handleQualificationChange = (value: string) => {
    setUpdateData({ ...updateData, qualification: value });
  };

  const selectedState = statesList?.find(
    (state: State) => state.id.toString() === selectedStateId
  );
  const districts = selectedState?.districts || [];

  const handleStateChange = (value: string) => {
    setSelectedStateId(value);
    setUpdateData(prevData => ({
      ...prevData,
      state: parseInt(value, 10),
      district: 0, // Reset district when state changes
    }));
  };

  const handleDistrictChange = (value: string) => {
    setSelectedDistrictId(value);
    setUpdateData(prevData => ({
      ...prevData,
      district: parseInt(value, 10),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(updateData, {
      onSuccess: () => {
        toast.success('Profile updated successfully!');
      },
      onError: () => {
        toast.error('Failed to update profile. Please try again.');
      },
    });
  };

  return (
    <div className="p-4">
      <p className="text-xl sm:text-2xl font-semibold mb-4">Profile</p>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <input
            type="text"
            value={updateData.name}
            id="name"
            onChange={e => fieldChange(e, 'name')}
            placeholder="Enter your name"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700"
          >
            Phone
          </label>
          <input
            type="text"
            id="phone"
            value={updateData.phone_number}
            onChange={e => fieldChange(e, 'phone_number')}
            placeholder="Enter your phone number"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="mail"
            className="block text-sm font-medium text-gray-700"
          >
            Mail
          </label>
          <input
            type="email"
            value={updateData.email}
            onChange={e => fieldChange(e, 'email')}
            id="mail"
            placeholder="Enter your email"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="education"
            className="block text-sm font-medium text-gray-700"
          >
            Educational Qualification
          </label>
          <Select
            onValueChange={handleQualificationChange}
            value={updateData.qualification}
          >
            <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-2 mt-1 rounded-md border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
              <SelectValue placeholder="Choose your Educational Qualification" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10th">10th</SelectItem>
              <SelectItem value="12th">12th</SelectItem>
              <SelectItem value="Degree">Degree</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="pincode"
              className="block text-sm font-medium text-gray-700"
            >
              Pincode
            </label>
            <input
              type="text"
              id="pincode"
              value={updateData.pincode}
              onChange={e => fieldChange(e, 'pincode')}
              placeholder="Enter your pincode"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="state"
              className="block text-sm font-medium text-gray-700"
            >
              State
            </label>
            <Select onValueChange={handleStateChange} value={selectedStateId}>
              <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-2 mt-1 rounded-md border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                <SelectValue placeholder="Choose your state" />
              </SelectTrigger>
              <SelectContent>
                {statesList?.map((state: State) => (
                  <SelectItem key={state.id} value={state.id.toString()}>
                    {state.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label
              htmlFor="district"
              className="block text-sm font-medium text-gray-700"
            >
              District
            </label>
            <Select
              onValueChange={handleDistrictChange}
              value={selectedDistrictId}
            >
              <SelectTrigger className="w-full text-xs sm:text-sm px-2 sm:px-4 py-2 mt-1 rounded-md border-[1px] border-gray-300 placeholder:text-[#595959] shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                <SelectValue placeholder="Choose your district" />
              </SelectTrigger>
              <SelectContent>
                {districts?.map((district: District) => (
                  <SelectItem key={district.id} value={district.id.toString()}>
                    {district.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div>
          <label
            htmlFor="address"
            className="block text-sm font-medium text-gray-700"
          >
            Address
          </label>
          <textarea
            id="address"
            placeholder="Enter your address"
            value={updateData.address}
            onChange={e => fieldChange(e, 'address')}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-xs sm:text-sm"
          />
        </div>
        <button
          type="submit"
          className="py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
