import React from "react";
import "./Footer.css";
import Wrapper from "../Wrapper/Wrapper";
import { FaXTwitter } from "react-icons/fa6";
import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import logo from "../../public/images/logo.jpg";
import playstore from "../../public/images/playstore.png";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer>
        <Wrapper>
          <div className="footer_down">
            <div className="descrip">
              <Image src={logo} alt="logo.png" />
              <p>
                Your one-stop destination for all your academic and study needs.
              </p>
            </div>
            <div className="call_us">
              <h3>Help & Support</h3>
              <p>+91 7428648174</p>
              <p>Available 24/7</p>
              <p>
                <a
                  href="mailto:care@sdpublication.com"
                  style={{ color: "black" }}
                >
                  care@sdpublication.com
                </a>
              </p>
            </div>

            <div className="company">
              <h3>Know Us</h3>
              <Link href="/about-us">
                <p>About Us</p>
              </Link>
              <Link href="mailto:info@sdempire.co.in">
                <p>Contact Us</p>
              </Link>
              <Link href="https://blog.sdcampus.com/jobs/">
                <p>Blog</p>
              </Link>
            </div>
            <div className="other_courses">
              <h3> Our Channels</h3>
              <Link
                href="https://www.youtube.com/@teachingexamssdcampus?utm_source=sdatorewebsite&utm_medium=share&utm_campaign=shareapp"
                target="_blank"
              >
                <p>SD Campus Official</p>
              </Link>
              <Link
                href="https://www.youtube.com/@sdsainikschool?utm_source=sdatorewebsite&utm_medium=share&utm_campaign=shareapp"
                target="_blank"
              >
                <p>Sainik School & JNV</p>
              </Link>
              <Link
                href="https://www.youtube.com/@sdstudyabroad?utm_source=sdatorewebsite&utm_medium=share&utm_campaign=shareapp"
                target="_blank"
              >
                <p>SD Study Abroad</p>
              </Link>
            </div>
            <div className="policies">
              <h3>Privacy & Policy</h3>
              <Link href="/terms-and-conditions">
                <p>Terms & Conditions</p>
              </Link>
              <Link href="/return-refund-policy">
                <p>Return & Refund Policy</p>
              </Link>

              <Link href="/privacy-policy">
                <p>Privacy Policy</p>
              </Link>
              <Link
                href="https://play.google.com/store/apps/details?id=com.sdcampus.app&pcampaignid=web_share"
                target="_blank"
              >
                <img
                  src={playstore.src}
                  alt="playstore"
                  width="100px"
                  style={{ cursor: "pointer" }}
                />
              </Link>

            </div>
          </div>
          <div className="upper_part">
            <div className="upper_left">
              <p>Follow Us</p>
              <div className="socials">
                <a
                  href="https://www.instagram.com/sdpublicationofficial/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsInstagram className="instagram" />
                </a>
                <a
                  href="https://www.youtube.com/@sdpublication"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsYoutube className="youtube" />
                </a>
                <a
                  href="https://www.linkedin.com/company/sd-campus/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin className="linkedin" />
                </a>
                <a
                  href="https://twitter.com/SdCampus?t=954CVu6lwAprPboG5ca6dw&s=09"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaXTwitter className="twitter" />
                </a>
                <a
                  href="https://www.facebook.com/sdstoreofficial"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaFacebookF className="facebook" />
                </a>
              </div>
            </div>
            <div className="upper_right">
              <p>INSTANT SUPPORT</p>

              <Link href="https://api.whatsapp.com/send/?phone=+917428648174&text&type=phone_number&app_absent=0">
                <FaWhatsappSquare className="whatsapp" />
              </Link>
            </div>
          </div>
          <div className="copyright" style={{}}>
            <hr style={{ background: "rgb(150, 3, 242)" }}></hr>
            <p style={{ textAlign: "center", paddingTop: "5px" }}>
              {" "}
              Copyright &copy; {new Date().getFullYear()} SD EMPIRE EDTECH
              PRIVATE LIMITED All rights reserved.{" "}
            </p>
          </div>
        </Wrapper>
      </footer>
    </>
  );
};

export default Footer;
