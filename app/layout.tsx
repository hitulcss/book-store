import { Inter } from "next/font/google";
import "./globals.css";
import "../store_page/NewArrivals.css";
import { Toaster } from "react-hot-toast";
import { StoreProvider } from "@/store/provider";
import { GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script"; // Import Script from next/script

const inter = Inter({ subsets: ["latin"] });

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head />
      {process.env.GTM_ID && <GoogleTagManager gtmId={process.env.GTM_ID} />}
      <body className={inter.className}>
        <Toaster />
        <StoreProvider>
          {children}
          <SpeedInsights />
        </StoreProvider>

        {/* Add WhatsApp Widget Script using Next.js Script component */}
        <Script
          src="https://d3mkw6s8thqya7.cloudfront.net/integration-plugin.js"
          id="aisensy-wa-widget"
          strategy="lazyOnload"
          data-widget-id="9qsM36"
        />

        {/* Add Schema.org Data for Organization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              "@context":"https://schema.org",
              "@type":"Organization",
              "name":"SD Publication",
              "logo":"https://store.sdcampus.com/logo.png",
              "image":"https://static.sdcampus.com/assets/publication_feature_image_1737369119.jpg",
              "address":{
                "@type": "PostalAddress",
                "streetAddress": "PLOT NO. 16 SF-01 SECTOR-05 RAJENDER NAGAR SAHIBABAD",
                "addressLocality": "Ghaziabad",
                "addressRegion": "Uttar Pradesh",
                "postalCode": "201005",
                "addressCountry": "IN"
              },
              "url":"https://www.sdpublication.com",
              "telephone":"+91-7428648174",
              "description":"Top-quality competitive exam and school books at SD Publication. Explore unbeatable deals on Teaching, Defence, Police, UPSC, SSC, Railway, School Entrance Exam, and other Competitive Exam books",
              "sameAs":[
                "Facebook": "https://www.facebook.com/sdstoreofficial",
                "Instagram":"https://www.instagram.com/sdstoreofficial/",
                "Youtube": "https://www.youtube.com/@sdstore_official",
                "Linkedin": "https://www.linkedin.com/company/sd-campus/",
                "Twitter": "https://twitter.com/SdCampus?t=954CVu6lwAprPboG5ca6dw&s=09"
              ]
            `,
          }}
        />
        {/* Add Google Analytics and other scripts as before */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-JVXJ8NKFMW"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-JVXJ8NKFMW');
            `,
          }}
        />

        {/* Add Meta Pixel and other tracking scripts */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s) {
                if(f.fbq)return;n=f.fbq=function(){n.callMethod ?
                  n.callMethod.apply(n, arguments) : n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s);
              }(window, document,'script', 'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1765015534238861');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1765015534238861&ev=PageView&noscript=1"
          />
        </noscript>
      </body>
    </html>
  );
}
