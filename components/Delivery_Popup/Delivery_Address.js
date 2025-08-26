import React, { useEffect, useState } from "react";
import "./Delivery_Address.css";
import "../Review_Modal/ReviewModal.css";
import Modal from "@mui/material/Modal";
import { IoClose } from "react-icons/io5";
import axios from "axios";
import toast from "react-hot-toast";
import { pushToDataLayer } from "../../gtm/gtm";
import { getAddressData, postAddressData } from "@/api/cart_helper";

const Delivery_Address = ({
  setIsAddressCod,
  setAddressId,
  addressId,
  cart,
  amount,
}) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [isAdd, setIsAdd] = useState(false);
  const [isElementRemove, setElementRemove] = useState(true);
  const [addressDetails, setAddressDetails] = useState({ pinCode: "" });
  const [editedValues, setEditedValues] = useState();
  const [isEdit, setIsEdit] = useState();
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddressDetails((prev) => ({ ...prev, [name]: value }));

    if (name == "pinCode") {
      handlePincodeChecker(value);

      // getPinCodeDetails(value)
    }
  };

  const handleButtonClick = () => {
    setElementRemove(!isElementRemove);
  };

  const [pinCodeChecker, setPinCodeChecker] = useState("");

  const checkPincode = (res, value) => {
    if (value) {
      for (let i = 0; i <= res?.length; i++) {
        if (res[i]?.Pincode == parseInt(value)) {
          setPinCodeChecker("Found");
          if (res[i]) {
            setIsAddressCod(res[i]);
            getPinCodeDetails(value);
          }

          return;
        }

        setPinCodeChecker("Not Found");
      }
    } else {
      // getPinCodeDetails('')
      setPinCodeChecker("Enter Valid");
    }
  };

  useEffect(() => {
    if (pinCodeChecker !== "Found") getPinCodeDetails("0");
  }, [pinCodeChecker]);

  const handlePincodeChecker = async (value) => {
    try {
      const res = await import("@/components/book_details/pinCode.json");

      checkPincode(res, value);
    } catch (err) {
      console.log(err);
    }
  };

  const getPinCodeDetails = async (pinCode) => {
    const token = localStorage.getItem("token");
    const authToken = token;
    const config = {
      headers: {
        "content-type": "application/json",
        // Authorization: `Bearer ${authToken}`,/
      },
    };
    axios
      .get(`https://api.postalpincode.in/pincode/${pinCode}`, config)
      .then((res) => {
        // console.log(res?.data[0]?.PostOffice[0]?.District)
        setAddressDetails((prev) => ({
          ...prev,
          city: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.District
                : ""
              : ""
            : "",
        }));
        setAddressDetails((prev) => ({
          ...prev,
          state: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.State
                : ""
              : ""
            : "",
        }));
        setAddressDetails((prev) => ({
          ...prev,
          country: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Country
                : ""
              : ""
            : "",
        }));
        setAddressDetails((prev) => ({
          ...prev,
          streetAddress: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Name
                : ""
              : ""
            : "",
        }));
        // setPinCodeDetails(res?.data);
      })
      .catch((e) => console.log(e));
  };

  const getUpdatePinCodeDetails = async (pinCode) => {
    const token = localStorage.getItem("token");
    const authToken = token;
    const config = {
      headers: {
        "content-type": "application/json",
        // Authorization: `Bearer ${authToken}`,/
      },
    };
    axios
      .get(`https://api.postalpincode.in/pincode/${pinCode}`, config)
      .then((res) => {
        // console.log(res?.data[0]?.PostOffice[0]?.District)
        setEditedValues((prev) => ({
          ...prev,
          city: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.District
                : ""
              : ""
            : "",
        }));
        setEditedValues((prev) => ({
          ...prev,
          state: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.State
                : ""
              : ""
            : "",
        }));
        setEditedValues((prev) => ({
          ...prev,
          country: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Country
                : ""
              : ""
            : "",
        }));
        setEditedValues((prev) => ({
          ...prev,
          streetAddress: res?.data
            ? res?.data[0]
              ? res?.data[0]?.PostOffice
                ? res?.data[0]?.PostOffice[0]?.Name
                : ""
              : ""
            : "",
        }));
        // setPinCodeDetails(res?.data);
      })
      .catch((e) => console.log(e));
  };

  const [address, setAddress] = useState();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pinCodeChecker !== "Found") {
      toast.error("Delivery not available at this address..");
    } else {
      const res = await postAddressData(addressDetails);
      if (res.status) {
        getAllStoreAddress();
      }
      setTimeout(() => {
        setIsAdd(false);
      }, 500);
    }

    // getAllStoreAddress()
  };
  const getAllStoreAddress = async () => {
    const resAddress = await getAddressData();

    setAddress(resAddress);
  };
 
  useEffect(() => {
    getAllStoreAddress();
  }, []);
  // const [addressId, setAddressId] = useState()
  const handleDeleteAddress = (id) => {
    deleteStoreAddress(id);
  };
 
  const handleChangeEdit = (e) => {
    const { value, name } = e.target;
    if (name == "pinCode") {
      getUpdatePinCodeDetails(value);
    }
    setEditedValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await postAddressData({
      addressId: editedValues.id,
      ...editedValues,
    });
    if (res.status) {
      getAllStoreAddress();
    }
    setTimeout(() => {
      setIsAdd(false);
      setIsEdit(false);
    }, 500);
  };
  // console.log(editedValues)
  return (
    <>
      <div className="modal_wrapper">
        <button onClick={handleOpen} className="select_address_btn">
          {addressId == ""
            ? "+ Select Delivery Address"
            : "Change Delivery Address"}
        </button>
        <p className="shown_address">{addressId?.streetAddress}</p>

        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <div
            className="review_modal_box delivery_address_box"
            style={{ height: "90vh" }}
          >
            <div className="modal_header">
              <h2 id="modal-modal-title">
                {isEdit
                  ? "Update Delivery Address"
                  : isAdd || address?.data?.length == 0
                    ? "Add Delivery Address"
                    : "Select Delivery Address"}
              </h2>
              <button
                onClick={() => {
                  setIsEdit(false);
                  if (isAdd) setIsAdd(false);
                  else setIsAdd(true);
                }}
                className="add_address_btn"
              >
                {isAdd ? "Select From Existing" : "Add New Delivery Address"}
              </button>
              <IoClose className="close_icon" onClick={handleClose} />
            </div>

            <p style={{ border: "1px solid #e2e2e2" }}></p>
            {!isEdit &&
              (isAdd || address?.data?.length == 0 ? (
                <div className="delivery_address_down">
                  <form action="" method="">
                    <label htmlFor="name">
                      Full Name <span>*</span>
                    </label>
                    <br />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      onChange={handleChange}
                      required
                    />{" "}
                    <br />
                    <label htmlFor="email">
                      Email <span>*</span>
                    </label>
                    <br />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      // value="email@gmail.com"
                      onChange={handleChange}
                      required
                    />{" "}
                    <br />
                    <label htmlFor="phone">
                      Mobile Number <span>*</span>
                    </label>
                    <br />
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      required
                      onChange={handleChange}
                    />{" "}
                    <br />
                    <label htmlFor="pinCode">
                      Pincode <span>*</span>
                    </label>{" "}
                    <br />
                    <input
                      type="number"
                      id="pinCode"
                      name="pinCode"
                      onChange={handleChange}
                      required
                    />{" "}
                    <br />
                    <label htmlFor="streetAddress">
                      Street Address <span>*</span>
                    </label>{" "}
                    <br />
                    <input
                      id="streetAddress"
                      name="streetAddress"
                      onChange={handleChange}
                      value={addressDetails?.streetAddress}
                      required
                      className="address"
                    ></input>{" "}
                    <br />
                    <label htmlFor="city">
                      City <span>*</span>
                    </label>{" "}
                    <br />
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={addressDetails?.city}
                      onChange={handleChange}
                    />{" "}
                    <br />
                    <label htmlFor="country">Country</label> <br />
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={addressDetails?.country}
                      onChange={handleChange}
                      
                      required
                    />{" "}
                    <br />
                    <label htmlFor="state">
                      State <span>*</span>
                    </label>{" "}
                    <br />
                    <input
                      type="text"
                      id="state"
                      value={addressDetails?.state}
                      name="state"
                      onChange={handleChange}
                      required
                    />{" "}
                    <br /> <br />
                    <button onClick={handleSubmit}>
                      Save Delivery Address
                    </button>
                  </form>
                </div>
              ) : (
                <div className="choose_address">
                  {address?.data?.map((item, index) => {
                    return (
                      <div
                        className="listAddress"
                        key={index}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          margin: "10px",
                        }}
                        onClick={() => {
                          setAddressId(item);
                          handlePincodeChecker(item?.pinCode);
                          pushToDataLayer({
                            ecommerce: null,
                          });
                          pushToDataLayer({
                            event: "add_shipping_info",
                            ecommerce: {
                              currency: "INR",
                              value: parseInt(amount),
                              items: cart?.data?.map((item) => {
                                return {
                                  item_id: item.id,
                                  item_name: item.title,
                                  affiliation: item.category.title,
                                  discount:
                                    parseInt(item.regularPrice) -
                                    parseInt(item.salePrice),
                                  item_brand: "Book",
                                  price: parseInt(item.salePrice),
                                  quantity: 1,
                                };
                              }),
                            },
                          });
                        }}
                      >
                        <div className="inner_address">
                          <div className="inner_address_upper">
                            <input
                              type="radio"
                              checked={item?.id == addressId?.id}
                              onClick={() => {
                                // setAddressId(item);
                                handleClose();
                              }}
                            ></input>
                            <p
                              style={{ fontWeight: "600" }}
                              onClick={() => {
                                // setAddressId(item);
                                handleClose();
                              }}
                            >
                              {item?.name}
                            </p>
                            <button
                              className="address_edit"
                              onClick={() => {
                                setEditedValues(item);
                                setIsEdit(true);
                                setIsAdd(true);
                              }}
                            >
                              Edit
                            </button>
                          </div>
                          <div
                            className="inner_address_mid"
                            onClick={() => {
                              // setAddressId(item);
                              handleClose();
                            }}
                          >
                            <p style={{ fontWeight: "500" }}>
                              {item?.streetAddress}
                            </p>
                          </div>
                          <div
                            className="inner_address_lower"
                            onClick={() => {
                              // setAddressId(item);
                              handleClose();
                            }}
                          >
                            <p style={{ fontWeight: "600" }}>{item?.phone}</p>
                            {/* <button className="address_remove" onClick={() => { handleDeleteAddress(item?.id) }}>Remove</button> */}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            {isEdit && isAdd && (
              <div className="delivery_address_down">
                <form action="" method="">
                  <label htmlFor="name">
                    Full Name <span>*</span>
                  </label>
                  <br />
                  <input
                    type="text"
                    id="name"
                    value={editedValues?.name}
                    name="name"
                    onChange={handleChangeEdit}
                    required
                  />{" "}
                  <br />
                  <br />
                  <label htmlFor="email">
                    Email <span>*</span>
                  </label>
                  <br />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={editedValues?.email}
                    onChange={handleChangeEdit}
                    required
                  />{" "}
                  <br /> <br />
                  <label htmlFor="phone">
                    Mobile Number <span>*</span>
                  </label>
                  <br />
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={editedValues?.phone}
                    required
                    onChange={handleChangeEdit}
                  />{" "}
                  <br /> <br />
                  <label htmlFor="pinCode">
                    Pincode <span>*</span>
                  </label>{" "}
                  <br />
                  <input
                    type="number"
                    id="pinCode"
                    name="pinCode"
                    value={editedValues?.pinCode}
                    onChange={handleChangeEdit}
                    required
                  />{" "}
                  <br /> <br />
                  <label htmlFor="streetAddress">
                    Street Address <span>*</span>
                  </label>{" "}
                  <br />
                  <input
                    id="streetAddress"
                    name="streetAddress"
                    value={editedValues?.streetAddress}
                    onChange={handleChangeEdit}
                    required
                    className="address"
                  ></input>{" "}
                  <br /> <br />
                  <label htmlFor="city">
                    City <span>*</span>
                  </label>{" "}
                  <br />
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={editedValues?.city}
                    required
                    onChange={handleChangeEdit}
                  />{" "}
                  <br /> <br />
                  <label htmlFor="country">Country</label> <br />
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={editedValues?.country}
                    onChange={handleChangeEdit}
                    required
                  />{" "}
                  <br /> <br />
                  <label htmlFor="state">
                    State <span>*</span>
                  </label>{" "}
                  <br />
                  <input
                    type="text"
                    id="state"
                    name="state"
                    onChange={handleChangeEdit}
                    value={editedValues?.state}
                    required
                  />{" "}
                  <br /> <br />
                  <button onClick={handleUpdate}>
                    Update Delivery Address
                  </button>
                </form>
              </div>
            )}
          </div>
        </Modal>
      </div>
    </>
  );
};

export default Delivery_Address;
