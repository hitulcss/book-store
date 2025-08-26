"use client";
import React, { useContext, useEffect, useState, useRef } from "react";
import "./Orders.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import bookcover1 from "../../public/images/bookdetails/bookcover1.png";
import EmptyOrders from "../empty_orders/EmptyOrder";
import { FiArrowLeftCircle } from "react-icons/fi";
import { FiArrowRightCircle } from "react-icons/fi";
import toast, { Toaster } from "react-hot-toast";
import { IoMdHome } from "react-icons/io";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  Modal,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import CancelIcon from "@mui/icons-material/Close";
import OrderDetails from "./order-details/OrderDetais";
import Loader from "../../components/Loader/Loader";
import { getAllOrederData, cancelOrder } from "@/api/order_helper";
import { useRouter } from "next/navigation";
import Image from "next/image";

const Orders = () => {
  const route = useRouter();
  const [orderBoxId, setOrderBoxId] = useState("");
  const [imageLength, setImageLength] = useState(0);

  //Loading
  const [loading, setLoading] = useState(true);

  //orderDetails

  const [orderDetails, setOrderDetails] = useState({ show: false, data: {} });
  const [storeOrders, setStoreOrders] = useState({ data: [] });

  const order_box = [
    {
      orderId: "SDPB3/001",
      orderDate: "28-06-2024",
      paymentMode: "Online",
      paymentStatus: "Successfull",
      amount: "₹3,299",
    },
    {
      orderId: "SDPB3/001",
      orderDate: "28-06-2024",
      paymentMode: "Online",
      paymentStatus: "Successfull",
      amount: "₹3,299",
    },
    {
      orderId: "SDPB3/001",
      orderDate: "28-06-2024",
      paymentMode: "Online",
      paymentStatus: "Successfull",
      amount: "₹3,299",
    },
  ];

  const order_books = [
    {
      img: bookcover1,
      title: "Dsssb Tgt Samajik Vigyan All In One (Hindi Medium)",
      quantity: "1",
    },
    {
      img: bookcover1,
      title: "Dsssb Tgt Samajik Vigyan All In One (Hindi Medium)",
      quantity: "1",
    },
    {
      img: bookcover1,
      title: "Dsssb Tgt Samajik Vigyan All In One (Hindi Medium)",
      quantity: "1",
    },
  ];

  const filters = [
    "all",
    "processing",
    "placed",
    "shipped",
    "inTransit",
    "outForDelivery",
    "delivered",
    "pending",
    "cancelled",
    "userCancelled",
    "customerReturn",
    "courierReturn",
    "packed",
  ];

  const [bankDetails, setBankDetails] = useState();
  const handleChange = (e) => {
    const { name, value } = e.target;

    setBankDetails((prev) => ({ ...prev, [name]: value }));
  };
  const [size, setSize] = useState(0);
  const [count, setCount] = useState();
  const [openModel, setOpenModel] = useState(false);
  const [isAccountDetails, setIsAccountDetails] = useState(false);
  const [accounDetails, setAccountDetails] = useState({});

  const handleAccount = (id) => {
    setIsAccountDetails(true);
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    // const data = { ...bankDetails }

    axios
      .get(
        `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/store/getReturnDetails/${id}`,
        config
      )
      .then((response) => {
        setLoading(false);

        if (response?.data?.status) {
          setAccountDetails(response?.data?.data);
        }
      });
  };

  const handleClose = () => {
    setOpenModel(false);
  };

  // const [loading, setLoading] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // setLoading(true)
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    // const data = { ...bankDetails }

    axios
      .post(
        `${process.env.REACT_APP_PRODUCTION_LIVE_URL}/store/addReturn`,
        { ...bankDetails },
        config
      )
      .then((response) => {
        setLoading(false);

        if (response?.data?.status) {
          toast.success(response?.data?.msg);
          handleClose();
          // setTimeout(() => {
          //   window.location.reload()
          // }, 800)
        } else {
          toast.error(response.data.msg);
        }
      });
  };

  useEffect(() => {
    setCount(4);
  }, []);

  // const handleClick = (to) => {
  //   if (to == "forward" && count <= 5) {
  //     setSize(size - 100);
  //     setCount(count + 1);
  //   } else if (to == "backward" && count > 4) {
  //     setSize(size + 100);
  //     setCount(count - 1);
  //   }
  // };

  // const {
  //   getAllStoreOrders,
  //   userOrder,
  //   storeOrders,
  //   cancelOrder,
  //   reInitiateStorePayment,
  // } = useContext(StoreData);

  const getAllStoreOrders = async () => {
    const res = await getAllOrederData();
    if (res.status) {
      setStoreOrders(res);
    }
  };

  useEffect(() => {
    getAllStoreOrders();
  }, []);

  useEffect(() => {
    if (storeOrders) {
      setLoading(false);
    }
  }, [storeOrders]);
  // const redirect = () => {
  //   navigate("/emptyorder");
  // };

  // const capitalizeString = (str) =>
  //   str.replace(/\b\w/g, (match) => match.toUpperCase());
  let total = 0;

  // const [size, setSize] = useState(0);
  // const [count, setCount] = useState();

  // useEffect(() => {
  //   setCount(4);
  // }, []);

  const handleClick = (to) => {
    if (to == "forward" && count <= imageLength - 3) {
      if (imageLength > 4) {
        setSize(size - 200);
        setCount(count + 1);
      }
    } else if (to == "backward" && count > 4) {
      setSize(size + 200);
      setCount(count - 1);
    }
  };

  const handleDelete = async (id) => {
    const res = await cancelOrder({ id: id });

    if (res?.status) {
      const response = await getAllOrederData();
      if (response.status) {
        setStoreOrders(response);
        const helper = response?.data?.map((i) => {
          if (id == orderDetails?.data?.id) {
            return i;
          }
        });

        setOrderDetails({ show: true, data: helper[0] });
      }
    }

    // setOpenModel(true);
  };

  const handleRePay = (id) => {
    // cancelOrder(id)
    // reInitiateStorePayment(id)
  };

  const [filter, setFilter] = useState("all");
  const [filteredOrders, setFilteredOrders] = useState(-1);
  const filteOrders = () => {
    setLoading(true);
    setFilteredOrders(-1);

    const helper = storeOrders?.data?.filter(
      (i) => i.deliveryStatus == filter || filter == "all"
    );

    setFilteredOrders(helper);
    setLoading(false);
  };

  useEffect(() => {
    if (storeOrders && !loading) {
      filteOrders();
    }
  }, [filter, storeOrders]);

  return (
    <>
      <div className="order_wrapper delivery">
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
            <div>
              <div className="order-filter">
                {" "}
                <p className="my-order-route">
                  <IoMdHome />{" "}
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
                  </svg>{" "}
                  <span
                    className=""
                    onClick={() => setOrderDetails({ show: false, data: {} })}
                    style={{ color: "var(--primaryColor)" }}
                  >
                    My Orders
                  </span>
                  {orderDetails?.show && (
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      {" "}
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
                      </svg>{" "}
                      <span style={{ color: "var(--primaryColor)" }}>
                        Order Details
                      </span>
                    </span>
                  )}
                </p>
                {!orderDetails?.show && (
                  <div className="search_sort">
                    <select
                      id="sort"
                      onChange={(e) => setFilter(e.target.value)}
                      style={{ textTransform: "capitalize" }}
                    >
                      {filters.map((item, index) => (
                        <option
                          value={item}
                          key={index}
                          style={{ textTransform: "capitalize" }}
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* {!orderDetails?.show && (
              <div className="order-filters">
                {filters.map((item, index) => (
                  <p
                    className={`filter-item  ${filter == item ? "filter-active" : ""
                      }`}
                    key={index}
                    onClick={() => {
                      setFilter(item);
                    }}
                  >
                    {item}
                  </p>
                ))}
              </div>
            )} */}
              {orderDetails?.show && (
                <OrderDetails
                  setBankDetails={setBankDetails}
                  setOpenModel={setOpenModel}
                  orderDetails={orderDetails}
                  setOrderDetails={setOrderDetails}
                  handleDelete={handleDelete}
                  handleAccount={handleAccount}
                  setIsAccountDetails={setIsAccountDetails}
                  setAccountDetails={setAccountDetails}
                  handleRePay={handleRePay}
                />
              )}
              <div className="filter_box">
                {/* {storeOrders?.data?.length > 0 && (
                <p
                  // ref={dropdownRef}
                  style={{ display: "flex", alignItems: "center", gap: "5px" }}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <MdTune className="filter_icon" />
                  Order Status
                  {isOpen ? (
                    <AiFillCaretUp className="filter_icon" />
                  ) : (
                    <AiFillCaretDown className="filter_icon" />
                  )}
                </p>
              )} */}

                {/* {isOpen && (
                <div className=" delivery_dropdown">
                  <h3
                    className="filters"
                    style={{ color: "black", fontWeight: "600" }}
                  >
                    Filters
                  </h3>
                  <p style={{ border: "1px solid  #eee" }}></p>

                  <p style={{ border: "1px solid  #eee" }}></p>
                  <div className=" filters">
                    <p style={{ fontWeight: "600" }}>Order Status</p>
                    <div className="checkbox_btn">
                      <input
                        type="radio"
                        name="status"
                        value="pending"
                        id="pending"
                      />{" "}
                      <label htmlFor="pending">Pending</label> <br />
                      <input
                        type="radio"
                        name="status"
                        value="delivered"
                        id="delivered"
                      />{" "}
                      <label htmlFor="delivered">Delivered</label>
                      <br />
                      <input
                        type="radio"
                        name="status"
                        value="cancelled"
                        id="cancelled"
                      />{" "}
                      <label htmlFor="cancelled">Cancelled</label>
                      <br />
                      <input
                        type="radio"
                        name="status"
                        value="failed"
                        id="failed"
                      />{" "}
                      <label htmlFor="failed">Failed</label>
                    </div>
                  </div>
                </div>
              )} */}
              </div>
              {!orderDetails?.show && (
                <div className="orders" data-aos="fade-right">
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
                  ) : filteredOrders !== -1 ? (
                    filteredOrders?.length > 0 ? (
                      storeOrders?.data
                        ?.filter(
                          (i) => i.deliveryStatus == filter || filter == "all"
                        )
                        ?.map((item, index) => (
                          <div
                            className="order_box"
                            key={index}
                            onMouseEnter={() => {
                              setImageLength(item?.products?.length);
                              setOrderBoxId(item?.id);
                            }}
                            onMouseLeave={() => {
                              setImageLength(0);
                              setOrderBoxId(null);
                              setSize(0);
                              setCount(0);
                            }}
                            onClick={() => {
                              // setOrderDetails({ show: true, data: { ...item } });
                              // navigate('/order-details')
                              // setOrderBoxId(item?.id);
                              // setImageLength(item?.products?.length);
                            }}
                          >
                            :
                            <div className="order_box_upper">
                              <div className="order_box_inner_upper">
                                <p className="orderid">
                                  <strong style={{ color: "#000" }}>
                                    OrderId:
                                  </strong>{" "}
                                  {item.orderId}{" "}
                                </p>
                                <p>
                                  {" "}
                                  <strong>Order Date:</strong>
                                  <span className="order-date">
                                    {" "}
                                    {/* {capitalizeString(item?.deliveryStatus)} */}
                                    {item.purchaseDate}
                                  </span>
                                </p>
                              </div>
                              <p style={{ border: "1px solid #dfdfdf" }}></p>
                              <div className="inner_box_scroll">
                                {/* Arrow */}
                                {/* {item?.products?.length > 5 && (
                              <div className="order_arrows">
                                {" "}
                                <FiArrowLeftCircle
                                  className="order_left_arrow"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleClick("backward");
                                  }}
                                />
                                <FiArrowRightCircle
                                  className="order_right_arrow"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleClick("forward");
                                  }}
                                />
                              </div>
                            )} */}
                                {/* Arrow */}
                                {/* {item?.products?.length > 0 ? */}
                                {item?.products?.length > 0 &&
                                  item?.products?.map((i, idx) => (
                                    <div
                                      className="order_box_inner_mid"
                                      key={idx}
                                      style={{
                                        borderBottom:
                                          idx == item?.products?.length - 1 &&
                                          "none",
                                        translate:
                                          orderBoxId == item?.id
                                            ? `${size}px 0px`
                                            : 0,
                                        transition: "all 1s",
                                        textDecoration: "none",
                                      }}
                                    >
                                      <img
                                        src={i.featuredImage}
                                        alt="orderbookpic"
                                      />
                                      <div className="bookorder_detail">
                                        <h2>{i.title}</h2>
                                        <p>Quantity: {i.quantity}</p>
                                        <p>
                                          Amount: <span>{i.salePrice}</span>
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                {/* : ""} */}
                              </div>
                              <p
                                style={{
                                  border: "1px solid  #cecece",
                                  marginBottom: "5px",
                                }}
                              ></p>
                              <div className="order_box_inner_lower">
                                <p>
                                  <span
                                    style={{
                                      color: "black",
                                      fontWeight: "600",
                                    }}
                                  >
                                    Payment Mode :
                                  </span>{" "}
                                  <span style={{ color: "var(--textGray)" }}>
                                    {item.orderType == "prePaid"
                                      ? "Online"
                                      : "COD"}
                                  </span>
                                </p>
                                <p>
                                  <span
                                    style={{
                                      color: "black",
                                      fontWeight: "600",
                                    }}
                                  >
                                    {" "}
                                    Payment:{" "}
                                  </span>

                                  <span
                                    style={{
                                      color:
                                        item.paymentStatus == "success"
                                          ? "green"
                                          : "#FCA120",
                                    }}
                                  >
                                    {" "}
                                    {item.paymentStatus}
                                  </span>
                                </p>
                                <p>
                                  <span
                                    style={{
                                      color: "black",
                                      fontWeight: "600",
                                    }}
                                  >
                                    {" "}
                                    Total Amount:{" "}
                                  </span>

                                  <span style={{ color: "var(--textGray)" }}>
                                    {" "}
                                    ₹{item.totalAmount}
                                  </span>
                                </p>
                                <button
                                  onClick={() =>
                                    setOrderDetails({
                                      show: true,
                                      data: { ...item },
                                    })
                                  }
                                  className="view_order_details full-screen-btn"
                                >
                                  View Order Details
                                </button>
                                {/* <Button
                              className="full-screen-btn"
                              variant="outlined"
                              onClick={() =>
                                setOrderDetails({
                                  show: true,
                                  data: { ...item },
                                })
                              }
                              sx={{
                                borderColor: "#9603F2",
                                color: "#9603F2",
                              }}
                            >
                              View Order Details
                            </Button> */}
                              </div>
                              <div style={{ padding: "10px" }}>
                                {" "}
                                <Button
                                  className="small-screen-btn"
                                  variant="outlined"
                                  onClick={() =>
                                    setOrderDetails({
                                      show: true,
                                      data: { ...item },
                                    })
                                  }
                                  sx={{
                                    borderColor: "#9603F2",
                                    color: "#9603F2",
                                  }}
                                >
                                  View Order Details
                                </Button>
                              </div>

                              {/* <p
                            style={{
                              border: "1px solid  #cecece",
                              marginTop: "5px",
                            }}
                          ></p> */}
                            </div>
                            {/* <div className="order_box_lower"> */}
                            {/* <p
                            style={{
                              fontWeight: "600",
                              color: "var(--textGray)",
                            }}
                          > */}
                            {/* Shipping Details :{" "} */}
                            {/* <span style={{ fontSize: "14px" }}>
                          {item?.shippingAddress?.name}&nbsp;
                          {item?.shippingAddress?.streetAddress},
                          {item?.shippingAddress?.city},
                          {item?.shippingAddress?.state},
                          {item?.shippingAddress?.country}-
                          {item?.shippingAddress?.pinCode}
                        </span> */}
                            {/* </p> */}
                            {/* <div className="payment_amount">
                            <p style={{ color: "black", fontWeight: "700" }}>
                              Payment Amount
                            </p>
                            <p>₹ {item.totalAmount}</p>
                          </div> */}
                            {/* {item?.shippingAddress[0]?.country} */}
                            {/* <p>{item?.number}</p> */}
                            {/* {item?.deliveryStatus == "processing" &&
                            item?.isPaid == true && (
                              <div className="order_buttons"> */}
                            {/* <button className="order_btn_review">
                          Write a Review
                        </button> */}
                            {/* <button className="order_btn_invoice">
                          <LiaFileDownloadSolid size={20} />
                          <span style={{ fontWeight: "600" }}>
                            Download Invoice
                          </span>
                        </button> */}
                            {/* <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenModel(true);
                                    setBankDetails((prev) => ({
                                      ...prev,
                                      refundAmount: item?.totalAmount,
                                      storeOrderId: item?.id,
                                    }));
                                    // setBankDetails((prev) => ({ ...prev, 'storeOrderId' : item?.id }))
                                    handleDelete(item?.id);
                                  }}
                                  className="order_btn_invoice"
                                >
                                  <span style={{ fontWeight: "600" }}>
                                    Cancel Order
                                  </span>
                                </button>
                              </div>
                            )} */}
                            {/* {item?.paymentStatus == "success" &&
                            item?.deliveryStatus == "userCancelled" &&
                            item?.isPaid == true &&
                            item?.isReturn == "notExist" && (
                              <div className="order_buttons">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenModel(true);
                                    setBankDetails((prev) => ({
                                      ...prev,
                                      refundAmount: item?.totalAmount,
                                      storeOrderId: item?.id,
                                    }));
                                    // setBankDetails((prev) => ({ ...prev, 'storeOrderId' : item?.id }))
                                  }}
                                  className="order_btn_invoice"
                                >
                                  <span style={{ fontWeight: "600" }}>
                                    Update Account Details
                                  </span>
                                </button>
                              </div>
                            )} */}
                            {/* {item?.paymentStatus == "success" &&
                            item?.deliveryStatus == "userCancelled" &&
                            item?.isPaid == true &&
                            item?.isReturn == "exist" && (
                              <div className="order_buttons">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenModel(true);
                                    handleAccount(item?.storeOrderId); */}
                            {/* // setIsAccountDetails(true);
                                    // setBankDetails((prev) => ({ ...prev, 'refundAmount': item?.totalAmount , 'storeOrderId' : item?.id}))
                                    // setBankDetails((prev) => ({ ...prev, 'storeOrderId' : item?.id }))
                            //       }}
                            //       className="order_btn_invoice"
                            //     >
                            //       <span style={{ fontWeight: "600" }}>
                            //         See Account Details
                            //       </span>
                            //     </button>
                            //   </div> */}
                            {/* // )} */}
                            {/* {item?.isPaid == false && ( */}
                            {/* // <div className="order_buttons"> */}
                            {/* < button onClick={() => handleRePay(item?.storeOrderId)} className="order_btn_invoice">
                          <span style={{ fontWeight: "600" }} >
                            Retry
                          </span>
                        </button> */}
                            {/* </div> */}
                            {/* )} */}
                            {/* </div> */}
                          </div>
                        ))
                    ) : (
                      <EmptyOrders />
                    )
                  ) : (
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
                  )}
                </div>
              )}
              <Modal
                open={openModel}
                // open={true}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
              >
                {!isAccountDetails ? (
                  <div className="bank_details">
                    <h3 className="fill-bank-title">Fill Bank Details</h3>
                    <p style={{ border: "1px solid #dfdfdf" }}></p>

                    <div className="bank-details-inner">
                      <form action="" method="">
                        {/* <Box sx={{ display : 'flex' , alignContent : 'space-evenly'}}> */}
                        <input
                          type="text"
                          name="bankName"
                          id="bankName"
                          placeholder="Enter Your Bank Name"
                          onChange={handleChange}
                        />
                        <input
                          type="text"
                          name="fullName"
                          id="fullName"
                          placeholder="Enter Your Account Holder Name"
                          onChange={handleChange}
                        />
                        <input
                          type="number"
                          name="accountNumber"
                          id="accountNumber"
                          placeholder="Enter Your Account Number"
                          onChange={handleChange}
                        />
                        <input
                          type="text"
                          name="ifsc"
                          id="ifsc"
                          placeholder="Enter Your IFSC"
                          onChange={handleChange}
                        />
                        <div>
                          <button onClick={handleSubmit}>
                            Save Bank Details
                          </button>
                          <button onClick={handleClose}>Close</button>
                        </div>

                        {/* </Box> */}
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className="bank_details">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                      }}
                    >
                      <h3 className="acc-details-title">Account Details</h3>
                      <IconButton
                        onClick={() => {
                          handleClose();
                          setAccountDetails({});
                          setIsAccountDetails(false);
                        }}
                      >
                        <CancelIcon />
                      </IconButton>
                    </div>

                    <p
                      style={{ border: "1px solid #dfdfdf", width: "100%" }}
                    ></p>

                    <div className="bank-details-inner">
                      {" "}
                      {/* <Divider /> */}
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <Typography variant="body1" mr={2}>
                          Full Name:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {accounDetails?.fullName}
                        </Typography>
                      </div>
                      {/* <Divider /> */}
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <Typography variant="body1" mr={2}>
                          Bank Name:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {accounDetails?.bankName}
                        </Typography>
                      </div>
                      {/* <Divider /> */}
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <Typography variant="body1" mr={2}>
                          Account Number :
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {accounDetails?.accountNumber}
                        </Typography>
                      </div>
                      {/* <Divider /> */}
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <Typography variant="body1" mr={2}>
                          IFSC :
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {accounDetails?.ifsc}
                        </Typography>
                      </div>
                    </div>

                    <p
                      style={{ border: "1px solid #dfdfdf", width: "100%" }}
                    ></p>

                    <button className="update-bank-details">
                      update your details
                    </button>
                  </div>
                )}
              </Modal>
            </div>
          </Wrapper>
        )}
      </div>
    </>
  );
};

export default Orders;
