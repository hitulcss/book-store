"use client";
import React, { useEffect, useState } from "react";
import "./Wishlist.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { pink } from "@mui/material/colors";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import "react-toastify/dist/ReactToastify.css";
import EmptyWishlist from "../empty_wishlist/EmptyWishlist";
import { getAllWIshListData } from "@/api/order_helper";

const Wishlist = () => {
  const label = { inputProps: { "aria-label": "Checkbox demo" } };
  const [wishlist, setWishList] = useState({});

  const [checkedItems, setCheckedItems] = useState([]);

  const addUpdateWishlist = async () => {
    const res = await getAllWIshListData({});
    setWishList(res);
  };

  useEffect(() => {
    addUpdateWishlist();
  }, []);

  const addUpdateWishlistWthID = async (id) => {
    const res = await getAllWIshListData({ productId: id });
    setWishList(res);
  };

  const handleAddToWishlist = (id) => {
    addUpdateWishlistWthID(id);
  };

  useEffect(() => {
    if (wishlist) {
      let helper = [{ state: true }];
      setCheckedItems(helper);
    }
  }, [wishlist]);

  const handleCheckboxChange = (e, id) => {
    let helper = checkedItems?.map((i, index) => {
      if (i.id == id.id) {
        i.state = e.target.checked;
        return i;
      } else {
        return i;
      }
    });

    setCheckedItems(helper);
  };

  const handleAddToCart = (id) => {
    addToCart({ id, quantity: 1 });
  };

  return (
    <>
      <div className="wishlist_wrapper">
        <Wrapper>
          <div className="wishlists" data-aos="fade-right">
            {wishlist?.data?.length > 0 ? (
              wishlist?.data?.map((item, index) => (
                <div className="wishlist_box" key={index}>
                  <div
                    className="img_container wishlist-img-container"
                    style={{ overflow: "hidden" }}
                  >
                    <img
                      src={item.featuredImage}
                      alt="bookcover"
                      style={{
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  <div
                    className="book_wishlist_details"
                    style={{ justifyContent: "space-between" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      {" "}
                      <h4>
                        {item?.title.length > 120
                          ? item?.title.slice(0, 120)
                          : item?.title}
                        ...
                      </h4>
                      <Checkbox
                        {...label}
                        checked={
                          checkedItems[index]?.state == true ? true : false
                        }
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
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div className="price_details">
                        <p className="wishlist_price">
                          ₹{item.salePrice} &nbsp;
                          <span
                            style={{
                              color: "#626262",
                              fontWeight: "500",
                              fontSize: "14px",
                            }}
                          >
                            <del>₹{item.regularPrice}</del>
                          </span>
                        </p>
                        <p
                          className="disount_percentage"
                          style={{ background: "green", width: "62%" }}
                        >
                          {(
                            ((item.regularPrice - item?.salePrice) /
                              item?.regularPrice) *
                            100
                          ).toFixed(1)}
                          %
                        </p>
                      </div>
                      <div
                        className="wishlist_addtocart_btn"
                        onClick={() => {
                          handleAddToCart(item?.id);
                          handleAddToWishlist(item?.id);
                        }}
                      >
                        <button>
                          <ShoppingBagOutlinedIcon className="shoping-wishlist-btn" />
                          Add To Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyWishlist />
            )}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Wishlist;
