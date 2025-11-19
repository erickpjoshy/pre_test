'use client';
import { useState, useEffect, useCallback } from 'react';
import BreadCrumb from '@/components/shared/BreadCrumb';
import { Skeleton } from '@/components/ui/skeleton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { Checkbox } from '@/components/ui/checkbox';
import { FiPlus } from 'react-icons/fi';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import 'swiper/css';
import 'swiper/css/pagination';
import AddAddressModal from './AddAddressModal';
import {
  useAssaignAddress,
  useCheckoutDetail,
  usegetAddress,
  useaddCheckOut,
  useGetProfileDetails,
  useUpdateBookingStatus,
  usegetBillingAddress,
} from '@/services/api';
import CheckOutCoupon from './checkOutPayment/CheckOutCoupon';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { handlePay } from '@/components/payment/RazorPay';
import { useRouter } from 'next/navigation';

interface Address {
  id: string;
  address: string;
  state_name: string;
  district_name: string;
  country: string;
  pincode: string;
}

interface AssignData {
  address_id: string;
  billing_address_id: string;
  order_id: string;
}

export default function CheckOutPage({ checkoutId }: { checkoutId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: profileData } = useGetProfileDetails();
  const { data: checkoutDetail } = useCheckoutDetail(checkoutId ?? '');
  const { data: shippingAddressList } = usegetAddress();
  const { data: billingAddressList } = usegetBillingAddress();
  const [sameAsShippingAddress, setSameAsShippingAddress] = useState(true);
  const [deliveryType, setDeliveryType] = useState('online');
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState<'shipping' | 'billing'>(
    'shipping'
  );
  const { mutate: assaignAddress } = useAssaignAddress();
  const { mutate: addCheckOut, isPending: isPlacingOrder } = useaddCheckOut();
  const { mutate: updateBookingStatus, isPending: isUpdatingStatus } =
    useUpdateBookingStatus();
  const [modal2Open, setModal2Open] = useState(false);
  console.log(modal2Open);

  // State for form inputs
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [selectedShippingAddress, setSelectedShippingAddress] = useState('');
  const [selectedBillingAddress, setSelectedBillingAddress] = useState('');
  const [assignData, setAssignData] = useState<AssignData>({
    address_id: '',
    billing_address_id: '',
    order_id: checkoutId ?? '',
  });
  const isButtonLoading = isPlacingOrder || isUpdatingStatus;
  // Prefill profile data when available
  useEffect(() => {
    if (profileData) {
      setName(profileData.user.name);
      setPhone(profileData.user.phone_number);
      setEmail(profileData.user.email);
    }
  }, [profileData]);

  // Set initial shipping address only once when data is available
  useEffect(() => {
    if (shippingAddressList?.length && checkoutId) {
      const firstAddressId = shippingAddressList[0].id.toString();
      setSelectedShippingAddress(firstAddressId);
      setAssignData(prev => ({
        ...prev,
        address_id: firstAddressId,
        billing_address_id: sameAsShippingAddress
          ? firstAddressId
          : prev.billing_address_id,
        order_id: checkoutId,
      }));
    }
  }, [shippingAddressList, checkoutId, sameAsShippingAddress]);

  // Set initial billing address when not same as shipping
  useEffect(() => {
    if (
      !sameAsShippingAddress &&
      billingAddressList?.length &&
      checkoutId &&
      !selectedBillingAddress
    ) {
      const firstBillingAddressId = billingAddressList[0].id.toString();
      setSelectedBillingAddress(firstBillingAddressId);
      setAssignData(prev => ({
        ...prev,
        billing_address_id: firstBillingAddressId,
      }));
    } else if (sameAsShippingAddress && selectedShippingAddress) {
      setSelectedBillingAddress(selectedShippingAddress);
      setAssignData(prev => ({
        ...prev,
        billing_address_id: selectedShippingAddress,
      }));
    }
  }, [
    billingAddressList,
    sameAsShippingAddress,
    checkoutId,
    selectedShippingAddress,
  ]);

  // API call effect - runs only when assignData changes
  useEffect(() => {
    if (assignData.address_id && assignData.order_id) {
      assaignAddress(assignData, {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ['checkoutDetail'],
          });
        },
        onError: error => {
          console.error('Failed to assign address:', error);
        },
      });
    }
  }, [assignData]);

  const handleAssaignAddress = useCallback(
    (value: string, addressType: keyof AssignData) => {
      setAssignData(prev => {
        const newData = {
          ...prev,
          [addressType]: value,
          billing_address_id:
            addressType === 'address_id' && sameAsShippingAddress
              ? value
              : prev.billing_address_id,
        };
        return newData;
      });

      if (addressType === 'address_id') {
        setSelectedShippingAddress(value);
        if (sameAsShippingAddress) {
          setSelectedBillingAddress(value);
        }
      } else if (addressType === 'billing_address_id') {
        setSelectedBillingAddress(value);
      }
    },
    [sameAsShippingAddress]
  );

  const handleAssaignAddressSameAsShipping = useCallback(() => {
    setSelectedBillingAddress(selectedShippingAddress);
    setAssignData(prev => ({
      ...prev,
      billing_address_id: selectedShippingAddress,
    }));
  }, [selectedShippingAddress]);

  const handleClose = () => {
    setIsAddressModalOpen(false);
  };

  const showModalFun = (source: 'shipping' | 'billing') => {
    setModalSource(source);
    setIsAddressModalOpen(true);
  };

  const [validationErrors, setValidationErrors] = useState({
    name: '',
    shippingAddress: '',
    billingAddress: '',
    email: '',
    phone: '',
  });

  const validateFields = () => {
    let errors = { ...validationErrors };
    let isValid = true;
    let errorMessage = '';

    if (!name.trim()) {
      errors.name = 'Name is mandatory';
      isValid = false;
      errorMessage = 'Please fill in all mandatory fields.';
    } else {
      errors.name = '';
    }

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Valid email is mandatory';
      isValid = false;
      errorMessage = 'Please fill in all mandatory fields.';
    } else {
      errors.email = '';
    }

    if (!phone.trim() || phone.length < 10) {
      errors.phone = 'Phone number must be at least 10 digits';
      isValid = false;
      errorMessage = 'Please fill in all mandatory fields.';
    } else {
      errors.phone = '';
    }

    if (!selectedShippingAddress) {
      errors.shippingAddress = 'Shipping address is mandatory';
      isValid = false;
      errorMessage = 'Please fill in all mandatory fields.';
    } else {
      errors.shippingAddress = '';
    }

    if (!sameAsShippingAddress && !selectedBillingAddress) {
      errors.billingAddress = 'Billing address is mandatory';
      isValid = false;
      errorMessage = 'Please fill in all mandatory fields.';
    } else {
      errors.billingAddress = '';
    }

    setValidationErrors(errors);

    if (!isValid) {
      toast.error(errorMessage);
    }

    return isValid;
  };

  const handlePaymentSuccess = (razorpay_order_id: string) => {
    updateBookingStatus(razorpay_order_id, {
      onSuccess: () => {
        router.push('/order-success');
      },
      onError: error => {
        console.error('Error updating booking status:', error);
        toast.error('Failed to update booking status. Please try again.');
      },
    });
  };

  const handlePlaceOrder = () => {
    if (!checkoutId) {
      console.error('Checkout ID is undefined');
      return;
    }
    if (!validateFields()) {
      return;
    }

    const orderData = {
      purchase_order_id: checkoutId,
      email: email,
      phone_number: phone,
      order_type: deliveryType,
      name: name,
    };

    addCheckOut(orderData, {
      onSuccess: response => {
        const { total_amount, razorpay_order_id } = response;
        const userDetails = {
          name: name,
          phone: phone,
        };
        console.log(total_amount, 'total_amount');
        if (deliveryType === 'cod') {
          router.push('/order-success');
        } else if (deliveryType === 'online') {
          handlePay(
            total_amount,
            razorpay_order_id,
            setModal2Open,
            userDetails,
            handlePaymentSuccess
          );
        }
      },
      onError: (error: any) => {
        console.error('Error placing order:', error);
        toast.error(
          error?.response?.data?.error ||
            'An unexpected error occurred while placing the order.'
        );
      },
    });
  };

  const reloadBillingAddress = () => {
    queryClient.invalidateQueries({ queryKey: ['userBillingAddressList'] });
  };

  return (
    <div>
      <style>{`
        .dropdown-trigger:focus {
          outline: none;
          box-shadow: none;
        }
      `}</style>

      <AddAddressModal
        isAddressModalOpen={isAddressModalOpen}
        handleClose={handleClose}
        queryKey={
          modalSource === 'shipping'
            ? 'userAddressList'
            : 'userBillingAddressList'
        }
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-2xl sm:text-4xl font-medium sm:mb-4 sm:mt-4">
          Checkout
        </p>
        <BreadCrumb
          path={[
            { name: 'Home', path: '/' },
            { name: 'Cart', path: '/cart' },
            { name: 'Checkout', path: '/checkout' },
          ]}
        />
        <div className="border-b-[1px] py-2 mt-4"></div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-8">
            <p className="text-2xl font-bold mb-6">Shipping Address</p>

            <form
              className="space-y-4 p-6 rounded-2xl"
              style={{
                boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)',
              }}
            >
              <div>
                <label className="block text-sm font-semibold">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="text-sm mt-1 block w-full px-3 py-3 border border-[#e5e5e5] rounded-md  focus:outline-none focus:ring-primary focus:border-primary"
                  value={name}
                  onChange={e => {
                    setName(e.target.value);
                    if (e.target.value.trim()) {
                      setValidationErrors(prev => ({ ...prev, name: '' }));
                    }
                  }}
                />
                {validationErrors.name && (
                  <p className="text-red-500 text-sm">
                    {validationErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm  font-semibold">Phone</label>
                <input
                  type="text"
                  placeholder="Enter your phone"
                  className="text-sm mt-1 block w-full px-3 py-3 border border-[#e5e5e5] rounded-md focus:outline-none focus:ring-primary focus:border-primary"
                  value={phone}
                  onChange={e => {
                    const inputValue = e.target.value;
                    if (inputValue.length <= 10) {
                      setPhone(inputValue);
                      if (inputValue.trim().length >= 10) {
                        setValidationErrors(prev => ({ ...prev, phone: '' }));
                      }
                    }
                  }}
                  maxLength={10}
                />
                {validationErrors.phone && (
                  <p className="text-red-500 text-sm">
                    {validationErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold">Mail</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="text-sm mt-1 block w-full px-3 py-3 border border-[#e5e5e5] rounded-md  focus:outline-none focus:ring-primary focus:border-primary"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    if (
                      e.target.value.trim() &&
                      /\S+@\S+\.\S+/.test(e.target.value)
                    ) {
                      setValidationErrors(prev => ({ ...prev, email: '' }));
                    }
                  }}
                />
                {validationErrors.email && (
                  <p className="text-red-500 text-sm">
                    {validationErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold">Address</label>
                {!shippingAddressList ? (
                  <div className="rounded-md py-3 mt-1 border border-[#e5e5e5] px-3 text-sm">
                    Loading addresses...
                  </div>
                ) : (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger className="dropdown-trigger flex h-10 w-full items-center justify-between border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 rounded-md mt-1 text-left">
                      {selectedShippingAddress
                        ? shippingAddressList.find(
                            (addr: Address) =>
                              addr.id.toString() === selectedShippingAddress
                          )
                          ? `${
                              shippingAddressList.find(
                                (addr: Address) =>
                                  addr.id.toString() === selectedShippingAddress
                              )?.address
                            }, ${
                              shippingAddressList.find(
                                (addr: Address) =>
                                  addr.id.toString() === selectedShippingAddress
                              )?.district_name
                            }, ${
                              shippingAddressList.find(
                                (addr: Address) =>
                                  addr.id.toString() === selectedShippingAddress
                              )?.state_name
                            }, ${
                              shippingAddressList.find(
                                (addr: Address) =>
                                  addr.id.toString() === selectedShippingAddress
                              )?.country
                            }, ${
                              shippingAddressList.find(
                                (addr: Address) =>
                                  addr.id.toString() === selectedShippingAddress
                              )?.pincode
                            }`
                          : 'Select your address'
                        : 'Select your address'}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-[var(--radix-dropdown-menu-content-available-height)]">
                      {shippingAddressList?.length <= 0 ? (
                        <div className="ms-2 text-sm py-3">
                          No address found
                        </div>
                      ) : (
                        shippingAddressList.map((address: Address) => (
                          <DropdownMenuItem
                            key={address.id}
                            className="cursor-pointer"
                            onClick={() => {
                              handleAssaignAddress(
                                address.id.toString(),
                                'address_id'
                              );
                              setValidationErrors(prev => ({
                                ...prev,
                                shippingAddress: '',
                              }));
                            }}
                          >
                            {`${address.address}, ${address.district_name}, ${address.state_name}, ${address.country}, ${address.pincode}`}
                          </DropdownMenuItem>
                        ))
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
                {validationErrors.shippingAddress && (
                  <p className="text-red-500 text-sm">
                    {validationErrors.shippingAddress}
                  </p>
                )}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => showModalFun('shipping')}
                  type="button"
                  className="text-white bg-primary hover:bg-primary/90 rounded-xl py-2 px-4 flex gap-2 items-center "
                >
                  <FiPlus />
                  Add New Address
                </button>
              </div>
            </form>
            <div>
              <p className="text-xl font-bold mt-8 mb-4">Billing Address</p>
              <div
                className="p-6 rounded-2xl space-y-4"
                style={{
                  boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)',
                }}
              >
                <div className="flex items-center border-[1px] border-[#e5e5e5] py-3 px-4 rounded-md">
                  <Checkbox
                    id="sameAsShipping"
                    checked={sameAsShippingAddress}
                    onCheckedChange={value => {
                      if (typeof value === 'boolean') {
                        setSameAsShippingAddress(value);
                        if (value) {
                          handleAssaignAddressSameAsShipping();
                        } else {
                          reloadBillingAddress();
                        }
                      }
                    }}
                  />

                  <label
                    htmlFor="sameAsShipping"
                    className="text-base font-semibold ml-2"
                  >
                    Same as shipping address
                  </label>
                </div>
                {!sameAsShippingAddress && (
                  <div>
                    <div>
                      <label className="block text-sm font-semibold">
                        Address
                      </label>
                      <DropdownMenu modal={false}>
                        <DropdownMenuTrigger className="dropdown-trigger flex h-10 w-full items-center justify-between border border-input bg-background px-3 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-0 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 rounded-md py-3 mt-1 text-left">
                          {selectedBillingAddress &&
                          billingAddressList?.find(
                            (addr: Address) =>
                              addr.id.toString() === selectedBillingAddress
                          )
                            ? `${
                                billingAddressList.find(
                                  (addr: Address) =>
                                    addr.id.toString() ===
                                    selectedBillingAddress
                                )?.address
                              }, ${
                                billingAddressList.find(
                                  (addr: Address) =>
                                    addr.id.toString() ===
                                    selectedBillingAddress
                                )?.district_name
                              }, ${
                                billingAddressList.find(
                                  (addr: Address) =>
                                    addr.id.toString() ===
                                    selectedBillingAddress
                                )?.state_name
                              }, ${
                                billingAddressList.find(
                                  (addr: Address) =>
                                    addr.id.toString() ===
                                    selectedBillingAddress
                                )?.country
                              }, ${
                                billingAddressList.find(
                                  (addr: Address) =>
                                    addr.id.toString() ===
                                    selectedBillingAddress
                                )?.pincode
                              }`
                            : 'Select your address'}
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-[var(--radix-dropdown-menu-content-available-height)]">
                          {billingAddressList?.length <= 0 ? (
                            <div className="ms-2 text-sm py-3">
                              No address found
                            </div>
                          ) : (
                            billingAddressList?.map((address: Address) => (
                              <DropdownMenuItem
                                key={address.id}
                                className="cursor-pointer"
                                onClick={() => {
                                  handleAssaignAddress(
                                    address.id.toString(),
                                    'billing_address_id'
                                  );
                                  setValidationErrors(prev => ({
                                    ...prev,
                                    billingAddress: '',
                                  }));
                                }}
                              >
                                {`${address.address}, ${address.district_name}, ${address.state_name}, ${address.country}, ${address.pincode}`}
                              </DropdownMenuItem>
                            ))
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                      {validationErrors.billingAddress && (
                        <p className="text-red-500 text-sm">
                          {validationErrors.billingAddress}
                        </p>
                      )}
                    </div>
                    <div className="flex justify-end mt-4">
                      <button
                        type="button"
                        onClick={() => showModalFun('billing')}
                        className="text-white bg-primary hover:bg-primary/90 rounded-xl py-2 px-4 flex gap-2 items-center "
                      >
                        <FiPlus />
                        Add New Address
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div>
              <p className="text-xl font-bold mt-8 mb-4">Payment</p>
              <div
                className="p-6 rounded-2xl "
                style={{
                  boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)',
                }}
              >
                <RadioGroup
                  defaultValue="online"
                  className="flex flex-col sm:flex-row w-full gap-4"
                  onValueChange={value => setDeliveryType(value)}
                >
                  <div className="border-[1px] border-[#e5e5e5] py-3 px-4 rounded-lg w-full sm:w-1/2 flex items-center gap-2">
                    <RadioGroupItem
                      value="online"
                      id="online"
                      className="border-[#e5e5e5] shadow-none"
                    />
                    <label htmlFor="online" className="text-sm text-gray-700">
                      Pay Online
                    </label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-4">
            <div
              className=" p-6 rounded-xl"
              style={{
                boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)',
              }}
            >
              <p className="text-lg font-bold ">PRODUCT DETAILS</p>
              <div className="border-b-[1px] py-2"></div>
              <div className="space-y-4 mt-4 max-h-60 overflow-y-scroll pt-3">
                {!checkoutDetail
                  ? // Skeleton loading for product details
                    Array.from({ length: 3 }).map((_, index) => (
                      <div className="flex gap-4" key={index}>
                        <div className="relative">
                          <Skeleton className="h-16 w-16 bg-gray-200 rounded-lg" />
                          <Skeleton className="absolute -top-2 -end-2 w-5 h-5 rounded-full" />
                        </div>
                        <div className="flex flex-col gap-1 flex-1">
                          <Skeleton className="h-4 w-[120px]" />
                          <Skeleton className="h-4 w-[60px]" />
                        </div>
                      </div>
                    ))
                  : checkoutDetail?.purchase_order?.order_details?.map(
                      (item: any) => (
                        <div className="flex gap-4" key={item.id}>
                          <div className="relative">
                            <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden">
                              <img
                                src={item?.product_image}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="absolute -top-2 -end-2 bg-primary text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px]">
                              {item?.quantity}
                            </div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <p className="text-sm font-semibold line-clamp-2 text-ellipsis">
                              {item?.product_name}
                            </p>
                            <p className="text-sm text-primary font-semibold">
                              ₹{item?.price}
                            </p>
                          </div>
                        </div>
                      )
                    )}
              </div>
            </div>
            <div
              className="mt-6 p-6 rounded-xl"
              style={{
                boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)',
              }}
            >
              <p className="text-lg font-bold ">PRICE DETAILS</p>
              <div className="border-b-[1px] py-2"></div>
              <div className="space-y-4 mt-4">
                {!checkoutDetail ? (
                  // Skeleton loading for price details
                  <>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-[50px]" />
                      <Skeleton className="h-4 w-[60px]" />
                    </div>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-[60px]" />
                      <Skeleton className="h-4 w-[60px]" />
                    </div>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-[100px]" />
                      <Skeleton className="h-4 w-[60px]" />
                    </div>
                    <div className="border-b-[1px] py-2 border-dashed"></div>
                    <div className="flex justify-between font-bold">
                      <Skeleton className="h-4 w-[80px]" />
                      <Skeleton className="h-4 w-[80px]" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span>Price</span>
                      <span>₹{checkoutDetail?.purchase_order?.sub_total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Discount</span>
                      <span className="text-green-500">
                        -₹{checkoutDetail?.purchase_order?.discount_amount}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Charges</span>
                      <span>
                        ₹{checkoutDetail?.purchase_order?.delivery_charge}
                      </span>
                    </div>
                    <div className="border-b-[1px] py-2 border-dashed"></div>
                    <div className="flex justify-between font-bold">
                      <span>Total Amount</span>
                      <span>
                        ₹{checkoutDetail?.purchase_order?.total_amount}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
            {checkoutDetail?.valid_coupons && (
              <CheckOutCoupon
                couponList={checkoutDetail?.valid_coupons}
                checkoutId={checkoutId ?? ''}
              />
            )}

            <p className="text-[0.780rem] text-gray-500 mt-4 leading-5">
              Your info will be saved to a Shop account. By continuing, you
              agree to Shops{' '}
              <span className="underline">Terms of Service </span> and
              acknowledge the <span className="underline">Privacy Policy.</span>
            </p>
            <button
              className="w-full bg-primary text-white py-2 px-4 rounded-xl mt-6 hover:bg-primary/90"
              onClick={handlePlaceOrder}
              disabled={isButtonLoading}
            >
              {isButtonLoading ? (
                <>
                  {/* <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> */}
                  Processing...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </div>
        </div>
        <div className="border-b-[1px] py-2 mt-4"></div>
      </div>
    </div>
  );
}
