import React, { useContext, useEffect, useRef, useState } from "react";
import "./ReviewPage.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import { AiFillStar } from "react-icons/ai";
import ProgressBar from "../../../components/ProgressBar/ProgressBar";
import { FaAngleDown } from "react-icons/fa6";
import { MdOutlineRateReview } from "react-icons/md";
import { getStoreProductById } from "@/api/cart_helper";
import { getStoreProductReview } from "@/api/cart_helper";

const ReviewPage = ({ productId, productBySlug }) => {
  const custom_rating = [
    {
      rating: "5.0",
      review: "Very Good",
      review_comment:
        "I am fully satisfied with these books.. they are awesome . best for revision and practise",
    },
  ];

  const [isOpen, setIsOpen] = useState(true);
  const [productById, setProductById] = useState(null);
  const [productReview, setProductReview] = useState();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const fetch = async () => {
      if (productId?.data?.id) {
        const res = await getStoreProductById(productId?.data?.id);
        setProductById(res);
        const resReview = await getStoreProductReview(productId?.data?.id);
        setProductReview(resReview);
      }
    };
    fetch();
  }, [productId]);

  const contentEl = useRef();
  return (
    <>
      <div className="book_details_wrapper">

        <Wrapper>
          <div
            className="review_wrapper"
          >
            <div
              className={`review_title  review-rc-accordion-toggle p-3 ${isOpen ? "active" : ""
                } `}
              onClick={toggleDropdown}
            >
              {" "}
              <h1>
                {" "}
                <MdOutlineRateReview /> All Reviews
              </h1>
              <FaAngleDown className="review_header-icon dropdown-icon" />
            </div>

            <p style={{ border: "1px solid #dfdfdf" }}></p>
            <div className="review-rc-accordion-card">
              <div
                ref={contentEl}
                className={`review-rc-collapse ${isOpen ? "show" : ""}`}
                style={
                  isOpen
                    ? { height: contentEl?.current?.scrollHeight }
                    : { height: "0px" }
                }
              >
                <div className="review-rc-accordion-body">
                  <div className="mb-0">
                    {" "}
                    <>
                      <div className="review_upper">
                        <div className="review_upper_leftside">
                          <div className="review_rating">
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                justifyContent: "center",
                              }}
                            >
                              <span
                                style={{ fontSize: "35px", fontWeight: "500" }}
                              >
                                {productById?.data?.averageRating}
                              </span>
                              <AiFillStar
                                size={30}
                                style={{ color: "#ffa41c" }}
                              />
                            </div>
                            <p className="rating_count">
                              {productBySlug?.data?.totalRatings} ratings &{" "}
                              {productBySlug?.data?.totalReviews} {""}
                              reviews
                            </p>
                          </div>
                        </div>
                        <div className="review_upper_rightside pcview">
                          <div className="rating_bar">
                            <div className="rating_bar_number">
                              5 <AiFillStar size={22} />
                              <div>
                                <ProgressBar
                                  value={
                                    productBySlug?.data?.ratingCounts[5] * 20
                                  }
                                  style={{ color: "red" }}
                                />
                              </div>
                              {productBySlug?.data?.ratingCounts[5]}
                            </div>
                            <div className="rating_bar_number">
                              4 <AiFillStar size={22} />
                              <div>
                                <ProgressBar
                                  value={
                                    productBySlug?.data?.ratingCounts[4] * 20
                                  }
                                />
                              </div>
                              {productBySlug?.data?.ratingCounts[4]}
                            </div>
                            <div className="rating_bar_number">
                              3 <AiFillStar size={22} />
                              <div>
                                <ProgressBar
                                  value={
                                    productBySlug?.data?.ratingCounts[3] * 20
                                  }
                                />
                              </div>
                              {productBySlug?.data?.ratingCounts[3]}
                            </div>
                            <div className="rating_bar_number">
                              2 <AiFillStar size={22} />
                              <div>
                                <ProgressBar
                                  value={
                                    productBySlug?.data?.ratingCounts[2] * 20
                                  }
                                />
                              </div>
                              {productBySlug?.data?.ratingCounts[2]}
                            </div>
                            <div className="rating_bar_number">
                              &nbsp;1 <AiFillStar size={22} />
                              <div>
                                <ProgressBar
                                  value={
                                    productBySlug?.data?.ratingCounts[1] * 20
                                  }
                                />
                              </div>
                              {productBySlug?.data?.ratingCounts[1]}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="review_lower">
                        {productReview?.data?.length > 0 ? (
                          productReview?.data.map((item, index) => (
                            <div className="review_container" key={index}>
                              <span className="review_user">
                                <img src={item?.user?.profilePhoto} />{" "}
                                {item?.user?.FullName}
                              </span>
                              <div className="rev">
                                <span className="review_rating_down">
                                  <AiFillStar />
                                  {item.rating}
                                </span>
                              </div>

                              <p className="review_comment">
                                {item.description}
                              </p>
                            </div>
                          ))
                        ) : (
                          <h4 className="review_first_text">
                            {" "}
                            No Reviews, Be the first one to review.
                          </h4>
                        )}
                      </div>
                    </>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default ReviewPage;
