import React from "react";
import "./EmptyWishlist.css";
import emptywishlist from "../../public/images/wishlist_freedom.png";
import Wrapper from "../../components/Wrapper/Wrapper";
import { useRouter } from "next/navigation";

const EmptyWishlist = () => {
  const route = useRouter()
  return (
    <>
      <div className="empty_wishlist_wrapper">
        <Wrapper>
          <div className="empty_wishlist_container">
            <div className="empty_wishlist">
              <img src={emptywishlist.src} alt="emptywishlist" />
              <p>No any items in Wishlist</p>
              <button
                onClick={() => route.push("/")}
                className="empty_wishlist_btn"
              >
                Explore Now
              </button>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default EmptyWishlist;
