import React from "react";
import "../privacy_policy/Privacy_Policy.css";
import Wrapper from "../../Wrapper/Wrapper";
// import { HeadProvider, Title, Link, Meta } from "react-head";
const Privacy_Policy = () => {
  return (
    <>
      {/* <HeadProvider>
        <Link rel="icon" href="https://store.sdcampus.com/favicon.ico" />
        <Meta name="viewport" content="width=device-width,initial-scale=1" />
        <Link rel="apple-touch-icon" href="https://store.sdcampus.com/logo.png" />
        <Link rel="manifest" href="./site.webmanifest" />
        <Title>SD Store: India's Premier Budget-Friendly E-Commerce Platform for Students</Title>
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
          content="https://store.sdcampus.com/logo.png"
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
          content="https://store.sdcampus.com/logo.png"
        />
      </HeadProvider> */}

      <div className="privacy_policy">
        <Wrapper>
          <div className="privacy_policy_header">
            <h1>Privacy Policy for store.sdcampus.com </h1>
            {/* <p>Welcome to store.sdcampus.com. </p> */}
            <h2>Introduction</h2>
            <p>
              SD Publication India Pvt. Ltd. operates the website
              store.sdcampus.com. We respect your privacy and are committed to
              protecting your personal information. This Privacy Policy will
              inform you about how we collect, use, and protect the data you
              provide to us through our website.
            </p>
            <h2>Information Collection and Use</h2>

            <h3>Information We Collect</h3>
            <p>
              <ul>
                <li>
                  When you visit our website, we may collect personal
                  information such as your name and email address
                </li>
              </ul>
            </p>
            <h3>Use of Information</h3>
            <p>
              <ul>
                <li>
                  We use the collected information to process your orders and
                  provide you with the services you request.
                </li>
                <li>
                  Your information may also be used for internal purposes such
                  as improving our services and communicating with you about new
                  products or promotions.
                </li>
              </ul>
            </p>

            <h2>Third-Party Access</h2>
            <p>
              <ul>
                <li>
                  We do not allow third-party access to our website for
                  processing data. However, we may use third-party services for
                  processing payments.
                </li>
              </ul>
            </p>

            <h2>Location of Data Processing</h2>
            <p>
              <ul>
                <li>
                  Your data is processed in the India, where our servers are
                  located.
                </li>
              </ul>
            </p>
            <h2>Children&apos;s Privacy</h2>
            <p>
              <ul>
                <li>
                  While children are able to access our site, it is not directed
                  at them directly. We do not knowingly collect personal
                  information from children under the age of 13.
                </li>
              </ul>
            </p>

            <h2>Security Measures</h2>
            <p>
              <ul>
                <li>
                  We have implemented security measures to protect your personal
                  information against unauthorized access or disclosure.
                </li>
              </ul>
            </p>
            <h2>User Rights</h2>
            <p>
              <ul>
                <li>
                  You have the right to access, rectify, erase, or object to the
                  processing of your data. Please contact us at
                  <a href="mailto:care@sdpublication.com">care@sdpublication.com</a> for any inquiries regarding your personal
                  information.
                </li>
              </ul>
            </p>
            <h2>Contact Us</h2>
            <p>
              <ul>
                <li>
                  If you have any questions or concerns about our Privacy
                  Policy, please contact us at <a href="mailto:care@sdpublication.com">care@sdpublication.com</a>.
                </li>
              </ul>
            </p>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Privacy_Policy;
