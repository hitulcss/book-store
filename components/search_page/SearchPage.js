"use client";

import React from "react";
import "./SearchPage.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import Books from "../../components/books/Books";

const SearchPage = ({ searchResult,searchtext }) => {

  const style1 = {
    width: "100%",
    marginTop: "3rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "2rem",
  };

  return (
    <>
      <div className="search_wrapper">
        <Wrapper>
            <div className="search_page_container">
              <div className="search_page_upper">
                <h3>
                  Showing {searchResult?.data?.length} results for
                  <span style={{ fontWeight: "Bold" }}>
                    {" "}
                    {`"${searchtext}"`}
                  </span>
                </h3>
              </div>
              <div className="search_page_lower">
                <Books
                  // searchtext={searchtext}
                  categoryData={searchResult?.data}
                  fromDesign="search_page"
                  from="search_result"
                  style={style1}
                />
              </div>
            </div>
        </Wrapper>
      </div>
    </>
  );
};

export default SearchPage;
