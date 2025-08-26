import React, { useEffect, useState } from "react";
import "./E_Book_Box.css";
import ebookImg from "../../assets/ebook.png";
import eyeBtn from "../../assets/eyebtn.png";
import { PiLightbulbFilamentBold } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineStar } from "react-icons/md";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { useRouter } from "next/navigation";

const E_Book_Box = ({ from, ebooks }) => {
  const route=useRouter()

  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ebooks) {
      setLoading(false);
    }
  }, [ebooks]);

  return (
    <>
      <div className="ebook_box_wrapper">
        <div className="ebook_box_container">
          <div className="e-book-box">
            {" "}
            <div className="ebook_box_upper">
              <img src={ebookImg} alt="ebookimg" />
              <img
                src={eyeBtn}
                alt="eyebtn"
                className="eye-btn"
              />
              {/* ) : (
                ""
              )} */}
            </div>
            <div className="ebook_box_mid">
              <h2>TITLE</h2>
              <div className="book-tags">
                <div>
                  {" "}
                  <p className="ebook-lang">
                    Eng
                  </p>
                  <p className="ebook-chap">
                    <RiBook2Line />2 Chapter
                  </p>
                </div>

                <div className="book-keys">
                  <p>
                    <PiLightbulbFilamentBold className="key-icon" />
                    <span>developer akky</span>
                  </p>
                  {/* );
                    })} */}
                </div>

                <div className="price-discount">
                  <div className="ebook-rating">
                    <div>
                      {" "}
                      4.5
                      <MdOutlineStar style={{ color: "#FCA120" }} /> |
                    </div>
                    <div>
                      <IoMdCheckmarkCircle style={{ color: "#00A566" }} />
                    </div>
                  </div>
                  <div className="price-dis-lower">
                    <p className="ebook-price">
                      ₹ 2000{" "}
                      <span
                        style={{
                          color: "var(--textGray)",
                          fontSize: "0.8rem",
                        }}
                      >
                        <del> ₹3500</del>
                      </span>
                    </p>
                    <p className="ebook-discount">
                      40% OFF
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p style={{ border: "1px solid #dfdfdf" }}></p>
            <div className="ebook_box_lower">
              <div className="ebook-btns">
                <button
                  className="explore_now"
                >
                  EXPLORE
                </button>
                <button
                  className="buy_now"
                >
                  BUY NOW
                </button>
              </div>
            </div>
            <div className="myebook-btn">
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default E_Book_Box;
