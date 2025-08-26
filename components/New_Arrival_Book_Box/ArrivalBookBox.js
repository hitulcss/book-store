import React from "react";
import "./ArrivalBookBox.css";
import bookcover from "../../assets/storepage/book2.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
const ArrivalBookBox = ({ product }) => {
  const arrival_books = [
    {
      img: bookcover,
      title: "TGT/ PGT Books",
    },
  ];
  // console.log('line13', product)
  const route = useRouter()

  const encoded = btoa(product?.id);
  // const to = `/product/${product?.category?.slug}/${product?.slug}`;
  const to = `/product/${product?.slug}`;

  return (
    <>
      <div className="arrival_book_box">
        <div className="arrival_box" onClick={() => route.push(to)}>
          <img
            src={product?.images[0]}
            alt=""
            style={{ objectFit: "contain", width: "100%", height: "100%" }}
          />
          <h3>
            {" "}
            {product?.title?.slice(0, 35)}
            {product?.title?.length > 35 ? "..." : ""}
          </h3>
        </div>
      </div>
    </>
  );
};

export default ArrivalBookBox;
