"use client";

import React, { useEffect, useRef, useState } from "react";
import "./BookDetails.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import Box from "@mui/material/Box";
import { Share } from "@/components/Share/ShareModal";
import { MdLocationOn } from "react-icons/md";
import { AiOutlineShareAlt } from "react-icons/ai";
import { AiFillStar } from "react-icons/ai";
import ReviewPage from "./review_page/ReviewPage";
import DescriptionPage from './description_page/DescriptionPage'
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import offerImg from "../../public/images/offers.png";
import { LuClipboardPaste } from "react-icons/lu";
import { IoMdArrowDropup } from "react-icons/io";
import NewAccordian from "@/components/Accordian/NewAccordian";
import Header from "@/components/book_details/book_details_header/Header";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import {
  setCouponCode,
  setDrawerOpen,
  updateNavBar,
} from "@/store/slices/auth-slice";
import { addRecentViewed, postCartData } from "@/api/cart_helper";
import Books from "../books/Books";
import Timer from "../Timer/Timer";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "4%",
  bgcolor: "white",
  borderRadius: "10px",
  border: "none",
  boxShadow: 24,
  padding: "10px 0px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  gap: "10px",
  height: "300px",
  overflowY: "scroll",
};

const offers = [
  {
    title: "Bank Offer ",
    descrip: "Upto ₹1,449.90 discount on select Credit Cards, selec…",
    offer_count: "10",
  },
  {
    title: "No Cost EMI",
    descrip: "Upto ₹652.87 EMI interest savings on Amazon Pay ICICI…",
    offer_count: "5",
  },
  {
    title: "Partner Offers ",
    descrip: "Get GST invoice and save up to 28% on...",
    offer_count: "2",
  },
];

const BookDetails = ({ slug, productBySlug, similarProduct, recentViewed }) => {
  const route = useRouter();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [quantity, setQuatity] = useState(1);
  const [pinCode, setPinCode] = useState(null);
  const [pinCodeChecker, setPinCodeChecker] = useState("");

  const handleOpen = () => setOpen(!open);
  const handleClose = () => setOpen(false);

  const productId = "fgsdfgs";

  let decoded = "";

  if (productId) {
    decoded = productId;
  } else if (localStorage.getItem("idOfProduct")) {
  }

  const [textCopied, setTextCopied] = useState(false);

  const checkPincode = (res) => {
    if (pinCode && pinCode !== 0) {
      for (let i = 0; i <= res?.length; i++) {
        if (res[i]?.Pincode == parseInt(pinCode)) {
          setPinCodeChecker("Found");
          return;
        }
        setPinCodeChecker("Not Found");
      }
    } else {
      setPinCodeChecker("Enter Valid");
    }
  };

  const handlePincodeChecker = async () => {
    try {
      const res = await import("./pinCode.json");

      checkPincode(res);
    } catch (err) {
      console.log(err);
    }
  };

  const [recentData, setrecentData] = useState([{ data: [] }]);
  useEffect(() => {
    let localRecent =
      JSON.parse(localStorage.getItem("recentProducts"))?.length > 0
        ? JSON.parse(localStorage.getItem("recentProducts"))
        : [];
    if (localRecent.length > 0) {
      recentData.data = localRecent;
      setrecentData(() => {
        return { data: [...localRecent] };
      });
    }
    const fetch = async () => {
      const token = localStorage.getItem("token");
      if (token && ![undefined, null, ""]?.includes(productBySlug?.data?.id)) {
        addRecentViewed({ productIds: [productBySlug?.data?.id] });
      } else {
        if (![undefined, null, ""].includes(productBySlug?.data?.slug)) {
          let newRecent = [productBySlug?.data];
          newRecent = newRecent.concat(
            localRecent.filter(
              (item) => item?.slug != productBySlug?.data?.slug
            )
          );
          localStorage.setItem("recentProducts", JSON.stringify(newRecent));
        }
      }
    };
    fetch();

    if (productBySlug?.data) {
      var el = document.querySelector(".description_container");
      if (el) {
        el.innerHTML = el?.innerHTML?.replace(/&nbsp;/, "");
        el.innerHTML = el?.innerHTML?.replace(/<br>/, "");
      }
    }
  }, [productBySlug, slug]);

  const [isOpen, setIsOpen] = useState(true);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const [active, setActive] = useState(null);

  const handleToggle = (index) => {
    if (active === index) {
      setActive(null);
    } else {
      setActive(index);
    }
  };
  const contentEl = useRef();

  const date = new Date(); // Note: Months are 0-indexed, so 6 is July

  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + 3);
  const monthName = newDate.toLocaleString("default", { month: "long" });
  const dayName = newDate.toLocaleString("default", { weekday: "long" });
  const day = newDate.getDate();
  const year = newDate.getFullYear();

  const formattedDate = () => {
    const date = new Date(Date.now());

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    const formattedDate = `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
    return formattedDate;
  };

  function parseDateString(dateString) {
    const [datePart, timePart] = dateString.split(" ");
    const [day, month, year] = datePart.split("-").map(Number);
    const [hours, minutes, seconds] = timePart.split(":").map(Number);
    return new Date(year, month - 1, day, hours, minutes, seconds);
  }

  function compareDates(dateString1, dateString2) {
    const date1 = parseDateString(dateString1);
    const date2 = parseDateString(dateString2);

    if (date1.getTime() === date2.getTime()) {
      return false;
    } else if (date1.getTime() < date2.getTime()) {
      return true;
    } else if (date1.getTime() > date2.getTime()) {
      return false;
    }
  }

  return (
    <>
      <div className="book_details_wrapper">
        <Wrapper>
          <div className="product_details_container">
            <div className="product_details_left">
              <Wrapper>
                <Header
                  product={productBySlug?.data}
                  image={productBySlug?.data?.featuredImage}
                  handleOpen={handleOpen}
                  setTextCopied={setTextCopied}
                  quantity={quantity}
                />
              </Wrapper>
            </div>
            <div className="product_details_right">
              {/* <h1>{productBySlug?.title}</h1> */}
              <div className="book_detail_rightside">
                <div className="store_details">
                  <h1 className="details_title">
                    <span style={{ width: "90%" }}>
                      {productBySlug?.data?.title}
                    </span>

                    <div
                      className="share_icon"
                      onClick={() => {
                        handleOpen();
                        setTextCopied(false);
                      }}
                    >
                      {open && (
                        <div className="share_popoup">
                          <Share
                            setOpen={setOpen}
                            id={productBySlug?.data?.id}
                            slug={productBySlug?.data?.slug}
                            title={productBySlug?.data?.title}
                            categorySlug={productBySlug?.data?.category?.slug}
                          // subCategorySlug={subCategorySlug}
                          />
                          <Box
                            onClick={(e) => {
                              e.stopPropagation();
                              navigator.clipboard.writeText(
                                `${window.location.href}`
                              );
                              toast.success("Copied to clipboard");
                              setTextCopied(true);
                            }}
                            sx={{
                              // border: textCopied ? "" : "1px solid #b042f5",
                              color: textCopied ? "black  " : "#b042f5",
                              // background: textCopied ? "#b042f5" : "",
                              fontSize: "12px",
                              // width: "auto",
                              padding: "8px 10px",
                              cursor: "pointer",
                              // marginTop: "10px",
                              // borderRadius: "10px",
                              display: "flex",
                              alignItems: "center",
                              gap: "3px",
                              // justifyContent: "space-between",
                            }}
                          >
                            <ContentCopyIcon style={{ fontSize: "20px" }} />
                            <span></span>
                            {textCopied ? "Copied" : "Copy Link"}
                          </Box>
                        </div>
                      )}
                      <AiOutlineShareAlt size={18} />
                    </div>
                  </h1>
                  <p className="author">By: SD Publication</p>
                  <div className="keywords">
                    <span className="details_rating">
                      <AiFillStar />
                      {parseInt(
                        productBySlug?.data?.averageRating == "0.0"
                          ? "5"
                          : productBySlug?.data?.averageRating
                      ).toFixed(1)}
                    </span>
                    <span>{productBySlug?.data?.code?.toUpperCase()}</span>
                    <span>
                      {productBySlug?.data?.badge.charAt(0).toUpperCase() +
                        productBySlug?.data?.badge.slice(1)}
                    </span>
                  </div>

                  <div></div>
                  <p className="book_details_price">
                    ₹{productBySlug?.data?.salePrice * quantity}
                    <span className="old_price">
                      <del>₹{productBySlug?.data?.regularPrice * quantity}</del>
                    </span>
                    {productBySlug?.data &&
                      compareDates(
                        formattedDate(),
                        productBySlug?.data?.saleExpire
                      ) && (
                        <Timer deadline1={productBySlug?.data?.saleExpire} />
                      )}
                  </p>

                  {(
                    ((productBySlug?.data?.regularPrice -
                      productBySlug?.data?.salePrice) /
                      productBySlug?.data?.regularPrice) *
                    100
                  ).toFixed(0) > 0 && (
                      <span className="discount_percentage">
                        {(
                          ((productBySlug?.data?.regularPrice -
                            productBySlug?.data?.salePrice) /
                            productBySlug?.data?.regularPrice) *
                          100
                        ).toFixed(0)}
                        % OFF
                      </span>
                    )}

                  {/* {productBySlug?.data?.keyFeature !== '' ? <h3>Product Key Features</h3> : ""} */}

                  {productBySlug?.data?.inStock > 0 && (
                    <div
                      className="quantity"
                      style={{ flexDirection: "row", marginBottom: "1rem" }}
                    >
                      <p>Quantity:</p>
                      <p className="counter">
                        <span
                          onClick={() => {
                            if (quantity > 1) {
                              setQuatity(quantity - 1);
                            }
                          }}
                        >
                          -
                        </span>
                        {quantity}{" "}
                        <span
                          onClick={() => {
                            if (
                              quantity < productBySlug?.data?.maxPurchaseQty &&
                              parseInt(quantity) <
                              parseInt(productBySlug?.data?.inStock)
                            )
                              setQuatity(quantity + 1);
                            else {
                              if (
                                parseInt(quantity) >=
                                parseInt(productBySlug?.data?.inStock)
                              ) {
                                toast.error("This Quantity is not in stock");
                              } else {
                                toast.error("Max Quantity Reached");
                              }
                              // toast.error("Max Quantity Reached");
                            }
                          }}
                        >
                          +
                        </span>
                      </p>
                    </div>
                  )}

                  <div style={{ marginTop: "1rem" }}>
                    <div
                      className="check_delivery"
                      style={{ marginBottom: "1rem" }}
                    >
                      <p>
                        <span
                          style={{
                            color:
                              productBySlug?.data?.inStock > 0
                                ? "green"
                                : "red",
                            fontSize: "1.1rem",
                            fontWeight: "bold",
                          }}
                        >
                          {productBySlug?.data?.inStock > 0
                            ? "In Stock"
                            : "Out of Stock"}
                        </span>
                      </p>
                    </div>
                    <span style={{ fontWeight: "600" }}>Check Delivery</span>
                    <div className="check-delivery-container">
                      {" "}
                      <div className="check_delivery_input">
                        <div className="input_side">
                          <MdLocationOn
                            style={{ color: "var(--primaryColor)" }}
                            size={20}
                          />
                          <input
                            type="number"
                            placeholder="Enter Pincode"
                            onChange={(e) => setPinCode(e.target.value)}
                          />
                        </div>

                        <span
                          onClick={() => handlePincodeChecker()}
                          style={{
                            color: !pinCode ? "gray" : "#9603f2",
                            cursor: !pinCode ? "" : "pointer",
                          }}
                        >
                          Check
                        </span>
                      </div>
                      <div className="check-delivery-lower">
                        {" "}
                        <p>
                          <span
                            style={{
                              color:
                                pinCodeChecker == "Not Found"
                                  ? "red"
                                  : "#1E7026",
                              fontWeight: "bold",
                            }}
                          >
                            {pinCode !== 0 && pinCode
                              ? pinCodeChecker == "Not Found"
                                ? "Sorry, currently could not deliver in your area. Try another pincode."
                                : pinCodeChecker !== ""
                                  ? "Delivery Available"
                                  : ""
                              : ""}
                          </span>
                          {pinCode !== 0 && pinCode
                            ? pinCodeChecker == "Not Found"
                              ? ""
                              : pinCodeChecker !== ""
                                ? `| By ${dayName}, ${day}  ${monthName}`
                                : ""
                            : ""}
                        </p>
                        <p>
                          <span
                            style={{ color: "#1E7026", fontWeight: "bold" }}
                          >
                            Free Delivery
                          </span>{" "}
                          | On Prepaid Order{" "}
                        </p>
                      </div>
                    </div>
                  </div>

                  {productBySlug?.data?.offers?.length > 0 && (
                    <div
                      className={`bookdetail-rc-accordion-toggle p-3 ${isOpen ? "active" : ""
                        } offers`}
                    >
                      <div className="offers_upper" onClick={toggleDropdown}>
                        <div>
                          <img src={offerImg.src} alt="img" />


                          <h3>Active Offers</h3>
                        </div>

                        <IoMdArrowDropup className="dropdown-icon" />
                      </div>

                      <div className="bookdetail-rc-accordion-card">
                        <div
                          ref={contentEl}
                          className={`bookdetail-rc-collapse ${isOpen ? "show" : ""
                            }`}
                          style={
                            isOpen
                              ? { height: contentEl?.current?.scrollHeight }
                              : { height: "0px" }
                          }
                        >
                          <div className="bookdetail-rc-accordion-body">
                            <div className="mb-0">
                              {" "}
                              <>
                                {" "}
                                <p style={{ border: "1px solid #efefef" }}></p>
                                <div
                                  className={`offers_lower ${productBySlug?.data?.offers?.length > 2
                                    ? ""
                                    : "offers_lower_scroll_disable"
                                    }`}
                                  style={{ overflowX: "scroll" }}
                                >
                                  {productBySlug?.data?.offers?.map(
                                    (item, index) => (
                                      <div className="offer-box" key={index}>
                                        <h4 className="offer-descrip">{`Get Extra ${item?.couponType !== "percentage"
                                          ? "₹"
                                          : ""
                                          }${item?.couponValue} ${item?.couponType == "percentage"
                                            ? "%"
                                            : ""
                                          } OFF`}</h4>
                                        <h4 className="____offer_code__">
                                          {item?.couponCode}
                                        </h4>
                                        <p
                                          className="offer-offer-count"
                                          onClick={async () => {
                                            if (
                                              localStorage?.getItem(
                                                "isLoggedIn"
                                              )
                                            ) {
                                              const data = await postCartData({
                                                productId:
                                                  productBySlug?.data?.id,
                                                productQty: 1,
                                              });
                                              toast.success(data?.msg);
                                              dispatch(
                                                updateNavBar({
                                                  added: true,
                                                  id: productBySlug?.data?.id,
                                                })
                                              );
                                              dispatch(
                                                setCouponCode(item?.couponCode)
                                              );
                                              route.push("/cart");
                                            } else {
                                              dispatch(setDrawerOpen(true));
                                            }
                                          }}
                                        >
                                          Apply Code <LuClipboardPaste />
                                        </p>
                                      </div>
                                    )
                                  )}
                                </div>
                              </>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="detail-descrip">
                    <h2>Key Feature</h2>
                    {productBySlug?.data?.keyFeature !== "" && (
                      <div
                        style={{ padding: "10px 0px 10px 0px" }}
                        dangerouslySetInnerHTML={{
                          __html: productBySlug?.data?.keyFeature,
                        }}
                      ></div>
                    )}
                  </div>
                </div>
              </div>
              {productBySlug?.data && <DescriptionPage product={productBySlug?.data} />}
              <ReviewPage
                productId={productBySlug}
                productBySlug={productBySlug}
              />
              <div style={{ padding: "5px" }}>
                <NewAccordian />
              </div>
            </div>
          </div>

          {recentViewed?.length > 4 ? (
            <div className="recent_viewed_product">
              <p>
                <span style={{ color: "var(--primaryColor)" }}>Recent</span>{" "}
                Viewed Products
              </p>
              <Books from="recent" categoryData={recentViewed} />
            </div>
          ) : (
            recentData.data?.length > 4 && (
              <div className="recent_viewed_product">
                <p>Recent Viewed Products</p>
                <Books from="recent" categoryData={recentData} />
              </div>
            )
          )}

          <div className="similar_pro">
            <p>
              <span style={{ color: "var(--primaryColor)" }}>Similar</span>{" "}
              Products
            </p>
            <Books from="similar" categoryData={similarProduct} />
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default BookDetails;
