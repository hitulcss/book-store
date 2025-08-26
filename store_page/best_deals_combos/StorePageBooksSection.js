"use client"

import React, { useEffect, useState } from "react";
import "./BestDeal.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import Books from "@/components/books/Books";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { useRouter } from "next/navigation";

const StorePageBooksSection = ({ catergory_title, category_marketing,bookData }) => {
  const route=useRouter()

  // const {
  //   marketingCategoryForSA,
  //   marketingCategoryForBOOK,
  //   marketingCategoryForPOPULAR,
  //   marketingCategoryForHDC,
  //   getMarketingCategories,
  //   loadingForBook,
  //   loading,
  // } = useContext(StoreData);
  let category = "";
  // const { slug } = useParams();

  //small screen
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  useEffect(() => {
    const handleResize = () => {

      if (window.innerWidth <= 500) setIsSmallScreen(true)
      else { setIsSmallScreen(false) }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  // useEffect(() => {
  //   if (window.innerWidth < 500) {
  //     getMarketingCategories(category_marketing, 30, 1, 4);

  //   } else {
  //     getMarketingCategories(category_marketing, 30);
  //   }
  // }, []);

  const [size, setSize] = useState(0);
  const [count, setCount] = useState(5);

  // console.log(category?.data?.length)
  useEffect(() => {
    setCount(5);
  }, []);
  // console.log('count', count)
  const handleClick = (to) => {
    if (to == "forward" && count <= bookData?.length) {
      setSize(size - 300);
      setCount(count + 1);
    } else if (to == "backward" && count > 5) {
      setSize(size + 300);
      setCount(count - 1);
    }
  };
  return (
    <>
      {/* <Loader />/ */}
      <div className="bestdeal_wrapper">
        <Wrapper>
          <div className="best_deal_combos" data-aos="fade-right">
            <div className="upper_side">
              <p className="title">{catergory_title}</p>
              <div
                onClick={() => {
                  route.push("/book")
                  // console.log(slug)
                  localStorage.setItem("sectionSlug", "book");
                  localStorage.setItem("fromWhichSection", "view");
                }}
              >
                <p className="view_more">View More</p>
              </div>
            </div>
            <div className="lower_side" data-aos="fade-right">
                <Books
                  from="hdc"
                  size={size}
                  categoryData={bookData}
                />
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
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default StorePageBooksSection;
