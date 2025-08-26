
"use client"

import React, { useEffect, useState } from "react";

import "./DescriptionPage.css";
import Wrapper from "../../../components/Wrapper/Wrapper";

const DescriptionPage = ({ product }) => {
  const [data, setData] = useState(product?.desc)
  useEffect(() => { setData(product?.desc) }, [product])
  return (
    <>
      <Wrapper>
        <div className="description_container">
          <h1
            style={{ textAlign: 'start', marginBottom: '20px' }}>Product Details</h1>
          <div
            dangerouslySetInnerHTML={{ __html: product?.desc }}
          />

          <div className="description_box">
            <div className="box_mid">
            </div>
          </div>
        </div>
      </Wrapper>
    </>
  );
};

export default DescriptionPage;
