import axios, { InternalAxiosRequestConfig, AxiosError } from 'axios';
import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';

const api = axios.create({
  // baseURL: 'https://testpreabmlebn.pachayil.in/',
  baseURL: 'https://eduadmin.mypreamble.com',

  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const tokenData = localStorage.getItem('PREAMBLE_TOKEN');

    if (tokenData) {
      let token: string;

      try {
        // Try to parse as JSON first (Zustand format)
        const parsedData = JSON.parse(tokenData);

        // Check if it's the Zustand format with state wrapper
        if (parsedData.state && parsedData.state.token) {
          token = parsedData.state.token;
        } else {
          // Direct token storage
          token = parsedData;
        }
      } catch {
        // If parsing fails, treat as raw token string
        token = tokenData;
      }

      if (token && typeof token === 'string') {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

export const useGetBanners = () => {
  return useQuery({
    queryKey: ['main_banners'],
    queryFn: async () => {
      try {
        const response = await api.get('api/get-web-banners/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      try {
        const response = await api.get('api/react-main-categories/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useDailyQuizCategories = () => {
  return useQuery({
    queryKey: ['daily_quiz_categories'],
    queryFn: async () => {
      try {
        const response = await api.get('api/react-daily-quiz-categories/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCourseCategories = () => {
  return useQuery({
    queryKey: ['course_categories'],
    queryFn: async () => {
      try {
        const response = await api.get('api/all-react-main-categories/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCurrentAffairsCategories = () => {
  return useQuery({
    queryKey: ['current_affairs_categories'],
    queryFn: async () => {
      try {
        const response = await api.get(
          'api/react-current-affairs-main-categories/'
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCmsCategories = () => {
  return useQuery({
    queryKey: ['cms_categories'],
    queryFn: async () => {
      try {
        const response = await api.get('api/react-cms-main-categories/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useTestSeriesCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      try {
        const response = await api.get(
          'api/react-exam-series-main-categories/'
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useSubCategories = (main_category_slug: string) => {
  return useQuery({
    queryKey: ['subcategories', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          `dailyquiz/get-subcategories?main_category_slug=${main_category_slug}`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetSubBanners = () => {
  return useQuery({
    queryKey: ['subbanners'],
    queryFn: async () => {
      try {
        const response = await api.get('api/carousel-banners/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetAdminDetails = () => {
  return useQuery({
    queryKey: ['admindeatils'],
    queryFn: async () => {
      try {
        const response = await api.get('api/get-admin-contact/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetTeamMembers = () => {
  return useQuery({
    queryKey: ['teamMembers'],
    queryFn: async () => {
      try {
        const response = await api.get('api/get-team-members/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useQAList = () => {
  return useQuery({
    queryKey: ['qaList'],
    queryFn: async () => {
      try {
        const response = await api.get('account/qa-list/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useSendEnquiry = () => {
  return useMutation({
    mutationFn: async (postData: any) => {
      try {
        const response = await api.post('api/enquiry-create/', postData);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCourses = (categoryId?: number) => {
  return useQuery({
    queryKey: ['courses', categoryId],
    queryFn: async () => {
      try {
        const endpoint = categoryId
          ? `api/get-react-courses?main_category_id=${categoryId}`
          : `api/get-react-courses/`;
        const response = await api.get(endpoint);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCourseDetails = (course_slug: string) => {
  return useQuery({
    queryKey: ['courseDetails', course_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          `api/react-course-detail/${course_slug}/`
        );
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch course details');
      }
    },
    enabled: !!course_slug,
  });
};
export const useCourseDetailsAfterPurchase = (
  razorpay_orderId: string | null,
  orderid: string | null
) => {
  return useQuery({
    queryKey: ['courseDetailsAfterPurchase', razorpay_orderId || orderid],
    queryFn: async () => {
      try {
        const requestBody: Record<string, string> = {};

        // Only add to requestBody if the value is not null or empty
        if (razorpay_orderId && razorpay_orderId !== 'null') {
          requestBody.razorpay_order_id = razorpay_orderId;
        } else if (orderid && orderid !== 'null') {
          requestBody.new_order_id = orderid;
        } else {
          throw new Error(
            'Either razorpay_order_id or new_order_id must be provided'
          );
        }

        const response = await api.post(`api/get-order-detail/`, requestBody);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch course details');
      }
    },
    enabled: !!razorpay_orderId || !!orderid, // Only enable the query if at least one ID is provided
  });
};
// Add this new hook for reviews
export const useReviews = (
  course_slug: string,
  page: number = 1,
  pageSize: number = 10
) => {
  return useQuery({
    queryKey: ['reviews', course_slug, page, pageSize],
    queryFn: async () => {
      try {
        const response = await api.get(
          `api/get-react-reviews/${course_slug}/`,
          {
            params: {
              page,
              page_size: pageSize,
            },
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCourseMaterialsDetails = (course_slug: string) => {
  return useQuery({
    queryKey: ['courseMaterialsDetails', course_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          `api/get-react-course-materials/${course_slug}/`
        );
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch course mateirals details');
      }
    },
    enabled: !!course_slug,
  });
};

export const useLanguageList = () => {
  return useQuery({
    queryKey: ['languageList'],
    queryFn: async () => {
      try {
        const response = await api.get('course/languages-list/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useQuizLanguageList = (quizSlug: string) => {
  return useQuery({
    queryKey: ['quizlanguageList', quizSlug],
    queryFn: async () => {
      try {
        const response = await api.post('dailyquiz/languages-list/', {
          exam_slug: quizSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!quizSlug,
  });
};

// Add this new hook to your api hooks file
export const useCourseFilters = (
  main_category?: number | null,
  sub_category?: string,
  from_price?: string,
  to_price?: string,
  average_rating?: number,
  search?: string,
  language_id?: number[],
  page: number = 1
) => {
  return useQuery({
    queryKey: [
      'courseFilters',
      main_category,
      sub_category,
      from_price,
      to_price,
      average_rating,
      search,
      language_id,
      page,
    ],
    queryFn: async () => {
      try {
        const response = await api.get('api/get-react-course-filter/', {
          params: {
            main_category,
            sub_category,
            from_price,
            to_price,
            average_rating: average_rating?.toString(),
            search,
            language_id: language_id?.length
              ? language_id.join(',')
              : undefined,
            page,
          },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useStateAndDistrictList = () => {
  return useQuery({
    queryKey: ['stateAndDistrictList'],
    queryFn: async () => {
      try {
        const response = await api.get('api/get-states-districts/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async (postData: any) => {
      try {
        const response = await api.post('api/register-user/', postData);
        const token = response?.data?.access_token;
        localStorage.setItem('PREAMBLE_TOKEN', token);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useUpdateUser = () => {
  return useMutation({
    mutationFn: async (postData: any) => {
      try {
        const response = await api.post(
          'account/update-user-profile/',
          postData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: async (postData: any) => {
      try {
        const response = await api.post('api/login/', postData);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useProfileOngoingCourse = (enabled: boolean) => {
  return useQuery({
    queryKey: ['profileOngoingCourse'],
    queryFn: async () => {
      try {
        const response = await api.get('api/user-react-ongoing-courses/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    staleTime: 0,
    refetchOnWindowFocus: false,
    enabled, // Only fetch when enabled is true
  });
};

export const useProfileCompletedCourse = (enabled: boolean) => {
  return useQuery({
    queryKey: ['profileCompletedCourse'],
    queryFn: async () => {
      try {
        const response = await api.get('api/user-completed-courses/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    staleTime: 0,
    refetchOnWindowFocus: false,
    enabled, // Only fetch when enabled is true
  });
};

export const useGetProfileDetails = () => {
  return useQuery({
    queryKey: ['profileDetails'],
    queryFn: async () => {
      try {
        const response = await api.get('account/get-user-profile/');
        return response.data.profile;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useAllReadingRooms = () => {
  return useQuery({
    queryKey: ['readingRooms'],
    queryFn: async () => {
      try {
        const response = await api.get('api/all-rooms/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useReadingRoom = (id: number) => {
  return useQuery({
    queryKey: ['readingRoom', id],
    queryFn: async () => {
      try {
        const response = await api.get(`api/all-seats-room/${id}/`);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCourseReviewSubmit = () => {
  return useMutation({
    mutationFn: async (ratingOfCourse: any) => {
      try {
        const response = await api.post('api/create-review/', ratingOfCourse);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useInstructorReviewSubmit = () => {
  return useMutation({
    mutationFn: async (ratingOfInstructor: any) => {
      try {
        const response = await api.post(
          'api/create-instructor-review/',
          ratingOfInstructor
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useProductCategories = () => {
  return useQuery({
    queryKey: ['productcategories'],
    queryFn: async () => {
      try {
        const response = await api.get('resources/product-categories/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useNews = (
  language_id?: number,
  page: number = 1,
  pageSize: number = 10,
  main_category_slug?: string,
  type?: string,
  to_date?: string,
  from_date?: string
) => {
  return useQuery({
    queryKey: [
      'news',
      language_id,
      page,
      pageSize,
      main_category_slug,
      type,
      to_date,
      from_date,
    ],
    queryFn: async () => {
      try {
        const response = await api.get('news/get-news/', {
          params: {
            language_id,
            page,
            page_size: pageSize,
            main_category_slug,
            type,
            to_date,
            from_date,
          },
        });

        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useNewsDetails = (slug: string, language_type: string) => {
  return useQuery({
    queryKey: ['newsDetails', slug, language_type],
    queryFn: async () => {
      try {
        const response = await api.get(`news/news-detail-page/`, {
          params: { slug, language_type },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const usePscDetails = (slug: string) => {
  return useQuery({
    queryKey: ['pscDetails', slug],
    queryFn: async () => {
      try {
        const response = await api.get(`api/psc-detail/`, {
          params: { slug },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useBooks = (categoryId?: number) => {
  return useQuery({
    queryKey: ['books', categoryId],
    queryFn: async () => {
      try {
        const endpoint = categoryId
          ? `resources/products/?main_category_id=${categoryId}`
          : `resources/products/`;
        const response = await api.get(endpoint);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useWishListAddRemove = (productId: number) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(`resources/add-remove-wishlist/`, {
          product_id: productId,
        });
        return response.data; // Ensure the API returns the updated wishlist state
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useDirectBuyProduct = (productSlug: string) => {
  return useMutation({
    mutationFn: async (quantity: number) => {
      try {
        const response = await api.post(`resources/create-direct-order/`, {
          product_slug: productSlug,
          quantity: quantity,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useNotifyAdd = (productId: number) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(`resources/create-notify/`, {
          product_id: productId,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useWishListGet = () => {
  return useQuery({
    queryKey: ['wishlistlist'],
    queryFn: async () => {
      try {
        const endpoint = `resources/wishlist/`;
        const response = await api.get(endpoint);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCartAdd = (slug: string) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(`resources/add-to-cart/`, {
          product_slug: slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCartAddWithCount = (slug: string, count: number) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(
          `resources/add-to-cart-with-quantity/`,
          {
            product_slug: slug,
            quantity: count,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCartDetail = () => {
  return useQuery({
    queryKey: ['cartDetail'],
    queryFn: async () => {
      try {
        const response = await api.get(`resources/get-cart/`);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCartCount = () => {
  return useQuery({
    queryKey: ['cartCount'],
    queryFn: async () => {
      try {
        const response = await api.get(`resources/cart-item-count/`);
        return response.data.cart_count;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCartAddRemove = (cart_item_id: number, action: string) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(`resources/cart-item-quantity/`, {
          cart_item_id,
          action,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCartItemDelete = (cart_item_id: number) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(`resources/remove-cart-item/`, {
          cart_item_id,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useProductDetail = (product_slug: string) => {
  return useQuery({
    queryKey: ['productDetail', product_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          `resources/product-detail-page/${product_slug}`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useProductDetailReview = (product_slug: string) => {
  return useQuery({
    queryKey: ['productDetailReview'],
    queryFn: async () => {
      try {
        const response = await api.get(
          `resources/product-reviews/${product_slug}`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Add this new hook to your api hooks file
export const useProductFilters = (
  main_category?: number | null,
  sub_category?: string,
  from_price?: string,
  to_price?: string,
  average_rating?: number,
  search?: string,
  language_id?: number[],
  page: number = 1
) => {
  return useQuery({
    queryKey: [
      'ecommerceProductFilters',
      main_category,
      sub_category,
      from_price,
      to_price,
      average_rating,
      search,
      language_id,
      page,
    ],
    queryFn: async () => {
      try {
        const params: Record<string, any> = {
          main_category_id: main_category,
          sub_category,
          average_rating: average_rating?.toString(),
          search,
          language_ids: language_id?.length ? language_id.join(',') : undefined,
          page,
        };

        if (from_price) params.start_price = from_price;
        if (to_price) params.end_price = to_price;

        const response = await api.get('resources/products/', { params });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCheckoutCreate = () => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post(`resources/create-order-from-cart/`);
        return response.data.order.id;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCheckoutDetail = (checkOutId: string) => {
  return useQuery({
    queryKey: ['checkoutDetail'],
    queryFn: async () => {
      try {
        const response = await api.get(
          `resources/purchase-order-detail/${checkOutId}`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useApplyCoupon = (
  coupon_code: string,
  purchase_order_id: string
) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post('resources/apply-coupon-order/', {
          coupon_code,
          purchase_order_id,
        });
        return response;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};
export const useRemoveCoupon = (
  coupon_code: string,
  purchase_order_id: string
) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post('resources/remove-coupon/', {
          coupon_code,
          purchase_order_id,
        });
        return response;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useaddAddress = (postData: any) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.post('resources/create-address/', postData);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useeditAddress = ({ id, data }: { id: number; data: any }) => {
  return useMutation({
    mutationFn: async () => {
      try {
        const response = await api.put(`resources/update-address/${id}/`, data);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useRemoveAddress = () => {
  return useMutation({
    mutationFn: async (addressId: number) => {
      try {
        const response = await api.delete(
          `resources/delete-address/${addressId}/`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const usegetAddress = () => {
  return useQuery({
    queryKey: ['userAddressList'],
    queryFn: async () => {
      try {
        const response = await api.get(`resources/user-address/`);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const usegetBillingAddress = () => {
  return useQuery({
    queryKey: ['userBillingAddressList'],
    queryFn: async () => {
      try {
        const response = await api.get(`/resources/billing-user-address/`);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

interface AssignData {
  address_id: string;
  billing_address_id: string;
  order_id: string;
}

export const useAssaignAddress = () => {
  return useMutation({
    mutationFn: async (assaignData: AssignData) => {
      try {
        const response = await api.post(
          'resources/assign-address-order/',
          assaignData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

interface orderData {
  purchase_order_id: string;
  email: string;
  phone_number: string;
  order_type: string;
  name: string;
}
export const useaddCheckOut = () => {
  return useMutation({
    mutationFn: async (checkOutData: orderData) => {
      try {
        const response = await api.post(
          'resources/create-checkout-order/',
          checkOutData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useaddCheckOutOfCourse = () => {
  return useMutation({
    mutationFn: async (checkOutData: orderData) => {
      try {
        const response = await api.post('api/purchase-order/', checkOutData);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useMyOrders = () => {
  return useQuery({
    queryKey: ['userOrderList'],
    queryFn: async () => {
      try {
        const response = await api.get(`resources/user-orders/`);
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

interface reviewData {
  comment: string;
  rating: number;
  order_detail_id: number;
}
export const useMyOrdersReview = () => {
  return useMutation({
    mutationFn: async (reviewData: reviewData) => {
      try {
        const response = await api.post(
          'resources/create-product-review/',
          reviewData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useQuizList = (
  main_category_slug?: string,
  sub_category_slug?: string
) => {
  return useQuery({
    queryKey: ['quizList'],
    queryFn: async () => {
      try {
        const response = await api.post(`dailyquiz/dailyquiz-exams-list/`, {
          main_category_slug,
          sub_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['quizQuestions'],
    queryFn: async () => {
      try {
        const response = await api.post(
          `dailyquiz/dailyquiz-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useQuizResult = (quiz_slug: string) => {
  return useQuery({
    queryKey: ['quizResults'],
    queryFn: async () => {
      try {
        const response = await api.post(
          `dailyquiz/dailyquiz-exam-completed-details/`,
          {
            quiz_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useInfographicsGet = (
  categoryId: number | undefined,
  page: number
) => {
  return useQuery({
    queryKey: ['infographics', categoryId, page],
    queryFn: async () => {
      try {
        const params: { page: number; main_category_id?: number } = { page };

        if (categoryId !== undefined) {
          params.main_category_id = categoryId;
        }

        const response = await api.get(`/resources/all-infographics/`, {
          params,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useStudyThroughMapsGet = (
  categoryId: number | undefined,
  page: number
) => {
  return useQuery({
    queryKey: ['studyThroughMaps', categoryId, page],
    queryFn: async () => {
      try {
        const params: { page: number; main_category_id?: number } = { page };

        if (categoryId !== undefined) {
          params.main_category_id = categoryId;
        }

        const response = await api.get(`/resources/all-maps/`, {
          params,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useCurrentAffairsGet = (
  categoryId: number | undefined,
  page: number
) => {
  return useQuery({
    queryKey: ['currentAffairs', categoryId, page],
    queryFn: async () => {
      try {
        const params: { page: number; main_category_id?: number } = { page };

        if (categoryId !== undefined) {
          params.main_category_id = categoryId;
        }

        const response = await api.get(`/resources/all-current-affairs/`, {
          params,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

type Answer = {
  question: number;
  answer: string;
  seen: boolean;
  favourite: boolean;
  time_taken: string;
};

type AnswerData = {
  exam: number;
  user: string;
  final_submission: boolean;
  answers: Answer[];
};

export const useQuizResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'dailyquiz/submit-dailyquiz-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

export const usePDFList = () => {
  return useQuery({
    queryKey: ['pdfList'],
    queryFn: async () => {
      try {
        const response = await api.get('resources/all-pdfs/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useStudyMaterialCategoryList = () => {
  return useQuery({
    queryKey: ['studyMaterialCategoryList'],
    queryFn: async () => {
      try {
        const response = await api.get('resources/study-materials-category/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

interface StudyMaterialCategoryData {
  id: number;
  name: string;
  // Add other fields as needed
}

export const useStudyMaterialCategoryDataList = (
  categoryId: number | undefined,
  type: string | undefined,
  typeId: number | undefined
) => {
  return useQuery<StudyMaterialCategoryData[], AxiosError>({
    queryKey: ['studyMaterialCategoryDataList', categoryId, type, typeId],
    queryFn: async () => {
      try {
        const params: {
          category_id?: number;
          class_id?: number;
          subject_id?: number;
        } = {
          category_id: categoryId,
        };

        if (type === 'Class' && typeId) {
          params.class_id = typeId;
        } else if (type === 'Subject' && typeId) {
          params.subject_id = typeId;
        }

        const response = await api.get(`/resources/study-materials/`, {
          params,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

interface TestSeriesDetailsData {
  id: number;
  name: string;
  // Add other fields as needed
}

export const useTestSeriesDetails = (subcategory_slug: string) => {
  return useQuery<TestSeriesDetailsData[], AxiosError>({
    queryKey: ['testSeriesDetailsDataList', subcategory_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`/exam-series/subcategory-details/`, {
          params: { subcategory_slug },
        });
        return response.data;
      } catch (error) {
        throw error as AxiosError;
      }
    },
    enabled: !!subcategory_slug,
  });
};

export const useTestSeriesCourseDetails = (exam_series_slug: string) => {
  return useQuery({
    queryKey: ['testSeriesCourseDetails', exam_series_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`/exam-series/examseries-web-details/`, {
          params: { exam_series_slug },
        });
        return response.data;
      } catch (error) {
        throw error as AxiosError;
      }
    },
    enabled: !!exam_series_slug,
  });
};

export const useTestSeriesCourseDetailsReviews = (exam_series_slug: string) => {
  return useQuery({
    queryKey: ['testSeriesCourseDetailsReviews', exam_series_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`/exam-series/examseries-review/`, {
          params: { exam_series_slug },
        });
        return response.data;
      } catch (error) {
        throw error as AxiosError;
      }
    },
    enabled: !!exam_series_slug,
  });
};

export const useProfileMyExams = () => {
  return useQuery({
    queryKey: ['profileMyExams'],
    queryFn: async () => {
      try {
        const response = await api.get('exam-series/web-my-exams/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const usePurchaseExam = () => {
  return useMutation({
    mutationFn: async (data: {
      exam_series_slug: string;
      coupon_id: number | null;
    }) => {
      try {
        const response = await api.post(
          'exam-series/purchase-web-exam-series/',
          data
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

export const useUpdateBookingStatusOfPurchaseExam = () => {
  return useMutation({
    mutationFn: async (razorpay_order_id: string) => {
      const response = await api.post(
        `exam-series/mark-web-exam-series-paid/`,
        {
          order_id: razorpay_order_id,
        }
      );
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error(
          `Failed to update booking status: ${response.statusText}`
        );
      }
    },
  });
};

export const usePurchasedExamDetails = (exam_series_slug: string) => {
  return useQuery({
    queryKey: ['purchasedExamDetails', exam_series_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          'exam-series/examseries-minimal-details/',
          {
            params: { exam_series_slug },
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const usePurchasedExamDetailsNew = (
  razorpay_orderId: string | null,
  orderid: string | null
) => {
  return useQuery({
    queryKey: ['purchasedExamDetailsNew', razorpay_orderId || orderid],

    queryFn: async () => {
      try {
        console.log('purchasedExamDetailsNew', razorpay_orderId, orderid);
        const requestBody: Record<string, string> = {};
        if (razorpay_orderId && razorpay_orderId !== 'null') {
          requestBody.order_id = razorpay_orderId;
        } else if (orderid && orderid !== 'null') {
          requestBody.new_order_id = orderid;
        }

        const response = await api.post(
          '/exam-series/examseries-order-data/',
          requestBody
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useTestSeriesCourseReviewSubmit = () => {
  return useMutation({
    mutationFn: async (data: {
      examseries_slug: string;
      rating: number;
      review: string;
    }) => {
      try {
        const response = await api.post(
          'exam-series/examseries-web-add-rating',
          {
            examseries_slug: data.examseries_slug,
            rating: data.rating,
            review: data.review,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// ******************** CA Compilation Start ********************
export interface CABaseData {
  name: string;
  slug: string;
}

export interface WeeklyCAData extends CABaseData {
  weekNumber: number;
  month_week: string;
}

export interface MonthlyCAData extends CABaseData {
  month: string;
  year: number;
}

export interface DailyNewsData extends CABaseData {
  date: string;
  summary?: string;
}

export interface MCQData extends CABaseData {
  questionCount: number;
  difficulty?: string;
}

export interface YearsData {
  years: number[];
  available_years: number[];
}

// 1. Weekly CA Hook
export const useWeeklyCAData = (
  main_category_slug: string,
  year: number,
  month: number
) => {
  // Fetch available years
  const {
    data: yearsData,
    isLoading: isYearsLoading,
    isError: isYearsError,
  } = useQuery<YearsData>({
    queryKey: ['weeklyCAYears', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`weekly-ca/weeklyca-category/`, {
          params: { main_category_slug },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug,
  });

  // Fetch weekly CA data based on selected year, month and category
  const { data, isLoading, isError, refetch } = useQuery<WeeklyCAData[]>({
    queryKey: ['weeklyCAData', main_category_slug, year, month],
    queryFn: async () => {
      try {
        const response = await api.post(`weekly-ca/weeklyca-category/`, {
          year,
          month,
          main_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug && !!year && !!month,
  });

  return {
    data,
    yearsData,
    isLoading,
    isError,
    isYearsLoading,
    isYearsError,
    refetch,
  };
};

// 2. Monthly CA Hook
export const useMonthlyCAData = (main_category_slug: string, year: number) => {
  // Fetch available years
  const {
    data: yearsData,
    isLoading: isYearsLoading,
    isError: isYearsError,
  } = useQuery<YearsData>({
    queryKey: ['monthlyCAYears', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          `/monthly-ca-mcq/monthlycamcq-category/`,
          {
            params: { main_category_slug },
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug,
  });

  // Fetch monthly CA data based on selected year and category
  const { data, isLoading, isError, refetch } = useQuery<MonthlyCAData[]>({
    queryKey: ['monthlyCAData', main_category_slug, year],
    queryFn: async () => {
      try {
        const response = await api.post(
          `/monthly-ca-mcq/monthlycamcq-category/`,
          {
            year,
            main_category_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug && !!year,
  });

  return {
    data,
    yearsData,
    isLoading,
    isError,
    isYearsLoading,
    isYearsError,
    refetch,
  };
};

// 3. Monthly CA MCQ Hook
export const useMonthlyCAMCQData = (
  main_category_slug: string,
  year: number
) => {
  // Fetch available years
  const {
    data: yearsData,
    isLoading: isYearsLoading,
    isError: isYearsError,
  } = useQuery<YearsData>({
    queryKey: ['monthlyMCQYears', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`monthly-ca/monthlyca-category/`, {
          params: { main_category_slug },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug,
  });

  const { data, isLoading, isError, refetch } = useQuery<MonthlyCAData[]>({
    queryKey: ['monthlyCaMCQData', main_category_slug, year],
    queryFn: async () => {
      try {
        const response = await api.post(`monthly-ca/monthlyca-category/`, {
          year,
          main_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug && !!year,
  });

  return {
    data,
    yearsData,
    isLoading,
    isError,
    isYearsLoading,
    isYearsError,
    refetch,
  };
};

// 4. Weekly Quiz Hook
export const useWeeklyQuizData = (
  main_category_slug: string,
  year: number,
  month: number
) => {
  // Fetch available years
  const {
    data: yearsData,
    isLoading: isYearsLoading,
    isError: isYearsError,
  } = useQuery<YearsData>({
    queryKey: ['weeklyQuizYears', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`weekly-quiz/weeklyquiz-category/`, {
          params: { main_category_slug },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug,
  });

  // Fetch weekly quiz data
  const { data, isLoading, isError, refetch } = useQuery<WeeklyCAData[]>({
    queryKey: ['weeklyQuizData', main_category_slug, year, month],
    queryFn: async () => {
      try {
        const response = await api.post(`weekly-quiz/weeklyquiz-category/`, {
          year,
          month,
          main_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug && !!year && !!month,
  });

  return {
    data,
    yearsData,
    isLoading,
    isError,
    isYearsLoading,
    isYearsError,
    refetch,
  };
};

// 5. Daily News Hook
export const useDailyNewsData = (
  main_category_slug: string,
  year: number,
  month: number
) => {
  // Fetch available years
  const {
    data: yearsData,
    isLoading: isYearsLoading,
    isError: isYearsError,
  } = useQuery<YearsData>({
    queryKey: ['dailyNewsYears', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(`daily-news/dailynews-category/`, {
          params: { main_category_slug },
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug,
  });

  // Fetch daily news data
  const { data, isLoading, isError, refetch } = useQuery<DailyNewsData[]>({
    queryKey: ['dailyNewsData', main_category_slug, year, month],
    queryFn: async () => {
      try {
        const response = await api.post(`daily-news/dailynews-category/`, {
          year,
          month,
          main_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug && !!year && !!month,
  });

  return {
    data,
    yearsData,
    isLoading,
    isError,
    isYearsLoading,
    isYearsError,
    refetch,
  };
};

// 6. Daily News Quiz Hook
export const useDailyNewsQuizData = (
  main_category_slug: string,
  year: number,
  month: number
) => {
  // Fetch available years
  const {
    data: yearsData,
    isLoading: isYearsLoading,
    isError: isYearsError,
  } = useQuery<YearsData>({
    queryKey: ['dailyNewsQuizYears', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.get(
          `daily-news-quiz/dailynewsquiz-category/`,
          {
            params: { main_category_slug },
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug,
  });

  // Fetch daily news quiz data
  const { data, isLoading, isError, refetch } = useQuery<MCQData[]>({
    queryKey: ['dailyNewsQuizData', main_category_slug, year, month],
    queryFn: async () => {
      try {
        const response = await api.post(
          `daily-news-quiz/dailynewsquiz-category/`,
          {
            year,
            month,
            main_category_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!main_category_slug && !!year && !!month,
  });

  return {
    data,
    yearsData,
    isLoading,
    isError,
    isYearsLoading,
    isYearsError,
    refetch,
  };
};

// Factory function to get the correct hook based on CA type
export const useCAData = (
  caType: string | undefined,
  mainCategorySlug: string | undefined,
  year: number,
  month: number
) => {
  if (!mainCategorySlug) {
    return {
      data: null,
      yearsData: null,
      isLoading: false,
      isError: false,
      isYearsLoading: false,
      isYearsError: false,
      refetch: () => {},
    };
  }

  switch (caType) {
    case 'weekly-ca':
      return useWeeklyCAData(mainCategorySlug, year, month);
    case 'monthly-ca':
      return useMonthlyCAData(mainCategorySlug, year);
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQData(mainCategorySlug, year);
    case 'weekly-quiz':
      return useWeeklyQuizData(mainCategorySlug, year, month);
    case 'daily-news':
      return useDailyNewsData(mainCategorySlug, year, month);
    case 'daily-news-quiz':
      return useDailyNewsQuizData(mainCategorySlug, year, month);
    default:
      return useWeeklyCAData(mainCategorySlug, year, month);
  }
};

// ******************** CA Compilation End ********************

// ******************** CA Quiz List Start ********************

export interface CAQuiz {
  id: number;
  start_date: string;
  start_time: string;
  name: string;
  average_time: string;
  created_at: string;
  instructions: string;
  total_questions: number;
  total_marks: number;
  thumbail_image: string;
  answer_key: string;
  maincategory: number;
  slug: string;
  difficulty: string;
}

export interface CompletedCAQuiz {
  id: number;
  name: string;
  remaining_questions: number;
  remaining_time: number;
  exam: number;
  user: string;
  status: string;
  mark_scored: number;
  total_marks: number;
  total_questions: number;
  start_date: string;
  start_time: string;
  thumbnail_image: string;
  slug: string;
  accuracy: number;
  created_at: string;
}

// Weekly CA Quiz List Hook
export const useWeeklyCAQuizList = (weeklyca_category_slug?: string) => {
  return useQuery({
    queryKey: ['weekly-ca-quiz-list', weeklyca_category_slug],
    queryFn: async () => {
      try {
        const response = await api.post(`weekly-ca/weeklyca-exams-list/`, {
          weeklyca_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useUpdateBookingStatus = () => {
  return useMutation({
    mutationFn: async (razorpay_order_id: string) => {
      const response = await api.post(`resources/mark-paid-checkout-order/`, {
        razorpay_order_id,
      });
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error(
          `Failed to update booking status: ${response.statusText}`
        );
      }
    },
  });
};

export const useUpdateBookingStatusOfCourse = () => {
  return useMutation({
    mutationFn: async (razorpay_order_id: string) => {
      const response = await api.post(`api/make-order-paid/`, {
        order_id: razorpay_order_id,
      });
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error(
          `Failed to update booking status: ${response.statusText}`
        );
      }
    },
  });
};

// Monthly CA Quiz List Hook
export const useMonthlyCAQuizList = (monthlyca_category_slug?: string) => {
  return useQuery({
    queryKey: ['monthly-ca-quiz-list', monthlyca_category_slug],
    queryFn: async () => {
      try {
        const response = await api.post(`monthly-ca/monthlyca-exams-list/`, {
          monthlyca_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Monthly CA MCQ Quiz List Hook
export const useMonthlyCAMCQQuizList = (main_category_slug?: string) => {
  return useQuery({
    queryKey: ['monthly-ca-mcq-quiz-list', main_category_slug],
    queryFn: async () => {
      try {
        const response = await api.post(`monthly-ca/monthlyca-exams-list/`, {
          monthlyca_category_slug: main_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Weekly Quiz List Hook
export const useWeeklyQuizList = (weeklyquiz_category_slug?: string) => {
  return useQuery({
    queryKey: ['weekly-quiz-list', weeklyquiz_category_slug],
    queryFn: async () => {
      try {
        const response = await api.post(`weekly-quiz/weeklyquiz-exams-list/`, {
          weeklyquiz_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily News Quiz List Hook
export const useDailyNewsQuizList = (daily_news_category_slug?: string) => {
  return useQuery({
    queryKey: ['daily-news-quiz-list', daily_news_category_slug],
    queryFn: async () => {
      try {
        const response = await api.post(`daily-news/daily-news-exams-list/`, {
          daily_news_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily News List Hook
export const useDailyNewsList = (daily_news_category_slug?: string) => {
  return useQuery({
    queryKey: ['daily-news-list', daily_news_category_slug],
    queryFn: async () => {
      try {
        const response = await api.post(`daily-news/daily-news-list/`, {
          daily_news_category_slug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Generic CA Quiz List Hook - selects the appropriate hook based on CA type
export const useCAQuizList = (
  caType: string | undefined,
  categorySlug?: string
  // mainCategorySlug?: string
) => {
  switch (caType) {
    case 'weekly-ca':
      return useWeeklyCAQuizList(categorySlug);
    case 'monthly-ca':
      return useMonthlyCAQuizList(categorySlug);
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQQuizList(categorySlug);
    case 'weekly-quiz':
      return useWeeklyQuizList(categorySlug);
    case 'daily-news-quiz':
      return useDailyNewsQuizList(categorySlug);
    case 'daily-news':
      return useDailyNewsList(categorySlug);
    default:
      // Default to weekly CA if type is not specified
      return useWeeklyCAQuizList(categorySlug);
  }
};

// ******************** CA Quiz List End ********************

// ******************** CA Quiz Start ********************

// Weekly CA Quiz Questions Hook
export const useWeeklyCAQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['weekly-ca-quiz-questions', question_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `weekly-ca/weeklyca-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Monthly CA Quiz Questions Hook
export const useMonthlyCAQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['monthly-ca-quiz-questions', question_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `monthly-ca/monthlyca-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Monthly CA MCQ Quiz Questions Hook
export const useMonthlyCAMCQQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['monthly-ca-mcq-quiz-questions', question_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `monthly-ca/monthlyca-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Weekly Quiz Questions Hook
export const useWeeklyQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['weekly-quiz-questions', question_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `weekly-quiz/weeklyquiz-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily News Quiz Questions Hook
export const useDailyNewsQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['daily-news-quiz-questions', question_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `daily-news/daily-news-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily Quiz Questions Hook (Original implementation)
export const useDailyQuizQuestions = (question_slug: string) => {
  return useQuery({
    queryKey: ['daily-quiz-questions', question_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `dailyquiz/dailyquiz-exams-to-attend-details/`,
          {
            question_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Generic CA Quiz Questions Hook - selects the appropriate hook based on CA type
export const useCaQuizQuestions = (question_slug: string, caType?: string) => {
  // Default to daily quiz if no caType is provided for backward compatibility
  switch (caType) {
    case 'weekly-ca':
      return useWeeklyCAQuizQuestions(question_slug);
    case 'monthly-ca':
      return useMonthlyCAQuizQuestions(question_slug);
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQQuizQuestions(question_slug);
    case 'weekly-quiz':
      return useWeeklyQuizQuestions(question_slug);
    case 'daily-news-quiz':
      return useDailyNewsQuizQuestions(question_slug);
    case 'daily-quiz':
    default:
      // Default to daily quiz for backward compatibility
      return useDailyQuizQuestions(question_slug);
  }
};

// ******************** CA Quiz End ********************

// ******************** CA Quiz Submit Start ********************
// Types for CA Quiz Submissions
export type CaAnswer = {
  question: number;
  answer: string;
  seen: boolean;
  favourite: boolean;
  time_taken: string;
};

export type CaAnswerData = {
  exam: number;
  user: string;
  final_submission: boolean;
  answers: CaAnswer[]; // Fixed to use CaAnswer type
};

// Weekly CA Quiz Submit Hook
export const useWeeklyCAQuizSubmit = () => {
  return useMutation({
    mutationFn: async (answerData: CaAnswerData) => {
      try {
        const response = await api.post(
          'weekly-ca/submit-weeklyca-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Monthly CA Quiz Submit Hook
export const useMonthlyCAQuizSubmit = () => {
  return useMutation({
    mutationFn: async (answerData: CaAnswerData) => {
      try {
        const response = await api.post(
          'monthly-ca/submit-monthlyca-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Monthly CA MCQ Quiz Submit Hook
export const useMonthlyCAMCQQuizSubmit = () => {
  return useMutation({
    mutationFn: async (answerData: CaAnswerData) => {
      try {
        const response = await api.post(
          'monthly-ca/submit-monthlyca-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Weekly Quiz Submit Hook
export const useWeeklyQuizSubmit = () => {
  return useMutation({
    mutationFn: async (answerData: CaAnswerData) => {
      try {
        const response = await api.post(
          'weekly-quiz/submit-weeklyquiz-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Daily News Quiz Submit Hook
export const useDailyNewsQuizSubmit = () => {
  return useMutation({
    mutationFn: async (answerData: CaAnswerData) => {
      try {
        const response = await api.post(
          'daily-news/submit-daily-news-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Daily Quiz Submit Hook (Your original implementation)
export const useDailyQuizSubmit = () => {
  return useMutation({
    mutationFn: async (answerData: CaAnswerData) => {
      try {
        const response = await api.post(
          'dailyquiz/submit-dailyquiz-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Generic CA Quiz Submit Hook - selects the appropriate submit hook based on CA type
export const useCaQuizSubmit = (caType?: string) => {
  // Default to daily quiz if no caType is provided for backward compatibility
  switch (caType) {
    case 'weekly-ca':
      return useWeeklyCAQuizSubmit();
    case 'monthly-ca':
      return useMonthlyCAQuizSubmit();
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQQuizSubmit();
    case 'weekly-quiz':
      return useWeeklyQuizSubmit();
    case 'daily-news-quiz':
      return useDailyNewsQuizSubmit();
    case 'daily-quiz':
    default:
      // Default to daily quiz for backward compatibility
      return useDailyQuizSubmit();
  }
};

// ******************** CA Quiz Submit End ********************

// ******************** CA Quiz Option Select Submit Start ********************

// Daily Quiz Result Hook
export const useDailyQuizResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'dailyquiz/submit-dailyquiz-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Weekly CA Result Hook
export const useWeeklyCAResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'weekly-ca/submit-weeklyca-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Monthly CA Result Hook
export const useMonthlyCAResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'monthly-ca/submit-monthlyca-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Monthly CA MCQ Result Hook
export const useMonthlyCAMCQResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'monthly-ca-mcq/submit-monthlycamacq-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Weekly Quiz Result Hook
export const useWeeklyQuizResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'weekly-quiz/submit-weeklyquiz-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Daily News Quiz Result Hook
export const useDailyNewsQuizResultData = () => {
  return useMutation({
    mutationFn: async (answerData: AnswerData) => {
      try {
        const response = await api.post(
          'daily-news/submit-daily-news-exams/',
          answerData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

// Generic Quiz Result Hook - selects the appropriate submit hook based on quiz type
export const useCaQuizResultData = (quizType?: string) => {
  // Default to daily quiz if no quizType is provided for backward compatibility
  switch (quizType) {
    case 'weekly-ca':
      return useWeeklyCAResultData();
    case 'monthly-ca':
      return useMonthlyCAResultData();
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQResultData();
    case 'weekly-quiz':
      return useWeeklyQuizResultData();
    case 'daily-news-quiz':
      return useDailyNewsQuizResultData();
    case 'daily-quiz':
    default:
      // Default to daily quiz for backward compatibility
      return useDailyQuizResultData();
  }
};
// ******************** CA Quiz Option Select Submit End ********************

// ******************** CA Quiz Language List Start ********************

// Weekly CA Quiz Language List Hook
export const useWeeklyCAQuizLanguageList = (weeklyCaSlug: string) => {
  return useQuery({
    queryKey: ['weeklyCALanguageList', weeklyCaSlug],
    queryFn: async () => {
      try {
        const response = await api.post('weekly-ca/languages-list/', {
          exam_slug: weeklyCaSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!weeklyCaSlug,
  });
};

// Monthly CA Quiz Language List Hook
export const useMonthlyCAQuizLanguageList = (weeklyCaSlug: string) => {
  return useQuery({
    queryKey: ['monthlyCALanguageList', weeklyCaSlug],
    queryFn: async () => {
      try {
        const response = await api.post('monthly-ca/languages-list/', {
          exam_slug: weeklyCaSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!weeklyCaSlug,
  });
};

// Monthly CA MCQ Quiz Language List Hook
export const useMonthlyCAMCQQuizLanguageList = (weeklyCaSlug: string) => {
  return useQuery({
    queryKey: ['monthlyCAMCQLanguageList', weeklyCaSlug],
    queryFn: async () => {
      try {
        const response = await api.post('monthly-ca/languages-list/', {
          exam_slug: weeklyCaSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!weeklyCaSlug,
  });
};

// Weekly Quiz Language List Hook
export const useWeeklyQuizLanguageList = (weeklyCaSlug: string) => {
  return useQuery({
    queryKey: ['weeklyQuizLanguageList', weeklyCaSlug],
    queryFn: async () => {
      try {
        const response = await api.post('weekly-quiz/languages-list/', {
          exam_slug: weeklyCaSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!weeklyCaSlug,
  });
};

// Daily News Quiz Language List Hook
export const useDailyNewsQuizLanguageList = (weeklyCaSlug: string) => {
  return useQuery({
    queryKey: ['dailyNewsLanguageList', weeklyCaSlug],
    queryFn: async () => {
      try {
        const response = await api.post('daily-news/languages-list/', {
          exam_slug: weeklyCaSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!weeklyCaSlug,
  });
};

// Daily Quiz Language List Hook (Your original implementation)
export const useDailyQuizLanguageList = (weeklyCaSlug: string) => {
  return useQuery({
    queryKey: ['quizlanguageList', weeklyCaSlug],
    queryFn: async () => {
      try {
        const response = await api.post('dailyquiz/languages-list/', {
          exam_slug: weeklyCaSlug,
        });
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!weeklyCaSlug,
  });
};

// Generic CA Quiz Language List Hook - selects the appropriate language list hook based on CA type
export const useCaQuizLanguageList = (
  caType?: string,
  examCaSlug: string = ''
) => {
  // Default to daily quiz if no caType is provided for backward compatibility
  switch (caType) {
    case 'weekly-ca':
      return useWeeklyCAQuizLanguageList(examCaSlug);
    case 'monthly-ca':
      return useMonthlyCAQuizLanguageList(examCaSlug);
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQQuizLanguageList(examCaSlug);
    case 'weekly-quiz':
      return useWeeklyQuizLanguageList(examCaSlug);
    case 'daily-news-quiz':
      return useDailyNewsQuizLanguageList(examCaSlug);
    case 'daily-quiz':
    default:
      // Default to daily quiz for backward compatibility
      return useDailyQuizLanguageList(examCaSlug);
  }
};

// ******************** CA Quiz Language List End ********************

// ******************** CA Quiz Results Start ********************

// Weekly CA Quiz Results Hook
export const useWeeklyCAQuizResult = (submitted_exam_slug: string) => {
  return useQuery({
    queryKey: ['weeklyCAQuizResults', submitted_exam_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `weekly-ca/weeklyca-exam-completed-details/`,
          {
            submitted_exam_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Monthly CA Quiz Results Hook
export const useMonthlyCAQuizResult = (submitted_exam_slug: string) => {
  return useQuery({
    queryKey: ['monthlyCAQuizResults', submitted_exam_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `monthly-ca/monthlyca-exam-completed-details/`,
          {
            submitted_exam_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Monthly CA MCQ Quiz Results Hook
export const useMonthlyCAMCQQuizResult = (quiz_slug: string) => {
  return useQuery({
    queryKey: ['monthlyCAMCQQuizResults', quiz_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `monthly-ca/monthlyca-exam-completed-details/`,
          {
            submitted_exam_slug: quiz_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Weekly Quiz Results Hook
export const useWeeklyQuizResult = (submitted_exam_slug: string) => {
  return useQuery({
    queryKey: ['weeklyQuizResults', submitted_exam_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `weekly-quiz/weeklyquiz-exam-completed-details/`,
          {
            submitted_exam_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily News Quiz Results Hook
export const useDailyNewsQuizResult = (submitted_exam_slug: string) => {
  return useQuery({
    queryKey: ['dailyNewsQuizResults', submitted_exam_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `daily-news/daily-news-exam-completed-details/`,
          {
            submitted_exam_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily Quiz Results Hook (Your original implementation)
export const useDailyQuizResult = (submitted_exam_slug: string) => {
  return useQuery({
    queryKey: ['quizResults', submitted_exam_slug],
    queryFn: async () => {
      try {
        const response = await api.post(
          `dailyquiz/dailyquiz-exam-completed-details/`,
          {
            submitted_exam_slug,
          }
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Generic CA Quiz Results Hook - selects the appropriate results hook based on CA type
export const useCaQuizResult = (
  caType?: string,
  submitted_exam_slug: string = ''
) => {
  // Default to daily quiz if no caType is provided for backward compatibility
  switch (caType) {
    case 'weekly-ca':
      return useWeeklyCAQuizResult(submitted_exam_slug);
    case 'monthly-ca':
      return useMonthlyCAQuizResult(submitted_exam_slug);
    case 'monthly-ca-mcq':
      return useMonthlyCAMCQQuizResult(submitted_exam_slug);
    case 'weekly-quiz':
      return useWeeklyQuizResult(submitted_exam_slug);
    case 'daily-news-quiz':
      return useDailyNewsQuizResult(submitted_exam_slug);
    case 'daily-quiz':
    default:
      // Default to daily quiz for backward compatibility
      return useDailyQuizResult(submitted_exam_slug);
  }
};

// ******************** CA Quiz Results End ********************

export const useVideoTestimonials = () => {
  return useQuery({
    queryKey: ['videoTestimonials'],
    queryFn: async () => {
      try {
        const response = await api.get(`api/video-testimonials/`);

        // Transform API response to match your component's expected format
        const transformedData = response.data.map((item: any) => ({
          id: item.id,
          name: item.title,
          title: item.position,
          mediaImage: item.image,
          mediaUrl: item.video,
          mediaType: item.content_type,
          words: item.words,
          created_at: item.created_at,
        }));

        return transformedData;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useTestimonials = (contentType: 'video' | 'words') => {
  return useInfiniteQuery({
    queryKey: ['testimonials', contentType],
    queryFn: async ({ pageParam = 1 }) => {
      try {
        const response = await api.get(`api/testimonials/`, {
          params: {
            content_type: contentType,
            page: pageParam,
          },
        });

        // Transform API response to match your component's expected format
        const transformedData = {
          count: response.data.count,
          next: response.data.next,
          previous: response.data.previous,
          results: response.data.results.map((item: any) => ({
            id: item.id,
            name: item.title,
            title: item.position,
            mediaImage: item.image,
            mediaUrl: item.video,
            mediaType: item.content_type,
            words: item.words,
            created_at: item.created_at,
          })),
        };

        return transformedData;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    getNextPageParam: lastPage => {
      // Extract the page number from the "next" URL if it exists
      if (!lastPage.next) return undefined;

      try {
        const url = new URL(lastPage.next);
        const nextPage = url.searchParams.get('page');
        return nextPage ? parseInt(nextPage) : undefined;
      } catch (error) {
        // If lastPage.next is not a valid URL or doesn't contain a page parameter
        return undefined;
      }
    },
    initialPageParam: 1,
  });
};

export const useGetQualificationList = () => {
  return useQuery({
    queryKey: ['qualificationlist'],
    queryFn: async () => {
      try {
        const response = await api.get('api/education-qualifications/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetBackgroundCategoryList = () => {
  return useQuery({
    queryKey: ['backgroundcategorylist'],
    queryFn: async () => {
      try {
        const response = await api.get('api/background-categories/');
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

// Daily News Quiz Result Hook
export const useCheckEligibility = () => {
  return useMutation({
    mutationFn: async (eligiblityCheckData: any) => {
      try {
        const response = await api.post(
          'api/eligibility-checker/',
          eligiblityCheckData
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError.response?.data || axiosError.message;
      }
    },
  });
};

export const useGetCms = (examSubCategorySlug: any) => {
  return useQuery({
    queryKey: ['getcms', examSubCategorySlug], // Include examSubCategorySlug in the queryKey
    queryFn: async () => {
      try {
        // Use examSubCategorySlug in the API call if needed
        const response = await api.get(
          `api/cms-fetch/?slug=${examSubCategorySlug}`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetFilteredCms = (
  subCategorySlug: string,
  categoryId: number,
  contentType: string
) => {
  return useQuery({
    queryKey: ['getFilteredCms', subCategorySlug, categoryId, contentType], // Include all parameters in the queryKey
    queryFn: async () => {
      try {
        // Construct the API URL with the provided parameters
        const response = await api.get(
          `/api/cms-filter/?sub_category_slug=${subCategorySlug}&category_id=${categoryId}&content_type=${contentType}`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetCourseCoupon = (courseSlug: any) => {
  return useQuery({
    queryKey: ['getCourseCoupon', courseSlug], // Include examSubCategorySlug in the queryKey
    queryFn: async () => {
      try {
        // Use examSubCategorySlug in the API call if needed
        const response = await api.get(
          `api/get-react-valid-coupons/${courseSlug}/`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useGetExamCoupon = (examSlug: any) => {
  return useQuery({
    queryKey: ['getExamCoupon', examSlug], // Include examSubCategorySlug in the queryKey
    queryFn: async () => {
      try {
        // Use examSubCategorySlug in the API call if needed
        const response = await api.get(
          `exam-series/examseries-react-valid-coupons/${examSlug}/`
        );
        return response.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useQuickLinks = () => {
  return useQuery({
    queryKey: ['getQuickLinks'],
    queryFn: async () => {
      try {
        const res = await api.get('resources/quick-links/');
        return res.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useTermsAndPolicy = () => {
  return useQuery({
    queryKey: ['getTermsAndPolicy'],
    queryFn: async () => {
      try {
        const res = await api.get('api/get-site-settings/');
        return res.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
  });
};

export const useAllSubjects = (resourceType?: string) => {
  return useQuery({
    queryKey: ['getAllSubjects', resourceType],
    queryFn: async () => {
      try {
        const res = await api.get('resources/subjects-categories/', {
          params: { type: resourceType },
        });
        return res.data;
      } catch (error) {
        const axiosError = error as AxiosError;
        throw axiosError;
      }
    },
    enabled: !!resourceType, // Only run query if resourceType exists
  });
};
// UPSC Resources API's

// export const useUpscCategories = () => {
//   return useQuery({
//     queryKey: ["getUpscCategories"],
//     queryFn: async () => {
//       try {
//         const res = await api.get("resources/upsc-categories/");
//         return res.data;
//       } catch (error) {
//         const axiosError = error as AxiosError;
//         throw axiosError;
//       }
//     },
//   });
// };

export const useUpscTopics = (
  categoryId: number | null,
  subjectId: number,
  categoriesEnabled: boolean
) => {
  return useQuery({
    queryKey: ['getUpscTopics', categoryId, subjectId],
    queryFn: async () => {
      const params: Record<string, any> = {
        subject: subjectId,
      };

      if (categoriesEnabled && categoryId) {
        params.upsc_category = categoryId;
      }

      const res = await api.get('resources/upsc-topics/', {
        params,
      });
      return res.data;
    },
    enabled: !!subjectId, // Only enable the query if subjectId is truthy
  });
};

export const useUpscContent = (topicId: string) => {
  return useQuery({
    queryKey: ['getUpscContent', topicId],
    queryFn: async () => {
      const res = await api.get('resources/upsc-content/', {
        params: {
          topic_id: topicId,
        },
      });
      return res.data;
    },
  });
};

// PSC Resources API's

// export const usePscCategories = () => {
//   return useQuery({
//     queryKey: ["getPscCategories"],
//     queryFn: async () => {
//       try {
//         const res = await api.get("resources/psc-categories/");
//         return res.data;
//       } catch (error) {
//         const axiosError = error as AxiosError;
//         throw axiosError;
//       }
//     },
//   });
// };

export const usePscTopics = (
  categoryId: number | null,
  subjectId: number,
  categoriesEnabled: boolean
) => {
  return useQuery({
    queryKey: ['getPscTopics', categoryId, subjectId],
    queryFn: async () => {
      const params: Record<string, any> = {
        subject: subjectId,
      };
      if (categoriesEnabled && categoryId) {
        params.psc_category = categoryId;
      }
      const res = await api.get('resources/psc-topics/', { params });
      return res.data;
    },
  });
};

export const usePscContent = (topicId: string) => {
  return useQuery({
    queryKey: ['getPscContent', topicId],
    queryFn: async () => {
      const res = await api.get('resources/psc-content/', {
        params: {
          topic_id: topicId,
        },
      });
      return res.data;
    },
  });
};

// -------------------Blogs-------------------

export const fetchBlogDetails = async (slug: string) => {
  try {
    const response = await api.post('api/blog-detail-by-slug/', { slug });
    return response.data;
  } catch (error) {
    console.error('Error fetching blog details:', error);
    throw error;
  }
};

export const fetchAllBlogs = async () => {
  try {
    const response = await api.get('api/all-blogs-api/');
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw axiosError;
  }
};

export const fetchBlogByAuthor = async (authorSlug: string) => {
  try {
    const response = await api.post('api/blogs-by-author-slug/', {
      author_slug: authorSlug,
    });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);
    throw axiosError;
  }
};

export const fetchBlogCategories = async () => {
  try {
    const response = await api.get('api/blog-category-api/');
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw axiosError;
  }
};

export const fetchBlogByCategory = async (categoryName: string) => {
  try {
    console.log(categoryName, 'categoryName in fetchBlogByCategory');
    const response = await api.post('api/blogs-by-category/', {
      name: categoryName,
    });
    console.log(response.data, 'response data in fetchBlogByCategory');
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);
    throw axiosError;
  }
};

export const fetchBlogByTag = async (tagName: string) => {
  try {
    const response = await api.post('api/blogs-by-tag-name/', {
      tag_name: tagName,
    });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);
    throw axiosError;
  }
};

export const searchBlogs = async (searchTerm: string) => {
  const response = await api.post(`api/blog-search/?search=${searchTerm}`);
  return response.data.map((item: any) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
  }));
};

export const useBlogDetails = (slug: string) => {
  return useQuery({
    queryKey: ['blogDetails', slug],
    queryFn: () => fetchBlogDetails(slug),
    enabled: !!slug, // Only run if slug exists
  });
};

// All Blogs
export const useAllBlogs = () => {
  return useQuery({
    queryKey: ['allBlogs'],
    queryFn: fetchAllBlogs,
  });
};

// Blog by Author
export const useBlogByAuthor = (authorSlug: string) => {
  return useQuery({
    queryKey: ['blogByAuthor', authorSlug],
    queryFn: () => fetchBlogByAuthor(authorSlug),
    enabled: !!authorSlug, // Only run if authorSlug exists
  });
};

export const useBlogCategories = () => {
  return useQuery({
    queryKey: ['blogCategories'],
    queryFn: fetchBlogCategories,
  });
};

// Blog by Category
export const useBlogByCategory = (categoryName: string) => {
  return useQuery({
    queryKey: ['blogByCategory', categoryName],
    queryFn: () => fetchBlogByCategory(categoryName),
    enabled: !!categoryName, // Only run if categoryName exists
  });
};

// Blog by Tag
export const useBlogByTag = (tagName: string) => {
  return useQuery({
    queryKey: ['blogByTag', tagName],
    queryFn: () => fetchBlogByTag(tagName),
    enabled: !!tagName, // Only run if tagName exists
  });
};

interface BlogSearchResult {
  id: number;
  slug: string;
  title: string;
}

// Search Blogs
export const useSearchBlogs = () => {
  return useMutation<BlogSearchResult[], Error, string>({
    mutationFn: searchBlogs,
    onError: (error: Error) => {
      console.error('Error searching blogs:', error);
    },
  });
};

// -------------------Blogs-------------------
