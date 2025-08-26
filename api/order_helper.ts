import { pushToDataLayer } from "@/gtm/gtm";
import axiosInstance from "./api_store";
import { CANCEL_ORDER, GET_ALL_ORDER_DATA, GET_WISHLIST_DATA } from "./url_helper";
import toast from "react-hot-toast";

export const getAllOrederData = async () => {
  try {
    const response = await axiosInstance.get(
      `${GET_ALL_ORDER_DATA}`,
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
}

export const getAllWIshListData = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      `${GET_WISHLIST_DATA}`,
      { ...payload, platform: 'publication' }
    );
    pushToDataLayer({
      ecommerce: null,  // Clear the previous ecommerce object.
    });
    pushToDataLayer({
      event: "add_to_wishlist",
      ecommerce: {
        currency: "INR",
        value: response?.data?.data?.reduce((total: number, item: any) => {
          return total + parseFloat(item?.salePrice ?? 0);
        }, 0),
        items: response?.data?.data?.map((item: any) => {
          return {
            item_id: item.id,
            item_name: item.title,
            price: parseInt(item.salePrice),
            quantity: 1
          }
        })
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
}

export const cancelOrder = async (payload: any) => {
  try {
    const response = await axiosInstance.put(
      `${CANCEL_ORDER}/${payload?.id}`,
    );

    if (response?.data?.status) { toast.success(response?.data?.msg) }
    else {
      toast.error(response?.data?.msg)
    }
    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
}

