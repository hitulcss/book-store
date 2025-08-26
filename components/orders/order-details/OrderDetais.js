import React, { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import NavBar from "../../../components/NavBar/NavBar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";
import orderImg from "../../../public/images/orderimg.png";
import { MdOutlineFileDownload } from "react-icons/md";
import "./OrderDetails.css";

import { IoMdArrowRoundBack } from "react-icons/io";

//Stepper
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";

import Check from "@mui/icons-material/Check";
import SettingsIcon from "@mui/icons-material/Settings";
import DoneIcon from "@mui/icons-material/Done";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import VideoLabelIcon from "@mui/icons-material/VideoLabel";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";

import { IoStar } from "react-icons/io5";
// import { Step, Stepper } from 'react-form-stepper';
import { Label } from "@mui/icons-material";
import { pushToDataLayer } from "../../../gtm/gtm";
import Image from "next/image";

const steps = ["Order Placed", "Dispatch", "Delivered"];

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    color: "green",
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundColor: "green",
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundColor: "green",
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    width: "100%",
    border: 0,
    backgroundColor:
      theme.palette.mode === "dark" ? theme.palette.grey[800] : "#eaeaf0",
    borderRadius: 1,
  },
}));

const ColorlibStepIconRoot = styled("div")(({ theme, ownerState }) => ({
  backgroundColor:
    theme.palette.mode === "dark" ? theme.palette.grey[700] : "#ccc",
  zIndex: 1,
  color: "#fff",
  width: 20,
  height: 20,
  padding: "10px",
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  ...(ownerState.active && {
    backgroundColor: "green",
    // boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
  }),
  ...(ownerState.completed && {
    backgroundColor: "green",
  }),
}));

function ColorlibStepIcon(props) {
  const { active, completed, className } = props;

  const icons = {
    1: <DoneIcon />,
    2: <DoneIcon />,
    3: <DoneIcon />,
  };

  return (
    <ColorlibStepIconRoot
      ownerState={{ completed, active }}
      className={className}
    >
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

ColorlibStepIcon.propTypes = {
  /**
   * Whether this step is active.
   * @default false
   */
  active: PropTypes.bool,
  className: PropTypes.string,
  /**
   * Mark the step as completed. Is passed to child components.
   * @default false
   */
  completed: PropTypes.bool,
  /**
   * The label displayed in the step icon.
   */
  icon: PropTypes.node,
};

const OrderDetails = ({
  orderDetails,
  setOrderDetails,
  setBankDetails,
  setOpenModel,
  handleDelete,
  handleAccount,
  setIsAccountDetails,
  setAccountDetails,
  handleRePay,
}) => {
  //Destructure

  const { data, show } = orderDetails;

  //progress state
  const [progress, setProgress] = useState({ active: 0, date: "" });
  useEffect(() => {
    //checking for data
    if (data) {
      if (data?.deliveryStatus == "placed") {
        setProgress({ active: 0, date: data?.purchaseDate });
      }
      if (
        ["shipped", "inTransit", "outForDelivery"]?.includes(
          data?.deliveryStatus
        )
      ) {
        setProgress({ active: 1, date: data?.dispatchDate });
      }
      if (data?.deliveryStatus == "delivered") {
        setProgress({ active: 2, date: data?.deliveredDate });
      }
    }
  }, [data]);

  return (
    <>
      {/* <NavBar /> */}
      <div className="order-detials-wrapper" data-aos="fade-left">
        <Wrapper>
          <p
            className="your-orders"
            onClick={() => setOrderDetails({ show: false, data: {} })}
          >
            <IoMdArrowRoundBack /> {"  "}My Orders
          </p>
          <div className="order-details-container">
            {" "}
            <div className="order-detail-upper">
              <div className="order-box-upper">
                <p>
                  Order ID:{" "}
                  <span style={{ color: "var(--textGray)", fontWeight: "500" }}>
                    {" "}
                    {data?.orderId}
                  </span>{" "}
                </p>
                <p>
                  Order Date :{" "}
                  <span style={{ color: "var(--textGray)", fontWeight: "500" }}>
                    {data?.purchaseDate}
                  </span>
                </p>
              </div>

              <p style={{ border: "1px solid #dfdfdf" }}></p>
              <div
                className="order-detail-box"
                style={{
                  maxHeight:
                    data?.deliveryStatus !== "delivered" &&
                    data?.isPaid !== true &&
                    "700px",
                }}
              >
                <>
                  {data?.products?.map((item, index) => (
                    <div className="order-box-detail" key={index}>
                      <img src={item?.featuredImage} alt="img" />
                      <div className="order-book-details">
                        <h2>{item.title}</h2>
                        <p>
                          Quantity : <span> {item.quantity}</span>
                        </p>
                        <p>
                          Amount :{" "}
                          <span>
                            <span
                              style={{
                                fontSize: "18px",
                                color: "black",
                                fontWeight: "600",
                              }}
                            >
                              ₹{item?.salePrice}
                            </span>
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </>
              </div>
              {data?.deliveryStatus == "delivered" && data?.isPaid == true && (
                <div className="review-button">
                  <button className="order-detail-review-btn">
                    {" "}
                    Write A Review
                  </button>
                  <button className="order-detail-download-invoice">
                    Dowload invoice{" "}
                    <MdOutlineFileDownload className="od-icon" />
                  </button>
                </div>
              )}
              {data?.deliveryStatus == "delivered" && (
                <div style={{ padding: "1rem" }}>
                  {" "}
                  <div className="order-detail-review-box">
                    <p style={{ padding: "10px" }}>Your Review</p>
                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                    <div className="review-box-lower">
                      <span>
                        {" "}
                        <p>5.0</p>
                        <IoStar />
                      </span>
                      <p>Very Nice book.</p>
                    </div>
                  </div>
                </div>
              )}
              {data?.deliveryStatus == "processing" && data?.isPaid == true && (
                <div style={{ padding: "10px" }}>
                  {" "}
                  <button className="order-detail-download-invoice-btn">
                    Download Your Invoice{" "}
                    <MdOutlineFileDownload style={{ fontSize: "1.2rem" }} />
                  </button>
                </div>
              )}
            </div>
            <div className="order-detail-lower">
              <div className="order-detail-left">
                <div className="order-detail-payment-summary">
                  <h2>Payment Summary</h2>
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div className="order-detail-payment-upper">
                    <div>
                      <p>Total Amount</p>
                      <p style={{ color: "#000" }}>₹{data?.allAmount}</p>
                    </div>
                    <div>
                      <p>Discount</p>
                      <p style={{ color: "#1E7026" }}>
                        -₹{data?.productDiscount}
                      </p>
                    </div>
                    <div>
                      <p>Apply Coupon</p>
                      <p style={{ color: "#1E7026" }}>
                        -₹{data?.couponDiscount}
                      </p>
                    </div>
                    <div>
                      <p>Delivery Charges</p>
                      <p style={{ color: "#1E7026" }}>
                        +₹{data?.deliveryCharges}
                      </p>
                    </div>
                  </div>
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div className="order-detail-payment-lower">
                    <p>Payable Amount</p>
                    <p>+₹{data?.totalAmount}</p>
                  </div>
                </div>
                <div className="shipping-details">
                  <h2>Shipping Details</h2>
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div>
                    <p>
                      {`${data?.shippingAddress?.streetAddress}, ${data?.shippingAddress?.city}, ${data?.shippingAddress?.pinCode}`}
                      <br />
                      {`${data?.shippingAddress?.state}, ${data?.shippingAddress?.country}`}
                      <br />
                    </p>
                    <p>
                      {`${data?.shippingAddress?.name}`}
                      <br />
                      {data?.shippingAddress?.email}
                      <br />
                    </p>

                    <p style={{ color: "#000", fontWeight: "bold" }}>
                      {" "}
                      {`+91-${data?.shippingAddress?.phone}`}
                    </p>
                  </div>
                </div>
                <div className="order-detail-payment-mode">
                  <div>
                    <p>Payment Mode</p>
                    <p style={{ color: "var(--textGray)" }}>
                      {data?.orderType == "prePaid" ? "Online" : "COD"}
                    </p>
                  </div>
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div>
                    <p>Payment Status</p>
                    <p
                      style={{
                        textTransform: "capitalize",
                        color:
                          data?.paymentStatus == "success"
                            ? "green"
                            : "#FCA120",
                      }}
                    >
                      {data?.paymentStatus}
                    </p>
                  </div>
                </div>
                {/* <div className="review-button">
                  <button className="order-detail-review-btn">
                    {" "}
                    Write A Review
                  </button>
                  <button className="order-detail-download-invoice">
                    Dowload invoice{" "}
                    <MdOutlineFileDownload className="od-icon" />
                  </button>
                </div> */}
              </div>
              <div className="order-detail-right">
                {/* <div className="shipping-details">
                  <h2>Shipping Details</h2>
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div>
                    <p>
                      {`${data?.shippingAddress?.streetAddress}, ${data?.shippingAddress?.city}, ${data?.shippingAddress?.pinCode}`}
                      <br />
                      {`${data?.shippingAddress?.state}, ${data?.shippingAddress?.country}`}
                      <br />


                    </p>
                    <p>
                      {`${data?.shippingAddress?.name}`}
                      <br />
                      {data?.shippingAddress?.email}
                      <br />
                      {`+91-${data?.shippingAddress?.phone}`}
                    </p>
                  </div>
                </div> */}
                <div className="order-status">
                  <div>
                    <p>Order Status </p>
                    <p
                      style={{
                        textTransform: "capitalize",
                        color:
                          data?.deliveryStatus == "userCancelled" ||
                            data?.deliveryStatus == "cancelled"
                            ? "red"
                            : "#1E7026",
                      }}
                    >
                      {data?.deliveryStatus == "userCancelled" ||
                        data?.deliveryStatus == "cancelled"
                        ? "Cancelled"
                        : data?.deliveryStatus}
                    </p>
                  </div>
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div>
                    {/* STEPPER */}
                    <Box sx={{ width: "100%" }}>
                      {/* <Stepper activeStep={progress?.active} className='stepper-class'>
                        {steps.map((label, index) => {
                          return (
                            <Step className='step' key={index} label={<div>{label}
                              <br />
                              {progress?.date}
                            </div>} />
                          )
                        })}

                      </Stepper> */}
                      <Stepper
                        activeStep={progress?.active}
                        alternativeLabel
                        connector={<ColorlibConnector />}
                      >
                        {steps.map((label, index) => (
                          <Step key={label}>
                            <StepLabel
                              // sx={{ color: data?.deliveryStatus == 'userCancelled' ? "red" : "green" }}

                              StepIconComponent={ColorlibStepIcon}
                            >
                              {(data?.deliveryStatus == "userCancelled" ||
                                data?.deliveryStatus == "cancelled") &&
                                index == 0
                                ? "Cancelled"
                                : label}
                              <br />
                              {(data?.deliveryStatus == "userCancelled" ||
                                data?.deliveryStatus == "cancelled") &&
                                index == 0
                                ? data?.cancelDate
                                : progress?.date}
                            </StepLabel>
                          </Step>
                        ))}
                      </Stepper>
                    </Box>
                    {/* <p>Delivered Date</p>
                    <p>{data?.deliveredDate !== "" ? data?.deliveredDate : 'Not Delivered'}</p> */}
                  </div>

                  <div style={{ padding: "10px" }}>
                    {" "}
                    {data?.deliveryStatus == "processing" &&
                      (data?.deliveredStatus !== "userCancelled" ||
                        data?.deliveryStatus !== "cancelled") && (
                        // data?.isPaid == true && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();

                            if (data?.isPaid == true) {
                              setOpenModel(true);
                            }
                            setBankDetails((prev) => ({
                              ...prev,
                              refundAmount: data?.totalAmount,
                              storeOrderId: data?.id,
                            }));
                            // setBankDetails((prev) => ({ ...prev, 'storeOrderId' : item?.id }))
                            handleDelete(data?.id);
                          }}
                          className="order_btn_invoice"
                        >
                          <span style={{ fontWeight: "600" }}>
                            Cancel Order
                          </span>
                        </button>
                      )}
                    {data?.paymentStatus == "success" &&
                      (data?.deliveryStatus == "userCancelled" ||
                        data?.deliveryStatus == "cancelled") &&
                      data?.isPaid == true &&
                      data?.isReturn == "notExist" && (
                        <div className="order_buttons">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenModel(true);
                              setBankDetails((prev) => ({
                                ...prev,
                                refundAmount: data?.totalAmount,
                                storeOrderId: data?.id,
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
                      )}
                  </div>
                </div>

                {data?.paymentStatus == "success" &&
                  (data?.deliveryStatus == "userCancelled" ||
                    data?.deliveryStatus == "cancelled") &&
                  data?.isPaid == true &&
                  data?.isReturn == "exist" && (
                    <div className="order_buttons">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenModel(true);
                          handleAccount(data?.storeOrderId);
                          setIsAccountDetails(true);
                          setBankDetails((prev) => ({
                            ...prev,
                            refundAmount: data?.totalAmount,
                            storeOrderId: data?.id,
                          }));
                          setBankDetails((prev) => ({
                            ...prev,
                            storeOrderId: data?.id,
                          }));
                        }}
                        className="order_btn_invoice"
                      >
                        <span style={{ fontWeight: "600" }}>
                          See Account Details
                        </span>
                      </button>
                    </div>
                  )}

                {data?.trackingLink !== "" && (
                  <div className="order_buttons">
                    <button
                      onClick={(e) => {
                        window.open(data?.trackingLink);
                      }}
                      className="order_btn_invoice"
                    >
                      <span style={{ fontWeight: "600" }}>
                        Track Your Order
                      </span>
                    </button>
                  </div>
                )}
                {/* {data?.isPaid == false && (
                  <div className="order_buttons">
                    < button onClick={() => handleRePay(data?.storeOrderId)} className="order_btn_invoice">
                      <span style={{ fontWeight: "600" }} >
                        Retry
                      </span>
                    </button>
                  </div>
                )} */}
                {(data?.deliveryStatus == "userCancelled" ||
                  data?.deliveryStatus == "cancelled") && (
                    <div className="order-detail-note">
                      <p>
                        <span style={{ fontWeight: "bold" }}>Note:-</span> In case
                        the money has been deducted from your account, you will
                        receive a refund. Don&apos;t worry, your money is safe.{" "}
                      </p>
                    </div>
                  )}

                {/* <div className="quiries">
                  <p>
                    For Enquiries,{" "}
                    <span className="primary_color">Call +91 7428394519</span>
                  </p>
                </div> */}
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default OrderDetails;
