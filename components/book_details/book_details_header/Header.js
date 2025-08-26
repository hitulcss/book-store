import React, { useEffect, useState } from "react";
import "./Header.css";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet";
import JSXSchema from "jsx-schema";
import Buttons from "./buttons/Buttons";
import Modal from "@mui/material/Modal";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { GoHomeFill } from "react-icons/go";
import { FaAngleUp } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { MdOutlineNotificationsActive } from "react-icons/md";
import { postCartData } from "@/api/cart_helper";
import { useRouter } from "next/navigation";
import { setDrawerOpen, updateNavBar } from "@/store/slices/auth-slice";
import { useDispatch } from "react-redux";

import previewpdf from '../../../public/images/previewpdf.png'

const Header = ({
  product,
  image,
  handleOpen,
  setTextCopied,
  quantity,
  categoryObj,
  subCategoryObj,
}) => {
  const dispatch = useDispatch();

  // console.log(image, "imageimageimage")
  const [mainImg, setFeaturedImages] = useState(image);

  useEffect(() => {
    setFeaturedImages(product?.images[0]);
  }, [product]);

  const [size, setSize] = useState(0);
  const [count, setCount] = useState(1);
  const handleImgScroll = (direction) => {
    if (direction == "down") {
      // size== negavtive
      if (count <= product?.images?.length - 3) {
        setCount(count + 1);
        setSize(size - 100);
      }
    } else if (direction == "up") {
      if (count > 1) {
        setCount(count - 1);
        setSize(size + 100);
      }
    }
  };

  const [currentImage, setCurrentImage] = useState(image);
  const [allImages, setAllmages] = useState();

  const [pinCode, setPinCode] = useState(null);
  const [pinCodeChecker, setPinCodeChecker] = useState("");

  const handleAddToCart = async () => {
    const id = product?.id;

    if (localStorage?.getItem("isLoggedIn")) {
      const data = await postCartData({ productId: id, productQty: quantity });
      dispatch(updateNavBar({ added: true, id: id }));
      if (data?.status) {
        toast.success(data?.msg);
      }
      const userInfo = JSON.parse(localStorage.getItem("userDetails"));
    } else {
      let preLoginCart = JSON.parse(localStorage?.getItem("preLoginCart"));
      let helper1 = [];
      if (preLoginCart) {
        helper1 = preLoginCart?.map((i) => ({ id: i, quantity: 1 }));
      }

      let helper = [...helper1, { id, quantity: 1 }];

      localStorage.setItem("preLoginCart", JSON.stringify(helper));
    }
  };
  const checkPincode = (res) => {
    if (pinCode && pinCode !== 0) {
      for (let i = 0; i <= res?.length; i++) {
        if (res[i]?.Pincode == parseInt(pinCode)) {
          setPinCodeChecker("Found");
          return;
        }
        setPinCodeChecker("Not Found");
      }
    } else {
      setPinCodeChecker("Enter Valid");
    }
  };

  const handlePincodeChecker = async () => {
    try {
      const res = await import("./pinCode.json");

      checkPincode(res);
    } catch (err) {
      console.log(err);
    }
    // .then((response) => response.json())
  };
  const route = useRouter();
  const handleplaceOrder = async () => {
    let id = product?.id;
    let ref = window.location.href;

    if (localStorage.getItem("isLoggedIn")) {
      await postCartData(
        { productId: id, productQty: quantity, ref },
        "add-to-cart"
      );
      route.push("/cart");
    } else {
      if (localStorage.getItem("preLoginCart")) {
        let helper = JSON?.parse(localStorage?.getItem("preLoginCart"));
        let helper1 = helper?.map((i) => ({ id: id, quantity: quantity }));
        let helper2 = [...helper1, { id, quantity: 1 }];
        localStorage.setItem("preLoginCart", JSON.stringify(helper2));
      } else {
        let helper = [{ id: id, quantity: quantity }];
        localStorage.setItem("preLoginCart", JSON.stringify(helper));
      }
      dispatch(setDrawerOpen(true));
      // route.push("/login");
    }
  };
  let helper = [];
  useEffect(() => {
    helper = product?.images?.map((item) => {
      return item;
    });
    helper?.push(product?.data?.featuredImage);

    setAllmages(helper);
  }, []);

  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;

      if (offset > 550) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const encoded = btoa(product?.category?.id);

  const [selectedImage, setSelectedImage] = useState(null);
  const [openModal, setOpenMoadal] = useState(false);

  const [laptopScreen, setLaptopScreen] = useState(true);
  const [windowValue, setVindowValue] = useState(null);

  useEffect(() => {
    setVindowValue(window.innerWidth);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setLaptopScreen(false);
      } else {
        setLaptopScreen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    setOpenMoadal(true);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
    setOpenMoadal(false);
  };
  // console.log(product)

  return (
    <>
      <div className="book_details">
        <p>
          <span
            style={{
              cursor: "pointer",
              color: "gray",
            }}
            onClick={() => route.push("/")}
          >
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
            style={{ cursor: "pointer" }}
            onClick={() => {
              // console.log(`pointer`)
              if (categoryObj?.id) {
                route.push(`/category/${categoryObj?.slug}`, {
                  state: { id: categoryObj?.id },
                });
              } else {
                route.push(`/category/${product?.category?.slug}`, {
                  state: { id: product?.category?.id },
                });
              }
            }}
          >
            {categoryObj?.id
              ? `${categoryObj?.title}`
              : `${product?.category?.title}`}
          </span>{" "}
          {subCategoryObj?.id && (
            <>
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
                // className="primary_color"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (categoryObj?.id) {
                    route.push(
                      `/category/${categoryObj?.slug}/${subCategoryObj?.slug}`,
                      {
                        state: { id: categoryObj?.id },
                      }
                    );
                  } else {
                    route.push(`/category/${product?.category?.slug}`, {
                      state: { id: product?.category?.id },
                    });
                  }
                }}
              >
                {" "}
                {subCategoryObj?.id
                  ? `${subCategoryObj?.title}`
                  : `${product?.category?.title}`}
              </span>
            </>
          )}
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
            className="primary_color"
            style={{ color: "var(--primaryColor)" }}
          >
            {" "}
            {product?.title.length > 20
              ? `${product?.title?.substring(0, 20)}...`
              : `${product?.title}`}
          </span>
        </p>
        <Helmet>
          <meta charSet="utf-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, user-scalable=no"
          />
          <link
            rel="canonical"
            // href={`${process.env.REACT_APP_URL}/product/${product?.category?.slug}/${product?.slug}`}
            href={`${process.env.REACT_APP_URL}/product/${product?.slug}`}
          />
          <link rel="manifest" href="/site.webmanifest" />
          <title>{product?.title}</title>
          <meta name="description" content={product?.title} />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={product?.title} />
          <meta property="og:description" content={product?.title} />
          <meta property="og:site_name" content="Student's Dream Store" />
          <meta property="og:url" content="https://store.sdcampus.com/" />
          <meta property="og:image" content={product?.featuredImage} />
          <meta property="og:image:width" content="800" />
          <meta property="og:image:height" content="600" />
          <meta property="og:image:alt" content={product?.title} />
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:site" content="@studentdream__store" />
          <meta name="twitter:creator" content="@StudentDreamStore" />
          <meta name="robots" content="index,follow" />
          <meta name="googlebot" content="index,follow" />
          <meta name="next-head-count" content="23" />
        </Helmet>
        <JSXSchema
          type={product?.category}
          name={product?.title}
          sku={product?.code?.toUpperCase()}
          description={product?.desc}
          offers={{
            type: "Offer",
            price: product?.salePrice,
            priceCurrency: "INR",
            availability: `${product?.inStock > 0 ? "In Stock" : "Out of Stock"
              }`,
          }}
          aggregateRating={{
            type: "AggregateRating",
            ratingValue: parseInt(
              product?.averageRating == "0.0" ? "5" : product?.averageRating
            ).toFixed(1),
            reviewCount: "11",
          }}
        />
        <div
          className="book_detail_container"

        // data-aos="fade-right"
        >
          <div className="book_details_upper_container">
            <div
              className="book_detail_leftside"
              style={{
                height:
                  windowValue > 768
                    ? product?.images?.length > 4
                      ? "28rem"
                      : "0rem"
                    : "",
              }}
            >
              {product?.images?.length > 4 && (
                <div
                  className="left_img_up_arrow_container"
                  onClick={() => handleImgScroll("up")}
                >
                  {" "}
                  <FaAngleUp className="up_arrow" />
                </div>
              )}
              <div className="left_img" id="left_img">
                {product?.images?.map((item, index) => (
                  <img
                    effect="blur"
                    style={{
                      transition: "all 0.2s",
                      translate: `0px ${size}px`,
                    }}
                    src={item}
                    alt={product?.featuredImage}
                    key={index}
                    onMouseEnter={() => setFeaturedImages(item)}
                  />
                ))}
              </div>
              {product?.images?.length > 4 && (
                <div
                  className="left_img_down_arrow_container"
                  onClick={() => handleImgScroll("down")}
                >
                  {" "}
                  <FaAngleDown className="down_arrow" />
                </div>
              )}
            </div>

            <div className="book_detail_midside">
              {/* <PdfModal /> */}

              {product?.preview !== '' && < img
                src={previewpdf?.src}
                alt="previewpdf"
                className="preview-pdf-icon"
                onClick={() => { route.push(`/pdf-preview?url=${product?.preview}`) }}
              />}

              <div
                className="main_img"
                onClick={() => handleImageClick(mainImg)}
              >
                <Zoom>
                  <LazyLoadImage src={mainImg} />
                </Zoom>
              </div>
            </div>
            {!laptopScreen && selectedImage !== null && (
              <Modal
                open={openModal}
                onClose={handleCloseModal}
                className="modalImg"
              >
                <div className="image-modal">
                  <IoMdCloseCircleOutline
                    onClick={handleCloseModal}
                    className="imageModalIcon"
                  />
                  <img
                    effect="blur"
                    src={selectedImage}
                    alt="Selected Image"
                    className="modal_img"
                  />
                </div>
              </Modal>
            )}
          </div>

          <div
            className={isFixed ? "isFixed" : "product_btns"}
            style={{ bottom: product?.inStock > 0 && 0, background: "white" }}
          >
            {product?.inStock > 0 ? (
              <Buttons
                product={product}
                isAddToCart={product?.isAddToCart}
                handleAddToCart={handleAddToCart}
                handleplaceOrder={handleplaceOrder}
              />
            ) : (
              <p
                className="out_of_stock"
                style={{ boxShadow: !product?.inStock > 0 && "none" }}
              >
                Notify Me <MdOutlineNotificationsActive />{" "}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
