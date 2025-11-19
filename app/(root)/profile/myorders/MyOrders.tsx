"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LuDownload } from "react-icons/lu";
import MyOrderStepper from "./MyOrderStepper";
import StarRating from "@/components/shared/StarRating";
import MyOrderRating from "./MyOrderRating";
import { useMyOrders } from "@/services/api";

export default function MyOrders() {
  const [isProductRatingModalOpen, setIsProductRatingModalOpen] =
    useState(false);
  const handleClose = () => {
    setIsProductRatingModalOpen(false);
  };
  const { data: MyordersList } = useMyOrders();

  const [ratingdeatils, setRatingdeatils] = useState({
    product_name: "",
    product_image: "",
    id: "",
    quantity: "",
    rating: 0,
    comment: "",
  });
  return (
    <div>
      <MyOrderRating
        isProductRatingModalOpen={isProductRatingModalOpen}
        ratingdeatils={ratingdeatils}
        handleClose={handleClose}
      />
      <div className="p-2 sm:p-4">
        <p className="text-xl sm:text-2xl font-semibold mb-4">My Orders</p>
        <Accordion
          type="single"
          collapsible
          className="w-full flex flex-col gap-4"
        >
          {MyordersList?.length <= 0 ? (
            <div className="text-center py-10 text-gray-500 my-20 md:my-20 flex flex-col items-center gap-6">
              <div className="w-56 md:w-64">
                <img
                  src="/assets/nodata/no-data-1.webp"
                  alt="No Data"
                  className="w-full h-full"
                />
              </div>
              No orders found.
            </div>
          ) : (
            MyordersList?.map((item: any, index: number) => (
              <AccordionItem
                key={item?.id}
                value={`item-${index + 1}`}
                className="border-none shadow-lg rounded-xl px-4"
                style={{
                  boxShadow: "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
                }}
              >
                <AccordionTrigger>
                  <div className="flex items-center justify-between w-full pr-4 flex-wrap gap-4">
                    <div className="flex gap-4 text-xs sm:text-sm">
                      <div>ID : {item?.id}</div>
                      <div>Date : {item?.created_date}</div>
                    </div>
                    <div className="flex gap-4 items-center text-xs sm:text-sm flex-wrap">
                      {item?.order_status === "In Transit" ||
                      item?.order_status === "Order Confirmed" ||
                      item?.order_status === "Order Placed" ? (
                        <a href={item?.invoice_url} target="_blank">
                          <div className="border-[1px] border-[#0d545233] text-[#05807B] flex items-center justify-center gap-2 w-fit px-4 py-1 rounded-full bg-opal cursor-pointer">
                            Estimated Delivery With In 2-3 Days
                          </div>
                        </a>
                      ) : (
                        ""
                      )}
                      <div
                        className={`rounded-full px-4 py-2    h-fit ${
                          item?.order_status === "Delivered"
                            ? "bg-[#0080001f] text-[#008000]"
                            : item?.order_status === "In Transit"
                            ? "bg-[#DCE7FB] text-[#2466E5]"
                            : item?.order_status === "Order Confirmed"
                            ? "bg-[#f57b0a1f] text-[#F57B0A]"
                            : item?.order_status === "Cancelled"
                            ? "bg-[#ff00001f] text-[#FF0000]"
                            : item?.order_status === "Order Placed"
                            ? "bg-[#f4e2fc8c] text-[#9f25cd]"
                            : "bg-[#0000001f] text-black/90"
                        }`}
                      >
                        {item?.order_status}
                      </div>
                      {item?.order_status === "Delivered" &&
                        item?.invoice_url && (
                          <a href={item?.invoice_url} target="_blank">
                            <div className="border border-primary text-primary flex items-center justify-center gap-2 w-fit px-4 py-1 rounded-lg cursor-pointer">
                              <p className="text-sm">Invoice</p>
                              <LuDownload />
                            </div>
                          </a>
                        )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="">
                    <div className="border-b-[1px] mb-10"></div>

                    <MyOrderStepper orderStatus={item?.order_status} />
                    {/* <div className="border-b-[1px] py-3"></div> */}

                    <div className="grid grid-cols-12 gap-4 my-10 sm:px-4">
                      {/* Cart Items */}
                      <div className="col-span-12 md:col-span-7">
                        <div
                          className=" bg-white px-4 rounded-lg"
                          style={{
                            boxShadow:
                              "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
                          }}
                        >
                          <p className="text-sm sm:text-base font-semibold  pt-3 sm:pt-4">
                            ORDER ITEMS
                          </p>
                          <div className="border-b-[1px] py-1 sm:py-2"></div>

                          {item?.order_details?.map(
                            (product: any, index: number) => (
                              <div key={index}>
                                {product?.type_of_product === "e-product" ? (
                                  <p className="text-sm mt-4 font-medium">
                                    eBook
                                  </p>
                                ) : (
                                  <p className="text-sm mt-4 font-medium">
                                    Product
                                  </p>
                                )}

                                <div
                                  className={`grid grid-cols-8 py-4  gap-4 ${
                                    item?.order_details?.length === index + 1
                                      ? "border-b-[0px]"
                                      : "border-b-[1px]"
                                  }  `}
                                >
                                  <div className=" overflow-hidden cursor-pointer rounded-md col-span-3 md:col-span-2 lg:col-span-1 h-[4rem] w-[4rem]">
                                    <img
                                      className="overflow-hidden w-full h-full object-contain"
                                      src={product?.product_image}
                                    />
                                  </div>
                                  <div className="col-span-5 md:col-span-4 lg:col-span-6 flex flex-col gap-1 ml-4">
                                    <p className="text-sm font-medium line-clamp-2 text-ellipsis max-w-[14rem]">
                                      {product?.product_name}
                                    </p>
                                    <div className="flex gap-1 items-center">
                                      <p className="text-primary font-semibold text-sm">
                                        ₹{product?.price}
                                      </p>
                                      {product?.mrp !== product?.sale_price && (
                                        <p className="text-xs text-[#00000066] line-through">
                                          ₹{product?.mrp}
                                        </p>
                                      )}
                                    </div>
                                    <div className="flex gap-2  text-gray-600 flex-wrap items-center">
                                      <p>Quantity:</p>
                                      <p className="text-black">
                                        {product?.quantity} Nos
                                      </p>
                                    </div>
                                    {item?.order_status === "Delivered" && (
                                      <div className="flex gap-2  text-gray-600 flex-wrap items-center">
                                        <p>Rate Product:</p>
                                        <StarRating
                                          value={product?.review?.rating}
                                          onClick={() => {
                                            setIsProductRatingModalOpen(true);
                                            setRatingdeatils({
                                              ...ratingdeatils,
                                              product_name:
                                                product?.product_name,
                                              product_image:
                                                product?.product_image,
                                              id: product?.id,
                                              quantity: product?.quantity,
                                              rating: product?.review?.rating,
                                              comment: product?.review?.comment,
                                            });
                                          }}
                                        />
                                      </div>
                                    )}

                                    {product?.type_of_product ===
                                      "e-product" && (
                                      <button
                                        className="bg-primary text-white flex items-center justify-center gap-2 w-fit px-4 py-1 rounded-lg"
                                        onClick={() => {
                                          // Create an XMLHttpRequest
                                          const xhr = new XMLHttpRequest();
                                          xhr.open(
                                            "GET",
                                            product?.e_file,
                                            true
                                          );
                                          xhr.responseType = "blob";

                                          xhr.onload = function () {
                                            if (this.status === 200) {
                                              // Create blob and download
                                              const blob = new Blob([
                                                this.response,
                                              ]);
                                              const url =
                                                window.URL.createObjectURL(
                                                  blob
                                                );
                                              const filename = `${
                                                product?.product_name
                                              }.${product?.e_file
                                                .split(".")
                                                .pop()}`;

                                              // Create temporary link for download
                                              const a =
                                                document.createElement("a");
                                              a.style.display = "none";
                                              a.href = url;
                                              a.download = filename;
                                              document.body.appendChild(a);

                                              // Trigger download
                                              a.click();

                                              // Clean up
                                              window.URL.revokeObjectURL(url);
                                              document.body.removeChild(a);
                                            }
                                          };

                                          xhr.send();
                                        }}
                                      >
                                        <p className="text-sm">Download</p>
                                        <LuDownload />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          )}

                          {/* <div>
                          <p className="text-sm mt-4 font-medium">Products</p>
                          {[...Array(3)].map((_: any, index: number) => (
                            <div
                              key={index}
                              className="grid grid-cols-8 py-4  gap-4 border-b-[1px] last:border-b-0"
                            >
                              <div className=" overflow-hidden cursor-pointer rounded-md col-span-3 md:col-span-2 lg:col-span-1 h-[4rem] w-[4rem]">
                                <img
                                  className="overflow-hidden w-full h-full object-cover"
                                  src="/static/home/prd2.webp"
                                />
                              </div>
                              <div className="col-span-5 md:col-span-4 lg:col-span-6 flex flex-col gap-1 ml-4">
                                <p className="text-sm font-medium line-clamp-2 text-ellipsis max-w-[14rem]">
                                  10th level priliminary rank file 2024 January
                                  Edition
                                </p>
                                <div className="flex gap-2  text-gray-600 flex-wrap items-center">
                                  <p>Quantity:</p>
                                  <p className="text-black">2 Nos</p>
                                </div>
                                <div className="flex gap-2  text-gray-600 flex-wrap items-center">
                                  <p>Rate Product:</p>
                                  <StarRating
                                    value={4}
                                    onClick={() => {
                                      setIsProductRatingModalOpen(true);
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div> */}
                        </div>
                        <div className="flex flex-col gap-4 mt-5">
                          <div className="flex flex-col gap-2">
                            <p className="text-sm font-semibold">
                              Delivery Address
                            </p>
                            <p className="text-sm">
                              {item?.address},{item?.district}, pin:
                              {item?.pincode},{item?.state},{item?.country}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <p className="text-sm font-semibold">
                              Billing Address
                            </p>
                            <p className="text-sm">
                              {item?.billing_address},{item?.billing_district},
                              pin:{item?.billing_pincode},{item?.billing_state},
                              {item?.billing_country}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Price Details */}
                      <div
                        className="col-span-12 md:col-span-5 w-full bg-white p-4 rounded-lg h-fit"
                        style={{
                          boxShadow:
                            "0px 4px 25px 0px rgba(116, 116, 116, 0.10)",
                        }}
                      >
                        <p className="text-base font-semibold mb-4">
                          PRICE DETAILS
                        </p>
                        <div className="border-b-[1px]"></div>
                        <div className="space-y-2 text-gray-700 ">
                          <div className="my-8 space-y-2">
                            <div className="flex justify-between text-base">
                              <span>Price</span>
                              <span>₹{item?.sub_total}</span>
                            </div>
                            <div className="flex justify-between text-base">
                              <span>Discount</span>
                              <span className=" text-green-500 ">
                                -₹{item?.discount_amount}
                              </span>
                            </div>
                            <div className="flex justify-between text-base">
                              <span>Delivery Charge</span>
                              <span>₹{item?.delivery_charge}</span>
                            </div>
                          </div>
                          <hr />
                          <div className="flex justify-between text-lg font-semibold">
                            <span>Total Amount</span>
                            <span>₹{item?.total_amount}</span>
                          </div>
                        </div>
                        <p className="mt-6">Payment Method</p>
                        <button className="mt-2 mb-2 w-fit bg-[#004ba91a] text-[#004BA9] py-2 rounded-lg border-[1px] border-[#004ba91a] px-6">
                          {item?.order_type}
                        </button>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))
          )}
        </Accordion>
      </div>
    </div>
  );
}
