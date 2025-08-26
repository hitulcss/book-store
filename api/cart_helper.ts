import toast from "react-hot-toast";
import axiosInstance from "./api_store";
import {
  ADD_RECENT_PRODUCT,
  APPLY_PRODUCT_ID,
  DELETE_PRODUCT,
  GET_ADDRESS_DATA,
  GET_DATA_SEARCH,
  GET_PRODUCT_RECOMMENDED,
  GET_PRODUCT_REVIEW,
  GET_PRODUCT_SIMILAR,
  POST_ADDRESS_DATA,
  POST_CART_DATA,
} from "./url_helper";
import { pushToDataLayer } from "@/gtm/gtm";

export const postCartData = async (payload: any, from: any) => {
  try {
    const response = await axiosInstance.post(`${POST_CART_DATA}`, { ...payload, platform: 'publication' });

    if (from == 'add-to-cart') {
      pushToDataLayer({
        ecommerce: null,  // Clear the previous ecommerce object.
      });
      pushToDataLayer({
        event: "add_to_cart",
        ecommerce: {
          currency: "INR",
          value: response?.data?.data?.reduce((total: any, item: any) => {
            return total + parseFloat(item?.salePrice ?? '0');
          }, 0),
          items: response?.data.data?.map((item: any) => {
            return {
              item_id: item.id,
              item_name: item.title,
              affiliation: item.category.title,
              coupon: "",
              discount: 0,
              index: 0,
              item_brand: "Book",
              item_category: item.category.title,
              price: parseInt(item.salePrice),
              quantity: parseInt(item.quantity)
            }
          })
        }
      });
    }


    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const getAddressData = async () => {
  try {
    const response = await axiosInstance.get(`${GET_ADDRESS_DATA}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const postAddressData = async (payload: any) => {
  try {
    const response = await axiosInstance.post(`${POST_ADDRESS_DATA}`, payload);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const getSearchData = async (payload: any) => {
  try {
    const response = await axiosInstance.get(
      `${GET_DATA_SEARCH}?search=${payload}&limit=100`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const getStoreProductById = async (id: any) => {
  try {
    const response = await axiosInstance.get(`${APPLY_PRODUCT_ID}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const getStoreProductReview = async (id: any) => {
  try {
    const response = await axiosInstance.get(`${GET_PRODUCT_REVIEW}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const similarProducts = async () => {
  try {
    const response = await axiosInstance.get(`${GET_PRODUCT_SIMILAR}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const recommendedProducts = async () => {
  try {
    const response = await axiosInstance.get(`${GET_PRODUCT_RECOMMENDED}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};
export const deleteProductFromCarts = async (id: any) => {

  try {
    const response = await axiosInstance.delete(`${DELETE_PRODUCT}/${id}`);
    toast.error(response?.data?.msg)
    pushToDataLayer({
      ecommerce: null,  // Clear the previous ecommerce object.
    });
    pushToDataLayer({
      event: "remove_from_cart",
      ecommerce: {
        currency: "INR",
        value: response?.data?.data?.reduce((total: any, item: any) => {
          return total + parseFloat(item.salePrice);
        }, 0),
        items: response?.data?.data?.map((item: any) => {
          return {
            item_id: item.id,
            item_name: item.title,
            affiliation: item.category.title,
            coupon: "",
            discount: 0,
            index: 0,
            item_brand: "Book",
            item_category: item.category.title,
            price: parseInt(item.salePrice),
            quantity: parseInt(item.quantity)
          }
        })
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

export const addRecentViewed = async (payload: any) => {
  try {
    const response = await axiosInstance.post(`${ADD_RECENT_PRODUCT}`, payload);
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
};

