import React from "react";
import "./AboutUS.css";

import logo from "../../public/images/logo.jpg";
import Wrapper from "../Wrapper/Wrapper";
import Image from "next/image";
const AboutUS = () => {
  return (
    <>
      <Wrapper>
        <div className="about_us_wrapper">
          <div className="about_left">
            <h1>ABOUT US</h1>
            <p>
              As a leading educational publisher, SD Publication provides over 650 titles across pan India, offering high-quality study materials for competitive exams such as:
              Entrance Exams: Sainik School, JNV, RIMC, RMS, CHS
              Government Exams: SSC, DSSSB, KVS, NVS, TET, UPSC, State PCS
              Teaching & Defence Exams: Comprehensive guides for teaching and defence-related tests.
              Our books are available both offline and online (through Flipkart, Amazon, and our website), ensuring nationwide accessibility to the best resources.
            </p>
          </div>
          <div className="about_right">
            <Image src={logo} alt="" />
          </div>
        </div>
      </Wrapper>
    </>
  );
};

export default AboutUS;
