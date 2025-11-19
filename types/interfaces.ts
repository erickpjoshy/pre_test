export interface Product {
  id: number;
  slug: string;
  featured_image: string;
  name: string;
  mrp: number;
  average_rating: number;
  sale_price: number;
  in_wishlist: boolean;
  main_category_name: string;
  stock: number;
  offer_percentage: number;
}

export interface Coupon {
  id: number;
  code: string;
  discount_amount: number;
  sub_description: string;
  coupon_info: string;
  discount_off: string;
  is_valid: boolean;
}
