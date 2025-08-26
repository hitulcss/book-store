import React from "react";
import "./EmptyOrder.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import emptyorder from "../../public/images/emptyorder.png";
import { GoHomeFill } from "react-icons/go";
import Image from "next/image";
import { useRouter } from "next/navigation";

const EmptyOrders = () => {
  const route=useRouter()
  const isLoggedIn = localStorage.getItem('isLoggedIn')
  // const navigate = useNavigate()
  return (
    <>
      {/* <NavBar /> */}
      <div className="empty_orders_wrapper">
        <Wrapper>
          {/* <p className="empty_order_heading">
            <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
              <GoHomeFill />
            </span><span><svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#arrow_svg__a)"><path d="M6.586 6.001 4.111 3.526l.707-.707L8 6.001 4.818 9.183l-.707-.707 2.475-2.475Z" fill="#757575"></path></g><defs><clipPath id="arrow_svg__a"><path fill="#fff" d="M0 0h12v12H0z"></path></clipPath></defs></svg>
            </span>
            <span className="primary_color">My Orders</span>
          </p> */}
          <div className="empty_orders_container">
            <div className="empty_order">
              <img src={emptyorder.src} alt="emptyorder" />
              <p>{isLoggedIn ? "No orders" : "Login to see the items u previously added"}</p>
              <button
                onClick={() => { isLoggedIn ? route.push('/') : window.open("/login") }}
                className="empty_cart_btn"
              >
                {isLoggedIn ? 'Explore Now' : 'Login'}
              </button>
            </div>
          </div>
        </Wrapper>
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default EmptyOrders;
