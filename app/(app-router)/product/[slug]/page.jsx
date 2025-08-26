import React from "react";
import BookDetails from "@/components/book_details/BookDetails";
import { GET_BOOK_DETAILS_DATA, GET_PRODUCT_SIMILAR } from "@/api/url_helper";
import { BACKEND_URL } from "@/lib/utils";
import { cookies } from "next/headers";
import NotFound from "@/components/Not_Found/NotFound";

export const revalidate = 60;
export const dynamicParams = true;

const sanitizeHtml = (html) => {
  return html?.replace(/<\/?[^>]+>/gi, "");
};

export async function generateMetadata({ params }) {
  const response = await fetch(
    `${BACKEND_URL}/${GET_BOOK_DETAILS_DATA}/${params.slug}`
  );
  const propertyData = await response.json();

  return {
    title: propertyData?.data?.metaTitle || propertyData?.data?.title || "SD Publication",
    description: sanitizeHtml(propertyData?.data?.metaDesc || "SD Publication"),
    openGraph: {
      type: "website",
      title: propertyData?.data?.metaTitle || propertyData?.data?.title || "",
      description: sanitizeHtml(propertyData?.data?.metaDesc || ""),
      images: propertyData?.data?.featuredImage
        ? [
          {
            url: propertyData.data.featuredImage,
            width: 1200,
            height: 1200,
            alt: propertyData?.data?.metaTitle || propertyData?.data?.title || "",
          },
        ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: propertyData?.data?.metaTitle || propertyData?.data?.title || "",
      description: sanitizeHtml(propertyData?.data?.metaDesc || ""),
      image: propertyData?.data?.featuredImage || "https://sdpublication.com/default-twitter-image.jpg",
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
      other: [
        {
          rel: "apple-touch-icon-precomposed",
          url: "https://sdpublication.com/favicon.ico",
        },
      ],
    },
    alternates: {
      canonical: `/product/${params?.slug || ""}`,
      languages: {
        "en-US": "/en-US",
        "de-DE": "/de-DE",
      },
    },
  }

}

const page = async ({ params }) => {
  const cookieStore = cookies();
  const token = cookieStore.get("token");

  const resBook = await fetch(
    `${BACKEND_URL}/${GET_BOOK_DETAILS_DATA}/${params.slug}`,
    {
      headers: {
        Authorization: token && token.value != "null" ? `Bearer ${token.value}` : "",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );
  const resBookDetailData = await resBook.json();
  // console.log('115' , resBookDetailData);

  const resSimilar = await fetch(`${BACKEND_URL}/${GET_PRODUCT_SIMILAR}`, {
    headers: {
      Authorization: token && token.value != "null" ? `Bearer ${token.value}` : "",
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  const resSimilarDetailData = await resSimilar.json();

  const resRecentProduct = await fetch(
    `${BACKEND_URL}/${GET_PRODUCT_SIMILAR}`,
    {
      headers: {
        Authorization: token && token.value != "null" ? `Bearer ${token.value}` : "",
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );
  const resRecentDetailData = await resRecentProduct.json();
  

  const productData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: resBookDetailData?.data?.title,
    image: resBookDetailData?.data?.featuredImage,
    description: sanitizeHtml(resBookDetailData?.data?.metaDesc),
    sku: "PRODUCT_SKU",
    brand: {
      "@type": "Brand",
      name: "SD Publication",
    },
    offers: {
      "@type": "Offer",
      url: `https://sdpublication.com/product/${resBookDetailData?.data?.slug}`,
      priceCurrency: "INR",
      price: resBookDetailData?.data?.salePrice,
      itemCondition: "https://sdpublication.com/terms-and-conditions",
      availability: "InStock",
    },
  };

  const generateStructuredDataScript = (data) => ({
    __html: `<script type="application/ld+json">${JSON.stringify(
      data,
      null,
      2
    )}</script>`,
  });

  return (
    <>
      <div
        dangerouslySetInnerHTML={generateStructuredDataScript(productData)}
      />
      {(resBookDetailData?.status == false && resBookDetailData.msg === 'Product Not Exist')  ? 
      <NotFound />: <BookDetails
        slug={params.slug}
        productBySlug={resBookDetailData}
        similarProduct={resSimilarDetailData.data}
        recentViewed={resRecentDetailData.data}
      />}
    </>
  );
};

export default page;
