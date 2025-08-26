import React, { useContext, useEffect, useRef, useState } from "react";
import "./StorePage.css";
import Header from "./header/Header";
import BestDeal from "./best_deals_combos/BestDeal";
import poster1 from "../../assets/storepage/poster1.png";
import poster2 from "../../assets/storepage/new_arrive.jpg";
import saleposter from "../../assets/storepage/saleposter.png";
import Wrapper from "../../components/Wrapper/Wrapper";
import arrow from "../../assets/storepage/arrow.png";
import {
  NavLink,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import toast, { Toaster } from "react-hot-toast";
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import StorePageFirstSection from "./best_deals_combos/StorePagePopularSectiion";
import StorePageBooksSection from "./best_deals_combos/StorePageBooksSection";
// import StorePageSAsection from "./best_deals_combos/StorePageSAsection";
import StorePageHDCSection from "./best_deals_combos/StorePageHDCSection";
import StorePageHDPSection from "./best_deals_combos/StorePageHDPSection";
// import Notification from "../../firebase/Notification";
import Cookies from "js-cookie";
import Cookie from "../../components/Cookies/Cookie";
import NameModal from "../../components/NameModal/NameModal";
import { HeadProvider, Title, Link, Meta } from "react-head";
// import React from 'react';
// import { requestForToken } from '../../firebase/Firebase';
// import Snowfall from "react-snowfall";
import LoadingBar from "react-top-loading-bar";
import EmailNotifiPopup from "../../components/EmailPopup/EmailNotifiPopup";
import AddEmailPopup from "../../components/EmailPopup/AddEmailPopup";
import PushNoti from "../../components/NotificationPopup/PushNoti";
import NamePopup from "../../components/NamePopup/NamePopup";
import cover1 from "../../assets/cover2.png";
import cover2 from "../../assets/cover1.png";
import HomeEbooks from "./home-ebooks/HomeEbooks";
import salebanner from "../../assets/independence/salebanner.png";
import { FaGift } from "react-icons/fa6";
import leftline from "../../assets/independence/leftline.png";
import rightline from "../../assets/independence/rightline.png";
import leftstar from "../../assets/independence/leftstar.png";
import rightstar from "../../assets/independence/rightstar.png";
import saletext from "../../assets/independence/saletext.png";
import { AiOutlineRightCircle } from "react-icons/ai";
import salebox from "../../assets/independence/salebox.png";
import percent from "../../assets/independence/percent.gif";
import flag from "../../assets/independence/flag.png";
import rocket from "../../assets/independence/rocket.png";
import posterr1 from "../../assets/newArrivals/catposter1.png";
import posterr2 from "../../assets/newArrivals/catposter2.png";
import poster3 from "../../assets/newArrivals/catposter3.png";
import poster4 from "../../assets/newArrivals/catposter4.png";
import poster5 from "../../assets/newArrivals/catposter5.png";
import poster6 from "../../assets/newArrivals/catposter6.png";
import { IoIosArrowDropright } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import diwalisaleposter from "../public/images/diwali/diwali-sale.png";
import diwaliarrival from "../public/images/diwali/diwali-arrivals.png";
import diwalisalebox from "../public/images/diwali/sale-box.png";
import DiwaliHeader from "./header/DiwaliHeader";
import arrivalnew from "../public/images/main theme/arrivalnew.png";

const StorePage = () => {
  const route = useRouter();
  //getting category list
  useEffect(() => {
    getCategory();
  }, []);

  //Loading
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (category) setLoading(false);
  }, [category]);

  const sales_box = [
    {
      img: diwalisalebox,
      discount: "45",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: diwalisalebox,
      discount: "40",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: diwalisalebox,
      discount: "35",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: diwalisalebox,
      discount: "25",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: diwalisalebox,
      discount: "15",
      lowDiscount: "10",
      price: "899",
    },
    {
      img: diwalisalebox,
      discount: "5",
      lowDiscount: "10",
      price: "899",
    },
  ];

  // const arrival_cat = [
  //   {
  //     img: posterr1,
  //     title: "SSC Exam Books",
  //   },
  //   {
  //     img: posterr2,
  //     title: "Sate SSC Exam Books",
  //   },
  //   {
  //     img: poster3,
  //     title: "Teachers Exam Books",
  //   },
  //   {
  //     img: poster4,
  //     title: "Railway Exam Books",
  //   },
  //   {
  //     img: poster5,
  //     title: "School Entrance Books",
  //   },
  //   {
  //     img: poster6,
  //     title: "Police Exam Books",
  //   },
  // ];

  const ref = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  let utm_campaign = searchParams.get("utm_campaign");
  let utm_source = searchParams.get("utm_source");
  let utm_medium = searchParams.get("utm_medium");

  // const { token } = useParams();
  // console.log('TOKEN', token)
  useEffect(() => {
    if (utm_campaign) {
      Cookies.set("utm_campaign", utm_campaign, { expires: 7 });
    } else {
      Cookies.set("utm_campaign", "", { expires: 7 });
    }
    if (utm_source) {
      Cookies.set("utm_source", utm_source, { expires: 7 });
    } else {
      Cookies.set("utm_source", "", { expires: 7 });
    }
    if (utm_medium) {
      Cookies.set("utm_medium", utm_medium, { expires: 7 });
    } else {
      Cookies.set("utm_medium", "", { expires: 7 });
    }
    let token = searchParams.get("token");
    // console.log(token);
    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("isLoggedIn", true);
      route.push("/");
    }
  }, [utm_campaign, utm_source, utm_medium]);

  const details = JSON.parse(localStorage.getItem("userDetails"));
  const isNameAdded = details?.name;

  const [updateName, setUpdateName] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      if (isNameAdded == "" || isNameAdded == "Name") {
        setUpdateName(true);
      }
    }, 3000);
  }, []);

  const [progress, setProgress] = useState(0);

  console.log("ghll");
  const { showPopups } = useSelector((state) => state.auth);
  console.log(showPopups);
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userDetails = JSON.parse(localStorage.getItem("userDetails"));
  const dispatch = useDispatch();
  useEffect(() => {
    if (isLoggedIn) {
      {
        setTimeout(() => {
          if (
            (userDetails?.email == "user@gmail.com" ||
              userDetails?.email == "" ||
              !userDetails?.email) &&
            !showPopups?.name
          ) {
            dispatch(
              updatePopups({
                email: true,
                addEmail: false,
                name: false,
                pushNotification: false,
              })
            );
          } else if (
            (userDetails?.FullName == "Name" ||
              userDetails?.FullName == "" ||
              userDetails?.name == "Name" ||
              userDetails?.name == "") &&
            !showPopups?.email
          ) {
            dispatch(
              updatePopups({
                email: false,
                addEmail: false,
                name: true,
                pushNotification: false,
              })
            );
          }
        }, 2000);
      }
    }
  }, [isLoggedIn]);

  return (
    <>
      {/* <Notification /> */}
      {/* <ToastContainer /> */}

      <HeadProvider>
        <Link rel="icon" href="https://store.sdcampus.com/favicon.ico" />
        <Meta name="viewport" content="width=device-width,initial-scale=1" />
        <Link
          rel="apple-touch-icon"
          href="https://store.sdcampus.com/logo.png"
        />
        <Link rel="manifest" href="./site.webmanifest" />
        <Title>
          SD Store: India's Premier Budget-Friendly E-Commerce Platform for
          Students
        </Title>
        <Meta
          name="description"
          content="Stationery Items, Study Material for All Government Exams, Affordable Online Shopping, Science Experiment Kit, Coffee Mug, Water Bottle, Study Table, Laptop Table, and more."
        />
        <Meta
          name="keywords"
          content="SD, SD Campus, sdcampus, sd campus website, student's dream campus"
        />
        <Meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <Link rel="canonical" href={window.location.href} />
        <Meta property="og:locale" content="en_US" />
        <Meta property="og:site_name" content="SD Store" />
        <Meta property="og:type" content="website" />
        <Meta
          property="og:title"
          content="SD Publication: India's Premier Budget-Friendly E-Commerce Platform for Students"
        />
        <Meta
          property="og:description"
          content="Stationery Items, Study Material for All Government Exams, Affordable Online Shopping, Science Experiment Kit, Coffee Mug, Water Bottle, Study Table, Laptop Table, and more."
        />
        <Meta
          property="og:image"
          content="https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg"
        />
        <Meta property="og:image:width" content="560" />
        <Meta property="og:image:height" content="292" />
        <Meta property="og:url" content={window.location.href} />
        <Meta name="twitter:card" content="summary_large_image" />
        <Meta
          name="twitter:title"
          content="SD Publication: India's Premier Budget-Friendly E-Commerce Platform for Students"
        />
        <Meta
          name="twitter:description"
          content="Stationery Items, Study Material for All Government Exams, Affordable Online Shopping, Science Experiment Kit, Coffee Mug, Water Bottle, Study Table, Laptop Table, and more."
        />
        <Meta
          name="twitter:image"
          content="https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg"
        />
      </HeadProvider>

      <NameModal updateName={updateName} setUpdateName={setUpdateName} />

      <NavBar />
      <div>
        <LoadingBar
          color="#f11946"
          progress={progress}
          onLoaderFinished={() => setProgress(0)}
        />
      </div>
      <div className="storepage_wrapper">
        {/* <div
          style={{
            height: "100%",
            width: "100%",
            zIndex: 200,
          }}
        >
          <Snowfall />
        </div> */}
        <div>
          {/* <AlertHeader /> */}
          {/* <Header categoryId="all" /> */}
          <DiwaliHeader categoryId="all" />
          {/* <ToastContainer /> */}
        </div>

        <div
          className="sale-banner-wrapper"
          onClick={() => route.push("/offer/freedom-sale")}
        >
          <div className="sale-banner-container">
            <div className="left-wrapper">
              {" "}
              <img src={leftline} alt="line" className="left-line" />
              <img src={leftstar} alt="star" className="left-star" />
            </div>
            <div className="mid-container">
              {" "}
              <div className="mid-wrapper">
                <h1>HAPPY INDEPENDENCE DAY</h1>
                <img src={saletext} />
              </div>
              <button className="sale-explore-btn">
                Explore <AiOutlineRightCircle className="right-icon" />
              </button>
            </div>

            <div className="right-wrapper">
              <img src={rightline} alt="line" className="right-line" />
              <img src={rightstar} alt="star" className="right-star" />
            </div>
          </div>
        </div>

        {/* -------- email - popups ---------- */}

        <div className="email-notifi-home-page">
          {showPopups?.email && (
            <EmailNotifiPopup setShowPopups={setShowPopups} />
          )}
          {showPopups?.addEmail && (
            <AddEmailPopup setShowPopups={setShowPopups} />
          )}
          {showPopups?.pushNotification && (
            <PushNoti setShowPopups={setShowPopups} />
          )}
          {showPopups?.name && <NamePopup setShowPopups={setShowPopups} />}
        </div>
        {/* <AddEmailPopup setShowPopups={setShowPopups}/> */}
        {/* <PushNoti setShowPopups={setShowPopups}/> */}
        {/* <NamePopup setShowPopups={setShowPopups}/> */}

        <div className="best_deal_wrapper ">
          {/* <StorePageFirstSection
            catergory_title={"Popular Products"}
            data-aos="fade-right"
            category_marketing="POPULAR"
          /> */}

          <Wrapper>
            {/* <div className="sale-section-wrapper margin">
              <img src={flag} className="flag" />
              <div className="sales-header">
                <h1>
                  <span style={{ color: "var(--primaryColor)" }}>Sale</span>{" "}
                  Offers
                </h1>
                <p
                  onClick={() => {
                    route.push("/sale");
                  }}
                >
                  View All
                </p>
              </div>{" "}
              <NavLink to="/sale">
                <div className="poster2">
                  <img
                    src={diwalisaleposter}
                    alt="saleposter"
                    className="posterbg"
                  />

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
                  </span>
                </div>
              </NavLink>
              <div className="sale-box-wrapper">
                {sales_box.map((item, index) => (
                  <div
                    className="new-sale-box"
                    key={index}
                    onClick={() => {
                      route.push(`/sale-products`);
                    }}
                  >
                    <img src={item.img} alt="salebox" />
                    <h1 className="sale-heading">UPTO {item.discount}% OFF</h1>
                    <p className="sale-para">
                      Extra {item.lowDiscount}% OFF On ₹{item.price}+
                    </p>

                    <img
                      src={percent}
                      alt="percentage"
                      className="sale-percentage-icon"
                    />
                  </div>
                ))}
              </div>
            </div> */}
          </Wrapper>

          {/* <BestDeal
            catergory_title={"Popular Products"}
            data-aos="fade-right"
            category_marketing='POPULAR'
          /> */}

          <div className="margin">
            {" "}
            <StorePageBooksSection
              catergory_title={"Books Section"}
              category_marketing="BOOK"
              data-aos="fade-right"
            />
          </div>

          {/* <div className="poster1">
            <img src={cover2} alt="poster1" className="posterbg" />
            <div className="poster1_text poster2txt">
              <h2>Explore New Launch E-BOOKS</h2>

              <NavLink to="/e-book">
                <button
                  className="ebook-explore-btn"
                  style={{ borderRadius: "6px" }}
                >
                  Explore Now
                </button>
              </NavLink>
            </div>
          </div>

          <div className="home-ebook-wrapper">
            <HomeEbooks />
          </div> */}

          <Wrapper>
            <div
              className="sale-section-wrapper"
              style={{ background: "var(--lightGreen)" }}
            >
              {/* <img src={rocket} className="rocket" /> */}
              <div className="sales-header">
                <h1>
                  New{" "}
                  <span style={{ color: "var(--primaryColor)" }}>
                    {" "}
                    Arrivals{" "}
                  </span>
                  Books
                </h1>
                <p
                  onClick={() => {
                    route.push("/new-arrivals");
                  }}
                >
                  View All
                </p>
              </div>{" "}
              <NavLink to="/new-arrivals">
                <div className="poster1">
                  <img src={arrivalnew} alt="poster1" className="posterbg" />
                  {/* <div className="poster1_text">
                    <h2>NEW ARRIVALS</h2>
                    <p>Explore New Launch Products</p>

                  
                  </div> */}
                </div>
              </NavLink>
              <div className="newarrival-home">
                {category?.data?.map((item, index) => (
                  <div className="newarrival-home-box" key={index}>
                    <img src={item.icon} alt="img" className="arrival-img" />
                    <div
                      onClick={() => {
                        route.push(`/category/${item?.slug}`, {
                          state: {
                            from: "NEW ARRIVAL",
                          },
                        });
                      }}
                    >
                      <div className="newarrival_cat_title">
                        <p>{item.title}</p>
                        <IoIosArrowDropright className="arrival-cat-icon" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Wrapper>

          {/* <StorePageSAsection
            catergory_title={"Stationery and Accessories"}
            category_marketing="SA"
            data-aos="fade-right"
          /> */}
          {/* <StorePageHDPSection
            catergory_title={"High Demanding Products"}
            category_marketing="HDP"
            data-a
            os="fade-right"
          /> */}

          <StorePageHDCSection
            catergory_title={"High Demanding Combos"}
            category_marketing="HDC"
            data-aos="fade-right"
          />
        </div>

        {/* <div>
          <Wrapper>
            <div className="poster2" data-aos="fade-right">
              <img src={poster3} alt="saleposter" className="posterbg" />
            </div>
          </Wrapper>
        </div> */}

        {/* <div>
          <BestDeal
            catergory_title={"Popular Competitive Exam Books"}
            data-aos="fade-right"
          />
          <BestDeal
            catergory_title={"High Demanding Combos"}
            data-aos="fade-right"
          />
          <BestDeal
            catergory_title={"High Selling SD Stationary"}
            data-aos="fade-right"
          />
        </div> */}

        <div>
          <Cookie />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default StorePage;
