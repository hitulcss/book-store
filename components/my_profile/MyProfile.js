"use client";

import React, { useEffect, useState } from "react";
import "./MyProfile.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdAutoStories } from "react-icons/md";
import { MdLogout } from "react-icons/md";
import { HiChevronRight } from "react-icons/hi2";
import { Box, Modal } from "@mui/material";
import toast from "react-hot-toast";
import UpdateUserProfile from "./UpdateUserProfile/UpdateUserProfile";
import { GoHomeFill } from "react-icons/go";
import { useRouter } from "next/navigation";
import { getProfileData } from "@/api/profile_helper";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { updateProfile } from "@/store/slices/auth-slice";

const style = {
  position: "absolute",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  height: "60vh",
  bgcolor: "white",
  // border: '3px solid lightgray',
  boxShadow: 24,
  borderRadius: "20px",
  p: 4,
};
const MyProfile = () => {
  const route = useRouter();
  const dispatch = useDispatch();
  const [myProfileData, setProfileData] = useState([]);
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const myProfile = async () => {
    const res = await getProfileData();
    setProfileData(res.data);
    if (res.status) {
      localStorage.setItem("useretails", JSON.stringify(res?.data));
      dispatch(updateProfile(res?.data));
    }
  };

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn) {
      myProfile();
    } else {
      route.push("/login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    localStorage.removeItem("userDetails");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("token");
    // window.location.reload();
    toast.success("Logged Out");
    setTimeout(() => {
      route.push("/");
    }, 1500);
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          {/* <Typography sx={{ textAlign: 'center', fontSize: '20px', fontWeight: '500' }}>
            Update Your Name
          </Typography> */}
          <UpdateUserProfile
            userData={myProfileData}
            handleClose={handleClose}
            myProfile={myProfile}
          />
        </Box>
      </Modal>
      <div className="my_profile_wrapper">
        <Wrapper>
          <p className="my-profile-route">
            <span style={{ cursor: "pointer" }} onClick={() => route.push("/")}>
              {" "}
              <GoHomeFill />
            </span>{" "}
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
            <span style={{ color: "var(--primaryColor)" }}>My Profile</span>
          </p>
          <div className="my_profile_container">
            <div className="profile_upper">
              <div className="profile_upload">
                <img
                  src={myProfileData?.profilePhoto}
                  alt="profile"
                  className="profile_upload_icon"
                />
                {/* <Image src={cameraIcon} alt="camera" className="camera_icon" /> */}
              </div>

              <h3>{myProfileData?.FullName}</h3>
              <p
                style={{
                  fontWeight: "500",
                  color: "var(--primaryColor)",
                }}
              >
                {myProfileData?.enrollId}
              </p>
            </div>
            <div className="profile_lower">
              <div className="lower_profile_box" onClick={() => handleOpen()}>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <div className="lower_profile_left">
                    <FaRegCircleUser className="profile_icon" />
                  </div>
                  <div className="lower_profile_mid">
                    <p>Personal Information</p>
                    <p className="lower_descrip">
                      Edit Phone, Email, Profile Name,Address
                    </p>
                  </div>
                </div>

                <div className="lower_profile_right">
                  <HiChevronRight className="profile_icon" />
                </div>
              </div>
              <div
                className="lower_profile_box"
                onClick={() => route.push(`/orders`)}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  {" "}
                  <div className="lower_profile_left">
                    <MdAutoStories className="profile_icon" />
                  </div>
                  <Link href="/orders">
                    <div className="lower_profile_mid">
                      <p>My Orders</p>
                      <p className="lower_descrip">See your Ordered books</p>
                    </div>
                  </Link>
                </div>{" "}
                <div className="lower_profile_right">
                  <HiChevronRight className="profile_icon" />
                </div>
              </div>
              <div className="lower_profile_box" onClick={handleLogout}>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <div className="lower_profile_left">
                    <MdLogout className="profile_icon" />
                  </div>
                  <div className="lower_profile_mid">
                    <p>Logout</p>
                  </div>{" "}
                </div>
                <div></div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default MyProfile;
