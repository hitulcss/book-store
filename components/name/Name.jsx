"use client";

import React, { useState } from "react";
import login_bg from "../../public/images/login/login_pic.png";
import logo from "../../public/images/logo.jpg";
import "./NameUpdate.css";
import "../login/Login.css";
import { Button, Typography } from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import toast, { Toaster } from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { postNameData } from "@/api/profile_helper";
import { useRouter } from "next/navigation";

const NameUpdate = () => {
  const route = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const [userDetails, setUserDetails] = useState();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(value);
    // setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const res = await postNameData({ name: userDetails });
    if (res.status) {
      toast.success(res.msg !== "" ? res?.msg : "Successfully register");
      localStorage.setItem("useretails", JSON.stringify(res.data));
      route.push("/");
    }
  };
  // console.log(userDetails)

  return (
    <div className="name_update_wrapper">
      <div className="name_update_container">
        <div className="login_left">
          <img src={login_bg.src} />
        </div>
        <div className="login_right">
          <div className="login_right_img">
            <img src={logo.src} alt="logo" />
          </div>
          <Typography className="login_right_title">
            <span style={{ color: "#6e6e6e", fontSize: "25px" }}>
              Welcome to
            </span>{" "}
            <br />
            <span>SD Campus</span>
          </Typography>
          <div className="login_right_input_container">
            <p>Please enter your name </p>
            <FormControl variant="outlined" className="email_input_conatiner">
              <InputLabel style={{ width: "20rem" }}>Name</InputLabel>
              <OutlinedInput
                className="login_input_email"
                type="text"
                name="name"
                onChange={(e) => handleChange(e)}
                // label="number"
              />
            </FormControl>
          </div>
          {/* <p className="login_forgetPassword">Forgot Password?</p> */}
          <div className="login_right_button_cont">
            <Button className="login_right_btn" onClick={handleSubmit}>
              Update
            </Button>
          </div>
          <p
            style={{ paddingTop: "10px", margin: "0px 10px 0px 10px" }}
            className="login_bottom_text"
          >
            By signing up, you agree to our{" "}
            <a
              style={{ color: "var(--primaryColor)" }}
              href="https://www.sdcampus.com/privacy-policy"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              style={{ color: "var(--primaryColor)" }}
              href="https://www.sdcampus.com/terms-and-conditions"
            >
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NameUpdate;
