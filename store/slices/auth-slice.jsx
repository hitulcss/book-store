import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  drawerOpen: false,
  cartCounter: {},
  cartState: {},
  showPopups: {
    email: false,
    addEmail: false,
    name: false,
    pushNotification: false,
  },
  wishListCount: {},
  updateProfile: {},
  couponCodeValue: "",
  loginStatus: false,
  orderCounter: {},
  overallPrice: 0
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setDrawerOpen: (state, action) => {
      state.drawerOpen = action.payload;
    },
    updateNavBar: (state, action) => {
      state.cartCounter = action.payload;
    },
    updateCart: (state, action) => {
      state.cartState = action.payload;
    },
    updateOrder: (state, action) => {
      state.orderCounter = action.payload;
    },
    updateWishListCount: (state, action) => {
      state.wishListCount = action.payload;
    },
    updateProfile: (state, action) => {
      state.updateProfile = action.payload;
    },
    setCouponCode: (state, action) => {
      state.couponCodeValue = action.payload;
    },
    setCouponCodeNull: (state) => {
      state.couponCodeValue = "";
    },
    updateLoginStatus: (state) => {
      state.loginStatus = true;
    },
    updatePopups: (state, action) => {
      state.showPopups = action.payload;
    },
    updateOverAllPrice: (state, action) => {
      if (action.payload.action == "initial") {
        state.overallPrice = action.payload.amount
      }
      if (action.payload.action == "dec" && !(state.overallPrice - action.payload.amount < 0)) {


        if (action.payload.action == "dec") {

          state.overallPrice = (state.overallPrice - action.payload.amount);
        }
      }
      else if (action.payload.action == "dec" && (state.overallPrice - action.payload.amount) < 0) {
        state.overallPrice = 0;
      }
      if (action.payload.action == "inc") {
        state.overallPrice = (state.overallPrice + action.payload.amount);
      }
      if (action.payload.action == "ordered") {
        if (true) {
          state.overallPrice = 0;
        }
        // setOverAllPrice(0);
      }

    },
  },
});

export const {
  setAuthData,
  setDrawerOpen,
  updateNavBar,
  updateWishListCount,
  updateProfile,
  setCouponCode,
  updateLoginStatus,
  updatePopups,
  updateOrder,
  updateOverAllPrice,
  updateCart
} = authSlice.actions;

export default authSlice.reducer;
