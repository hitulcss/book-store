import React from "react";
import "./EmailPopup.css";
import emailIcon from "../../public/images/emailpopup.png";
import { IoMdClose } from "react-icons/io";
import Image from "next/image";
import { updatePopups } from "@/store/slices/auth-slice";
import { useDispatch } from "react-redux";

const EmailNotifiPopup = ({ setShowPopups }) => {

  const dispatch = useDispatch()
  return (
    <>
      <div className="emailnoti-wrapper" data-aos="fade-left" data-aos-offset="500"
        data-aos-duration="500">
        <div className="emailnoti-container">
          <div className="emailnoti-upper">
            <h1>Add Your E-mail</h1>
            <IoMdClose className="noti-close-icon" onClick={() => dispatch(updatePopups({ email: false, addEmail: false, name: false, pushNotification: false }))} />
          </div>
          <div className="emailnoti-lower">
            <img src={emailIcon.src} alt="icon" />
            <p>
              Help keep your account secure and you can reset your password if
              you ever need to. Only you will see your number.
            </p>
            <button className="addemail-btn" onClick={() => dispatch(updatePopups({ email: false, addEmail: true, name: false, pushNotification: false }))}>ADD E-MAIL</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmailNotifiPopup;
