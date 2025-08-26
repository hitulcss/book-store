import React from "react";
import "./Whatsapp.css";
import wpIcon from "../../public/images/wp.png";
import Image from "next/image";
import Link from "next/link";

const Whatsapp = () => {
  return (
    <>
      <div className="floating-icon">
        <Link href="https://api.whatsapp.com/send/?phone=+917428648174&text=Hi&type=phone_number&app_absent=0">
          {" "}
          <Image src={wpIcon} alt="wpicon" />
        </Link>
      </div>
    </>
  );
};

export default Whatsapp;
