import React from "react";
import "./Loader.css";
import logo from "../../public/images/logo.jpg";
import Image from "next/image";
export default function loading() {
  return (
    <>
      <div
        style={{
          width: "100%",
          height: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {/* <CircularProgress color="secondary" /> */}
        <Image src={logo} alt="" className="loader-logo" />
        <div className="loader"></div>
      </div>
    </>
  );
}
