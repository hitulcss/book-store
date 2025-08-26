import React from "react";
import E_Book_Box from "../../../components/E_Book_Box/E_Book_Box";
import Wrapper from "../../../components/Wrapper/Wrapper";
import "./HomeEbook.css";

const HomeEbooks = () => {
  return (
    <>
      <Wrapper>
        <div className="home-ebook-container">
          <div className="home-ebook-upper">
            <h1>
              Popular <span className="primary_color">School Entrance </span>E-
              Books
            </h1>
            <p className="primary_color">View All</p>
          </div>
          <div>
            <E_Book_Box />
          </div>
        </div>
      </Wrapper>
    </>
  );
};

export default HomeEbooks;
