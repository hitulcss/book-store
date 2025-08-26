"use client";
import React, { useState } from "react";
import "./LoginDrawer.css";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import slideImg from "../../public/images/slide.png";

import {
  Button,
  Drawer,
  TextField,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { postLoginData, postNameData, postOtpData } from "@/api/profile_helper";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  setDrawerOpen,
  updateLoginStatus,
  updateNavBar,
} from "@/store/slices/auth-slice";
import { CookieHelper } from "@/lib/cookie";
import { postCartData } from "@/api/cart_helper";
const LoginDrawer = () => {
  const route = useRouter();
  const dispatch = useDispatch();
  const pathname = usePathname();

  const { drawerOpen } = useSelector((state) => state.auth);
  const [view, setView] = useState("login");
  const [windowValue, setWindowValue] = useState(null);
  const [userDetails, setUserDetails] = useState({
    FullName: "",
    email: "",
    password: "",
    user_phone: "",
    utm_campaign: "direct_search",
    utm_medium: "sdstorewebsite",
    utm_source: pathname,
  });

  const [name, setName] = useState("");

  const handleNameSubmit = async () => {
    const res = await postNameData({ name: name });
    if (res.status) {
      toast.success(res.msg !== "" ? res?.msg : "Successfully register");
      localStorage.setItem("useretails", JSON.stringify(res.data));
      dispatch(setDrawerOpen(false));
      setView("login");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (name !== "") {
        handleNameSubmit();
      } else {
        toast.error("Name can't be a empty string");
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const numberRegex = /^\d{10}$/;

    if (numberRegex.test(userDetails?.user_phone)) {
      const res = await postLoginData(userDetails);
      if (res.status) {
        localStorage.setItem("phoneNumber", userDetails.user_phone);
        localStorage.setItem("tokenOtp", res?.data);
        toast.success(res.msg !== "" ? res?.msg : "OTP sent Successfully");
        setView("otp");
        setCounter(5);
      }
    } else {
      toast.error("Enter a Valid 10 digit number!");
    }
  };

  const handleOtpSubmit = async () => {
    if (otp.toString().length == 6) {
      const res = await postOtpData({ otp });
      if (res.status) {
        localStorage.setItem("token", res?.data.token);
        CookieHelper.setCookie("token", res?.data.token, 365);
        localStorage.setItem("isLoggedIn", true);
        toast.success(res.msg);
        if (res?.data?.name == "") {
          setView("name");
        } else {
          localStorage.setItem("useretails", JSON.stringify(res.data));
          dispatch(setDrawerOpen(false));
          let preLoginCart = JSON?.parse(localStorage?.getItem("preLoginCart"));
          if (preLoginCart) {
            for (let index = 0; index < preLoginCart.length; index++) {
              postCartData({
                productId: preLoginCart[index].id,
                productQty: preLoginCart[index].quantity,
              });
            }
          }
          dispatch(updateLoginStatus());
          dispatch(updateNavBar({ added: true, id: preLoginCart[0].id }));
          route.push("/cart");
        }
      } else {
        toast.error(res.msg);
      }
    } else {
      toast.error("Enter 6 digit otp");
    }
  };

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [counter, setCounter] = React.useState(5);

  React.useEffect(() => {
    setWindowValue(window.innerWidth);
    const timer =
      counter > 0 && setInterval(() => setCounter(counter - 1), 1000);
    return () => clearInterval(timer);
  }, [counter]);

  function handleChangeOtp(e) {
    setOtp(e.target.value);
  }

  function handleBackspaceAndEnter(e) {
    if (e.key === "Enter") {
      if (otp.toString().length == 6) {
        handleOtpSubmit();
      } else {
        toast.error("Enter 6 digit otp");
      }
    }
  }

  const handleResend = () => {
    postLoginData({ user_phone: userDetails.user_phone });
    setCounter(30);
  };

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
    if (!open) setView("login");
  };

  return (
    <>
      <div>
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          transitionDuration={{ enter: 300, exit: 300 }}
        >
          <Box
            sx={{
              width: windowValue > 800 ? 400 : 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div className="login-drawwer-upper">
              <IconButton
                sx={{ alignSelf: "flex-end" }}
                onClick={() => dispatch(setDrawerOpen(false))}
              >
                <CloseIcon style={{ cursor: "pointer" }} />
              </IconButton>
            </div>

            <p style={{ border: "1px solid #000" }}></p>
            <div className="login-drawer">
              {" "}
              {view === "login" && (
                <>
                  <img src={slideImg.src} alt="img" />

                  <div className="login-wrapper-lower">
                    {" "}
                    <h1>
                      Welcome To{" "}
                      <span
                        style={{
                          color: "var(--primaryColor)",
                          textTransform: "uppercase",
                        }}
                      >
                        SD STORE!
                      </span>{" "}
                    </h1>
                    <p>Please enter your mobile number to Login </p>
                    <TextField
                      label="Enter Mobile Number"
                      type="number"
                      variant="outlined"
                      margin="normal"
                      fullWidth
                      id="outlined-adornment-password"
                      name="user_phone"
                      onChange={(e) => handleChange(e)}
                    />
                    <button className="send-otp-btn" onClick={handleSubmit}>
                      Send OTP
                    </button>
                  </div>

                  <p
                    style={{
                      paddingTop: "10px",
                      margin: "0px 10px 0px 10px",
                    }}
                    className="login_bottom_text"
                  >
                    By signing up, you agree to our{" "}
                    <span
                      style={{
                        color: "var(--primaryColor)",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        dispatch(setDrawerOpen(false));
                        route.push("/privacy-policy");
                      }}
                    >
                      Privacy Policy
                    </span>{" "}
                    and{" "}
                    <span
                      style={{
                        color: "var(--primaryColor)",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        dispatch(setDrawerOpen(false));
                        route.push("/terms-and-conditions");
                      }}
                    >
                      Terms of Service
                    </span>
                  </p>
                </>
              )}
            </div>

            <div className="otp-drawer">
              {" "}
              {view === "otp" && (
                <>
                  <div className="otp-drawer-lower">
                    <img src={slideImg.src} alt="img" />
                    <Typography variant="h5" gutterBottom>
                      Enter OTP
                    </Typography>
                    <TextField
                      label="OTP"
                      variant="outlined"
                      margin="normal"
                      fullWidth
                      onChange={(e) => handleChangeOtp(e)}
                      onKeyUp={(e) => handleBackspaceAndEnter(e)}
                    />
                    <div className="otp_right_register">
                      <p>
                        <span2
                          style={{
                            fontWeight: "500",
                            fontSize: "12px",
                          }}
                        >
                          {" "}
                          {"OTP sent to"} {userDetails.user_phone}{" "}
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

                    <button className="send-otp-btn" onClick={handleOtpSubmit}>
                      VERIFY OTP
                    </button>
                    <div
                      className="otp_right_register"
                      style={{
                        textAlign: "center",
                        marginTop: "0px",
                        fontSize: "0.9rem",
                      }}
                    >
                      <p>
                        Did not recieve the code?{" "}
                        <span
                          style={{
                            cursor: "pointer",
                            color: counter !== 0 ? "gray" : "",
                            fontSize: "0.9rem",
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

                    <p
                      style={{
                        paddingTop: "10px",
                        margin: "0px 10px 0px 10px",
                      }}
                      className="login_bottom_text"
                    >
                      By signing up, you agree to our{" "}
                      <span
                        style={{
                          color: "var(--primaryColor)",
                          cursor: "pointer",
                        }}
                        onClick={() => {
                          dispatch(setDrawerOpen(false));
                          route.push("/privacy-policy");
                        }}
                      >
                        Privacy Policy
                      </span>{" "}
                      and{" "}
                      <span
                        style={{
                          color: "var(--primaryColor)",
                          cursor: "pointer",
                        }}
                        onClick={() => {
                          dispatch(setDrawerOpen(false));
                          route.push("/terms-and-conditions");
                        }}
                      >
                        Terms of Service
                      </span>
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="name-drawer">
              {" "}
              {view === "name" && (
                <>
                  <div className="name-drawer-lower">
                    <img src={slideImg.src} alt="img" />{" "}
                    <Typography variant="h5" gutterBottom>
                      Enter Your Name
                    </Typography>
                    <TextField
                      label="Name"
                      variant="outlined"
                      margin="normal"
                      fullWidth
                      onChange={(e) => setName(e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <button className="send-otp-btn" onClick={handleNameSubmit}>
                      UPDATE
                    </button>
                  </div>
                  <p
                    style={{
                      paddingTop: "10px",
                      margin: "0px 10px 0px 10px",
                    }}
                    className="login_bottom_text"
                  >
                    By signing up, you agree to our{" "}
                    <span
                      style={{
                        color: "var(--primaryColor)",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        dispatch(setDrawerOpen(false));
                        route.push("/privacy-policy");
                      }}
                    >
                      Privacy Policy
                    </span>{" "}
                    and{" "}
                    <span
                      style={{
                        color: "var(--primaryColor)",
                        cursor: "pointer",
                      }}
                      onClick={() => {
                        dispatch(setDrawerOpen(false));
                        route.push("/terms-and-conditions");
                      }}
                    >
                      Terms of Service
                    </span>
                  </p>
                </>
              )}
            </div>
          </Box>
        </Drawer>
      </div>
    </>
  );
};

export default LoginDrawer;
