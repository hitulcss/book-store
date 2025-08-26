import React, { useState } from "react";
import "../EmailPopup/EmailPopup.css";
import { IoMdClose } from "react-icons/io";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { updatePopups } from "@/store/slices/auth-slice";
import { postNameData } from "@/api/profile_helper";

const NamePopup = ({ setShowPopups }) => {
  const dispatch = useDispatch()
  const [name, setName] = useState({ name: "" });
  const handleChange = (e) => {
    const { value } = e.target;
    setName({ name: value });
  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      if (name?.name !== "") {
        postNameData({ name: name?.name });
      } else {
        toast.error("Name can't be empty.");
      }
    }
  };

  const handleSubmit = () => {
    if (name?.name !== "") {
      postNameData({ name: name?.name });
    } else {
      toast.error("Name can't be empty");
    }
  };
  return (
    <>
      <div
        className="addemail-popup-wrapper"
        data-aos="fade-left"
        data-aos-offset="500"
        data-aos-duration="500"
      >
        <div className="addemail-popup-container">
          <div className="addemail-popup-upper">
            <h1>Add Your Name</h1>
            <IoMdClose
              className="noti-close-icon"
              onClick={() =>
                dispatch(updatePopups({
                  email: false,
                  addEmail: false,
                  name: false,
                  pushNotification: false,
                }))
              }
            />
          </div>
          <div className="addemail-popup-lower">
            <input
              placeholder="Enter Your Name"
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
            <button className="addemail-btn" onClick={handleSubmit}>
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NamePopup;
