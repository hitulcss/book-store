"use client";

import React, { useEffect } from "react";
import "./Sale.css";
import "../../store_page/StorePage.css";
import saleposter from "../../public/images/storepage/saleposter.png";
import independencesalebox from "../../public/images/independence/salebox.png";
import percent from "../../public/images/independence/percent.gif";
import Wrapper from "../Wrapper/Wrapper";
import Link from "next/link";
import { pushToDataLayer } from "@/gtm/gtm";
// import diwalisaleposter from "../../public/images/diwali/diwali-sale.png";
// import diwalisalebox from "../../public/images/diwali/sale-box.png";
import mainsalebox from "../../public/images/main theme/salebox.png";
import discountOfferBanner from "../../public/images/main theme/salebanner.png";

const Sale = () => {
  let first = false;
  useEffect(() => {
    if (!first) {
      first = true;
      pushToDataLayer({ ecommerce: null });
      pushToDataLayer({
        event: "view_promotion",
        ecommerce: {
          creative_name: "SALE",
          creative_slot: "",
          promotion_id: "",
          promotion_name: "SALE",
          items: [],
        },
      });
    }
  }, []);
  const sales_box = [
    {
      img: mainsalebox,
      discount: "45",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: mainsalebox,
      discount: "40",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: mainsalebox,
      discount: "35",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: mainsalebox,
      discount: "25",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: mainsalebox,
      discount: "15",
      lowDiscount: "10",
      price: "899",
    },
  ];

  return (
    <>
      <div>
        <Wrapper>
          <div className="poster2">
            <img
              src={discountOfferBanner.src}
              alt="saleposter"
              className="posterbg"
              style={{ borderRadius: "10px", marginTop: "1rem" }}
            />
            {/* 
            <span className="sale_text">
              SALE
              <span>
                <span className="off">
                  upto
                  <span>
                    <span style={{ color: "#FEDD3D" }}>45%</span>OFF
                  </span>
                </span>
              </span>
            </span> */}
          </div>
          <div className="sale-box-container">
            {sales_box.map((item, index) => (
              <Link
                className="sale-box"
                key={index}
                href={`sale-products?discount=${item.discount}`}
              >
                <img
                  src={item.img.src}
                  alt="salebox"
                  style={{ borderRadius: "10px" }}
                />
                <h1 className="sale-heading">UPTO {item.discount}% OFF</h1>
                <p className="sale-para">
                  Extra {item.lowDiscount}% OFF On ₹{item.price}+
                </p>

                {/* <img
                  src={percent.src}
                  alt="percentage"
                  className="sale-percentage-icon-2"
                /> */}
              </Link>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Sale;
