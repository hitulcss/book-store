import React, { useContext, useEffect, useState } from "react";
import "./BestDeal.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import Books from "../../../components/books/Books";
import Loader from "../../../components/Loader/Loader";
import { useParams, useRouter } from "next/navigation";

const BestDeal = ({ catergory_title, category_marketing }) => {
  const route = useRouter();

  let category = "";
  const { slug } = useParams();
  useEffect(() => {
    getMarketingCategories(category_marketing, 30);
  }, []);
  return (
    <>
      <Loader />
      <div className="bestdeal_wrapper">
        <Wrapper>
          <div className="best_deal_combos" data-aos="fade-right">
            <div className="upper_side">
              <h1 className="title">{catergory_title}</h1>
              <div onClick={() => route.push("/")}>
                <p className="view_more">View More</p>
              </div>
            </div>
            <div className="lower_side" data-aos="fade-right">
              <Books
              // from='hdc'
              // marketingCategoryForSA={category_marketing == 'SA' ? marketingCategoryForSA : null}
              // marketingCategoryForBOOK={category_marketing == 'BOOK' ? marketingCategoryForBOOK : null}
              // marketingCategoryForPOPULAR={category_marketing == 'POPULAR' ? marketingCategoryForPOPULAR : null}
              // marketingCategoryForHDC={category_marketing == 'HDC' ? marketingCategoryForHDC : null}
              />
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default BestDeal;
