"use client";

import React, { useEffect, useState } from "react";
import "./NavBar.css";
import AlertHeader from "../AlertHeader/AlertHeader.js";
import logo from "../../public/images/logo.jpg";
import Wrapper from "../Wrapper/Wrapper.js";
import { AiOutlineHeart } from "react-icons/ai";
import { LuPackage } from "react-icons/lu";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { AiOutlineSearch } from "react-icons/ai";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { toast } from "react-toastify";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import "react-toastify/dist/ReactToastify.css";
import Search_Popup from "../Search/Search_Popup.js";
import { Badge } from "@mui/material";
import { FaCaretDown } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { FaRegUserCircle } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import tooltip from "../../public/images/independence/tooltip.png";
import tooltip2 from "../../public/images/diwali/tooltip.png";
import mainTooltip from "../../public/images/Tooltip.png";
import LoginDrawer from "@/components/loginDrawer/LoginDrawer.js";
import Link from "next/link";
import { getSearchData, postCartData } from "@/api/cart_helper";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrederData, getAllWIshListData } from "@/api/order_helper";
import Image from "next/image";
import { CookieHelper } from "@/lib/cookie";
import { useRouter } from "next/navigation";
import { updatePopups } from "@/store/slices/auth-slice";
import NamePopup from "../NamePopup/NamePopup";
import EmailNotifiPopup from "../EmailPopup/EmailNotifiPopup";
import AddEmailPopup from "../EmailPopup/AddEmailPopup";

const NavBar = ({ searchPage, storeAlert, token }) => {
  const route = useRouter();
  const {
    cartCounter,
    wishListCount,
    updateProfile,
    loginStatus,
    orderCounter,
  } = useSelector((state) => state.auth);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userDetails, setuserDetails] = useState({});
  const [searchResult, setSearchResult] = useState(null);

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn"));
    setuserDetails(
      isLoggedIn ? JSON.parse(localStorage.getItem("useretails")) : ""
    );
  }, [isLoggedIn, updateProfile, loginStatus]);

  //Token
  //Popover
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [openSearchInput, setOpenSearchInput] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);

  const [showTooltip, setShowTooltip] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowTooltip(true);
      setShake(true);
    }, 3000);

    const shakeInterval = setInterval(() => {
      setShake(true);
      setTimeout(() => setShake(false), 800);
    }, 5000);

    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
      clearInterval(shakeInterval);
    }, 25000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      clearInterval(shakeInterval);
    };
  }, []);

  // for sticky navbar ------------ ///

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;

      if (offset > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const [cart, setCart] = useState([]);
  const [cartQuantity, setCartQuantity] = useState(null);
  const [wishListQuantity, setWishListQuantity] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getAllOrederData();
      setOrderQuantity(res?.data?.length);
    };
    fetchData();
  }, [orderCounter]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await postCartData({});
      setCart(res);
      setCartQuantity(res?.data?.length);
    };
    fetchData();
  }, [cartCounter]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getAllWIshListData({});
      setWishListQuantity(res?.data?.length);
    };
    fetchData();
  }, [wishListCount]);

  // for sticky navbar ------------ ///

  const handleExamClick = () => {
    setMenuOpen(!isMenuOpen);
  };

  const handleHover = () => {
    setMenuOpen(true);
  };

  const handleLeave = () => {
    setMenuOpen(false);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleLogout = () => {
    localStorage.clear();
    localStorage.removeItem("userDetails");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    CookieHelper.deleteCookie("token");
    toast.success("Logged Out");
    window.location.reload();
  };

  const [searchText, setSearchText] = useState("");

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setTimeout(async () => {
      // handleSearchChange();
      if (!searchPage && e.target.value == "") {
        setSearchResult(null);
      }
      if (!searchPage && e.target.value !== "") {
        setSearchResult(null);
        const res = await getSearchData(e.target.value);
        setSearchResult(res);
      }
    }, 1000);
  };

  const handleSearchOnClick = () => {
    if (searchText !== "") {
      setIsOpen(false);
      setSearchResult(null);
      route.push(`/search?q=${searchText}`);
    }
  };
  const handleKeyPress = (e) => {
    if (e.keyCode === 13 && searchText !== "") {
      setIsOpen(false);
      setSearchResult(null);
      route.push(`/search?q=${searchText}`);
    }
  };

  const { showPopups } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn")) {
      //  CookieHelper.setCookie("token", localStorage.getItem("token"));
      {
        setTimeout(() => {
          if (
            (userDetails?.email == "user@gmail.com" ||
              userDetails?.email == "") &&
            !showPopups?.name
          ) {
            dispatch(
              updatePopups({
                email: true,
                addEmail: false,
                name: false,
                pushNotification: false,
              })
            );
          } else if (
            (userDetails?.FullName == "Name" ||
              userDetails?.FullName == "" ||
              userDetails?.name == "Name" ||
              userDetails?.name == "") &&
            !showPopups?.email
          ) {
            dispatch(
              updatePopups({
                email: false,
                addEmail: false,
                name: true,
                pushNotification: false,
              })
            );
          }
        }, 2000);
      }
    }
  }, [isLoggedIn, userDetails]);

  return (
    <>
      <div>
        <div className="email-notifi-home-page">
          {showPopups?.email && <EmailNotifiPopup />}
          {showPopups?.addEmail && <AddEmailPopup />}
          {showPopups?.name && <NamePopup />}
        </div>
        <AlertHeader storeAlert={storeAlert} />
        <div className={isSticky ? "sticky" : "nav_wrapper"}>
          <Wrapper>
            <nav>
              <div className="nav_left_side">
                <Link href={`/`}>
                  <Image src={logo} alt="logo" />
                </Link>
              </div>
              <div className="nav_mid">
                <div
                  className="search_bar"
                  onClick={() => {
                    setIsOpen(!isOpen);
                    setIsClicked(!isClicked);
                  }}
                >
                  <input
                    type="search"
                    placeholder="Search for Product"
                    name="search"
                    autoComplete="off"
                    onKeyDown={handleKeyPress}
                    onChange={(e) => handleSearchChange(e)}
                  />
                  <div className="search_icon_container">
                    {" "}
                    <AiOutlineSearch
                      className="nav_icon"
                      onClick={() => handleSearchOnClick()}
                    />
                  </div>
                </div>
              </div>

              <div className="nav_right_side">
                <div className="right_collection">
                  <div className="icons">
                    <AiOutlineSearch
                      className="search_icon"
                      size={22}
                      onClick={() => setOpenSearchInput((prev) => !prev)}
                    />
                    <Link
                      href="/cart"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        color: "#000",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "2px",
                        }}
                      >
                        <Badge
                          badgeContent={cartQuantity}
                          color="secondary"
                          sx={{
                            "& .MuiBadge-badge": {
                              color: "white",
                              // backgroundColor: "var(--primaryColor)",
                            },
                          }}
                        >
                          <ShoppingBagOutlinedIcon
                            style={{ cursor: "pointer" }}
                            className="nav_icon"
                          />
                        </Badge>
                        <p className="cart_text">Cart</p>
                      </div>
                    </Link>
                  </div>

                  <div className="login-container">
                    {!isLoggedIn && (
                      <div onClick={handleExamClick}>
                        <div className="login_signup">
                          <p
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "3px",
                            }}
                          >
                            <Link href={`/login`}>
                              <span
                                className=" login"
                                onMouseEnter={handleHover}
                              >
                                Login
                              </span>
                            </Link>
                            <FaCaretDown
                              size={18}
                              onClick={handleExamClick}
                              onMouseEnter={handleHover}
                            />
                          </p>
                        </div>

                        <LoginDrawer />

                        {showTooltip && (
                          <div
                            className={`login-tooltip ${
                              shake ? "shake-animation" : ""
                            }`}
                          >
                            <Link href={`/login`}>
                              <img
                                src={mainTooltip.src}
                                alt="toltip"
                                style={{ width: "100%" }}
                              />
                            </Link>
                          </div>
                        )}
                        {isMenuOpen && (
                          <div
                            className="dropdown_menus"
                            onMouseLeave={handleLeave}
                          >
                            <div className="menu-items">
                              <span className="drop_down_nav_menu newuser">
                                <AppRegistrationIcon />
                                <Link href={`/login`}>
                                  <p
                                    className=""
                                    style={{
                                      cursor: "pointer",
                                    }}
                                  >
                                    Login
                                  </p>
                                </Link>
                              </span>

                              <Link href="/wishlist">
                                <div className="drop_down_nav_menu">
                                  {" "}
                                  <Badge
                                    // badgeContent={wishlist?.data?.length}
                                    color="secondary"
                                    sx={{
                                      "& .MuiBadge-badge": {
                                        color: "white",
                                        // backgroundColor: "var(--primaryColor)",
                                      },
                                    }}
                                  >
                                    <AiOutlineHeart
                                      style={{
                                        cursor: "pointer",
                                        color: "#000",
                                      }}
                                      className="nav_icon"
                                    />
                                  </Badge>
                                  <p className="">Wishlist</p>
                                </div>
                              </Link>
                              <Link href="/orders">
                                <div className="drop_down_nav_menu">
                                  {" "}
                                  <Badge color="secondary">
                                    <LuPackage
                                      className="nav_icon"
                                      style={{
                                        cursor: "pointer",
                                        color: "#000",
                                      }}
                                    />{" "}
                                  </Badge>
                                  <p className="">Orders</p>
                                </div>
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {(userDetails || isLoggedIn) && (
                    <>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",

                          cursor: "pointer",
                        }}
                      >
                        <AccountCircleIcon
                          aria-describedby={id}
                          variant="contained"
                          onClick={handleClick}
                          sx={{ fontSize: 27 }}
                        />{" "}
                        <p className="orders_text">
                          {" "}
                          {userDetails
                            ? userDetails?.name
                              ? userDetails?.name?.split(" ")[0]
                              : userDetails?.FullName?.split(" ")[0]
                            : "Me"}
                        </p>
                      </div>
                    </>
                  )}
                  <div>
                    <Popover
                      sx={{ marginRight: "20px" }}
                      id={id}
                      open={open}
                      anchorEl={anchorEl}
                      onClose={handleClose}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                    >
                      <Typography
                        sx={{
                          p: 2,
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        {" "}
                        <FaRegUserCircle size={20} />{" "}
                        {userDetails
                          ? userDetails?.name
                            ? userDetails?.name?.split(" ")[0]
                            : userDetails?.FullName?.split(" ")[0]
                          : "Me"}
                      </Typography>
                      <Link href="/my-profile">
                        <div
                          className="drop_down_nav_menu"
                          style={{ padding: "0 1rem", marginBottom: "20px" }}
                        >
                          {" "}
                          <Badge color="secondary">
                            <FaRegUser size={20} />
                          </Badge>
                          <p className="">My Profile</p>
                        </div>
                      </Link>
                      <Link href="/wishlist">
                        <div
                          className="drop_down_nav_menu"
                          style={{ padding: "0 1rem" }}
                        >
                          {" "}
                          <Badge
                            badgeContent={wishListQuantity}
                            color="secondary"
                            sx={{
                              "& .MuiBadge-badge": {
                                color: "white",
                                // backgroundColor: "var(--primaryColor)",
                              },
                            }}
                          >
                            <AiOutlineHeart
                              style={{ cursor: "pointer", color: "#000" }}
                              className="nav_icon"
                            />
                          </Badge>
                          <p className="">Wishlist</p>
                        </div>
                      </Link>
                      <Link href="/orders">
                        <div
                          className="drop_down_nav_menu"
                          style={{
                            padding: "0 1rem",
                            marginTop: "15px",
                            marginBottom: "8px",
                          }}
                        >
                          {" "}
                          <Badge
                            badgeContent={orderQuantity}
                            color="secondary"
                            sx={{
                              "& .MuiBadge-badge": {
                                color: "white",
                                // backgroundColor: "var(--primaryColor)",
                              },
                            }}
                          >
                            <LuPackage
                              className="nav_icon"
                              style={{ cursor: "pointer", color: "#000" }}
                            />{" "}
                          </Badge>
                          <p className="">Orders</p>
                        </div>
                      </Link>
                      {isLoggedIn !== null && (
                        <div
                          className="login_signup logout"
                          onClick={() => handleLogout()}
                        >
                          <p
                            style={{
                              fontSize: "14px",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              marginLeft: "5px",
                            }}
                          >
                            {" "}
                            <MdLogout size={20} />
                            Logout
                          </p>
                        </div>
                      )}
                    </Popover>
                  </div>
                </div>
              </div>
            </nav>
          </Wrapper>
          {isOpen && !searchPage && (
            <div className="search_pop">
              <Search_Popup searchResult={searchResult} setIsOpen={setIsOpen} />
            </div>
          )}

          {openSearchInput && (
            <div
              className="mobile_search"
              onClick={() => {
                setIsOpen(!isOpen);
                setIsClicked(!isClicked);
              }}
            >
              <div className="mobile_search_input">
                <input
                  type="search"
                  name="search"
                  placeholder="Search for Product"
                  onKeyDown={handleKeyPress}
                  onChange={(e) => handleSearchChange(e)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NavBar;
