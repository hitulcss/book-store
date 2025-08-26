"use client"
import React, { useState } from "react";
import "./Cookle.css";
import Wrapper from "../Wrapper/Wrapper";
import Cookies from "js-cookie";

const Cookie = () => {
  const [isCookieSet, setCookie] = useState(Cookies.get("cookieConsent"));
  const [cookiePermission, setCookiePermission] = useState(Cookies.get("permission"));

  const [show, setShow] = useState(false);

  const handleAcceptCookies = () => {
    Cookies.set("cookieConsent", true);
    Cookies.set('permission', true)
    setCookie(true);
    setCookiePermission(true)
    setShow(true);
  };

  // Function to handle rejecting cookies
  const handleRejectCookies = () => {
    Cookies.remove("cookieConsent");
    Cookies.set('permission', true)
    setCookiePermission(true)
    setCookie(false);
    setShow(true);
  };
  return (
    <>
      {isCookieSet && <div
        className="cookie_wrapper"
        style={{
          display: cookiePermission ? "none" : '',
        }}
      >
        <Wrapper>
          <div className="cookie_container">
            <p>
              SD Store uses cookies to improve your experience. By clicking, you agree to our Privacy Policy.
            </p>

            <div className="cookie_btn">
              <button onClick={handleAcceptCookies}>Accept cookies</button>
            </div>
          </div>
        </Wrapper>{" "}
      </div>}
    </>
  );
};

export default Cookie;
