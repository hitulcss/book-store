import React from "react";
import "./NotFound.css";
import notfoundimg from "../../public/images/notFound_freedom.png";
import Image from "next/image";
const NotFound = ({ title }) => {
  return (
    <>
      <div className="not_found_wrapper">
        <img src={notfoundimg.src} alt="notfound" />
        <p className="notfound_text">Ohoo, No {title} found!</p>
        <button className="notfound_explore">Explore Now</button>
      </div>
    </>
  );
};

export default NotFound;
