"use client";

import React, { useEffect, useState } from "react";
import "./BestDeal.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import Books from "@/components/books/Books";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import DiwaliBooks from "../../components/books/DiwaliBooks";
import { GET_ALL_POPULAR_DATA } from "@/api/url_helper";
import { BACKEND_URL } from "@/lib/utils";
// import { cookies } from "next/headers";

const DiwaliFirstSection = ({ catergory_title, category_marketing }) => {
  const route = useRouter();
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
  }, []);
  useEffect(() => {
    if (window.innerWidth < 500) {
      // getMarketingCategories(category_marketing, 30, 1, 4);
    }
  }, []);

  const [size, setSize] = useState(0);
  const [count, setCount] = useState();
  const [popularData, setPopularData] = useState();
  // const cookieStore = cookies();
  // const token = cookieStore.get("token");
  useEffect(() => {
    setCount(5);

    const getPopular = async () => {
      const resPopular = await fetch(
        `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=POPULAR`,
        {
          headers: {
            // Authorization:
            // token && token.value != "null" ? `Bearer ${token.value}` : "",
            "Content-Type": "application/json",
          },
          cache: "no-store",
        }
      );
      const resPopularData = await resPopular.json();
      setPopularData(resPopularData?.data);

    }
    getPopular()



  }, []);



  const handleClick = (to) => {
    if (to == "forward" && count <= popularData?.length) {
      setSize(size - 300);
      setCount(count + 1);
    } else if (to == "backward" && count > 5) {
      setSize(size + 300);
      setCount(count - 1);
    }
  };

  return (
    <>
      {/* <Loader /> */}
      <div className="bestdeal_wrapper">
        <Wrapper>
          <div className="best_deal_combos" data-aos="fade-right">
            <div className="upper_side">
              <p className="title popular_section">{catergory_title}</p>
              <div
                onClick={() => {
                  route.push("/popular-products");
                  localStorage.setItem("sectionSlug", "popular-products");
                  localStorage.setItem("fromWhichSection", "view");
                }}
              >
                <p className="view_more popular_viewmore">View More</p>
              </div>
            </div>
            <div className="lower_side" data-aos="fade-right">
              <DiwaliBooks from="hdc" size={size} categoryData={popularData} />
              <div>
                <FaAngleLeft
                  className="leftarrow_book"
                  onClick={() => handleClick("backward")}
                />

                <FaAngleRight
                  className="rightarrow_book"
                  onClick={() => handleClick("forward")}
                />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default DiwaliFirstSection;
