import React, { useEffect, useState } from "react";
import "../../book_list/BookList2.css";
import Header from "../../store_page/header/Header";
import NavBar from "../../../components/NavBar/NavBar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";
import Books from "../../../components/books/Books";

import { MdArrowDropDown } from "react-icons/md";
import { MdTune } from "react-icons/md";
import { LuMinus, LuPlus } from "react-icons/lu";
import { useNavigate, useParams } from "react-router-dom";
import { GoHomeFill } from "react-icons/go";
import { Pagination, Stack } from "@mui/material";

import NewAccordian from "../../../components/Accordian/NewAccordian";
import NotFound from "../../../components/Not_Found/NotFound";
import Loader from "../../../components/Loader/Loader";

const NewArrival_Details = () => {
  const [page, setPage] = React.useState(1);
  const handleChangePagination = (event, value) => {
    setPage(value);
  };
  const { slug, subCategorySlug } = useParams();

  const [isOpen, setIsOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 500);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 500);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (subCategorySlug) {
      const scroll = () => {
        const filter = document.getElementById("filter");
        filter.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      scroll();

      getAllStoreProduct(subCategorySlug, "categoryFilter", page, 9);
    } else if (!subCategorySlug && slug) {
      getAllStoreProduct(slug, "categoryFilter", page, 9, "NEW ARRIVAL");
    }
    if (slug) {
      getCategoryWithAllSubCatBySlug(slug);
    }
  }, [slug, subCategorySlug, page]);

  const [show, setShow] = useState({
    subCategory: true,
    tags: true,
    price: true,
    language: true,
  });

  const style1 = {
    width: "100%",
    marginTop: "3rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    padding: "10px",
  };

  const [filter, setFilter] = useState({
    price: {
      price_min: 0,
      price_max: 99999,
    },
    language: "",
    tags: "All",
    subCategorySlug: subCategorySlug,
  });

  let filteredProducts = products?.data?.filter((i) => {
    // console.log(filter.price.price_min <= parseInt(i.salePrice) <= filter.price.price_max)
    return (
      (filter.language == "" ? true : i?.language == filter?.language) &&
      (filter.tags == "All" ? true : i?.badge == filter?.tags) &&
      (filter.price.price_min === 0 && filter.price.price_max === 99999
        ? true
        : filter.price.price_min <= parseInt(i.salePrice) &&
          parseInt(i.salePrice) <= filter.price.price_max)
      // &&
    );
  });

  const [count, setCount] = useState(products?.data1?.totalCounts);
  useEffect(() => {
    if (
      filter.language == "" &&
      filter.tags == "All" &&
      filter.price.price_min === 0 &&
      filter.price.price_max === 99999
    ) {
      setCount(products?.data1?.totalCounts);
    } else {
      setCount(filteredProducts?.length);
    }
  }, [filter, products]);
  // console.log('fILTERED PRODUCTS', filteredProducts?.length, count)
  const navigate = useNavigate();

  const tagsArray = [
    { name: "New Arrival", key: "NEW ARRIVAL" },
    { name: "Top Trending", key: "TOP TRENDING" },
    { name: "Best Seller", key: "BEST SELLER" },
    { name: "Price Drop", key: "PRICE DROP" },
  ];

  const handleReset = () => {
    // navigate(`/c/${slug}`)
    if (document.querySelector('input[name="tags"]:checked')?.checked)
      document.querySelector('input[name="tags"]:checked').checked = false;
    if (document.querySelector('input[name="price"]:checked')?.checked)
      document.querySelector('input[name="price"]:checked').checked = false;
    if (document.querySelector('input[name="subcategory"]:checked')?.checked)
      document.querySelector(
        'input[name="subcategory"]:checked'
      ).checked = false;
    if (document.querySelector('input[name="language"]:checked')?.checked)
      document.querySelector('input[name="language"]:checked').checked = false;

    setFilter({
      price: {
        price_min: 0,
        price_max: 99999,
      },
      language: "",
      tags: "All",
      subCategorySlug: subCategorySlug,
    });
    navigate(`/c/${slug}`);
  };
  // console.log(subCategorySlug , slug)
  return (
    <>
      <NavBar />
      {/* <Header from='bookdetails' /> */}
      <div className="booklist2_wrapper">
        <div className="booklist2_container" id="filter">
          <div>
            <Header categoryId={products?.data[0]?.category?.id} />
          </div>

          <Wrapper>
            <p className="path_title">
              <span>
                {" "}
                <span onClick={() => navigate("/")}>
                  <GoHomeFill />
                </span>
                <span>
                  <svg
                    width="12"
                    height="12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#arrow_svg__a)">
                      <path
                        d="M6.586 6.001 4.111 3.526l.707-.707L8 6.001 4.818 9.183l-.707-.707 2.475-2.475Z"
                        fill="#757575"
                      ></path>
                    </g>
                    <defs>
                      <clipPath id="arrow_svg__a">
                        <path fill="#fff" d="M0 0h12v12H0z"></path>
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <span
                  onClick={() => navigate(`/c/${slug}`)}
                  style={{
                    color: subCategorySlug ? "" : "var(--secondaryColor)",
                  }}
                >
                  {" "}
                  {categoryWithSub?.data?.category?.title}
                </span>{" "}
                {subCategorySlug ? (
                  <span>
                    <svg
                      width="12"
                      height="12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#arrow_svg__a)">
                        <path
                          d="M6.586 6.001 4.111 3.526l.707-.707L8 6.001 4.818 9.183l-.707-.707 2.475-2.475Z"
                          fill="#757575"
                        ></path>
                      </g>
                      <defs>
                        <clipPath id="arrow_svg__a">
                          <path fill="#fff" d="M0 0h12v12H0z"></path>
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                ) : (
                  " "
                )}
                {subCategorySlug && (
                  <span
                    style={{ color: "var(--secondaryColor)" }}
                    onClick={() => navigate(`/c/${slug}/${subCategorySlug}`)}
                  >
                    {
                      categoryWithSub?.data?.subCategories?.filter(
                        (i) => i?.slug == subCategorySlug
                      )[0]?.title
                    }
                  </span>
                )}
              </span>
              {isSmallScreen && (
                <>
                  {" "}
                  <button onClick={toggleDropdown} style={{ zIndex: "99" }}>
                    <MdTune className="filter_btn_icon" />
                    Filters <MdArrowDropDown className="filter_btn_icon" />
                  </button>
                </>
              )}
              {/* {products?.data1?.totalCounts > 9 && ( */}
              {count > 9 && (
                <div
                  className="mobile_pagination"
                  style={{ marginBottom: "20px" }}
                >
                  {" "}
                  <Stack
                    spacing={2}
                    sx={{
                      width: "100%",
                    }}
                  >
                    <Pagination
                      // count={Math.ceil(products?.data1?.totalCounts / 9)}
                      count={Math.ceil(count / 9)}
                      page={page}
                      onChange={handleChangePagination}
                      color="primary"
                      sx={{
                        "& .MuiPaginationItem-root": {
                          color: "black",
                        },
                        "& .Mui-selected": {
                          color: "white",
                          backgroundColor: "var(--primaryColor)",
                        },
                      }}
                    />
                  </Stack>
                </div>
              )}
            </p>

            <div className="phone_filter">
              {isOpen && (
                <div className="booklist_filter_box">
                  <h3>Filters</h3>
                  <div
                    onClick={() => {
                      if (categoryWithSub?.data?.subCategories?.length > 0)
                        setShow((prev) => ({
                          ...prev,
                          subCategory: !show?.subCategory,
                        }));
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <p className="cat_title">
                      {categoryWithSub?.data?.category?.title}
                    </p>
                    {categoryWithSub?.data?.subCategories?.length > 0 &&
                      (show?.subCategory ? <LuMinus /> : <LuPlus />)}
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  {show?.subCategory &&
                    (categoryWithSub?.data?.subCategories?.length > 0
                      ? categoryWithSub?.data?.subCategories?.map(
                          (item, index) => {
                            return (
                              <>
                                <div
                                  key={index}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigate(`/c/${slug}/${item?.slug}`);
                                  }}
                                >
                                  <label for={`subcategory-${index}`}>
                                    {item?.title}
                                  </label>
                                  <input
                                    id={`subcategory-${index}`}
                                    type="radio"
                                    name="subcategory"
                                    checked={item?.slug === subCategorySlug}
                                  />
                                </div>
                              </>
                            );
                          }
                        )
                      : "")}

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div
                    onClick={() => {
                      setShow((prev) => ({
                        ...prev,
                        tags: !show?.tags,
                      }));
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    {" "}
                    <p className="cat_title">Tags</p>{" "}
                    {show?.tags ? <LuMinus /> : <LuPlus />}
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  {show?.tags && (
                    <>
                      <div
                        onClick={() => {
                          console.log("Hello");
                          setFilter((prev) => ({
                            ...prev,
                            tags: "All",
                          }));
                        }}
                      >
                        <label for={"all"}>All</label>
                        <input
                          id={"all"}
                          name="tags"
                          type="radio"
                          defaultChecked={true}
                        />
                      </div>
                      {tagsArray?.map((item, index) => {
                        return (
                          <div
                            key={index}
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                tags: item?.key,
                              }));
                            }}
                          >
                            <label for={`tags-${index}`}>{item?.name}</label>
                            <input
                              id={`tags-${index}`}
                              name="tags"
                              type="radio"
                            />
                          </div>
                        );
                      })}
                    </>
                  )}

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div
                    onClick={() => {
                      setShow((prev) => ({
                        ...prev,
                        price: !show?.price,
                      }));
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <p className="cat_title"> Price</p>
                    {show?.price ? <LuMinus /> : <LuPlus />}
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  {show?.price && (
                    <>
                      <div
                        onClick={() => {
                          setFilter((prev) => ({
                            ...prev,
                            price: {
                              price_min: 0,
                              price_max: 999,
                            },
                          }));
                        }}
                      >
                        <label for={`radio-1`}>0-999</label>
                        <input id={`radio-1`} type="radio" name="price" />
                      </div>
                      <div
                        onClick={() => {
                          setFilter((prev) => ({
                            ...prev,
                            price: {
                              price_min: 999,
                              price_max: 1999,
                            },
                          }));
                        }}
                      >
                        <label for={`radio-2`}>999-1999</label>
                        <input id={`radio-2`} type="radio" name="price" />
                      </div>
                      <div
                        onClick={() => {
                          setFilter((prev) => ({
                            ...prev,
                            price: {
                              price_min: 1999,
                              price_max: 999999,
                            },
                          }));
                        }}
                      >
                        <label for={`radio-3`}>1999+</label>
                        <input id={`radio-3`} type="radio" name="price" />
                      </div>
                    </>
                  )}

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div
                    onClick={() => {
                      setShow((prev) => ({
                        ...prev,
                        language: !show?.language,
                      }));
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <p className="cat_title">Language</p>
                    {show?.language ? <LuMinus /> : <LuPlus />}
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  {show?.language && (
                    <>
                      {" "}
                      <div
                        onClick={() => {
                          setFilter((prev) => ({
                            ...prev,
                            language: "en",
                          }));
                        }}
                      >
                        <label for={`language-1`}>English</label>
                        <input id={`language-1`} type="radio" name="language" />
                      </div>
                      <div
                        onClick={() => {
                          setFilter((prev) => ({
                            ...prev,
                            language: "hi",
                          }));
                        }}
                      >
                        <label for={`language-2`}>Hindi</label>
                        <input id={`language-2`} type="radio" name="language" />
                      </div>
                      <div
                        onClick={() => {
                          setFilter((prev) => ({
                            ...prev,
                            language: "enhi",
                          }));
                        }}
                      >
                        <label for={`language-3`}>English+Hindi</label>
                        <input id={`language-3`} type="radio" name="language" />
                      </div>
                    </>
                  )}
                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div className="filter_btns">
                    <button
                      className="filter-reset-btn"
                      onClick={() => handleReset()}
                    >
                      Reset
                    </button>
                    <button className="filter-spply-btn">Apply</button>
                  </div>
                </div>
              )}
            </div>

            <div className="booklist2_lower">
              <div className="booklist2_lower_left">
                <div className="booklist_filer">
                  {!isSmallScreen && (
                    <div className="booklist_filter_box">
                      <h3>Filters</h3>
                      <div
                        onClick={() => {
                          if (categoryWithSub?.data?.subCategories?.length > 0)
                            setShow((prev) => ({
                              ...prev,
                              subCategory: !show?.subCategory,
                            }));
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <p className="cat_title">
                          {categoryWithSub?.data?.category?.title}
                        </p>
                        {categoryWithSub?.data?.subCategories?.length > 0 &&
                          (show?.subCategory ? <LuMinus /> : <LuPlus />)}
                      </div>

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {show?.subCategory &&
                        (categoryWithSub?.data?.subCategories?.length > 0
                          ? categoryWithSub?.data?.subCategories?.map(
                              (item, index) => {
                                return (
                                  <>
                                    <div
                                      key={index}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        navigate(`/c/${slug}/${item?.slug}`);
                                      }}
                                    >
                                      <label for={`subcategory-${index}`}>
                                        {item?.title}
                                      </label>
                                      <input
                                        id={`subcategory-${index}`}
                                        type="radio"
                                        name="subcategory"
                                        checked={item?.slug === subCategorySlug}
                                      />
                                    </div>
                                  </>
                                );
                              }
                            )
                          : "")}

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div
                        onClick={() => {
                          setShow((prev) => ({
                            ...prev,
                            tags: !show?.tags,
                          }));
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {" "}
                        <p className="cat_title">Tags</p>{" "}
                        {show?.tags ? <LuMinus /> : <LuPlus />}
                      </div>

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {show?.tags && (
                        <>
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                tags: "All",
                              }));
                            }}
                          >
                            <label
                              for={"all"}
                              // onClick={() => {
                              //   console.log('HELLO')
                              //   setFilter((prev) => ({
                              //     ...prev,
                              //     tags: "All",
                              //   }));
                              // }}
                            >
                              All
                            </label>
                            <input
                              id={"all"}
                              name="tags"
                              type="radio"
                              defaultChecked={true}
                            />
                          </div>
                          {tagsArray?.map((item, index) => {
                            return (
                              <div
                                key={index}
                                onClick={() => {
                                  setFilter((prev) => ({
                                    ...prev,
                                    tags: item?.key,
                                  }));
                                }}
                              >
                                <label for={`tags-${index}`}>
                                  {item?.name}
                                </label>
                                <input
                                  id={`tags-${index}`}
                                  name="tags"
                                  type="radio"
                                />
                              </div>
                            );
                          })}
                        </>
                      )}

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div
                        onClick={() => {
                          setShow((prev) => ({
                            ...prev,
                            price: !show?.price,
                          }));
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <p className="cat_title"> Price</p>
                        {show?.price ? <LuMinus /> : <LuPlus />}
                      </div>

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {show?.price && (
                        <>
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                price: {
                                  price_min: 0,
                                  price_max: 999,
                                },
                              }));
                            }}
                          >
                            <label for={`radio-1`}>0-999</label>
                            <input id={`radio-1`} type="radio" name="price" />
                          </div>
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                price: {
                                  price_min: 999,
                                  price_max: 1999,
                                },
                              }));
                            }}
                          >
                            <label for={`radio-2`}>999-1999</label>
                            <input id={`radio-2`} type="radio" name="price" />
                          </div>
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                price: {
                                  price_min: 1999,
                                  price_max: 999999,
                                },
                              }));
                            }}
                          >
                            <label for={`radio-3`}>1999+</label>
                            <input id={`radio-3`} type="radio" name="price" />
                          </div>
                        </>
                      )}

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div
                        onClick={() => {
                          setShow((prev) => ({
                            ...prev,
                            language: !show?.language,
                          }));
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <p className="cat_title">Language</p>
                        {show?.language ? <LuMinus /> : <LuPlus />}
                      </div>

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      {show?.language && (
                        <>
                          {" "}
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                language: "en",
                              }));
                            }}
                          >
                            <label for={`language-1`}>English</label>
                            <input
                              id={`language-1`}
                              type="radio"
                              name="language"
                            />
                          </div>
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                language: "hi",
                              }));
                            }}
                          >
                            <label for={`language-2`}>Hindi</label>
                            <input
                              id={`language-2`}
                              type="radio"
                              name="language"
                            />
                          </div>
                          <div
                            onClick={() => {
                              setFilter((prev) => ({
                                ...prev,
                                language: "enhi",
                              }));
                            }}
                          >
                            <label for={`language-3`}>English + Hindi</label>
                            <input
                              id={`language-3`}
                              type="radio"
                              name="language"
                            />
                          </div>
                        </>
                      )}
                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div className="filter_btns">
                        <button
                          className="filter-reset-btn"
                          onClick={() => handleReset()}
                        >
                          Reset
                        </button>
                        <button className="filter-spply-btn">Apply</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="booklist2_lower_right">
                {/* <div>BOOOK BOX
                </div>
                
                 */}
                {loadingForProducts ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      height: "80vh",
                    }}
                  >
                    <Loader />{" "}
                  </div>
                ) : filteredProducts?.length > 0 ? (
                  <Books
                    from="category"
                    categoryData={filteredProducts}
                    style={style1}
                    categoryObj={categoryWithSub?.data?.category}
                    subCategoryObj={
                      subCategorySlug
                        ? categoryWithSub?.data?.subCategories?.find(
                            (item) => item?.slug == subCategorySlug
                          )
                        : {}
                    }
                  />
                ) : (
                  <NotFound title={"Books"} />
                )}{" "}
                {/* {products?.data1?.totalCounts > 9 && ( */}
                {count && (
                  <div
                    className="store_pagination "
                    style={{ marginBottom: "20px" }}
                  >
                    {" "}
                    <Stack
                      spacing={2}
                      sx={{
                        width: "100%",
                      }}
                    >
                      <Pagination
                        // count={Math.ceil(products?.data1?.totalCounts / 9)}
                        count={Math.ceil(count / 9)}
                        page={page}
                        onChange={handleChangePagination}
                        color="primary"
                        sx={{
                          "& .MuiPaginationItem-root": {
                            color: "black",
                          },
                          "& .Mui-selected": {
                            color: "white",
                            backgroundColor: "var(--primaryColor)",
                          },
                        }}
                      />
                    </Stack>
                  </div>
                )}
              </div>
            </div>
            <div className="booklist_lower_descrip">
              <div className="booklist_tgt">
                <h1>{categoryWithSub?.data?.category?.metaTitle}</h1>
                <div
                  style={{ padding: "10px 0px 10px 0px" }}
                  dangerouslySetInnerHTML={{
                    __html: categoryWithSub?.data?.category?.metaDesc,
                  }}
                ></div>
              </div>
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <NewAccordian />
            </div>
          </Wrapper>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default NewArrival_Details;
