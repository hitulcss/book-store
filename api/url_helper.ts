//ALERT MESSAGE
export const GET_ALL_ALERT_DATA = "getAllStoreAlerts";

//CATEGORY
export const GET_ALL_CATEGORY_DATA = "getAllProductCategory";
export const GET_CATEGORY_DATA = "getStoreProducts";
export const GET_PRODUCT_CATEGORY_DATA = "getProductCatWithAllSubCatByCategorySlug";
export const GET_PRODUCT_SIMILAR = "similiarProducts";
export const GET_PRODUCT_RECOMMENDED = "recommendProducts";
export const GET_PRODUCT_SEARCH = "searchProduct";

//BANNER
export const GET_ALL_BANNER_DATA = "getAllStoreBanner";

//POPULAR
export const GET_ALL_POPULAR_DATA = "getMarketingCategory";

//POPULAR
export const GET_BOOK_DETAILS_DATA = "getProductBySlug";

//LOGIN
export const POST_LOGIN_DATA = "webContains/signup";
export const POST_OTP_DATA = "webContains/verifyOtp";
export const POST_NAME_DATA = "webContains/updateUserName";
export const GET_PROFILE_DATA = "webContains/myProfile";
export const PUT_UPDATE_PROFILE_DATA = "webContains/updateProfile";

//CART
export const POST_CART_DATA = "storeAddOrUpdateCart";
export const GET_ADDRESS_DATA = "getAllStoreAddress";
export const POST_ADDRESS_DATA = "addOrUpdateStoreAddress";
export const DELETE_PRODUCT = "deleteProductFromCarts";
export const ADD_RECENT_PRODUCT = "addRecentViewed";

//ORDER
export const GET_ALL_ORDER_DATA = "getOrders";
export const CANCEL_ORDER = "cancelOrder";

//WISHLIST
export const GET_WISHLIST_DATA = "AddOrUpdateWishlist";

//PAYMENT
export const POST_COD_DATA = "payment/store_initiate_payment_for_cod";

//SEARCH
export const GET_DATA_SEARCH = "searchProduct";

//COUPON CODE
// export const APPLY_COUPON_CODE = "adminPanel/verifyCoupon";
export const APPLY_COUPON_CODE = "user/verifyCoupon";


//REVIEW
export const APPLY_PRODUCT_ID = "getProductById";
export const GET_PRODUCT_REVIEW = "getProductReviews";

//RECENT PRODUCT
export const RECENT_VIEW_PRODUCT = "recentViewedProduct";
export const RECENT_ADD_PRODUCT = "addRecentViewed";
