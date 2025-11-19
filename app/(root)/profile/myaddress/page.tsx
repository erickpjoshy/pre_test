'use client';
import { FaPlus } from 'react-icons/fa6';
import { FaRegTrashAlt } from 'react-icons/fa';
import { MdOutlineEdit } from 'react-icons/md';
import { usegetAddress, useRemoveAddress } from '@/services/api';
import { useState } from 'react';

import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import AddProfileAddress from './AddProfileAddress';

const MyAddress = () => {
  const queryClient = useQueryClient();
  const { data: addressList } = usegetAddress();
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any>(null);
  //   const [selectedAddressIdForDelete, setSelectedAddressIdForDelete] = useState<number | null>(null);
  const { mutate: removeAddress } = useRemoveAddress();
  const handleOpenAddModal = () => {
    setEditingAddress(null);
    setIsAddressModalOpen(true);
  };

  const handleOpenEditModal = (address: any) => {
    setEditingAddress(address);
    setIsAddressModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddressModalOpen(false);
    setEditingAddress(null);
  };

  const handleRemoveAddress = (addressId: number) => {
    // setSelectedAddressIdForDelete(addressid);
    removeAddress(addressId, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['userAddressList'],
        });
        toast.success('Address Removed');
      },
      onError: (error: any) => {
        console.error('Error Adding Address', error);
      },
    });
  };
  return (
    <div className="p-4">
      <div className="flex justify-between mb-8">
        <p className="text-xl sm:text-2xl font-semibold ">Address</p>
        <button
          onClick={handleOpenAddModal}
          className={`rounded-2xl flex text-white items-center justify-center gap-2 cursor-pointer py-2 px-4 bg-primary hover:bg-primary/90`}
        >
          <FaPlus /> <p>Add New</p>
        </button>
      </div>
      <div className="flex gap-4 flex-col max-h-[740px] overflow-y-auto">
        {addressList?.length <= 0 ? (
          <p className="text-center mt-4">No address found</p>
        ) : (
          addressList?.map((address: any, index: number) => (
            <div className="addreescard" key={index}>
              <div className="p-4 bg-primary text-white flex items-center justify-between rounded-t-xl ">
                <p>Address {index + 1}</p>
                <div className="flex gap-4 items-center">
                  <FaRegTrashAlt
                    className="cursor-pointer"
                    onClick={() => {
                      handleRemoveAddress(address?.id);
                    }}
                  />
                  <MdOutlineEdit
                    className="text-lg cursor-pointer"
                    onClick={() => handleOpenEditModal(address)}
                  />
                </div>
              </div>
              <div className="p-4 border-x border-b rounded-b-xl ">
                <div className="flex gap-3 flex-col">
                  <div className="flex gap-1 flex-col">
                    <p className="text-[#777] text-[10px] sm:text-xs">
                      Address
                    </p>
                    <p>{address?.address}</p>
                  </div>
                  <div className="flex gap-1 flex-col">
                    <p className="text-[#777] text-[10px] sm:text-xs">
                      Country
                    </p>
                    <p>{address?.country}</p>
                  </div>
                  <div className="flex gap-1 flex-col">
                    <p className="text-[#777] text-[10px] sm:text-xs">State</p>
                    <p>{address?.state_name}</p>
                  </div>
                  <div className="flex gap-1 flex-col">
                    <p className="text-[#777] text-[10px] sm:text-xs">City</p>
                    <p>{address?.district_name}</p>
                  </div>
                  <div className="flex gap-1 flex-col">
                    <p className="text-[#777] text-[10px] sm:text-xs">
                      Pin Code
                    </p>
                    <p>{address?.pincode}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <AddProfileAddress
        isAddressModalOpen={isAddressModalOpen}
        handleClose={handleCloseModal}
        editingAddress={editingAddress}
      />
    </div>
  );
};

export default MyAddress;
