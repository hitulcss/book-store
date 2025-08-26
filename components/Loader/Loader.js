import React from "react";
import "./Loader.css";
import logo from "../../public/images/logo.jpg";

const Loader = () => {
  return (
    <>
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "90vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <img src={logo.src} className="loader-logo" />
          <div className="loader"></div>
        </div>
    </>
  );
};

export default Loader;
