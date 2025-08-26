import { GET_ALL_POPULAR_DATA } from "@/api/url_helper";
import Books from "@/components/books/Books";
import Wrapper from "@/components/Wrapper/Wrapper";
import { BACKEND_URL } from "@/lib/utils";
import React from "react";
import "./SeeMore.css";
import ProductPagination from "@/components/ProductPagination/ProductPagination";
import NotFoundPage from "@/components/not_found_page/Not_Found_Page"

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

export async function generateMetadata({ params }) {
  return {
    title: metaTitle,
    description: metaDesc,
    openGraph: {
      type: "website",
      title: metaTitle,
      description: metaDesc,
      images: [
        {
          url: "https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg",
          width: 1200,
          height: 1200,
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
      canonical: `/${params.slug}`,
      languages: {
        "en-US": "/en-US",
        "de-DE": "/de-DE",
      },
    },
  };
}

const page = async ({ params, searchParams }) => {
  function capitalizeEachWord(str) {
    return str
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  const payload = {
    page: searchParams.page == undefined ? 1 : searchParams.page,
    pageSize: searchParams.limit == undefined ? 12 : searchParams.limit,
  };

  let returnFunction;

  if (params.slug === "popular-products") {
    returnFunction = await fetch(
      `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=POPULAR&page=${payload.page}&pageSize=${payload.pageSize}`,
      {
        cache: "no-store",
      }
    );
  } else if (params.slug === "book") {
    returnFunction = await fetch(
      `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=BOOK&page=${payload.page}&pageSize=${payload.pageSize}`,
      {
        cache: "no-store",
      }
    );
  } else if (params.slug === "high-demanding-combos") {
    returnFunction = await fetch(
      `${BACKEND_URL}/${GET_ALL_POPULAR_DATA}?limit=30&category=HDC&page=${payload.page}&pageSize=${payload.pageSize}`,
      {
        cache: "no-store",
      }
    );
  } else {
    return <NotFoundPage />
  }
  const resPopularData = await returnFunction.json();
  const data = {
    res: [...resPopularData.data1.products],
    data: { page: +payload.page },
  };

  return (
    <>
      <Wrapper>
        <div>
          <h1 className="seemore_title">{capitalizeEachWord(params.slug)}</h1>
          <div className="seemore">
            <Books
              page={2}
              fromDesign="booklist"
              from="see-more"
              categoryData={data.res}
              style={style1}
              className="seemore-books"
            />
          </div>
        </div>
      </Wrapper>
      {resPopularData.data1.totalCounts > 12 && (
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
              count={Math.ceil(resPopularData?.data1?.totalCounts / 12)}
              pageValue={data.data.page}
            />
          </span>
        </div>
      )}
    </>
  );
};

export default page;
