import React from "react";
import "./Not_Found_Page.css";
import pagenotfound from "../../public/images/pagenotfound.png";
import Link from "next/link";

const NotFoundPage = () => {
  return (
    <>
      <div className="page_not_found_wrapper">
        <div className="page_not_found_container">
          <img src={pagenotfound.src} alt="pagenotfound" />
          <p>Ohoo, No Results Found!</p>
          <Link href="/">
            <button className="notfound_explore">Explore Now</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
