import React, { useEffect, useState } from "react";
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
import { useRouter } from "next/navigation";

const StorePageSAsection = ({ catergory_title, category_marketing }) => {
  const route=useRouter()
  let category = "";
  const { slug } = useParams();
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
    if (to == "forward" && count <= marketingCategoryForSA?.data?.length) {
      setSize(size - 300);
      setCount(count + 1);
    } else if (to == "backward" && count > 5) {
      setSize(size + 300);
      setCount(count - 1);
    }
  };
  // console.log('categoryforSA', marketingCategoryForSA)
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
                  route.push("/stationery-accessories");
                  // console.log(slug)
                  localStorage.setItem("sectionSlug", "stationery-accessories");
                  localStorage.setItem("fromWhichSection", "view");
                }}
              >
                {/* <NavLink to="/stationery-accessories"> */}
                <p className="view_more">View More</p>
              </div>
            </div>
            <div className="lower_side" data-aos="fade-right">
              {!loadingForSA ? (
                <Books
                  from="hdc"
                  size={size}
                  // categoryData={marketingCategoryForSA}
                  categoryData={marketingCategoryForSA}
                // marketingCategoryForPOPULAR={category_marketing == 'POPULAR' ? marketingCategoryForPOPULAR : null}
                // marketingCategoryForHDC={category_marketing == 'HDC' ? marketingCategoryForHDC : null}
                />
              ) : (
                <Stack direction="row" mt={3} spacing={3}>
                  {[1, 2, 3, 4, 5].map(() => {
                    return (
                      <Stack direction="column">
                        <Skeleton variant="rounded" width={230} height={300} />
                        <Skeleton
                          variant="text"
                          height={30}
                          width={170}
                          sx={{ fontSize: "1rem" }}
                        />
                        <Skeleton
                          variant="text"
                          height={20}
                          width={140}
                          sx={{ fontSize: "1rem" }}
                        />
                        <Skeleton
                          variant="text"
                          height={10}
                          width={110}
                          sx={{ fontSize: "1rem" }}
                        />
                        <Stack direction="row" spacing={1}>
                          <Skeleton
                            variant="text"
                            height={60}
                            width={100}
                            sx={{ fontSize: "1rem" }}
                          />
                          <Skeleton
                            variant="text"
                            height={60}
                            width={100}
                            sx={{ fontSize: "1rem" }}
                          />
                        </Stack>
                      </Stack>
                    );
                  })}{" "}
                </Stack>
              )}
            </div>
            <div>
              <img
                src={leftarrow}
                alt=""
                className="leftarrow_book"
                onClick={() => handleClick("backward")}
              />
              <img
                src={rightarrow}
                alt=""
                className="rightarrow_book"
                onClick={() => {
                  handleClick("forward");
                }}
              />
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default StorePageSAsection;
