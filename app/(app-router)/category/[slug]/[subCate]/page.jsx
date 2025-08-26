import React from "react";
import BookList2 from "@/components/book_list/BookList2";
import { BACKEND_URL } from "@/lib/utils";
import { GET_CATEGORY_DATA, GET_PRODUCT_CATEGORY_DATA } from "@/api/url_helper";

const metaTitle = "SD Publication: Top Competitive Exam & School Books | Best Deals"
const metaDesc = "Top-quality competitive exam and school books at SD Publication. Explore unbeatable deals on Teaching, Defence, Police, UPSC, SSC, Railway, School Entrance Exam, and other Competitive Exam books."

export const revalidate = 60
export const dynamicParams = true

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
    robots: {
      index: true,
      follow: true,
      nocache: true,
      googleBot: {
        index: true,
        // follow: false,
        // noimageindex: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: 'https://sdpublication.com/favicon.ico',
      shortcut: 'https://sdpublication.com/favicon.ico',
      apple: 'https://sdpublication.com/favicon.ico',
      other: {
        rel: 'apple-touch-icon-precomposed',
        url: 'https://sdpublication.com/favicon.ico',
      },
    },
    alternates: {
      canonical: `/category/${params.slug}/${params.subCate}`,
      languages: {
        "en-US": "/en-US",
        "de-DE": "/de-DE",
      },
    },
  };
}

const page = async ({ params, searchParams }) => {
  const payload = {
    page: searchParams.page == undefined ? 1 : searchParams.page,
  };
  const resCategory = await fetch(
    `${BACKEND_URL}/${GET_CATEGORY_DATA}?limit=200&categorySlug=${params.subCate}&page=${payload.page}&pageSize=9`,
    {
      cache: "no-store",
    }
  );
  const resCategoryData = await resCategory.json();
  // pushToDataLayer({
  //   ecommerce: null,  // Clear the previous ecommerce object.
  // });
  // pushToDataLayer({
  //   event: "view_item_list",
  //   ecommerce: {
  //     // item_list_id: list?.id,
  //     item_list_id: "",
  //     // item_list_name: list?.title,
  //     item_list_name: '',
  //     items: resCategoryData?.data?.data?.map((item) => {
  //       return {
  //         item_id: item.id,
  //         item_name: item.title,
  //         affiliation: item.category.title,
  //         coupon: "",
  //         discount: 0,
  //         index: 0,
  //         item_category: item.categories[0] ? item.categories[0]?.title : '',
  //         item_category2: item.categories[1] ? item.categories[1]?.title : '',
  //         item_category3: item.categories[2] ? item.categories[2]?.title : '',
  //         item_category4: item.categories[3] ? item.categories[3]?.title : '',
  //         item_category5: item.categories[4] ? item.categories[4]?.title : '',
  //         // item_list_id: list?.id,
  //         // item_list_name: list?.title,
  //         item_brand: "Book",

  //         price: parseInt(item.salePrice),
  //         quantity: 1
  //       }
  //     })
  //   }
  // });
  const data = {
    res: resCategoryData.data,
    data: { page: +payload.page },
  };

  const resProductCatWithAllSubCatBy = await fetch(
    `${BACKEND_URL}/${GET_PRODUCT_CATEGORY_DATA}/${params.slug}`,
    {
      cache: "no-store",
    }
  );
  const resProductCatWithAllSubCatByData =
    await resProductCatWithAllSubCatBy.json();

  return (
    <BookList2
      categoryWithSub={resProductCatWithAllSubCatByData.data}
      products={data.res}
      subCategorySlug={params.subCate}
      slug={params.slug}
      pageValue={data.data.page}
      totalCount={resCategoryData}
    />
  );
};

export default page;
