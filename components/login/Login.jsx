"use client";

import React, { useState } from "react";
import login_bg from "../../public/images/login/login_pic.png";
import logo from "../../public/images/logo.jpg";
import "./Login.css";
import { Button, Typography } from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { postLoginData } from "@/api/profile_helper";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

const Login = () => {
  const route = useRouter();
  const pathname = usePathname();

  const [userDetails, setUserDetails] = useState({
    FullName: "",
    email: "",
    password: "",
    user_phone: "",
    utm_campaign: "direct_search",
    utm_medium: "sdstorewebsite",
    utm_source: pathname,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const res = await postLoginData(userDetails);
    if (res.status) {
      route.push("/otp");
      localStorage.setItem("phoneNumber", userDetails.user_phone);
      localStorage.setItem("tokenOtp", res?.data);
      toast.success(res.msg !== "" ? res?.msg : "OTP sent Successfully");
    }
  };

  return (
    <>
      <div className="login_wrapper">
        <div className="login_main_container">
          <div className="login_left">
            <img src={login_bg.src} alt="login_pic.png" />
          </div>
          <div className="login_right">
            <div className="login_right_img">
              <Link href="/">
                {" "}
                <img src={logo.src} alt="logo" />
              </Link>
            </div>
            <Typography className="login_right_title">
              {" "}
              <span style={{ color: "#6e6e6e", fontSize: "25px" }}>
                Welcome To
              </span>{" "}
              <br />
              <span>SD Publication</span>
            </Typography>
            <div className="login_right_input_container">
              <p>Please enter your mobile number to Login </p>
              <FormControl variant="outlined">
                <InputLabel htmlFor="outlined-adornment-password">
                  Phone
                </InputLabel>
                <OutlinedInput
                  className="login_input_email"
                  id="outlined-adornment-password"
                  name="user_phone"
                  // name="mobileNumber"
                  onChange={(e) => handleChange(e)}
                  type="text"
                  label="Password"
                />
              </FormControl>
            </div>
            <div className="login_right_button_cont">
              <Button className=" login_right_btn" onClick={handleSubmit}>
                Send OTP
              </Button>
            </div>
            <p
              style={{ paddingTop: "10px", margin: "0px 10px 0px 10px" }}
              className="login_bottom_text"
            >
              By signing up, you agree to our{" "}
              <a
                style={{ color: "var(--primaryColor)" }}
                href={`${process.env.REACT_APP_URL}/privacy-policy`}
              >
                Privacy Policy
              </a>{" "}
              and{" "}
              <a
                style={{ color: "var(--primaryColor)" }}
                href={`${process.env.REACT_APP_URL}/terms-and-conditions`}
              >
                Terms of Service
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
