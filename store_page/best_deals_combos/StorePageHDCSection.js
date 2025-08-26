import React, { useContext, useEffect, useState } from "react";
import "./BestDeal.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import Books from "../../../components/books/Books";
import { NavLink } from "react-router-dom";
import leftarrow from "../../../assets/leftarrow.png";
import rightarrow from "../../../assets/rightarrow.png";
// import redleft from "../../../assets/christmas/redleft.png";
// import redright from "../../../assets/christmas/redright.png";
import Loader from "../../../components/Loader/Loader";
import { Skeleton, Stack } from "@mui/material";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { useRouter } from "next/navigation";

const StorePageHDCSection = ({ catergory_title, category_marketing }) => {
  const route = useRouter();

  // const {
  //   marketingCategoryForSA,
  //   marketingCategoryForBOOK,
  //   marketingCategoryForPOPULAR,
  //   marketingCategoryForHDC,
  //   getMarketingCategories,
  //   loadingForHDC,
  // } = useContext(StoreData);
  let category = "";

  const [isSmallScreen, setIsSmallScreen] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 500) setIsSmallScreen(true);
      else {
        setIsSmallScreen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [window.innerWidth]);
  useEffect(() => {
    if (window.innerWidth < 500) {
      getMarketingCategories(category_marketing, 30, 1, 4);
    } else {
      getMarketingCategories(category_marketing, 30);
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
    if (to == "forward" && count <= marketingCategoryForHDC?.data?.length) {
      setSize(size - 300);
      setCount(count + 1);
    } else if (to == "backward" && count > 5) {
      setSize(size + 300);
      setCount(count - 1);
    }
  };

  // console.log('categoryforhdc', marketingCategoryForHDC)
  return (
    <>
      <Loader />
      <div className="bestdeal_wrapper">
        <Wrapper>
          <div className="best_deal_combos" data-aos="fade-right">
            <div className="upper_side">
              <p className="title">{catergory_title}</p>
              <div
                onClick={() => {
                  route.push("/high-demanding-combos");
                  // console.log(slug)
                  localStorage.setItem("sectionSlug", "high-demanding-combos");
                  localStorage.setItem("fromWhichSection", "view");
                }}
              >
                {/* <NavLink to="/high-demanding-combos"> */}
                <p className="view_more">View More</p>
              </div>
            </div>
            <div className="lower_side" data-aos="fade-right">
              <Books
                from="hdc"
                // categoryData={marketingCategoryForSA}
                categoryData={marketingCategoryForHDC}
                // marketingCategoryForPOPULAR={category_marketing == 'POPULAR' ? marketingCategoryForPOPULAR : null}
                // marketingCategoryForHDC={category_marketing == 'HDC' ? marketingCategoryForHDC : null}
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
                onClick={handleClick("backward")}
              />
              <img
                src={rightarrow}
                alt=""
                className="rightarrow_book"
                onClick={handleClick("forward")} */}
              {/* /> */}
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default StorePageHDCSection;
