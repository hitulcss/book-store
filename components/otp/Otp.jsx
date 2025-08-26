"use client";
import React, { useEffect, useState } from "react";
import login_bg from "../../public/images/login/login_pic.png";
import otp_img from "../../public/images/login/otpImg.png";
import "./OTP.css";
import { Button, Typography } from "@mui/material";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import { postLoginData, postOtpData } from "@/api/profile_helper";
import { CookieHelper } from "@/lib/cookie";

const OTP = () => {
  const route = useRouter();
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [counter, setCounter] = React.useState(5);
  const [phoneNumber, setPhoneNumber] = React.useState("");

  React.useEffect(() => {
    const timer =
      counter > 0 && setInterval(() => setCounter(counter - 1), 1000);
    return () => clearInterval(timer);
  }, [counter]);

  function handleChange(e) {
    setOtp(e.target.value);
  }

  function handleBackspaceAndEnter(e) {
    if (e.key === "Enter") {
      if (otp.toString().length == 6) {
        handleVerify();
      } else {
        toast.error("Enter 6 digit otp");
      }
    }
  }

  useEffect(() => {
    setPhoneNumber(localStorage.getItem("phoneNumber"));
  }, []);

  const handleVerify = async () => {
    if (otp.toString().length == 6) {
      const res = await postOtpData({ otp });
      if (res.status) {
        localStorage.setItem("token", res?.data.token);
        localStorage.setItem("isLoggedIn", true);
        CookieHelper.setCookie("token", res?.data.token,365);
        toast.success(res.msg);
        if (res?.data?.name == "") {
          route.push("/name");
        } else {
          localStorage.setItem("useretails", JSON.stringify(res.data));
          route.push("/");
        }
      } else {
        toast.error(res.msg);
      }
    } else {
      toast.error("Enter 6 digit otp");
    }
  };
  const handleResend = () => {
    postLoginData({ user_phone: phoneNumber });
    setCounter(30);
  };

  return (
    <div className="otp_wrapper">
      <div className="otp_container">
        <div className="otp_left">
          <img src={login_bg.src} />
        </div>
        <div className="otp_right">
          <div className="otp_right_img">
            <img
              src={otp_img.src}
              alt="otp"
            />
          </div>
          <Typography
            className="otp_right_title"
            mb={4}
            sx={{ fontWeight: "600", fontSize: "28px" }}
          >
            Enter OTP
          </Typography>
          <div className="otp_right_input_container">
            <input
              type="number"
              className="otp_input_box"
              placeholder="Enter OTP..."
              onChange={(e) => handleChange(e)}
              onKeyUp={(e) => handleBackspaceAndEnter(e)}
            />

          </div>
          <div className="otp_right_register">
            <p>
              <span2
                style={{
                  fontWeight: "500",
                  fontSize: "12px",
                }}
              >
                {" "}
                {"OTP sent to"} {phoneNumber}{" "}
              </span2>
              <span
                style={{ cursor: "pointer", fontSize: "12px" }}
                onClick={() => {
                  route.push(`/login`);
                }}
              >
                Edit
              </span>
            </p>
          </div>
          <div className="otp_right_button_cont">
            <Button className="otp_right_button" onClick={handleVerify}>
              Verify
            </Button>
          </div>
          <div className="otp_right_register">
            <p>
              Did not recieve the code?{" "}
              <span
                className="resend-otp"
                style={{
                  color: counter !== 0 ? "#dfdfdf" : "",
                }}
                onClick={() => {
                  if (counter == 0) {
                    handleResend();
                  } else {
                    toast.error(`Wait ${counter} sec for resend otp`);
                  }
                }}
              >
                {" "}
                Resend OTP {counter !== 0 ? `(${counter}) ` : ""}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTP;
