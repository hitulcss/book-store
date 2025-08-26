import React from "react";
import "./NewArrivals.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import cover1 from "../../public/images/cover2.png";
import { IoIosArrowDropright } from "react-icons/io";
import Link from "next/link";
import diwalinewarrival from "../../public/images/diwali/diwali-arrivals.png";
import arrivalnew from "../../public/images/main theme/arrivalnew.png";

const NewArrivals = ({ category }) => {
  return (
    <>
      <div className="arrivals_wrapper">
        <Wrapper>
          <div className="poster1 arrival_banner">
            <img
              src={arrivalnew.src}
              alt="poster1"
              className="posterbg"
              style={{ borderRadius: "10px", marginBottom: "1rem" }}
            />
            {/* <div className="poster1_text">
              <h2>NEW ARRIVALS</h2>
              <p>Explore New Launch Products</p>
            </div> */}
          </div>

          <div className="newarrival_category_container">
            {category?.data?.map((item, index) => (
              <Link
                className="newarrival_cat_box"
                key={index}
                href={`/category/${item?.slug}?type=new-arrival`}
              >
                <img src={item.icon} alt="img" className="arrival-img" />
                <div>
                  <div className="newarrival_cat_title">
                    <p>{item.title}</p>
                    <IoIosArrowDropright className="arrival-cat-icon" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default NewArrivals;
