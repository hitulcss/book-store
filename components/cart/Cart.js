"use client";

import React, { useEffect, useState } from "react";
import "./Cart.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import { AiOutlineDelete } from "react-icons/ai";
import Books from "@/components/books/Books";
import "react-toastify/dist/ReactToastify.css";
import Delivery_Address from "@/components/Delivery_Popup/Delivery_Address";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";
import EmptyCart from "@/components/empty_cart/EmptyCart";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import toast from "react-hot-toast";
import TagManager from "react-gtm-module";
import CloseIcon from "@mui/icons-material/Close";
import { load } from "@cashfreepayments/cashfree-js";
import { GoHomeFill } from "react-icons/go";
import { pushToDataLayer } from "@/gtm/gtm";
import AddCouponCode from "@/components/CouponSidebar/AddCouponCode";
import Loader from "@/components/Loader/Loader";
import location from "../../public/images/location.png";
import {
  postCartData,
  similarProducts,
  deleteProductFromCarts,
  getAddressData,
} from "@/api/cart_helper";
import useWindowSize from "react-use/lib/useWindowSize";
import { postCODOrderData, postCoponCodeData } from "@/api/payment_helper";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import AddressSidebar from "./AddressSidebar/AddressSidebar";

import {
  updateNavBar,
  updateOrder,
  updateOverAllPrice,
} from "@/store/slices/auth-slice";
import ReactConfetti from "react-confetti";
import { LuPlus } from "react-icons/lu";
import { Divider } from "@mui/material";
import { Tune } from "@mui/icons-material";
let finalAmount = 0;

const Quantity = ({
  handleVerifyCouponCode,
  quantity_of_item,
  maxPurchaseQty,
  item,
  setCouponReset,
  deletedId,
  setCouponCode,
  couponCode,
  inStock,
  setCart,
  setVerifyCouponResponse,
  verifyCouponResponse,
}) => {
  const to = `/product/${item?.slug}`;
  let loadingForCart = false;
  const dispatch = useDispatch();

  return (
    <>
      <div className="cart_detail_left">
        <div
          className="img_container cart-img-container"
          style={{ overflow: "hidden", cursor: "pointer" }}
        >
          <img src={item.featuredImage} alt="bookcover" />
        </div>

        <div className="cart_book_details">
          <h4 style={{ cursor: "pointer" }}>{item.title}</h4>
          <div className="quantity">
            <p>Quantity: </p>
            {loadingForCart && item?.id == deletedId ? (
              <CircularProgress color="secondary" />
            ) : (
              <p className="counter">
                <span
                  onClick={async () => {
                    if (parseInt(quantity_of_item) == 1) {
                      dispatch(
                        updateOverAllPrice({
                          action: "dec",
                          amount: parseInt(item.salePrice),
                        })
                      );

                      const data = await deleteProductFromCarts(item?.id);
                      if (data?.status) {
                        const details = await postCartData();
                        dispatch(updateNavBar({ added: true, id: item?.id }));
                        setCart(details);
                      }
                      similarProducts();
                      setCouponReset(false);
                      setVerifyCouponResponse(null);
                      setCouponCode("");
                    } else {
                      if (couponCode !== "" && verifyCouponResponse?.status) {
                        handleVerifyCouponCode();
                      }
                      const data = await postCartData({
                        productId: item?.id,
                        productQty: parseInt(quantity_of_item) - 1,
                      });

                      if (data.status) {
                        toast.success("Quantity Updated");
                        setCart(data);
                      }
                      dispatch(
                        updateOverAllPrice({
                          action: "dec",
                          amount: parseInt(item.salePrice),
                        })
                      );
                    }
                  }}
                >
                  -
                </span>
                {parseInt(quantity_of_item)}{" "}
                <span
                  onClick={async () => {
                    if (
                      parseInt(quantity_of_item) < maxPurchaseQty &&
                      parseInt(quantity_of_item) + 1 <= parseInt(inStock)
                    ) {
                      if (couponCode !== "" && verifyCouponResponse?.status) {
                        handleVerifyCouponCode();
                      }
                      const data = await postCartData({
                        productId: item?.id,
                        productQty: parseInt(quantity_of_item) + 1,
                      });
                      if (data.status) {
                        toast.success("Quantity Updated");
                        setCart(data);
                      }
                      dispatch(
                        updateOverAllPrice({
                          action: "inc",
                          amount: parseInt(item.salePrice),
                        })
                      );
                    } else {
                      // console.log(quantity_of_item , inStock)
                      if (parseInt(quantity_of_item) + 1 > parseInt(inStock)) {
                        toast.error("This quantity is not in stock");
                      } else {
                        toast.error("Max Quantity Reached !!");
                      }
                      // toast.error("Max Quantity Reached !!")
                    }
                  }}
                >
                  + { }
                </span>
              </p>
            )}
          </div>

          <div
            className="remove"
            onClick={async () => {
              // setDeletedId((prev) => [...prev, item?.id])
              // setCartQuantity(cartQuantity - 1)

              const data = await deleteProductFromCarts(item?.id);
              if (data?.status) {
                const details = await postCartData();
                setCart(details);
                dispatch(updateNavBar({ added: true, id: item?.id }));
              }
              similarProducts();
              setCouponReset(false);
              setVerifyCouponResponse(null);
              setCouponCode("");
              // setPrice(
              //   "dec",
              //   parseInt(quantity_of_item) * parseInt(item.salePrice)
              // );
              dispatch(
                updateOverAllPrice({
                  action: "dec",
                  amount: parseInt(quantity_of_item) * parseInt(item.salePrice),
                })
              );
            }}
          >
            <AiOutlineDelete
              className="delete_symbol"
              style={{ color: "FD0303" }}
            />
            Remove
          </div>
        </div>
      </div>

      <div className="cart_detail_right" id="box">
        ₹{item.salePrice * parseInt(quantity_of_item)}
      </div>
    </>
  );
};

const Cart = ({ similarProduct }) => {
  const route = useRouter();
  const dispatch = useDispatch();
  const { couponCodeValue, overallPrice, cartState } = useSelector(
    (state) => state.auth
  );
  const searchParams = "";
  const [cart, setCart] = useState([]);
  const [isAddressCod, setIsAddressCod] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [verifyCouponResponse, setVerifyCouponResponse] = useState(null);
  // const [overallPrice, setOverAllPrice] = useState(0);

  let cashfree;
  let insitialzeSDK = async function () {
    cashfree = await load({
      // mode: "sandbox",
      mode: "production",
    });
  };

  insitialzeSDK();

  const [loading, setLoading] = useState(true);
  const addToCart = async () => {
    const resCart = await postCartData();
    // setLoading(false)
    dispatch(updateNavBar({ added: true, id: Math.random() }));
    setCart(resCart);
    const value = resCart?.data?.reduce((total, item) => {
      return total + parseFloat(item.salePrice) * item?.quantity;
    }, 0);
    dispatch(updateOverAllPrice({ action: "initial", amount: value }));
    setLoading(false);
    // setOverAllPrice(value);
  };

  useEffect(() => {
    addToCart();
  }, [cartState]);

  const [addressId, setAddressId] = useState("");
  const [couponId, setCouponId] = useState("");
  const [showLoader, setShowLoader] = useState(false);
  const [couponValue, setCouponValue] = useState({ type: "", value: "" });
  const [couponMsg, setCouponMsg] = useState("");
  const [orderId, setOrderId] = useState();

  const [paymentOption, setPaymentOption] = useState("payOnline");

  const [shippingCharges, setShippingCharges] = useState(0);

  const handlePaymentOption = (option) => {
    // debugger;
    if (cart?.data?.length == 0 || overallPrice == 0) {
      setShippingCharges(0);
    } else if (option === "payOnline") {
      setShippingCharges(0);
    } else if (option == "COD") {
      setShippingCharges(40);
    }
    setPaymentOption(option);
  };

  useEffect(() => {
    if (paymentOption) {
      pushToDataLayer({
        ecommerce: null,
      });
      pushToDataLayer({
        event: "add_payment_info",
        ecommerce: {
          payment_type: paymentOption,
        },
      });
    }
  }, [paymentOption]);
  useEffect(() => {
    if (cart?.data?.length === 0) {
      dispatch(updateOverAllPrice("ordered", 0));
    }
  }, [cart?.data]);

  useEffect(() => {
    if (couponCodeValue) {
      setCouponCode(couponCodeValue);
      const handleVerifyCouponCode = async () => {
        let helper = [];
        const products = cart?.data?.map((item) => {
          return helper.push(item?.id);
        });

        setCouponReset(true);
        dispatch(setCouponCodeNull());
        const data = {
          couponCode: couponCodeValue,
          // link: item?.link,
          linkWith: helper,
          link: "product",
        };
        if (couponCodeValue !== "") {
          const res = await postCoponCodeData(data);
          if (
            res?.msg == "Coupon Code Not Found Or Expired" ||
            res?.msg == "Invalid Coupon Code"
          ) {
            toast.error(res?.msg);
          } else if (res?.msg == "Coupon Applied") {
            setVerifyCouponResponse(res);
            toast.success("Coupon Applied");
            setShowiReactConfetti(true);
          }
          setTimeout(() => {
            setShowiReactConfetti(false);
          }, 5000);
        } else {
          toast.error("Enter Valid Coupon");
        }
      };
      handleVerifyCouponCode();
    }
  }, [couponCodeValue]);

  const storeInitiatePayment = async (details) => {
    // console.log(details)
    const token = localStorage.getItem("token");
    const authToken = token;
    const config = {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
    };
    const data = { ...details, platform: "publication" };

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL_AUTH}/payment/store_initiate_payment`,
      // `http://localhost:3002/api/v1/payment/initiate_payment`,
      data,
      config
    );
    if (response?.data?.status) {
      dispatch(updateOrder({ ordered: true, id: Math.random() }));
    }
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let orderid = localStorage.getItem("orderId");
    pushToDataLayer({
      ecommerce: null, // Clear the previous ecommerce object.
    });
    pushToDataLayer({
      event: "purchase",
      ecommerce: {
        transaction_id: orderid ?? "",
        value: cart?.amount,
        // tax: 3.60,
        shipping: parseInt(cart?.shippingCharges),
        currency: "INR",
        coupon: cart?.coupon,
        items: cart?.cart?.map((item) => {
          return {
            item_id: item.id,
            item_name: item.title,
            affiliation: item.category.title,
            coupon: "",
            discount: parseInt(item.regularPrice) - parseInt(item.salePrice),
            index: 0,
            item_category: item.categories[0] ? item.categories[0]?.title : "",
            item_category2: item.categories[1] ? item.categories[1]?.title : "",
            item_category3: item.categories[2] ? item.categories[2]?.title : "",
            item_category4: item.categories[3] ? item.categories[3]?.title : "",
            item_category5: item.categories[4] ? item.categories[4]?.title : "",
            item_brand: "Book",
            price: parseInt(item.salePrice),
            quantity: 1,
          };
        }),
      },
    });

    localStorage.removeItem("cart");
    localStorage.removeItem("orderId");
    setTimeout(() => {
      setVerifyCouponResponse("");
    }, 2000);
    // console.log(response?.data?.data);
    return response?.data?.data;
  };

  const handleAddStoreProduct = async (total, cart) => {
    // debugger;
    const data = await postCartData();

    setCart(data);
    pushToDataLayer({
      ecommerce: null,
    });
    pushToDataLayer({
      event: "begin_checkout",
      coupon: verifyCouponResponse?.status
        ? verifyCouponResponse?.data?.couponCode
        : "",
      paymentOption: paymentOption,
      ecommerce: {
        items: data.data?.map((item) => {
          return {
            item_id: item.id,
            item_name: item.title,
            affiliation: item.category.title,

            discount: parseInt(item.regularPrice) - parseInt(item.salePrice),
            index: 0,
            item_brand: "Book",
            item_category: item.category.title,
            price: parseInt(item.salePrice),
            quantity: parseInt(item.quantity),
          };
        }),
      },
    });

    setTimeout(async () => {
      // console.log(cart)
      let helper = [];
      const products = cart?.data?.map((item) => {
        return helper.push({ productId: item?.id, quantity: item?.quantity });
      });

      const amount = verifyCouponResponse?.status
        ? verifyCouponResponse?.data?.couponType == "percentage"
          ? overallPrice -
          (overallPrice * verifyCouponResponse?.data?.couponValue) / 100
          : overallPrice - verifyCouponResponse?.data?.couponValue
        : overallPrice;
      //setting item for prchase even
      localStorage.setItem(
        "cart",
        JSON.stringify({
          cart: cart.data,
          coupon: verifyCouponResponse?.status
            ? verifyCouponResponse?.data?.couponCode
            : "",
          amount: amount,
          shippingCharges: shippingCharges,
        })
      );

      if (amount < 0 || amount == 0) {
        toast.error("Amount can not be zero ");
      }
      if (amount !== 0 && amount > 0) {
        const dataForGenerate = {
          products: helper,
          // totalAmount: amount.toFixed(2),
          totalAmount: parseFloat(
            parseFloat(amount.toFixed(2)) + parseInt(shippingCharges)
          ),
          // totalAmount: 1.1,
          couponId: verifyCouponResponse?.status
            ? verifyCouponResponse?.data?.id
            : null,
          // couponId: "657697aab5400554eec28060",
          deliveryCharges: shippingCharges,
          addressId: selectedAddress?.id,
          // orderType : 'prePaid'
        };
        setShowLoader(true);
        if (selectedAddress !== "") {
          const userInfo = JSON.parse(localStorage.getItem("userDetails"));
          const tagManagerArgs = {
            dataLayer: {
              userId: userInfo?.mobileNumber,
              userProject: dataForGenerate,
              page: "placeOrderPage",
            },
            dataLayerName: "PageDataLayer",
          };
          TagManager.dataLayer(tagManagerArgs);

          try {
            const response = await storeInitiatePayment(dataForGenerate);
            let sessionId = response?.sessionId;
            setOrderId(response?.orderId);

            localStorage.setItem("orderId", response?.orderId);
            let checkoutOptions = {
              paymentSessionId: sessionId,
              redirectTarget: "_modal",
            };
            cashfree.checkout(checkoutOptions).then((res) => {
              setShowLoader(false);
              // dispatch(updateOverAllPrice({ action: "ordered", amount: 0 }));
              // setPrice("ordered", 0);
            });
          } catch (error) {
            console.log(error);
          }
        } else {
          toast.error("Select delivery address");
        }
      }
    }, 200);
  };

  const handleCODOrder = async (total, cart) => {
    if (isAddressCod?.COD == "Y") {
      let helper = [];
      const products = cart?.data?.map((item) => {
        return helper.push({ productId: item?.id, quantity: item?.quantity });
      });

      pushToDataLayer({
        ecommerce: null,
      });
      pushToDataLayer({
        event: "begin_checkout",
        coupon: verifyCouponResponse?.status
          ? verifyCouponResponse?.data?.couponCode
          : "",
        paymentOption: paymentOption,
        ecommerce: {
          items: cart.data?.map((item) => {
            return {
              item_id: item.id,
              item_name: item.title,
              affiliation: item.category.title,

              discount: parseInt(item.regularPrice) - parseInt(item.salePrice),
              index: 0,
              item_brand: "Book",
              item_category: item.category.title,
              price: parseInt(item.salePrice),
              quantity: parseInt(item.quantity),
            };
          }),
        },
      });

      const amount = verifyCouponResponse?.status
        ? verifyCouponResponse?.data?.couponType == "percentage"
          ? overallPrice -
          (overallPrice * verifyCouponResponse?.data?.couponValue) / 100
          : overallPrice - verifyCouponResponse?.data?.couponValue
        : overallPrice;

      localStorage.setItem(
        "cart",
        JSON.stringify({
          cart: cart.data,
          coupon: verifyCouponResponse?.status
            ? verifyCouponResponse?.data?.couponCode
            : "",
          amount: amount,
          shippingCharges: shippingCharges,
        })
      );
      if (amount < 0 || amount == 0) {
        toast.error("Amount can not be zero ");
      }
      if (amount !== 0 && amount > 0) {
        const dataForGenerate = {
          products: helper,
          totalAmount:
            parseFloat(amount.toFixed(2)) + parseInt(shippingCharges),
          // totalAmount: 1.1,
          couponId: verifyCouponResponse?.status
            ? verifyCouponResponse?.data?.id
            : null,
          // couponId: "657697aab5400554eec28060",
          addressId: selectedAddress?.id,
          deliveryCharges: shippingCharges,
          orderType: "COD",
        };
        setShowLoader(true);
        if (selectedAddress !== "") {
          const userInfo = JSON.parse(localStorage.getItem("userDetails"));
          const tagManagerArgs = {
            dataLayer: {
              userId: userInfo?.mobileNumber,
              userProject: dataForGenerate,
              page: "placeOrderPage",
            },
            dataLayerName: "PageDataLayer",
          };
          // console.log("Aftertri", tagManagerArgs)
          TagManager.dataLayer(tagManagerArgs);

          // initiatePayment(dataForGenerate);
          const res = await postCODOrderData(dataForGenerate);
          if (res.status) {
            dispatch(updateOrder({ ordered: true, id: Math.random() }));

            route.push("/orders");
          }
        } else {
          toast.error("Select delivery Address");
        }
      }
    } else {
      toast.error("Cash on delivery not available on this address!!");
    }
  };

  // console.log(addressId)
  const setValues = (item) => {
    if (verifyCouponResponse) {
      setCouponReset(true);
      if (
        verifyCouponResponse?.msg == "Coupon Code Not Found Or Expired" ||
        verifyCouponResponse?.msg == "Invalid Coupon Code"
      ) {
        toast.error(verifyCouponResponse?.msg);
      } else if (verifyCouponResponse !== "") {
        toast.success("Coupon Applied");
      }
    }
  };
  const handleAddCoupon = (item, use) => {
    if (use == "remove") {
      setCouponId("");
      setCouponValue({
        type: "",
        value: "",
      });
    } else if (use == "apply") {
      handleVerifyCoupon(item);
      setValues(item);
    }
  };
  const [deletedId, setDeletedId] = useState([]);

  const [couponReset, setCouponReset] = useState(true);
  const [showiReactConfetti, setShowiReactConfetti] = useState(true);
  const handleCouponInput = (e) => {
    let value = e.target.value;
    setCouponCode(value?.toUpperCase());
  };

  const handleVerifyCouponCode = async () => {
    let helper = [];
    const products = cart?.data?.map((item) => {
      return helper.push(item?.id);
    });

    setCouponReset(true);
    const data = {
      couponCode: couponCode,
      // link: item?.link,
      linkWith: helper,
      link: "product",
    };
    if (couponCode !== "") {
      const res = await postCoponCodeData(data);
      // console.log( 661 , res)
      if (
        res?.msg == "Coupon Code Not Found Or Expired" ||
        res?.msg == "Invalid Coupon Code"
      ) {
        toast.error(res?.msg);
      } else if (res?.msg == "Coupon Applied") {
        setVerifyCouponResponse(res);
        toast.success("Coupon Applied");
        setShowiReactConfetti(true);
      }
      setTimeout(() => {
        setShowiReactConfetti(false);
      }, 5000);
    } else {
      toast.error("Enter Valid Coupon");
    }
  };
  const handleVerifyCoupon = (item) => {
    let helperForCoupon = [];
    const products = cart?.data?.map((item) => {
      return helperForCoupon.push(item?.id);
    });

    const data = {
      couponCode: item?.couponCode,
      link: item?.link,
      linkWith: item?.link == "product" ? helperForCoupon : "",
    };
    // console.log('data182', data)
    // verifyCoupon(data);
  };

  //from apply coupon
  let trigger = true;

  useEffect(() => {
    // console.log(window.location);
    if (
      location?.state?.from == "apply-coupon" &&
      trigger &&
      couponCode !== ""
    ) {
      trigger = false;

      handleVerifyCouponCode();
    }
  }, []);

  let total = 0;

  const [open, setOpen] = useState(false);
  const { width, height } = useWindowSize();
  const [selectedAddress, setSelectedAddress] = useState(-1);

  const getAllStoreAddress = async () => {
    const resAddress = await getAddressData();
    if (resAddress?.data?.length > 0) {
      handlePincodeChecker(resAddress?.data[0]?.pinCode);
      setSelectedAddress(resAddress?.data[0]);
    }
  };

  useEffect(() => {
    getAllStoreAddress();
  }, []);

  const [pinCodeChecker, setPinCodeChecker] = useState("");

  const checkPincode = (res, value) => {
    if (value) {
      for (let i = 0; i <= res?.length; i++) {
        if (res[i]?.Pincode == parseInt(value)) {
          setPinCodeChecker("Found");
          if (res[i]) {
            setIsAddressCod(res[i]);
            getPinCodeDetails(value);
          }

          return;
        }

        setPinCodeChecker("Not Found");
      }
    } else {
      // getPinCodeDetails('')
      setPinCodeChecker("Enter Valid");
    }
  };

  useEffect(() => {
    if (pinCodeChecker !== "Found") getPinCodeDetails("0");
  }, [pinCodeChecker]);

  const handlePincodeChecker = async (value) => {
    try {
      const res = await import("@/components/book_details/pinCode.json");

      checkPincode(res, value);
    } catch (err) {
      console.log(err);
    }
  };

  const getPinCodeDetails = async (pinCode) => {
    const token = localStorage.getItem("token");
    const authToken = token;
    const config = {
      headers: {
        "content-type": "application/json",
        // Authorization: `Bearer ${authToken}`,/
      },
    };
    axios
      .get(`https://api.postalpincode.in/pincode/${pinCode}`, config)
      .then((res) => {
        // console.log(res?.data[0]?.PostOffice[0]?.District)
        setAddressDetails((prev) => ({
          ...prev,
          city: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.District
                : ""
              : ""
            : "",
        }));
        setAddressDetails((prev) => ({
          ...prev,
          state: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.State
                : ""
              : ""
            : "",
        }));
        setAddressDetails((prev) => ({
          ...prev,
          country: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Country
                : ""
              : ""
            : "",
        }));
        setAddressDetails((prev) => ({
          ...prev,
          streetAddress: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Name
                : ""
              : ""
            : "",
        }));
        // setPinCodeDetails(res?.data);
      })
      .catch((e) => console.log(e));
  };

  const getUpdatePinCodeDetails = async (pinCode) => {
    const token = localStorage.getItem("token");
    const authToken = token;
    const config = {
      headers: {
        "content-type": "application/json",
        // Authorization: `Bearer ${authToken}`,/
      },
    };
    axios
      .get(`https://api.postalpincode.in/pincode/${pinCode}`, config)
      .then((res) => {
        // console.log(res?.data[0]?.PostOffice[0]?.District)
        setEditedValues((prev) => ({
          ...prev,
          city: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.District
                : ""
              : ""
            : "",
        }));
        setEditedValues((prev) => ({
          ...prev,
          state: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.State
                : ""
              : ""
            : "",
        }));
        setEditedValues((prev) => ({
          ...prev,
          country: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Country
                : ""
              : ""
            : "",
        }));
        setEditedValues((prev) => ({
          ...prev,
          streetAddress: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Name
                : ""
              : ""
            : "",
        }));
        // setPinCodeDetails(res?.data);
      })
      .catch((e) => console.log(e));
  };

  const [addDeliveryAddress, setAddDeliveryAdderss] = useState(false);

  return (
    <>
      {verifyCouponResponse?.status && showiReactConfetti && (
        <ReactConfetti width={width} height={height} />
      )}

      <div className="cart_wrapper">
        {loading ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "60vh",
            }}
          >
            <Loader />
          </div>
        ) : (
          <Wrapper>
            <p className="cart_heading">
              <span
                style={{ cursor: "pointer" }}
                onClick={() => route.push("/")}
              >
                <GoHomeFill />
              </span>
              <span>
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#arrow_svg__a)">
                    <path
                      d="M6.586 6.001 4.111 3.526l.707-.707L8 6.001 4.818 9.183l-.707-.707 2.475-2.475Z"
                      fill="#757575"
                    ></path>
                  </g>
                  <defs>
                    <clipPath id="arrow_svg__a">
                      <path fill="#fff" d="M0 0h12v12H0z"></path>
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <span className="primary_color">My Cart</span>
            </p>

            <div className="cart_container">
              <div className="left_cart_cointainer" data-aos="fade-right">
                {cart?.data?.length > 0 ? (
                  cart?.data?.map((item, index) => {
                    total =
                      parseInt(total) +
                      parseInt(item?.salePrice) * parseInt(item?.quantity);
                    return (
                      <div
                        className="cart_left"
                        key={index}
                        onClick={() => setDeletedId(item?.id)}
                      >
                        <Quantity
                          quantity_of_item={item?.quantity}
                          maxPurchaseQty={item?.maxPurchaseQty}
                          // setPrice={setPrice}
                          // deleteProductFromCarts={deleteProductFromCarts}
                          inStock={item?.inStock}
                          item={item}
                          total={total}
                          cart={cart?.data}
                          setDeletedId={setDeletedId}
                          deletedId={deletedId}
                          setCouponCode={setCouponCode}
                          couponCode={couponCode}
                          // setOverAllPrice={setOverAllPrice}
                          overallPrice={overallPrice}
                          setCart={setCart}
                          handleVerifyCouponCode={handleVerifyCouponCode}
                          setCouponReset={setCouponReset}
                          setShippingCharges={setShippingCharges}
                          paymentOption={paymentOption}
                          handlePaymentOption={handlePaymentOption}
                          dispatch={dispatch}
                          setVerifyCouponResponse={setVerifyCouponResponse}
                          verifyCouponResponse={verifyCouponResponse}
                        />
                      </div>
                    );
                    // }
                  })
                ) : (
                  <EmptyCart />
                )}
              </div>

              {cart?.data?.length > 0 && (
                <div className="cart_right">
                  <div className="rewards" data-aos="fade-left"></div>
                  <div className="order_details" data-aos="fade-left">
                    <h2>Order Details</h2>
                    <p style={{ border: "1px solid #e2e2e2" }}></p>
                    <div className="cart_price">
                      <div className="price_upper">
                        <p>Product Total({cart?.data?.length} Items)</p>
                        <p className="bold">₹{overallPrice}</p>
                      </div>
                      <div className="price_lower">
                        <p>Shipping charges</p>
                        <p style={{ color: "green" }}>
                          {shippingCharges == 0
                            ? "Free"
                            : ` + ₹${shippingCharges}`}
                        </p>
                      </div>
                      <div className="coupon_applied_container">
                        {" "}
                        <div className="coupon_applied">
                          <LocalOfferIcon
                            fontSize="small"
                            sx={{ color: "var(--primaryColor)" }}
                          />
                          <input
                            type="text"
                            className="coupon_input"
                            placeholder="Have Coupon Code?"
                            onChange={handleCouponInput}
                            value={couponCode}
                          />
                          <span
                            className="coupon_input_select_button primary_color"
                            onClick={() => handleVerifyCouponCode()}
                          >
                            Apply
                          </span>
                          {verifyCouponResponse?.status && (
                            <span
                              className="coupon_input_select_button primary_color cross_coupon"
                              onClick={() => {
                                setCouponReset(false);
                                setVerifyCouponResponse(null);
                                setCouponCode("");
                              }}
                            >
                              <CloseIcon sx={{ fontSize: "20px", mt: 0.5 }} />
                            </span>
                          )}
                        </div>
                        <AddCouponCode
                          amount={
                            (verifyCouponResponse?.status
                              ? verifyCouponResponse?.data?.couponType ==
                                "percentage"
                                ? (
                                  overallPrice -
                                  (overallPrice *
                                    verifyCouponResponse?.data?.couponValue) /
                                  100
                                ).toFixed(2)
                                : overallPrice -
                                verifyCouponResponse?.data?.couponValue
                              : overallPrice) < 0
                              ? 0
                              : verifyCouponResponse?.status
                                ? verifyCouponResponse?.data?.couponType ==
                                  "percentage"
                                  ? (
                                    overallPrice +
                                    shippingCharges -
                                    (overallPrice *
                                      verifyCouponResponse?.data?.couponValue) /
                                    100
                                  ).toFixed(2)
                                  : overallPrice +
                                  shippingCharges -
                                  verifyCouponResponse?.data?.couponValue
                                : overallPrice + shippingCharges
                          }
                          setCouponCode={setCouponCode}
                          couponCode={couponCode}
                          handleCouponInput={handleCouponInput}
                          handleVerifyCouponCode={handleVerifyCouponCode}
                          deliveryCharges={shippingCharges}
                          cartTotalValue={overallPrice}
                        />
                      </div>

                      {verifyCouponResponse?.status && couponReset && (
                        <div className="price_lower">
                          <p>
                            EXTRA{" "}
                            {verifyCouponResponse?.data?.couponType ==
                              "percentage"
                              ? `${verifyCouponResponse?.data?.couponValue}%`
                              : `₹${verifyCouponResponse?.data?.couponValue}`}{" "}
                            OFF APPLIED
                          </p>
                          <p style={{ color: "green " }}>
                            - ₹{" "}
                            {verifyCouponResponse?.data?.couponType ==
                              "percentage"
                              ? (overallPrice *
                                verifyCouponResponse?.data?.couponValue) /
                              100
                              : verifyCouponResponse?.data?.couponValue}
                          </p>
                        </div>
                      )}
                    </div>
                    <p style={{ border: "1px solid #e2e2e2" }}></p>
                    <div className="total_amount">
                      <p>Total Amount</p>
                      <p className="bold">
                        ₹
                        {(verifyCouponResponse?.status
                          ? verifyCouponResponse?.data?.couponType ==
                            "percentage"
                            ? (
                              overallPrice -
                              (overallPrice *
                                verifyCouponResponse?.data?.couponValue) /
                              100
                            ).toFixed(2)
                            : overallPrice -
                            verifyCouponResponse?.data?.couponValue
                          : overallPrice) < 0
                          ? 0
                          : verifyCouponResponse?.status
                            ? verifyCouponResponse?.data?.couponType ==
                              "percentage"
                              ? (
                                overallPrice +
                                shippingCharges -
                                (overallPrice *
                                  verifyCouponResponse?.data?.couponValue) /
                                100
                              ).toFixed(2)
                              : overallPrice +
                              shippingCharges -
                              verifyCouponResponse?.data?.couponValue
                            : overallPrice + shippingCharges}
                      </p>
                    </div>

                    <Divider />
                    <div className="select-pay-mode">
                      <h2>Select Payment Mode</h2>
                      <Divider />
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          justifyContent: "flex-start",
                          padding: "13px",
                        }}
                      >
                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                          }}
                        >
                          <input
                            type="radio"
                            value="COD"
                            checked={paymentOption == "COD"}
                            onChange={() => handlePaymentOption("COD")}
                          />
                          Cash On Delivery
                        </label>
                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                          }}
                        >
                          <input
                            type="radio"
                            value="online"
                            checked={paymentOption == "payOnline"}
                            onChange={() => handlePaymentOption("payOnline")}
                          />
                          Pay Online
                        </label>
                      </div>
                    </div>


                    <Divider />


                    <div className="delivery-add-pay-mode">
                      <h2>Delivery Address</h2>
                      {selectedAddress == -1 && (
                        <div className="address-sidebar-inner">
                          <div
                            onClick={() => {
                              setOpen(true);

                              setAddDeliveryAdderss(true);
                            }}
                          >
                            {" "}
                            <img src={location.src} alt="" />
                            <div>
                              {" "}
                              <LuPlus className="add-icon" /> Add Delivery
                              Address
                            </div>
                          </div>
                        </div>
                      )}
                      {selectedAddress !== -1 && (
                        <div className="step-2" style={{ padding: "1px" }}>
                          <div className="main-add">
                            <div className="main-add-upper">
                              <label>
                                <span>{selectedAddress?.name}</span>
                              </label>
                              <p onClick={() => setOpen(true)}>Change</p>
                            </div>

                            <Divider />
                            <div className="addresss">
                              {" "}
                              <p>
                                {`${selectedAddress?.streetAddress}, ${selectedAddress?.city}, ${selectedAddress?.state}, ${selectedAddress?.country} `}
                                {`${selectedAddress?.pinCode} `}
                              </p>
                              <h3>+91 - {selectedAddress?.phone}</h3>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <Divider />

                    <div className="place_oder_btn">
                      {/* <Delivery_Address
                        setIsAddressCod={setIsAddressCod}
                        isAddressCod={isAddressCod}
                        shippingCharges={shippingCharges}
                        cart={cart}
                        amount={
                          (verifyCouponResponse?.status
                            ? verifyCouponResponse?.data?.couponType ==
                              "percentage"
                              ? (
                                  overallPrice -
                                  (overallPrice *
                                    verifyCouponResponse?.data?.couponValue) /
                                    100
                                ).toFixed(2)
                              : overallPrice -
                                verifyCouponResponse?.data?.couponValue
                            : overallPrice) < 0
                            ? 0
                            : verifyCouponResponse?.status
                            ? verifyCouponResponse?.data?.couponType ==
                              "percentage"
                              ? (
                                  overallPrice +
                                  shippingCharges -
                                  (overallPrice *
                                    verifyCouponResponse?.data?.couponValue) /
                                    100
                                ).toFixed(2)
                              : overallPrice +
                                shippingCharges -
                                verifyCouponResponse?.data?.couponValue
                            : overallPrice + shippingCharges
                        }
                        setAddressId={setAddressId}
                        addressId={addressId}
                      /> */}

                      {/* {cart?.data?.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            marginTop: "10px",
                            justifyContent: "flex-start",
                          }}
                        >
                          <label
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            <input
                              type="radio"
                              value="COD"
                              checked={paymentOption == "COD"}
                              onChange={() => handlePaymentOption("COD")}
                            />
                            Cash On Delivery
                          </label>
                          <label
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                          >
                            <input
                              type="radio"
                              value="online"
                              checked={paymentOption == "payOnline"}
                              onChange={() => handlePaymentOption("payOnline")}
                            />
                            Pay Online
                          </label>
                        </div>
                      )} */}

                      <button
                        onClick={() => {
                          if (selectedAddress !== "") {
                            paymentOption == "payOnline"
                              ? handleAddStoreProduct(total, cart)
                              : handleCODOrder(total, cart);
                          } else {
                            toast.error("Select Address");
                          }
                        }}
                        style={{ marginTop: "20px" }}
                      >
                        {" "}
                        Place Order
                      </button>

                      <AddressSidebar
                        open={open}
                        setOpen={setOpen}
                        setIsAddressCod={setIsAddressCod}
                        isAddressCod={isAddressCod}
                        setSelectedAddress={setSelectedAddress}
                        selectedAddress={selectedAddress}
                        setAddDeliveryAdderss={setAddDeliveryAdderss}
                        addDeliveryAddress={addDeliveryAddress}
                      />

                      {showLoader && (
                        <CircularProgress
                          sx={{ marginLeft: "120px", marginTop: "20px" }}
                          color="secondary"
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {similarProduct.data?.length > 0 && <div className="similar_pro">
              <h1>
                <span style={{ color: "var(--primaryColor)" }}>Similar</span>{" "}
                Products
              </h1>
              <Books from="similar" categoryData={similarProduct.data} />
            </div>}
          </Wrapper>
        )}
      </div>
    </>
  );
};

export default Cart;
