"use client";
import React, { useEffect, useState } from "react";
import "./BookList2.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import Books from "../../components/books/Books";
import { MdArrowDropDown } from "react-icons/md";
import { MdTune } from "react-icons/md";
import { LuMinus, LuPlus } from "react-icons/lu";
import { GoHomeFill } from "react-icons/go";
import NotFound from "../../components/Not_Found/NotFound";
import NewAccordian from "../../components/Accordian/NewAccordian";
import { useRouter } from "next/navigation";
import ProductPagination from "../ProductPagination/ProductPagination";
import { pushToDataLayer } from "../../gtm/gtm.ts";

const BookList2 = ({
  categoryWithSub,
  products,
  subCategorySlug,
  slug,
  pageValue,
  totalCount,
}) => {
  const route = useRouter();
  const [productsValue, setProductValue] = useState(products);

  useEffect(() => {
    setProductValue(products);
  }, [products]);

  const [isOpen, setIsOpen] = useState(false);

  const [windowValue, setVindowValue] = useState(null);

  useEffect(() => {
    setVindowValue(window.innerWidth);
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    pushToDataLayer({
      ecommerce: null,
    });
    pushToDataLayer({
      event: "view_item_list",
      ecommerce: {
        item_list_id: "",
        item_list_name: "",
        items: products?.data?.map((item) => {
          return {
            item_id: item.id,
            item_name: item.title,
            affiliation: item.category.title,
            coupon: "",
            discount: 0,
            index: 0,
            item_category: item.categories[0] ? item.categories[0]?.title : "",
            item_category2: item.categories[1] ? item.categories[1]?.title : "",
            item_category3: item.categories[2] ? item.categories[2]?.title : "",
            item_category4: item.categories[3] ? item.categories[3]?.title : "",
            item_category5: item.categories[4] ? item.categories[4]?.title : "",
            item_brand: "Book",

            price: parseInt(item.salePrice),
            quantity: 1,
          };
        }),
      },
    });
  }, []);

  useEffect(() => {
    if (subCategorySlug) {
      const scroll = () => {
        const filter = document.getElementById("filter");
      };
      scroll();
      let from = null;
      // let discount = null
      if (location?.state?.from == "NEW ARRIVAL") {
        from = location?.state?.from;
      }
    } else if (!subCategorySlug && slug) {
      let from = null;
      if (location?.state?.from == "NEW ARRIVAL") {
        from = location?.state?.from;
      }
    }
  }, []);

  const [show, setShow] = useState({
    subCategory: true,
    tags: true,
    price: true,
    language: true,
  });

  const style1 = {
    width: "100%",
    marginTop: "2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    padding: "10px 0px",
  };

  const [filter, setFilter] = useState({
    price: {
      price_min: 0,
      price_max: 99999,
    },
    language: "",
    tags: "All",
    subCategorySlug: "category65",
  });

  let filteredProducts = productsValue?.filter((i) => {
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

  const [count, setCount] = useState(totalCount.data1?.totalCounts);
  useEffect(() => {
    if (
      filter.language == "" &&
      filter.tags == "All" &&
      filter.price.price_min === 0 &&
      filter.price.price_max === 99999
    ) {
      setCount(totalCount.data1.totalCounts);
    } else {
      setCount(filteredProducts?.length);
    }
  }, [filter, productsValue]);

  const tagsArray = [
    { name: "New Arrival", key: "NEW ARRIVAL" },
    { name: "Top Trending", key: "TOP TRENDING" },
    { name: "Best Seller", key: "BEST SELLER" },
    { name: "Price Drop", key: "PRICE DROP" },
  ];

  const handleReset = () => {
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
    route.push(`/category/${slug}`);
  };

  return (
    <>
      <div className="booklist2_wrapper">
        <div className="booklist2_container" id="filter">
          <Wrapper>
            <div className="path_title">
              <span>
                {" "}
                <span onClick={() => route.push("/")}>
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
                  onClick={() => route.push(`/category/${slug}`)}
                  style={{
                    color: subCategorySlug ? "" : "var(--primaryColor)",
                  }}
                >
                  {" "}
                  {categoryWithSub?.category?.title}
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
                    style={{ color: "var(--primaryColor)" }}
                    onClick={() =>
                      route.push(`/category/${slug}/${subCategorySlug}`)
                    }
                  >
                    {
                      categoryWithSub?.subCategories?.filter(
                        (i) => i?.slug == subCategorySlug
                      )[0]?.title
                    }
                  </span>
                )}
              </span>

              <>
                {" "}
                <button
                  onClick={toggleDropdown}
                  style={{ zIndex: "99" }}
                  className="phone_filter-phone"
                >
                  <MdTune className="filter_btn_icon" />
                  Filters <MdArrowDropDown className="filter_btn_icon" />
                </button>
              </>
            </div>

            <div className="phone_filter">
              {isOpen && (
                <div className="booklist_filter_box">
                  <h3>Filters</h3>
                  <div
                    onClick={() => {
                      if (categoryWithSub?.subCategories?.length > 0)
                        setShow((prev) => ({
                          ...prev,
                          subCategory: !show?.subCategory,
                        }));
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <p className="cat_title">
                      {categoryWithSub?.category?.title}
                    </p>
                    {categoryWithSub?.subCategories?.length > 0 &&
                      (show?.subCategory ? <LuMinus /> : <LuPlus />)}
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  {show?.subCategory &&
                    (categoryWithSub?.subCategories?.length > 0
                      ? categoryWithSub?.subCategories?.map((item, index) => {
                          return (
                            <>
                              <div
                                key={index}
                                onClick={(e) => {
                                  e.preventDefault();
                                  route.push(`/category/${slug}/${item?.slug}`);
                                }}
                              >
                                <label for={`subcategory-${index}`}>
                                  {item?.title}asd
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
                        })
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
                <div className="booklist_filer big-screen">
                  <div className="booklist_filter_box">
                    <h3>Filters</h3>
                    <div
                      onClick={() => {
                        if (categoryWithSub?.subCategories?.length > 0)
                          setShow((prev) => ({
                            ...prev,
                            subCategory: !show?.subCategory,
                          }));
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      <p className="cat_title">
                        {categoryWithSub?.category?.title}
                      </p>
                      {categoryWithSub?.subCategories?.length > 0 &&
                        (show?.subCategory ? <LuMinus /> : <LuPlus />)}
                    </div>

                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                    {show?.subCategory &&
                      (categoryWithSub?.subCategories?.length > 0
                        ? categoryWithSub?.subCategories?.map((item, index) => {
                            return (
                              <>
                                <div
                                  key={index}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    route.push(
                                      `/category/${slug}/${item?.slug}`
                                    );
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
                          })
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
                </div>
              </div>
              <div className="booklist2_lower_right">
                {/* <div>BOOOK BOX
                </div>
                
                 */}
                {filteredProducts?.length > 0 ? (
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
                    className="booklist-books"
                  />
                ) : (
                  <NotFound title={"Books"} />
                )}{" "}
                {count > 9 && (
                  <div
                    className="store_pagination"
                    style={{ marginBottom: "20px" }}
                  >
                    <ProductPagination
                      count={Math.ceil(count / 9)}
                      pageValue={pageValue}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="booklist_lower_descrip">
              <div className="booklist_tgt">
                <h1>{categoryWithSub?.category?.metaTitle}</h1>
                <div
                  style={{ padding: "10px 0px 10px 0px" }}
                  dangerouslySetInnerHTML={{
                    __html: categoryWithSub?.category?.metaDesc,
                  }}
                ></div>
              </div>
            </div>

            <div style={{ marginBottom: "2rem" }}>
              {/* <Faq /> */}
              <NewAccordian />
            </div>
          </Wrapper>
        </div>
      </div>
    </>
  );
};

export default BookList2;
