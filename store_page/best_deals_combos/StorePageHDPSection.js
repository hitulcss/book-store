"use client"

import React, { useEffect, useState } from "react";
import "./BestDeal.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import Books from "@/components/books/Books";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { useRouter } from "next/navigation";

const StorePageHDPSection = ({ catergory_title, category_marketing,hdcData }) => {
  const route=useRouter()
  let category = "";
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  useEffect(() => {
    const handleResize = () => {

      if (window.innerWidth <= 500) { setIsSmallScreen(true) }
      else { setIsSmallScreen(false) }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (window.innerWidth < 500) {
      // getMarketingCategories(category_marketing, 30, 1, 4);

    }
  }, []);
  const [size, setSize] = useState(0);
  const [count, setCount] = useState();

  // console.log(category?.data?.length)
  useEffect(() => {
    setCount(5);
  }, []);
  // console.log(count)
  const handleClick = (to) => {
    if (to == "forward" && count <= marketingCategoryForHDP?.data?.length) {
      setSize(size - 300);
      setCount(count + 1);
    } else if (to == "backward" && count > 5) {
      setSize(size + 300);
      setCount(count - 1);
    }
  };

  // console.log('categoryforHDP', marketingCategoryForHDP)
  return (
    <>
      {/* <Loader /> */}
      <div className="bestdeal_wrapper">
        <Wrapper>
          <div className="best_deal_combos" data-aos="fade-right">
            <div className="upper_side">
              <p className="title">{catergory_title}</p>
              <div
                onClick={() => {
                  route.push("/high-demanding-combos")
                  localStorage.setItem("sectionSlug", "high-demanding-combos");
                  localStorage.setItem("fromWhichSection", "view");
                }}
              >
                {/* <NavLink to="/high-demanding-product"> */}
                <p className="view_more">View More</p>
              </div>
            </div>
            <div className="lower_side" data-aos="fade-right">
                <Books
                  from="hdc"
                  size={size}
                  categoryData={hdcData}
                />
            </div>
            <div>
              <FaAngleLeft
                className="leftarrow_book"
                onClick={() => handleClick("backward")}
              />

              <FaAngleRight
                className="rightarrow_book"
                onClick={() => handleClick("forward")}
              />
              {/* <img
                src={leftarrow}
                alt=""
                className="leftarrow_book"
                onClick={() => handleClick("backward")}
              />
              <img
                src={rightarrow}
                alt=""
                className="rightarrow_book"
                onClick={() => handleClick("forward")}
              /> */}
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default StorePageHDPSection;
