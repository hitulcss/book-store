"use client";

import React, { useEffect, useState } from "react";
import Pagination from "@mui/material/Pagination";
import { useRouter } from "next/navigation";
import "../../app/(app-router)/[slug]/./SeeMore.css";
import Image from "next/image";

const ProductPagination = ({ count, pageValue }) => {
  const [page, setPage] = useState(1);
  const router = useRouter();

  useEffect(() => {
    setPage(pageValue);
  }, []);

  const handleChange = (event, value) => {
    router.push(`?page=${value}`);
    setPage(value);
  };

  return (
    <Pagination
      sx={{
        width: "40 %",
        margin: "auto",
        mb: 2,
        "& .MuiPaginationItem-root": {
          color: "black",
        },
        "& .MuiPaginationItem-page.Mui-selected": {
          color: "white",
          backgroundColor: "var(--primaryColor)",
        },
      }}
      count={count}
      page={page}
      onChange={handleChange}
    />
  );
};

export default ProductPagination;
