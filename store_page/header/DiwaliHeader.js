"use client";
import React, { useEffect, useState } from "react";
import "./banner.css";
import "./Header.css";
import Wrapper from "@/components/Wrapper/Wrapper";
import { LuMoveRight } from "react-icons/lu";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";
import { pushToDataLayer } from "@/gtm/gtm";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import diwaliSlideBanner from "../../public/images/diwali/diwalislidebanner 2.jpg";
import diwaliBanner from "../../public/images/diwali/diwalibanner 2.png";
import DiwaliFirstSection from "@/store_page/best_deals_combos/DiwaliFirstSection";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import sliderbanner from "../../public/images/main theme/sliderbanner.png";
import salebanner from "../../public/images/main theme/discountofferbanner.png";

const DiwaliHeader = ({ from, dataCategory, dataBanner }) => {
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    cssEase: "linear",
    enableAutoPlay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    lazyLoad: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  const route = useRouter();
  const pathname = usePathname();
  const [showSubCategory, setShowSubCategory] = useState(false);
  const [windowValue, setWindowValue] = useState(null);

  const [hoverId, setHoverId] = useState(false);
  const [size, setSize] = useState(0);
  const [count, setCount] = useState();
  const [initialCount, setInitialCount] = useState([]);

  useEffect(() => {
    setWindowValue(window.innerWidth);
    setCount(6);
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const [currentChildCat, setCurrentChildCat] = useState(null);
  const [coordinates, setCoordinates] = useState(false);

  const toggleDropdown = (childCat) => {
    setCurrentChildCat(childCat);
    setIsOpen(true);
  };



  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;

      if (offset > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="header_wrapper">
        <div className="header_container">
          <Wrapper>
            <div className={isSticky ? "sticky-header" : "category_container"}>
              {dataCategory?.map((item, index) => (
                <div
                  className="cat_item"
                  onMouseEnter={() =>
                    toggleDropdown({
                      cat: {
                        icon: item.icon,
                        title: item.title,
                        slug: item.slug,
                        metaTitle: item.metaTitle,
                      },
                      child: item.childCat,
                    })
                  }
                  onClick={() => setIsOpen(!isOpen)}
                  key={index}
                  style={{
                    position: windowValue > 768 ? "relative" : null,
                  }}
                >
                  <p
                    className="category_title"
                    id={`cat-item-${index}`}
                    onMouseLeave={() => {
                      function getPositionXY(element) {
                        let rect = document
                          .getElementById(`cat-item-${index}`)
                          .getBoundingClientRect();

                        if (window.innerWidth - (rect?.x + 650) <= 0) {
                          setCoordinates(true);
                        } else {
                          setCoordinates(false);
                        }
                      }
                      getPositionXY();
                      setHoverId("");
                      setIsOpen(false);
                    }}
                    onMouseEnter={() => {
                      function getPositionXY(element) {
                        let rect = document
                          .getElementById(`cat-item-${index}`)
                          .getBoundingClientRect();

                        if (window.innerWidth - (rect?.x + 650) <= 0) {
                          setCoordinates(true);
                        } else {
                          setCoordinates(false);
                        }
                      }
                      getPositionXY();
                      setHoverId(item.id);
                      setIsOpen(true);
                    }}
                    onClick={() => {
                      routepush(`/category/${item?.slug}`);
                      setIsOpen(true);
                    }}
                  >
                    {item?.title}{" "}
                    {isOpen && item.id == hoverId ? (
                      <FaAngleUp />
                    ) : (
                      <FaAngleDown />
                    )}
                  </p>
                  {item?.title == currentChildCat?.cat?.title && (
                    <div
                      className="dropdown"
                      style={{
                        right: coordinates && "0",
                        top:
                          window.innerWidth < 500 &&
                            window.innerWidth > 400 &&
                            !isSticky
                            ? "30%"
                            : window.innerWidth < 400 && !isSticky && "35%",
                      }}
                      onMouseLeave={() => {
                        setHoverId("");
                        setIsOpen(false);
                      }}
                      onMouseEnter={() => {
                        setHoverId(item.id);
                        setIsOpen(true);
                      }}
                    >
                      {isOpen && (
                        <div
                          className={`dropdown-menu ${isOpen ? "show" : ""}`}
                        >
                          <div className="dropdown-left">
                            <div className="dropdown-item">
                              <h2
                                onClick={(e) => {
                                  setIsOpen(false);
                                }}
                              >
                                <Link
                                  href={`/category/${currentChildCat?.cat?.slug}`}
                                >
                                  {currentChildCat?.cat?.title}
                                </Link>
                              </h2>

                              {currentChildCat?.child?.map((item, index) => (
                                <ul key={index}>
                                  <li
                                    onClick={(e) => {
                                      e.stopPropagation();
                                    }}
                                  >
                                    <Link
                                      href={`/category/${currentChildCat?.cat?.slug}/${item?.slug}`}
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "5px",
                                        fontSize: "0.9rem",
                                        cursor: "pointer",
                                      }}
                                    >
                                      {item?.title} <LuMoveRight />
                                    </Link>
                                  </li>
                                </ul>
                              ))}
                            </div>
                          </div>
                          <div
                            className="dropdown-right"
                            onClick={() => {
                              routepush(`/category/${item?.slug}`);
                            }}
                          >
                            <img
                              src={currentChildCat?.cat?.icon}
                              alt={currentChildCat?.cat?.title}
                            />
                            {currentChildCat?.cat?.metaTitle !== "" && (
                              <p style={{ fontWeight: "500" }}>
                                {currentChildCat?.cat?.metaTitle}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Wrapper>
          <p
            style={{ border: "1px solid #dfdfdf" }}
            className="header_line"
          ></p>
        </div>

        {pathname === "/" && (
          <div className="header_bottom">
            <div className="header_bottom_banner" style={{ cursor: "pointer" }}>
              {from != "bookdetails" && dataBanner?.length > 0 ? (
                <Carousel {...settings}>
                  {dataBanner?.map((item, index) => {
                    const encoded = btoa(item.linkWith?.id);

                    return (
                      <div
                        className="banner_slider"
                        key={item?.id}
                        onClick={() => {
                          pushToDataLayer({ ecommerce: null });
                          pushToDataLayer({
                            event: "view_promotion",
                            ecommerce: {
                              creative_name: item?.title,
                              creative_slot: "",
                              promotion_id: item?.id,
                              promotion_name: item?.title,
                              items: [],
                            },
                          });
                        }}
                      >
                        {item.link === "product" ? (
                          <a href={`/product/${item?.linkWith.slug}`}>
                            <img src={item?.icon} alt={item?.title} />
                          </a>
                        ) : item.link === "category" ? (
                          <a
                            onClick={() => {
                              routepush(`/category/${item?.linkWith.slug}`, {
                                state: {
                                  id: item?.linkWith?.id,
                                  slug: item?.linkWith?.slug,
                                  name: item?.linkWith?.title,
                                },
                              });
                              localStorage.setItem(
                                "categoryId",
                                item?.linkWith?.id
                              );
                            }}
                          >
                            <img src={item?.icon} alt={item?.title} />
                          </a>
                        ) : (
                          <a href="#">
                            <img src={item?.icon} alt={item?.title} />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </Carousel>
              ) : (
                ""
              )}
            </div>
            <div className="banner-lower">
              <div
                className="diwali-banner-image"
                onClick={() => route.push("/sale")}
              >
                {" "}
                <img src={salebanner.src} alt="" />
              </div>

              <div className="banner-lower-books">
                <DiwaliFirstSection
                  catergory_title={"Popular Products"}
                  data-aos="fade-right"
                  category_marketing="POPULAR"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

const CustomPrevArrow = (props) => {
  return (
    <div className="custom-prev-arrow" onClick={props.onClick}>
      <span className="left_arrow">
        <FaAngleLeft />
      </span>
    </div>
  );
};

const CustomNextArrow = (props) => {
  return (
    <div className="custom-next-arrow" onClick={props.onClick}>
      <span className="right_arrow">
        <FaAngleRight />
      </span>
    </div>
  );
};

export default DiwaliHeader;
