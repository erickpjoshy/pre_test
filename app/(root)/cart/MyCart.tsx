"use client";
import { useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdOutlineTranslate } from "react-icons/md";
import { FiPlus, FiMinus } from "react-icons/fi";
import {
  useCartAddRemove,
  useCartDetail,
  useCartItemDelete,
  useCheckoutCreate,
} from "@/services/api";
import { useQueryClient } from "@tanstack/react-query";
import { LoadingOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface CartItem {
  id: number;
  product_image: string;
  product_name: string;
  main_category_name: string;
  language: string;
  price: number;
  mrp: number;
  quantity: number;
  slug: string;
  out_of_stock: boolean;
}

interface CartDetails {
  cart_items: CartItem[];
  sub_total: number;
  discount_amount: number;
  amount_payable: number;
}

export default function MyCart() {
  const router = useRouter();
  const { data } = useCartDetail();
  const cartDetails = data as CartDetails | undefined;
  const [cartItemId, setCartItemId] = useState<number>(0);
  const [action, setAction] = useState<string>("");
  const queryClient = useQueryClient();

  const { mutate: cartItemDelete } = useCartItemDelete(cartItemId);
  const { mutate: cartAddRemove } = useCartAddRemove(cartItemId, action);
  const { mutate: checkoutCreate } = useCheckoutCreate();

  const handleCartItemDelete = (cart_item_id: number) => {
    setCartItemId(cart_item_id);
    cartItemDelete(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["cartDetail"] });
        queryClient.invalidateQueries({ queryKey: ["cartCount"] });
      },
      onError: (error: any) => {
        console.error("Error deleting cart item", error);
      },
    });
  };

  const handleCartAddRemove = (cart_item_id: number, action: string) => {
    setCartItemId(cart_item_id);
    setAction(action);
    cartAddRemove(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["cartDetail"] });
        queryClient.invalidateQueries({ queryKey: ["cartCount"] });
      },
      onError: (error: any) => {
        if (
          error.response &&
          error.response.data &&
          error.response.data.error
        ) {
          toast.error(error.response.data.error); // Show the specific error message
        } else {
          toast.error("An error occurred while modifying the cart."); // Fallback error message
        }
      },
    });
  };
  const [checkoutLoading, setCheckOutLoading] = useState(false);
  const handleCheckoutFunc = () => {
    setCheckOutLoading(true);
    checkoutCreate(undefined, {
      onSuccess: (checkoutId) => {
        router.push(`/checkout/${checkoutId}`);
        setCheckOutLoading(false);
      },
      onError: (error: any) => {
        console.error("Error creating checkout", error);
        if (error?.response?.data?.error) {
          toast.error(error?.response?.data.error);
        } else {
          toast.error("An unexpected error occurred while checking out.");
        }
        setCheckOutLoading(false);
      },
    });
  };

  return (
    <div className="container mx-auto">
      <p className="text-2xl sm:text-4xl font-medium sm:mb-4 sm:mt-4">
        Your Cart
      </p>
      <div className="border-b-[1px] py-2"></div>
      {cartDetails?.cart_items && cartDetails.cart_items.length <= 0 ? (
        <div
          className=" bg-white px-4 rounded-lg my-10 h-[62dvh] flex items-center justify-center"
          style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
        >
          <div className="flex flex-col gap-2 items-center">
            <div className="w-32 h-40 sm:h-60 sm:w-80">
              <img
                className="w-full h-full object-contain"
                src="/assets/nodata/no-data-1.webp"
                alt="Empty Cart"
              />
            </div>
            <div className="font-semibold text-xl sm:text-2xl">
              No items added on cart!
            </div>
            <p className="font-light text-sm sm:text-base">
              add items on cart to continue buying.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-6 my-10">
          {/* Cart Items */}
          <div
            className={`col-span-12 md:col-span-8 bg-white px-4 rounded-lg `}
            style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
          >
            {cartDetails?.cart_items?.map((item, index) => (
              <div
                key={item.id}
                className={`grid grid-cols-8 py-4 gap-4 ${
                  cartDetails?.cart_items?.length === index + 1
                    ? "border-b-0"
                    : "border-b-[1px]"
                }
                `}
              >
                <div
                  className={`relative overflow-hidden cursor-pointer rounded-xl col-span-3 md:col-span-2 lg:col-span-1 h-[6rem] sm:h-full ${
                    item?.out_of_stock ? "opacity-50" : ""
                  }`}
                  onClick={() => {
                    router.push(`/productdetail/${item?.slug}`);
                  }}
                >
                  <img
                    className="overflow-hidden w-full h-full object-contain"
                    src={item?.product_image}
                    alt={item.product_name}
                  />
                  {item?.out_of_stock && (
                    <div className="absolute top-0 left-0 bg-[#FFE0E0] text-red-500 text-[10px] px-2 py-[2px] rounded-br-lg">
                      Out of stock
                    </div>
                  )}
                </div>
                <div
                  className={`col-span-5 md:col-span-4 lg:col-span-6 flex flex-col gap-3`}
                >
                  <p
                    className={`text-sm md:text-base font-semibold line-clamp-2 text-ellipsis cursor-pointer ${
                      item?.out_of_stock ? "opacity-50" : ""
                    }`}
                    onClick={() => {
                      router.push(`/productdetail/${item?.slug}`);
                    }}
                  >
                    {item.product_name}
                  </p>
                  <div
                    className={`flex gap-2 text-gray-600 flex-wrap ${
                      item?.out_of_stock ? "opacity-50" : ""
                    }`}
                  >
                    <div
                      className={`rounded-full px-2 py-1 bg-[#EFEFF2] text-[10px] sm:text-xs font-normal`}
                    >
                      {item.main_category_name}
                    </div>
                    <div className="rounded-full px-2 py-1 text-[#99005E] bg-[#99005e1a] text-[10px] sm:text-xs font-normal flex gap-2 items-center">
                      <MdOutlineTranslate />
                      {item?.language}
                    </div>
                  </div>
                  <div
                    className={`border-[1px] border-[#D9D9D9] rounded-full p-1 w-fit flex gap-1 select-none ${
                      item?.out_of_stock ? "opacity-50" : ""
                    }`}
                  >
                    <div
                      className="w-6 sm:w-8 h-6 sm:h-8 bg-primary text-white flex items-center justify-center rounded-full cursor-pointer"
                      onClick={() => handleCartAddRemove(item?.id, "minus")}
                    >
                      <FiMinus />
                    </div>
                    <div className="w-6 sm:w-8 border-none flex justify-center items-center tex-sm">
                      {item?.quantity}
                    </div>
                    <div
                      className="w-6 sm:w-8 h-6 sm:h-8 bg-primary text-white flex items-center justify-center rounded-full cursor-pointer"
                      onClick={() => handleCartAddRemove(item?.id, "add")}
                    >
                      <FiPlus />
                    </div>
                  </div>
                  <div className="flex justify-between sm:hidden">
                    <div
                      className={`flex gap-2 items-center ${
                        item?.out_of_stock ? "opacity-50" : ""
                      }`}
                    >
                      <p className="text-sm text-primary font-bold">
                        ₹{item?.price}
                      </p>
                      {item?.mrp !== item?.price && (
                        <p className="text-gray-400 line-through text-xs">
                          ₹{item?.mrp}
                        </p>
                      )}
                    </div>
                    <button
                      className="text-primary"
                      onClick={() => handleCartItemDelete(item?.id)}
                    >
                      <FaRegTrashAlt size={14} />
                    </button>
                  </div>
                </div>
                <div className="hidden sm:flex col-span-2 lg:col-span-1 flex-col justify-between items-end h-full">
                  <div
                    className={`flex gap-2 items-center ${
                      item?.out_of_stock ? "opacity-50" : ""
                    }`}
                  >
                    <p className="text-lg text-primary font-bold">
                      ₹{item.price}
                    </p>
                    {item?.mrp !== item?.price && (
                      <p className="text-gray-400 line-through text-sm">
                        ₹{item?.mrp}
                      </p>
                    )}
                  </div>
                  <button
                    className="text-primary"
                    onClick={() => handleCartItemDelete(item?.id)}
                  >
                    <FaRegTrashAlt size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Price Details */}
          <div
            className="col-span-12 md:col-span-4 w-full bg-white p-4 rounded-lg h-fit"
            style={{ boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)" }}
          >
            <p className="text-base font-semibold mb-4">PRICE DETAILS</p>
            <div className="border-b-[1px]"></div>
            <div className="space-y-2 text-gray-700">
              <div className="my-8 space-y-2">
                <div className="flex justify-between text-base">
                  <span>Price</span>
                  <span>₹{cartDetails?.sub_total}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>Discount</span>
                  <span className="text-green-500">
                    -₹{cartDetails?.discount_amount}
                  </span>
                </div>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-semibold">
                <span>Total Amount</span>
                <span>₹{cartDetails?.amount_payable}</span>
              </div>
            </div>
            <button
              className="mt-6 mb-2 w-full bg-primary text-white py-2 rounded-xl"
              onClick={handleCheckoutFunc}
              disabled={checkoutLoading}
            >
              {checkoutLoading && (
                <Spin
                  indicator={<LoadingOutlined spin />}
                  size="small"
                  className="text-white mr-2"
                />
              )}
              Proceed To Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
