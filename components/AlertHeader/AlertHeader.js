"use client"
import React from "react";
import "./AlertHeader.css";
import alert from "../../public/images/alert.png";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { MdOutlineCampaign } from "react-icons/md";
import { useRouter } from "next/navigation";

const AlertHeader = ({ storeAlert }) => {
  const route=useRouter()

  const settings = {
    infinite: true,
    autoplay: false,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    // fade: true,
    cssEase: "linear",
    autoplaySpeed: 2000,
    pauseOnHover: true,
    lazyLoad: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };
  return (
    <>
      <div className="alert-wrapper">
        <div className="alert-header">
          <Slider {...settings}>
            {storeAlert?.map((item, index) => {
              return (
                <div
                  className="alert_msg"
                  key={index}
                  onClick={() => {
                    if (item?.link === "product") {
                      route.push(`/product/${item?.linkWith.slug}`);
                    } else if (item?.link === "category") {
                      route.push(`/category/${item?.linkWith.slug}`);
                    }
                  }}
                >
                  <MdOutlineCampaign size={22} />
                  <span>{item?.title}</span>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </>
  );
};

const CustomPrevArrow = (props) => {
  return (
    <div className="custom-prev-arrow" onClick={props.onClick}>
      {/* Your custom left arrow icon or content */}
      <span className="arrow-alert-left">
        <FaAngleLeft />
      </span>
    </div>
  );
};

const CustomNextArrow = (props) => {
  return (
    <div className="custom-next-arrow" onClick={props.onClick}>
      {/* Your custom right arrow icon or content */}
      <span className=" arrow-alert-right">
        <FaAngleRight />
      </span>
    </div>
  );
};

export default AlertHeader;
