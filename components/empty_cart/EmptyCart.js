"use client"
import React, { useEffect, useState } from "react";
import "./EmptyCart.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import emptycart from "../../public/images/cart_freedom.png";
import { useRouter } from "next/navigation";

const EmptyCart = () => {
  const route=useRouter()
  const [isLoggedIn,setIsLoggin]=useState(false)
  useEffect(()=>{
    setIsLoggin(localStorage.getItem('isLoggedIn'))
  },[])
  return (
    <>

      <div className="empty_cart_wrapper">
        <Wrapper>
          <div className="empty_cart_container">
            <div className="empty_cart">
              <img src={emptycart.src} alt="emptycart" />
              <div>{isLoggedIn ? "No item in Cart" : (
                <p style={{ textAlign: "center" }}>Your bag is empty</p>
              )}</div>
              <button
                onClick={() => route.push("/")}
                className="empty_cart_btn"
              >
                Continue shopping
              </button>
            </div>
          </div>
        </Wrapper>
      </div>

    </>
  );
};

export default EmptyCart;
