import React from "react";
import "../[slug]/SeeMore.css";
import "@/components/sale/Sale.css";
import "../../../store_page/StorePage.css";
import { BACKEND_URL } from "@/lib/utils";
import { GET_CATEGORY_DATA } from "@/api/url_helper";
import Wrapper from "@/components/Wrapper/Wrapper";
import saleposter from "../../../public/images/storepage/saleposter.png";
import Books from "@/components/books/Books";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import discountOfferBanner from "../../../public/images/main theme/salebanner.png";

const style1 = {
  width: "100%",
  marginTop: "1rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "10px",
  padding: "10px 0px",
};

const metaTitle =
  "SD Publication: India's Premier Budget-Friendly E-Commerce Platform for Students";
const metaDesc =
  "Stationery Items, Study Material for All Government Exams, Affordable Online Shopping, Science Experiment Kit, Coffee Mug, Water Bottle, Study Table, Laptop Table, and more.";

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
  alternates: {
    canonical: `/sale-products`,
    languages: {
      "en-US": "/en-US",
      "de-DE": "/de-DE",
    },
  },
};

const page = async ({ searchParams }) => {
  const payload = {
    page: searchParams.page == undefined ? 1 : searchParams.page,
    pageSize: searchParams.limit == undefined ? 9 : searchParams.limit,
  };

  const returnFunction = await fetch(
    `${BACKEND_URL}/${GET_CATEGORY_DATA}?limit=30&page=${payload.page}&pageSize=${payload.pageSize}&minDiscount=${searchParams.discount}`,
    {
      cache: "no-store",
    }
  );
  const resPopularData = await returnFunction.json();
  const data = {
    res: [...resPopularData.data1.products],
    data: { page: +payload.page },
  };

  return (
    <>
      <Wrapper>
        <div className="poster2">
          <img
            src={discountOfferBanner.src}
            alt="saleposter"
            className="posterbg"
            style={{ borderRadius: "10px" }}
          />

          {/* <span className="sale_text">
            SALE
            <span>
              <span className="off">
                Min.
                <span>
                  <span style={{ color: "#FEDD3D" }}>
                    {searchParams.discount}%
                  </span>
                  OFF
                </span>
              </span>
            </span>
          </span> */}
        </div>
        <div className="seemore">
          <Books
            sale={true}
            page={2}
            fromDesign="booklist"
            from="see-more"
            categoryData={data.res}
            style={style1}
            discount={searchParams.discount}
            className="seemore-books"
          />
        </div>
      </Wrapper>
      {resPopularData.data1.totalCounts > 9 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <span>
            <ProductPagination
              count={Math.ceil(resPopularData?.data1?.totalCounts / 9)}
              pageValue={data.data.page}
            />
          </span>
        </div>
      )}
    </>
  );
};

export default page;
