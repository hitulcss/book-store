"use client";

import React, { useEffect, useState } from "react";
import "./Books.css";
import { pink } from "@mui/material/colors";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import { AiFillStar } from "react-icons/ai";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import NotFound from "../Not_Found/NotFound";
import TagManager from "react-gtm-module";
import trending from "../../public/images/ribbons/trending.svg";
import new_arrivals from "../../public/images/ribbons/new-arrivals.svg";
import best_seller from "../../public/images/ribbons/bestselling.svg";
import price_drop from "../../public/images/ribbons/price-drop.svg";
import freedomsale from "../../public/images/ribbons/freedomsale.svg";
import utsav_sale from "../../public/images/ribbons/utsav_sale.svg";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { TiLocationArrow } from "react-icons/ti";
import { useRouter } from "next/navigation";
import { postCartData } from "@/api/cart_helper";
import { getAllWIshListData } from "@/api/order_helper";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import {
  setDrawerOpen,
  updateCart,
  updateNavBar,
  updateWishListCount,
} from "@/store/slices/auth-slice";
import Link from "next/link";
import { pushToDataLayer } from "@/gtm/gtm";

const Books = ({
  from,
  categoryData,
  size,
  style,
  categoryObj,
  subCategoryObj,
  recentViewed,
  params,
  discount,
  sale,
}) => {
  const route = useRouter();
  const dispatch = useDispatch();
  const label = { inputProps: { "aria-label": "Checkbox demo" } };
  const [recommendedProductsData, setRecommendedProductsData] = useState(null);

  const [addToCartChanged, setAddToCartChanged] = useState({
    added: false,
    id: "",
  });

  const [addToCartList, setAddToCartList] = useState([]);
  const [checkedItems, setCheckedItems] = useState(categoryData);

  useEffect(() => {
    if (from === "see-more") {
      setCheckedItems(categoryData);
    } else if (from === "category") {
      setCheckedItems(categoryData);
    }
  }, [categoryData]);

  const handleCheckboxChange = (e, id) => {
    let helper = checkedItems?.map((i, index) => {
      if (i.id == id.id) {
        i.isWishList = e.target.checked;
        return i;
      } else {
        return i;
      }
    });

    setCheckedItems(helper);
  };

  useEffect(() => {
    if (sale) {
      pushToDataLayer({ ecommerce: null });
      pushToDataLayer({
        event: "select_promotion",
        ecommerce: {
          creative_name: `Sale ${parseInt(discount)}%`,
          creative_slot: "",
          promotion_id: "",
          promotion_name: `Sale ${parseInt(discount)}% `,

          items: categoryData?.map((item) => {
            return {
              item_id: item.id,
              item_name: item.title,
              affiliation: item.category.title,
              coupon: "",
              discount: parseInt(item.regularPrice) - parseInt(item.salePrice),
              index: 0,
              item_category: item.categories[0]
                ? item.categories[0]?.title
                : "",
              item_category2: item.categories[1]
                ? item.categories[1]?.title
                : "",
              item_category3: item.categories[2]
                ? item.categories[2]?.title
                : "",
              item_category4: item.categories[3]
                ? item.categories[3]?.title
                : "",
              item_category5: item.categories[4]
                ? item.categories[4]?.title
                : "",
              item_list_id: "",
              item_list_name: "",
              item_brand: "Book",

              price: parseInt(item.salePrice),
              quantity: 1,
            };
          }),
        },
      });
    }
  }, [sale]);

  const handleAddToCart = async (id, item) => {
    setAddToCartChanged({ added: true, id: id });
    setAddToCartList((prev) => [...prev, id]);
    let ref = `${window.location.href}p/${item?.category?.slug}/${item?.slug}`;

    if (localStorage.getItem("isLoggedIn")) {
      const data = await postCartData(
        { productId: id, productQty: 1 },
        "add-to-cart"
      );

      console.log(data);
      if (data?.status) {
        toast.success(data?.msg);
        dispatch(updateNavBar({ added: true, id: id }));
        dispatch(updateCart({ added: true, id: id }));
      }
      const userInfo = JSON.parse(localStorage.getItem("userDetails"));
      const tagManagerArgs = {
        dataLayer: {
          userId: userInfo?.mobileNumber,
          userProject: id,
          page: "landingPage",
        },
        dataLayerName: "AddToCartLayer",
      };
      // console.log("Aftertri", tagManagerArgs)
      TagManager.dataLayer(tagManagerArgs);
    } else {
      let helper1 = addToCartList?.map((i) => ({ id: i, quantity: 1, ref }));
      let helper = [...helper1, { id, quantity: 1, ref }];

      localStorage.setItem("preLoginCart", JSON.stringify(helper));
    }
  };

  const addUpdateWishlist = async (id) => {
    const res = await getAllWIshListData({ productId: id });
    if (res.status) {
      toast.success(res?.msg);
      dispatch(updateWishListCount({ added: true, id: id }));
    }
  };

  const handleAddToWishlist = (id) => {
    addUpdateWishlist(id);
    const userInfo = JSON.parse(localStorage.getItem("userDetails"));
    const tagManagerArgs = {
      dataLayer: {
        userId: userInfo?.mobileNumber,
        userProject: id,
        page: "landingPage",
      },
      dataLayerName: "AddToWishListLayer",
    };
    // console.log("Aftertri", tagManagerArgs)
    TagManager.dataLayer(tagManagerArgs);
  };

  const handleplaceOrder = async (id, item) => {
    if (localStorage.getItem("isLoggedIn")) {
      const data = await postCartData(
        { productId: id, productQty: 1 },
        "add-to-cart"
      );
      if (data.status) {
        toast.success(data?.msg);
        dispatch(updateNavBar({ added: true, id: id }));
        dispatch(updateCart({ added: true, id: id }));
        route.push("/cart");
      }
    } else {
      setAddToCartList((prev) => [...prev, id]);
      let helper1 = addToCartList?.map((i) => ({ id: id, quantity: 1 }));
      let helper = [...helper1, { id, quantity: 1 }];

      localStorage.setItem("preLoginCart", JSON.stringify(helper));
      dispatch(setDrawerOpen(true));
    }
  };

  const getColorForCategory = (category) => {
    // console.log("BADGE", category)
    switch (category) {
      case "NEW ARRIVAL":
        return new_arrivals.src;
      case "PRICE DROP":
        return price_drop.src;
      case "TOP TRENDING":
        return trending.src;
      case "BEST SELLER":
        return best_seller.src;
      case "FREEDOM SALE":
        return freedomsale.src;
      case "UTSAV SALE":
        return utsav_sale.src;

      default:
        return "";
    }
  };

  const capitalizeString = (str) =>
    str.toLowerCase().replace(/(?:^|\s)\w/g, (match) => match.toUpperCase());
  let noFilterFound = false;

  const [checked, setChecked] = React.useState({
    isWishlist: false,
    idOfproduct: "",
  });
  const [wishlistChanged, setWishlistChanged] = useState(false);
  const [wishlistList, setWishlistList] = useState([]);
  const handleChange = (event, id) => {
    setWishlistChanged(true);
    if (event.target.checked) {
      setWishlistList((prev) => [...prev, id]);
    } else {
      let helper = wishlistList?.filter((item) => item != id);
      // console.log('HELPER', helper)
      setWishlistList(helper);
    }
    setChecked({ isWishlist: event.target.checked, idOfproduct: id });
  };

  const cartClick = (event) => {
    let button = event.currentTarget;
    button.classList.add("clicked");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const cartButtons = document.querySelectorAll(".cart-button");

      cartButtons.forEach((button) => {
        button.addEventListener("click", cartClick);
      });

      return () => {
        cartButtons.forEach((button) => {
          button.removeEventListener("click", cartClick);
        });
      };
    }
  }, []);

  return (
    <div>
      <div className="books_wrapper" data-aos="fade-right" style={style}>
        {/* {book_details.map((item, index) => ( */}
        {from == "category" &&
          (categoryData?.length > 0 ? (
            checkedItems?.map((item, index) => {
              const encoded = btoa(item?.id);
              let to = "";
              if (subCategoryObj?.id) {
                // to = `/product/${categoryObj?.slug}/${subCategoryObj?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              } else if (categoryObj?.slug) {
                // to = `/product/${categoryObj?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              } else {
                // to = `/product/${item?.category?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              }
              if (true) {
                return (
                  <div key={index}>
                    <div
                      key={index + 1}
                      className="book_box"
                      style={{
                        translate: `${size}px 0px`,
                        transition: "all 0.5s",
                      }}
                    >
                      <Checkbox
                        {...label}
                        checked={checkedItems[index]?.isWishList}
                        onChange={(e) => handleCheckboxChange(e, item)}
                        icon={<FavoriteBorder />}
                        checkedIcon={<Favorite />}
                        className="fav_icon"
                        sx={{
                          "&.Mui-checked": {
                            color: pink[600],
                            cursor: "pointer",
                          },
                        }}
                        onClick={() => handleAddToWishlist(item?.id)}
                      />

                      <div
                        className="book_img__box"
                        onClick={() => {
                          // route.push(to, {
                          //   state: {
                          //     id: encoded,
                          //     category: { ...categoryObj },
                          //     subCategory: { ...subCategoryObj },
                          //   },
                          // });
                          localStorage.setItem("idOfProduct", item?.id);
                        }}
                      >
                        <Link href={to}>
                          <img
                            effect="blur"
                            src={item?.featuredImage}
                            alt={item?.title}
                          />
                        </Link>
                      </div>

                      <div className="books_details">
                        <Link
                          href={to}
                          onClick={() => {
                            // route.push(to, { state: { id: encoded } });
                            // route.push(to, {
                            //   state: {
                            //     id: encoded,
                            //     category: { ...categoryObj },
                            //     subCategory: { ...subCategoryObj },
                            //   },
                            // });
                            localStorage.setItem("idOfProduct", item?.id);
                          }}
                          // to={to}
                          key={index}
                          style={{ textDecoration: "none" }}
                        >
                          <p className="book_title">
                            {item?.title.length > 25
                              ? item?.title.slice(0, 25)
                              : item?.title}
                            ...
                          </p>
                          <div className="price_details">
                            <p>
                              ₹{item?.salePrice}
                              &nbsp;
                              {((item?.regularPrice - item?.salePrice) /
                                item?.regularPrice) *
                                100 >
                                0 && (
                                <span className="disount_percentage">
                                  {(
                                    ((item?.regularPrice - item?.salePrice) /
                                      item?.regularPrice) *
                                    100
                                  ).toFixed(0)}
                                  % OFF
                                </span>
                              )}
                              {/* <span className="disount_percentage">
                                {(
                                  ((item?.regularPrice - item?.salePrice) /
                                    item?.regularPrice) *
                                  100
                                ).toFixed(0)}
                                % OFF
                              </span> */}
                            </p>
                            <p>
                              <span
                                style={{
                                  color: "#626262",
                                  fontWeight: "500",
                                  fontSize: "14px",
                                }}
                              >
                                M.R.P: <del> ₹{item?.regularPrice}</del>
                              </span>
                            </p>
                            <span className="rating">
                              <AiFillStar />

                              {parseInt(
                                item?.averageRating == "0.0"
                                  ? "5"
                                  : item?.averageRating
                              ).toFixed(1)}
                              {/* {item?.ratingCounts.2} */}
                            </span>
                            {/* {item?.badge} */}
                            <span
                              className="trending"
                              style={{
                                backgroundColor: getColorForCategory(
                                  item?.badge
                                ),
                              }}
                            >
                              <LazyLoadImage
                                // effect="blur"
                                src={getColorForCategory(item?.badge)}
                              ></LazyLoadImage>
                            </span>
                          </div>
                        </Link>
                        <div className="book_box_btns">
                          <button
                            className={`cart-button ${
                              addToCartChanged?.added
                                ? addToCartList?.includes(item?.id)
                                  ? "clicked"
                                  : item?.isAddToCart
                                  ? "clicked"
                                  : ""
                                : item?.isAddToCart
                                ? "clicked"
                                : ""
                            }`}
                            onClick={(e) => {
                              if (e?.target.innerText == "Go To Bag") {
                                if (localStorage?.getItem("isLoggedIn")) {
                                  route.push("/cart");
                                } else {
                                  dispatch(setDrawerOpen(true));
                                }
                              } else {
                                handleAddToCart(item?.id, item);
                              }
                            }}
                          >
                            <span className="add-to-cart">
                              {" "}
                              <HiOutlineShoppingBag size={15} />
                              Add to cart
                            </span>
                            <span className="added">
                              Go To Bag <TiLocationArrow />
                            </span>
                            <i className="fas fa-shopping-cart"></i>
                            <i className="fas fa-book"></i>
                          </button>
                          <button
                            className="book_box_buynow"
                            onClick={() => handleplaceOrder(item?.id, item)}
                          >
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              } else {
                noFilterFound = true;
              }
            })
          ) : (
            <NotFound title={"Books"} />
          ))}
        {noFilterFound && <NotFound title={"Books"} />}

        {from == "search_result" &&
          (categoryData?.length > 0 ? (
            checkedItems?.map((item, index) => {
              const encoded = btoa(item?.id);
              let to = "";
              if (item?.category?.slug != "") {
                // to = `/product/${item?.category?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              } else {
                to = `/product/${item?.slug}`;
              }
              return (
                <div key={index}>
                  <div className="book_box" key={index}>
                    <Checkbox
                      {...label}
                      checked={checkedItems[index]?.isWishList}
                      onChange={(e) => handleCheckboxChange(e, item)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />

                    <div
                      className="book_img__box"
                      onClick={() => {
                        // route.push(to, { state: { id: encoded } });
                        localStorage.setItem("idOfProduct", item?.id);
                      }}
                    >
                      <Link href={to}>
                        <img
                          effect="blur"
                          src={item?.featuredImage}
                          alt={item?.title}
                        />
                      </Link>
                    </div>

                    <div className="books_details">
                      <Link
                        href={to}
                        onClick={() => {
                          localStorage.setItem("idOfProduct", item?.id);
                        }}
                        // to={to}
                        key={index}
                        style={{ textDecoration: "none" }}
                      >
                        <p className="book_title">
                          {item?.title.length > 25
                            ? item?.title.slice(0, 25)
                            : item?.title}
                          ...
                        </p>

                        <div className="price_details">
                          <p>
                            ₹{item?.salePrice}
                            &nbsp;
                            {((item?.regularPrice - item?.salePrice) /
                              item?.regularPrice) *
                              100 >
                              0 && (
                              <span className="disount_percentage">
                                {(
                                  ((item?.regularPrice - item?.salePrice) /
                                    item?.regularPrice) *
                                  100
                                ).toFixed(0)}
                                % OFF
                              </span>
                            )}
                          </p>
                          <p className="regular-price">
                            <span
                              style={{
                                color: "#626262",
                                fontWeight: "500",
                                fontSize: "14px",
                              }}
                            >
                              M.R.P: <del> ₹{item?.regularPrice}</del>
                            </span>
                          </p>
                          <span className="rating">
                            <AiFillStar />

                            {parseInt(
                              item?.averageRating == "0.0"
                                ? "5"
                                : item?.averageRating
                            ).toFixed(1)}
                          </span>
                          <span
                            className="trending"
                            style={{
                              backgroundColor: getColorForCategory(item?.badge),
                            }}
                          >
                            <LazyLoadImage
                              // effect="blur"
                              src={getColorForCategory(item?.badge)}
                            ></LazyLoadImage>
                          </span>
                        </div>
                      </Link>
                      <div className="book_box_btns">
                        <button
                          className={`cart-button ${
                            addToCartChanged?.added
                              ? addToCartList?.includes(item?.id)
                                ? "clicked"
                                : item?.isAddToCart
                                ? "clicked"
                                : ""
                              : item?.isAddToCart
                              ? "clicked"
                              : ""
                          }`}
                          onClick={(e) => {
                            if (e?.target.innerText == "Go To Bag") {
                              if (localStorage?.getItem("isLoggedIn")) {
                                route.push("/cart");
                              } else {
                                dispatch(setDrawerOpen(true));
                              }
                            } else {
                              handleAddToCart(item?.id, item);
                            }
                          }}
                        >
                          <span className="add-to-cart">
                            {" "}
                            <HiOutlineShoppingBag size={15} />
                            Add to cart
                          </span>
                          <span className="added">
                            Go To Bag <TiLocationArrow />
                          </span>
                          <i className="fas fa-shopping-cart"></i>
                          <i className="fas fa-book"></i>
                        </button>
                        <button
                          className="book_box_buynow"
                          onClick={() => handleplaceOrder(item?.id, item)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <NotFound title={"Books"} />
          ))}

        {from == "see-more" &&
          (categoryData?.length > 0 ? (
            checkedItems?.map((item, index) => {
              const encoded = btoa(item?.id);
              let to = "";
              if (item?.category?.slug != "") {
                to = `/product/${item?.slug}`;
              } else {
                to = `/product/${item?.slug}`;
              }

              return (
                <div key={index}>
                  <div
                    className="book_box"
                    key={index}
                    style={{
                      translate: `${size}px 0px`,
                      transition: "all 0.5s",
                    }}
                  >
                    <Checkbox
                      {...label}
                      checked={
                        wishlistChanged
                          ? checked?.idOfproduct == item?.id
                            ? checked?.isWishlist
                            : item?.isWishList
                          : item?.isWishList
                      }
                      onChange={(e) => handleChange(e, item?.id)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      // checked={item?.isWishList?item}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />
                    <Checkbox
                      {...label}
                      checked={checkedItems[index]?.isWishList}
                      onChange={(e) => handleCheckboxChange(e, item)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />{" "}
                    <Checkbox
                      {...label}
                      checked={checkedItems[index]?.isWishList}
                      onChange={(e) => handleCheckboxChange(e, item)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />
                    <div
                      className="book_img__box"
                      onClick={() => {
                        // route.push(to, { state: { id: encoded } });
                        localStorage.setItem("idOfProduct", item?.id);
                      }}
                    >
                      <Link href={to}>
                        <img
                          effect="blur"
                          src={item?.featuredImage}
                          alt={item?.title}
                        />
                      </Link>
                    </div>
                    <div className="books_details">
                      <Link
                        href={to}
                        onClick={() => {
                          localStorage.setItem("idOfProduct", item?.id);
                        }}
                        // to={to}
                        key={index}
                        style={{ textDecoration: "none" }}
                      >
                        <p className="book_title">
                          {item?.title.length > 25
                            ? item?.title.slice(0, 25)
                            : item?.title}
                          ...
                        </p>
                        {/* <p className="category">{item?.code?.toUpperCase()}</p> */}

                        <div className="price_details">
                          <p>
                            ₹{item?.salePrice}
                            &nbsp;
                            {((item?.regularPrice - item?.salePrice) /
                              item?.regularPrice) *
                              100 >
                              0 && (
                              <span className="disount_percentage">
                                {(
                                  ((item?.regularPrice - item?.salePrice) /
                                    item?.regularPrice) *
                                  100
                                ).toFixed(0)}
                                % OFF
                              </span>
                            )}
                          </p>
                          <p className="regular-price">
                            M.R.P: <del> ₹{item?.regularPrice}</del>
                          </p>
                          <span className="rating">
                            <AiFillStar />

                            {parseInt(
                              item?.averageRating == "0.0"
                                ? "5"
                                : item?.averageRating
                            ).toFixed(1)}
                            {/* {item?.ratingCounts.2} */}
                          </span>
                          {/* {item?.badge} */}
                          <span
                            className="trending"
                            style={{
                              backgroundColor: getColorForCategory(item?.badge),
                            }}
                          >
                            <LazyLoadImage
                              // effect="blur"
                              src={getColorForCategory(item?.badge)}
                            ></LazyLoadImage>
                          </span>
                        </div>
                      </Link>
                      <div className="book_box_btns">
                        <button
                          className={`cart-button ${
                            addToCartChanged?.added
                              ? addToCartList?.includes(item?.id)
                                ? "clicked"
                                : item?.isAddToCart
                                ? "clicked"
                                : ""
                              : item?.isAddToCart
                              ? "clicked"
                              : ""
                          }`}
                          onClick={(e) => {
                            if (e?.target.innerText == "Go To Bag") {
                              if (localStorage?.getItem("isLoggedIn")) {
                                route.push("/cart");
                              } else {
                                dispatch(setDrawerOpen(true));
                              }
                            } else {
                              handleAddToCart(item?.id, item);
                            }
                          }}
                        >
                          <span className="add-to-cart">
                            {" "}
                            <HiOutlineShoppingBag size={15} />
                            Add to cart
                          </span>
                          <span className="added">
                            Go To Bag <TiLocationArrow />
                          </span>
                          <i className="fas fa-shopping-cart"></i>
                          <i className="fas fa-book"></i>
                        </button>
                        <button
                          className="book_box_buynow"
                          onClick={() => handleplaceOrder(item?.id, item)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <NotFound title={"Books"} />
          ))}
        {from == "hdc" &&
          (checkedItems?.length > 0 ? (
            checkedItems?.map((item, index) => {
              const encoded = btoa(item?.id);
              // console.log(encoded)
              // console.log(item?.category);
              // const to = `/product/${item?.category?.slug}/${item?.slug}`;
              let to = "";
              if (item?.category?.slug != "") {
                // to = `/product/${item?.category?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              } else {
                // to = `/product/category/${item?.slug}`;
                to = `/product/${item?.slug}`;
              }
              // console.log('HDCCOMEHERE')
              return (
                <div key={index}>
                  <div
                    className="book_box"
                    key={index}
                    style={{
                      translate: `${size}px 0px`,
                      transition: "all 0.5s",
                    }}
                  >
                    <Checkbox
                      {...label}
                      checked={
                        wishlistChanged
                          ? checked?.idOfproduct == item?.id
                            ? checked?.isWishlist
                            : item?.isWishList
                          : item?.isWishList
                      }
                      onChange={(e) => handleChange(e, item?.id)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />
                    <Checkbox
                      {...label}
                      checked={checkedItems[index]?.isWishList}
                      onChange={(e) => handleCheckboxChange(e, item)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />
                    <Link
                      href={to}
                      className="book_img__box"
                      onClick={() => {
                        // route.push(to);
                        localStorage.setItem("idOfProduct", item?.id);
                      }}
                    >
                      <img
                        effect="blur"
                        src={item?.featuredImage}
                        alt={item?.title}
                      />
                    </Link>
                    <div className="books_details">
                      <Link
                        href={to}
                        onClick={() => {
                          localStorage.setItem("idOfProduct", item?.id);
                        }}
                        key={index}
                        style={{ textDecoration: "none" }}
                      >
                        <p className="book_title">
                          {item?.title.length > 25
                            ? item?.title.slice(0, 25)
                            : item?.title}
                          ...
                        </p>

                        <div className="price_details">
                          <p>
                            ₹{item?.salePrice}
                            &nbsp;
                            {((item?.regularPrice - item?.salePrice) /
                              item?.regularPrice) *
                              100 >
                              0 && (
                              <span className="disount_percentage">
                                {(
                                  ((item?.regularPrice - item?.salePrice) /
                                    item?.regularPrice) *
                                  100
                                ).toFixed(0)}
                                % OFF
                              </span>
                            )}
                          </p>
                          <p className="regular-price">
                            M.R.P: <del> ₹{item?.regularPrice}</del>
                          </p>
                          <span className="rating">
                            <AiFillStar />

                            {parseInt(
                              item?.averageRating == "0.0"
                                ? "5"
                                : item?.averageRating
                            ).toFixed(1)}
                          </span>
                          <span
                            className="trending"
                            style={{
                              backgroundColor: getColorForCategory(item?.badge),
                            }}
                          >
                            <LazyLoadImage
                              src={getColorForCategory(item?.badge)}
                            ></LazyLoadImage>
                          </span>
                        </div>
                      </Link>
                      <div className="book_box_btns">
                        <button
                          className={`cart-button ${
                            addToCartChanged?.added
                              ? addToCartList?.includes(item?.id)
                                ? "clicked"
                                : item?.isAddToCart
                                ? "clicked"
                                : ""
                              : item?.isAddToCart
                              ? "clicked"
                              : ""
                          }`}
                          onClick={(e) => {
                            if (e?.target.innerText == "Go To Bag") {
                              if (localStorage?.getItem("isLoggedIn")) {
                                route.push("/cart");
                              } else {
                                dispatch(setDrawerOpen(true));
                              }
                            } else {
                              handleAddToCart(item?.id, item);
                            }
                          }}
                        >
                          <span className="add-to-cart">
                            {" "}
                            <HiOutlineShoppingBag size={15} />
                            Add to cart
                          </span>
                          <span className="added">
                            Go To Bag <TiLocationArrow />
                          </span>
                          <i className="fas fa-shopping-cart"></i>
                          <i className="fas fa-book"></i>
                        </button>
                        <button
                          className="book_box_buynow"
                          onClick={() => handleplaceOrder(item?.id, item)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <NotFound title={"Books"} />
          ))}
        {from == "similar" &&
          (checkedItems?.length > 0 ? (
            checkedItems?.map((item, index) => {
              const encoded = btoa(item?.id);
              // const to = `/product/${item?.category?.slug}/${item?.slug}`;
              let to = "";
              if (item?.category?.slug != "") {
                // to = `/product/${item?.category?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              } else {
                // to = `/product/category/${item?.slug}`;
                to = `/product/${item?.slug}`;
              }
              // console.log('HDCCOMEHERE')
              return (
                <div key={index}>
                  <div className="book_box" key={index}>
                    <Checkbox
                      {...label}
                      checked={checkedItems[index]?.isWishList}
                      onChange={(e) => handleCheckboxChange(e, item)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />

                    <div
                      className="book_img__box"
                      onClick={() => {
                        // route.push(to, { state: { id: encoded } });
                        localStorage.setItem("idOfProduct", item?.id);
                      }}
                    >
                      <Link href={to}>
                        <img
                          effect="blur"
                          src={item?.featuredImage}
                          alt={item?.title}
                        />
                      </Link>
                    </div>

                    <div className="books_details">
                      <Link
                        href={to}
                        onClick={() => {
                          // route.push(to, { state: { id: encoded } });
                          localStorage.setItem("idOfProduct", item?.id);
                        }}
                        // to={to}
                        key={index}
                        style={{ textDecoration: "none" }}
                      >
                        <p className="book_title">
                          {item?.title.length > 25
                            ? item?.title.slice(0, 25)
                            : item?.title}
                          ...
                        </p>

                        <div className="price_details">
                          <p>
                            ₹{item?.salePrice}
                            &nbsp;
                            {((item?.regularPrice - item?.salePrice) /
                              item?.regularPrice) *
                              100 >
                              0 && (
                              <span className="disount_percentage">
                                {(
                                  ((item?.regularPrice - item?.salePrice) /
                                    item?.regularPrice) *
                                  100
                                ).toFixed(0)}
                                % OFF
                              </span>
                            )}
                          </p>
                          <p className="regular-price">
                            M.R.P: <del> ₹{item?.regularPrice}</del>
                          </p>
                          <span className="rating">
                            <AiFillStar />

                            {parseInt(
                              item?.averageRating == "0.0"
                                ? "5"
                                : item?.averageRating
                            ).toFixed(1)}
                            {/* {item?.ratingCounts.2} */}
                          </span>
                          {/* {item?.badge} */}
                          <span
                            className="trending"
                            style={{
                              backgroundColor: getColorForCategory(item?.badge),
                            }}
                          >
                            <LazyLoadImage
                              // effect="blur"
                              src={getColorForCategory(item?.badge)}
                            ></LazyLoadImage>
                          </span>
                        </div>
                      </Link>
                      <div className="book_box_btns">
                        <button
                          className={`cart-button ${
                            addToCartChanged?.added
                              ? addToCartList?.includes(item?.id)
                                ? "clicked"
                                : item?.isAddToCart
                                ? "clicked"
                                : ""
                              : item?.isAddToCart
                              ? "clicked"
                              : ""
                          }`}
                          onClick={(e) => {
                            if (e?.target.innerText == "Go To Bag") {
                              if (localStorage?.getItem("isLoggedIn")) {
                                route.push("/cart");
                              } else {
                                dispatch(setDrawerOpen(true));
                              }
                            } else {
                              handleAddToCart(item?.id, item);
                            }
                          }}
                        >
                          <span className="add-to-cart">
                            {" "}
                            <HiOutlineShoppingBag size={15} />
                            Add to cart
                          </span>
                          <span className="added">
                            Go To Bag <TiLocationArrow />
                          </span>
                          <i className="fas fa-shopping-cart"></i>
                          <i className="fas fa-book"></i>
                        </button>
                        <button
                          className="book_box_buynow"
                          onClick={() => handleplaceOrder(item?.id, item)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <NotFound title={"Books"} />
          ))}
        {from == "recommended" &&
          (recommendedProductsData?.data?.length > 0 ? (
            checkedItems?.map((item, index) => {
              const encoded = btoa(item?.id);
              // console.log(encoded)
              // const to = `/product/${item?.category?.slug}/${item?.slug}`;
              let to = "";
              if (item?.category?.slug != "") {
                // to = `/product/${item?.category?.slug}/${item?.slug}`;
                to = `/product/${item?.slug}`;
              } else {
                // to = `/product/category/${item?.slug}`;
                to = `/product/${item?.slug}`;
              }
              // console.log('HDCCOMEHERE')
              return (
                <div key={index}>
                  <div className="book_box" key={index}>
                    <Checkbox
                      {...label}
                      checked={checkedItems[index]?.isWishList}
                      onChange={(e) => handleCheckboxChange(e, item)}
                      icon={<FavoriteBorder />}
                      checkedIcon={<Favorite />}
                      className="fav_icon"
                      sx={{
                        "&.Mui-checked": {
                          color: pink[600],
                          cursor: "pointer",
                        },
                      }}
                      onClick={() => handleAddToWishlist(item?.id)}
                    />

                    <div
                      className="book_img__box"
                      onClick={() => {
                        // route.push(to, { state: { id: encoded } });
                        localStorage.setItem("idOfProduct", item?.id);
                      }}
                    >
                      <Link href={to}>
                        <img
                          effect="blur"
                          src={item?.featuredImage}
                          alt={item?.title}
                        />
                      </Link>
                    </div>

                    <div className="books_details">
                      <Link
                        href={to}
                        onClick={() => {
                          // route.push(to, { state: { id: encoded } });
                          localStorage.setItem("idOfProduct", item?.id);
                        }}
                        // to={to}
                        key={index}
                        style={{ textDecoration: "none" }}
                      >
                        <p className="book_title">
                          {item?.title.length > 25
                            ? item?.title.slice(0, 25)
                            : item?.title}
                          ...
                        </p>
                        {/* <p className="category">{item?.code?.toUpperCase()}</p> */}

                        <div className="price_details">
                          <p>
                            ₹{item?.salePrice}
                            &nbsp;
                            {((item?.regularPrice - item?.salePrice) /
                              item?.regularPrice) *
                              100 >
                              0 && (
                              <span className="disount_percentage">
                                {(
                                  ((item?.regularPrice - item?.salePrice) /
                                    item?.regularPrice) *
                                  100
                                ).toFixed(0)}
                                % OFF
                              </span>
                            )}
                          </p>
                          <p className="regular-price">
                            M.R.P: <del> ₹{item?.regularPrice}</del>
                          </p>
                          <span className="rating">
                            <AiFillStar />

                            {parseInt(
                              item?.averageRating == "0.0"
                                ? "5"
                                : item?.averageRating
                            ).toFixed(1)}
                            {/* {item?.ratingCounts.2} */}
                          </span>
                          {/* {item?.badge} */}
                          <span
                            className="trending"
                            style={{
                              backgroundColor: getColorForCategory(item?.badge),
                            }}
                          >
                            <LazyLoadImage
                              // effect="blur"
                              src={getColorForCategory(item?.badge)}
                            ></LazyLoadImage>
                          </span>
                        </div>
                      </Link>
                      <div className="book_box_btns">
                        <button
                          className={`cart-button ${
                            addToCartChanged?.added
                              ? addToCartList?.includes(item?.id)
                                ? "clicked"
                                : item?.isAddToCart
                                ? "clicked"
                                : ""
                              : item?.isAddToCart
                              ? "clicked"
                              : ""
                          }`}
                          onClick={(e) => {
                            if (e?.target.innerText == "Go To Bag") {
                              if (localStorage?.getItem("isLoggedIn")) {
                                route.push("/cart");
                              } else {
                                dispatch(setDrawerOpen(true));
                              }
                            } else {
                              handleAddToCart(item?.id, item);
                            }
                          }}
                        >
                          <span className="add-to-cart">
                            {" "}
                            <HiOutlineShoppingBag size={15} />
                            Add to cart
                          </span>
                          <span className="added">
                            Go To Bag <TiLocationArrow />
                          </span>
                          <i className="fas fa-shopping-cart"></i>
                          <i className="fas fa-book"></i>
                        </button>
                        <button
                          className="book_box_buynow"
                          onClick={() => handleplaceOrder(item?.id, item)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <NotFound title={"Books"} />
          ))}
        {from == "recent" &&
          checkedItems?.length > 4 &&
          checkedItems?.map((item, index) => {
            const encoded = btoa(item?.id);
            // console.log(encoded)
            // const to = `/product/${item?.category?.slug}/${item?.slug}`;
            let to = "";
            if (item?.category?.slug != "") {
              // to = `/product/${item?.category?.slug}/${item?.slug}`;
              to = `/product/${item?.slug}`;
            } else {
              // to = `/product/category/${item?.slug}`;
              to = `/product/${item?.slug}`;
            }
            // console.log('HDCCOMEHERE')
            return (
              <div key={index}>
                <div className="book_box" key={index}>
                  <Checkbox
                    {...label}
                    checked={checkedItems[index]?.isWishList}
                    onChange={(e) => handleCheckboxChange(e, item)}
                    icon={<FavoriteBorder />}
                    checkedIcon={<Favorite />}
                    className="fav_icon"
                    sx={{
                      "&.Mui-checked": {
                        color: pink[600],
                        cursor: "pointer",
                      },
                    }}
                    onClick={() => handleAddToWishlist(item?.id)}
                  />

                  <div
                    className="book_img__box"
                    onClick={() => {
                      // route.push(to, { state: { id: encoded } });
                      // route.push(to, { state: { id: encoded } });
                      localStorage.setItem("idOfProduct", item?.id);
                    }}
                  >
                    <Link href={to}>
                      <img
                        effect="blur"
                        src={item?.featuredImage}
                        alt={item?.title}
                      />
                    </Link>
                  </div>

                  <div className="books_details">
                    <Link
                      href={to}
                      onClick={() => {
                        // route.push(to, { state: { id: encoded } });
                        localStorage.setItem("idOfProduct", item?.id);
                      }}
                      // to={to}
                      key={index}
                      style={{ textDecoration: "none" }}
                    >
                      <p className="book_title">
                        {item?.title.length > 25
                          ? item?.title.slice(0, 25)
                          : item?.title}
                        ...
                      </p>
                      {/* <p className="category">{item?.code?.toUpperCase()}</p> */}

                      <div className="price_details">
                        <p>
                          ₹{item?.salePrice}
                          &nbsp;
                          {((item?.regularPrice - item?.salePrice) /
                            item?.regularPrice) *
                            100 >
                            0 && (
                            <span className="disount_percentage">
                              {(
                                ((item?.regularPrice - item?.salePrice) /
                                  item?.regularPrice) *
                                100
                              ).toFixed(0)}
                              % OFF
                            </span>
                          )}
                        </p>
                        <p className="regular-price">
                          M.R.P: <del> ₹{item?.regularPrice}</del>
                        </p>
                        <span className="rating">
                          <AiFillStar />

                          {parseInt(
                            item?.averageRating == "0.0"
                              ? "5"
                              : item?.averageRating
                          ).toFixed(1)}
                          {/* {item?.ratingCounts.2} */}
                        </span>
                        {/* {item?.badge} */}
                        <span
                          className="trending"
                          style={{
                            backgroundColor: getColorForCategory(item?.badge),
                          }}
                        >
                          <LazyLoadImage
                            // effect="blur"
                            src={getColorForCategory(item?.badge)}
                          ></LazyLoadImage>
                        </span>
                      </div>
                    </Link>
                    <div className="book_box_btns">
                      <button
                        className={`cart-button ${
                          addToCartChanged?.added
                            ? addToCartList?.includes(item?.id)
                              ? "clicked"
                              : item?.isAddToCart
                              ? "clicked"
                              : ""
                            : item?.isAddToCart
                            ? "clicked"
                            : ""
                        }`}
                        onClick={(e) => {
                          if (e?.target.innerText == "Go To Bag") {
                            if (localStorage?.getItem("isLoggedIn")) {
                              route.push("/cart");
                            } else {
                              dispatch(setDrawerOpen(true));
                            }
                          } else {
                            handleAddToCart(item?.id, item);
                          }
                        }}
                      >
                        <span className="add-to-cart">
                          {" "}
                          <HiOutlineShoppingBag size={15} />
                          Add to cart
                        </span>
                        <span className="added">
                          Go To Bag <TiLocationArrow />
                        </span>
                        <i className="fas fa-shopping-cart"></i>
                        <i className="fas fa-book"></i>
                      </button>
                      <button
                        className="book_box_buynow"
                        onClick={() => handleplaceOrder(item?.id, item)}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Books;
