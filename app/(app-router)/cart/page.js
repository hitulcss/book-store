import React from 'react'
import { cookies } from "next/headers";
import Cart from "@/components/cart/Cart"
import { BACKEND_URL } from '@/lib/utils';
import { GET_PRODUCT_SIMILAR } from '@/api/url_helper';

const metaTitle =
  "SD Publication: India's Premier Budget-Friendly E-Commerce Platform for Students";
const metaDesc =
  "Stationery Items, Study Material for All Government Exams, Affordable Online Shopping, Science Experiment Kit, Coffee Mug, Water Bottle, Study Table, Laptop Table, and more.";

export const metadata = {
  title: metaTitle,
  description: metaDesc,
  openGraph: {
    type: 'website',
    title: metaTitle,
    description: metaDesc,
    images: [
      {
        url: "https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg",
        width: 560,
        height: 292,
        alt: metaTitle
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: metaTitle,
    description: metaDesc,
    image: "https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg"
  },
  alternates: {
    canonical: `/cart`,
    languages: {
      'en-US': '/en-US',
      'de-DE': '/de-DE',
    },
  },
};

const page = async () => {
  const cookieStore = cookies();
  const token = cookieStore.get("token");

  const resSimilar = await fetch(`${BACKEND_URL}/${GET_PRODUCT_SIMILAR}`, {
    headers: {
      Authorization: token && token.value != "null" ? `Bearer ${token.value}` : "",
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  const resSimilarDetailData = await resSimilar.json();

  return (
    <Cart similarProduct={resSimilarDetailData} />
  )
}

export default page