import React from 'react'
import Terms_Conditions from '../../../components/policies/T&C/Terms_Conditions'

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
    canonical: `/term-and-conditions`,
    languages: {
      'en-US': '/en-US',
      'de-DE': '/de-DE',
    },
  },
};

const page = () => {
  return (
    <Terms_Conditions />
  )
}

export default page