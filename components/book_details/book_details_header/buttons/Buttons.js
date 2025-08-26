import React, { useState, useEffect } from "react";
import "./Buttons.css";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { Route } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { setDrawerOpen } from "@/store/slices/auth-slice";
import { useDispatch } from "react-redux";

const Buttons = ({
  handleAddToCart,
  handleplaceOrder,
  isAddToCart,
  product,
}) => {
  const dispatch = useDispatch()
  const route = useRouter()
  const [isFixed, setIsFixed] = useState(false);
  const [buttonText, setButtonText] = useState("Add To Cart");
  const [clicked, setClicked] = useState(false);
  const [disable, setDisable] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const threshold = 550;

      setIsFixed(scrollPosition > threshold);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => { }, [isAddToCart]);

  return (
    <>
      <div className={`book_details_button ${isFixed ? "buttonFixed" : ""}`}>
        <button
          id="go-to-bag"
          className={`addtocart ${isAddToCart || clicked ? "go-to-bag" : ""}`}
          disabled={product?.inStock == 0}
          onClick={() => {
            if (isAddToCart || disable) {
              var element = document.getElementById("go-to-bag");
              var innerText = element.innerText;
              if (innerText == "Go To Bag") {
                if (localStorage?.getItem("isLoggedIn")) {
                  route.push("/cart");
                } else {
                  dispatch(setDrawerOpen(true));
                }
              }
            } else {
              setClicked(true);
              setButtonText("Go To Bag");
              handleAddToCart();
              setDisable(true);
            }
          }}
        >
          <HiOutlineShoppingBag size={18} />
          {clicked ? buttonText : isAddToCart ? "Go To Bag" : "Add To Cart"}
        </button>
        <button
          className="buynow"
          onClick={handleplaceOrder}
          style={{
            background: product?.inStock == 0 && "lightgray",
            border: product?.inStock == 0 && "none",
          }}
          disabled={product?.inStock == 0}
        >
          Buy Now
        </button>
      </div>
    </>
  );
};

export default Buttons;
