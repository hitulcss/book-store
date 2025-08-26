import React from "react";
import saleposter from "../../public/images/storepage/saleposter.png";
import cover1 from "../../public/images/cover2.png";
import salebox from "../../public/images/independence/salebox.png";
import percent from "../../public/images/independence/percent.gif";
import flag from "../../public/images/independence/flag.png";
import rocket from "../../public/images/independence/rocket.png";
import { IoIosArrowDropright } from "react-icons/io";
import "../StorePage.css";
import StorePageFirstSection from "@/store_page/best_deals_combos/StorePagePopularSectiion";
import Wrapper from "@/components/Wrapper/Wrapper";
import Link from "next/link";
import StorePageBooksSection from "@/store_page/best_deals_combos/StorePageBooksSection";
import StorePageHDCSection from "@/store_page/best_deals_combos/StorePageHDPSection";
import Cookie from "@/components/Cookies/Cookie";
import { BACKEND_URL } from "@/lib/utils";
import { GET_ALL_CATEGORY_DATA, GET_ALL_POPULAR_DATA } from "@/api/url_helper";
import { cookies } from "next/headers";
import diwalisaleposter from "../../public/images/diwali/diwali-sale.png";
import diwalisalebox from "../../public/images/diwali/sale-box.png";
import diwalinewarrival from "../../public/images/diwali/diwali-arrivals.png";
import DiwaliHeader from "@/store_page/header/DiwaliHeader";
import arrivalnew from "../../public/images/main theme/arrivalnew.png";



const metaTitle =
  "SD Publication: Top Competitive Exam & School Books | Best Deals";
const metaDesc =
  "Top-quality competitive exam and school books at SD Publication. Explore unbeatable deals on Teaching, Defence, Police, UPSC, SSC, Railway, School Entrance Exam, and other Competitive Exam books.";

export const metadata = {
  title: metaTitle,
  description: metaDesc,
  openGraph: {
    type: "website",
    title: metaTitle,
    description: metaDesc,
    images: [
      {
        url: "https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg",
        width: 560,
        height: 292,
        alt: metaTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDesc,
    image:
      "https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      // follow: false,
      // noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "https://sdpublication.com/favicon.ico",
    shortcut: "https://sdpublication.com/favicon.ico",
    apple: "https://sdpublication.com/favicon.ico",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "https://sdpublication.com/favicon.ico",
    },
  },
  alternates: {
    canonical: `/`,
    languages: {
      "en-US": "/en-US",
      "de-DE": "/de-DE",
    },
  },
};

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

const page = async () => {
  const cookieStore = cookies();
  const token = cookieStore.get("token");

  const resCategory = await fetch(`${BACKEND_URL}/${GET_ALL_CATEGORY_DATA}`, {
    cache: "no-store",
  });
  const resCategoryData = await resCategory.json();

  const resPopular = await fetch(
    `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=POPULAR`,
    {
      headers: {
        Authorization:
          token && token.value != "null" ? `Bearer ${token.value}` : "",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );
  const resPopularData = await resPopular.json();

  const resBook = await fetch(
    `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=BOOK`,
    {
      headers: {
        Authorization:
          token && token.value != "null" ? `Bearer ${token.value}` : "",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );
  const resBookData = await resBook.json();

  const resHDC = await fetch(
    `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=HDC`,
    {
      headers: {
        Authorization:
          token && token.value != "null" ? `Bearer ${token.value}` : "",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );
  const resHDCData = await resHDC.json();

  return (
    <>
      {/* <div className="sale-banner-wrapper">
        <div className="sale-banner-container">
          <div className="left-wrapper">
            <img src={leftline.src} alt="line" className="left-line" />
            <img src={leftstar.src} alt="star" className="left-star" />
          </div>
          <div className="mid-container">
            <div className="mid-wrapper">
              <h1>HAPPY INDEPENDENCE DAY</h1>
              <img src={saletext.src} alt="" />
            </div>
            <button
              className="sale-explore-btn"

            >
              Explore <AiOutlineRightCircle className="right-icon" />
            </button>
          </div>

          <div className="right-wrapper">
            <img src={rightline.src} alt="line" className="right-line" />
            <img src={rightstar.src} alt="star" className="right-star" />
          </div>
        </div>
      </div> */}

      <div className="best_deal_wrapper ">
        {/* <StorePageFirstSection
          catergory_title={"Popular Products"}
          data-aos="fade-right"
          category_marketing="POPULAR"
          popularData={resPopularData.data}
        /> */}

        {/* <Wrapper>
          <div className="sale-section-wrapper margin">
            <img src={flag.src} className="flag" alt="" />
            <div className="sales-header">
              <h1>
                <span style={{ color: "var(--primaryColor)" }}>Sale</span>{" "}
                Offers
              </h1>
              <p>
                <Link href="/sale">View All</Link>
              </p>
            </div>{" "}
            <Link href="/sale">
              <div className="poster2">
                <img
                  src={diwalisaleposter.src}
                  alt="saleposter"
                  className="posterbg"
                  style={{ borderRadius: "10px" }}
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
            </Link>
            <div className="sale-box-wrapper">
              {sales_box.map((item, index) => (
                <Link
                  href={`/sale-products?discount=${item.discount}`}
                  className="new-sale-box"
                  key={index}
                >
                  <img
                    src={item.img.src}
                    alt="salebox"
                    style={{ maxWidth: "none", borderRadius: "10px" }}
                  />
                  <h1 className="sale-heading">UPTO {item.discount}% OFF</h1>
                  <p className="sale-para">
                    Extra {item.lowDiscount}% OFF On ₹{item.price}+
                  </p>
                  <img
                    src={percent.src}
                    alt="percentage"
                    className="sale-percentage-icon"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Wrapper> */}

        <div className="margin">
          <StorePageBooksSection
            catergory_title={"Books Section"}
            category_marketing="BOOK"
            data-aos="fade-right"
            bookData={resBookData.data}
          />
        </div>

        <Wrapper>
          <div className="sale-section-wrapper">
            {/* <img src={rocket.src} className="rocket" alt="" /> */}
            <div className="sales-header">
              <h1>
                New{" "}
                <span style={{ color: "var(--primaryColor)" }}> Arrivals </span>
                Books
              </h1>
              <p >
                <Link href="/new-arrivals">View All</Link>
               </p>
            </div>{" "}
            <Link href="/new-arrivals">
              <div className="poster1">
                <img src={arrivalnew.src} alt="poster1" className="posterbg" />
                {/* <div className="poster1_text">
                  <h2>NEW ARRIVALS</h2>
                  <p>Explore New Launch Products</p>
                </div> */}
              </div>
            </Link>
            <div className="newarrival-home">
              {resCategoryData.data?.map((item: any, index: any) => (
                <div className="newarrival-home-box" key={index}>
                  <img
                    src={item.icon}
                    alt="img"
                    className="arrival-img"
                    style={{ maxWidth: "none" }}
                  />
                  <Link href={`/category/${item?.slug}?type=new-arrival`}>
                    <div className="newarrival_cat_title">
                      <p>{item.title}</p>
                      <IoIosArrowDropright className="arrival-cat-icon" />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Wrapper>
        <StorePageHDCSection
          catergory_title={"High Demanding Combos"}
          category_marketing="HDC"
          data-aos="fade-right"
          hdcData={resHDCData.data}
        />
      </div>
      <div>
        <Cookie />
      </div>
    </>
  );
};

export default page;
