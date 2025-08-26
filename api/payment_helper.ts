import { pushToDataLayer } from "@/gtm/gtm";
import axiosInstance from "./api_auth";
import { APPLY_COUPON_CODE, POST_COD_DATA } from "./url_helper";


export const postCODOrderData = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      `${POST_COD_DATA}`,
      { ...payload, platform: 'publication' }
    );

    let cart = JSON.parse(localStorage.getItem('cart') || '[]')
    let orderid = localStorage.getItem('orderId')
    pushToDataLayer({
      ecommerce: null,  // Clear the previous ecommerce object.
    });
    pushToDataLayer({
      event: "purchase",
      ecommerce: {
        transaction_id: orderid ? orderid : '',
        value: cart?.amount,
        tax: 3.60,
        shipping: parseInt(cart?.shippingCharges),
        currency: "INR",
        coupon: cart?.coupon,
        items: cart?.cart?.map((item: any) => {
          return {
            item_id: item.id,
            item_name: item.title,
            affiliation: item.category.title,
            coupon: "",
            discount: parseInt(item.regularPrice) - parseInt(item.salePrice),
            index: 0,
            item_category: item.categories[0] ? item.categories[0]?.title : '',
            item_category2: item.categories[1] ? item.categories[1]?.title : '',
            item_category3: item.categories[2] ? item.categories[2]?.title : '',
            item_category4: item.categories[3] ? item.categories[3]?.title : '',
            item_category5: item.categories[4] ? item.categories[4]?.title : '',
            item_brand: "Book",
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

export const postCoponCodeData = async (payload: any) => {
  try {
    const response = await axiosInstance.post(
      `${APPLY_COUPON_CODE}`,
      payload
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching profile update data:", error);
  }
}