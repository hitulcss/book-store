import React, { useEffect, useState } from "react";
import { Divider, Drawer } from "@mui/material";
import "../Cart.css";
import location from "../../../public/images/location.png";
import { LuPlus } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { TiArrowLeft } from "react-icons/ti";
import { getAddressData, postAddressData } from "@/api/cart_helper";
import axios from "axios";
import { pushToDataLayer } from "@/gtm/gtm";
import toast from "react-hot-toast";
const AddressSidebar = ({ open, setOpen, setIsAddressCod,
  setAddressId,
  addressId,
  cart,
  amount, setSelectedAddress, selectedAddress,
  addDeliveryAddress, setAddDeliveryAdderss }) => {

  const anchor = "right"; // Specify the anchor you want
  const toggleDrawer = (open) => () => {
    setOpen(open);
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const [address, setAddress] = useState();
  const getAllStoreAddress = async () => {
    const resAddress = await getAddressData();

    setAddress(resAddress);
  };

  useEffect(() => {
    getAllStoreAddress();
  }, []);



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


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pinCodeChecker !== "Found") {
      toast.error("Delivery not available at this address..");
    } else {
      const res = await postAddressData(addressDetails);
      if (res.status) {
        getAllStoreAddress();
        setAddDeliveryAdderss(false)
      }
      setTimeout(() => {
        setIsAdd(false);
      }, 500);
    }

    // getAllStoreAddress()
  };


  useEffect(() => {
    getAllStoreAddress();
  }, []);
  // const [addressId, setAddressId] = useState()
  const handleDeleteAddress = (id) => {
    deleteStoreAddress(id);
  };
  // console.log(address)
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
      toast.success('Address Updated')
      getAllStoreAddress();
    }
    setTimeout(() => {
      setIsAdd(false);
      setIsEdit(false);
    }, 500);
  };



  const [lastStep, setLastStep] = useState(1)


  const list = (anchor) => (
    <div className="address-sidebar">
      <div className="add-upper" onClick={() => {
        setIsAdd(false)
        setIsEdit(false)
        setAddDeliveryAdderss(false)
        if (!addDeliveryAddress && !isEdit) setOpen(false)
      }
      }>
        <TiArrowLeft className="add-left-icon" />
        {!addDeliveryAddress && <h1 >Select Delivery Address</h1>}
        {addDeliveryAddress && <h1>Add Delivery Address</h1>}
        {isEdit && addDeliveryAddress && <h1 >Edit Delivery Address</h1>}
      </div>

      <Divider />

      {
        !isEdit && !addDeliveryAddress && address?.data?.length == 0 && <div className="address-sidebar-inner">
          <div onClick={() => {
            setAddDeliveryAdderss(true)
            setIsEdit(false)
          }}>
            {" "}
            <img src={location.src} alt="" />
            <div>
              {" "}
              <LuPlus className="add-icon" /> Add Delivery Address
            </div>
          </div>
        </div>
      }

      {
        !isEdit && addDeliveryAddress && <div className="delivery_address_down">
          <div className="add-address" onClick={() => setAddDeliveryAdderss(false)}>
            {" "}
            <LuPlus className="add-icon" />Select From Existing
          </div>
          <form action="" method="">
            <label htmlFor="name">
              Full Name <span>*</span>
            </label>
            <br />
            <input type="text" id="name" name="name" required onChange={handleChange} /> <br />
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
            <input type="text" id="phone" name="phone" required onChange={handleChange} /> <br />
            <label htmlFor="pinCode">
              Pincode <span>*</span>
            </label>{" "}
            <br />
            <input type="number" id="pinCode" name="pinCode" required onChange={handleChange} /> <br />
            <label htmlFor="streetAddress">
              Street Address <span>*</span>
            </label>{" "}
            <br />
            <input
              id="streetAddress"
              name="streetAddress"
              // value={addressDetails?.streetAddress}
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
            // value={addressDetails?.city}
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
            <button onClick={handleSubmit}>Save Delivery Address</button>
          </form>
        </div>
      }

      {
        isEdit && !addDeliveryAddress && (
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
        )
      }

      {
        !isEdit && !addDeliveryAddress && address?.data?.length > 0 && <div className="step-2">
          <div className="add-address" onClick={() => setAddDeliveryAdderss(true)}>
            {" "}
            <LuPlus className="add-icon" /> Add Delivery Address
          </div>
          {address?.data?.map((item, index) => {
            return (
              <div className="main-add" key={index}>
                <div className="main-add-upper" onClick={() => {
                  setSelectedAddress(item)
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

                }}>
                  <label>
                    <input type="radio" name="singleOption" checked={item?.id == selectedAddress?.id} />
                    <span>{item?.name}</span>
                  </label>
                  <p onClick={(e) => {
                    e.stopPropagation()
                    setEditedValues(item)
                    setIsEdit(true);
                    setIsAdd(true)
                  }}>Edit</p>
                </div>

                <Divider />
                <div className="addresss">
                  {" "}
                  <p>
                    {`${item?.streetAddress}, ${item?.city}, ${item?.state}, ${item?.country} `}
                    {`${item?.pinCode} `}
                  </p>
                  <h3>+91 - {item?.phone}</h3>
                </div>
                <div style={{ padding: "1rem" }}>
                  {" "}
                  <button className="select-address" onClick={() => {
                    setSelectedAddress(item)
                    setOpen(false)
                    toast.success("Address Updated")
                  }
                  }>Deliver to this Address</button>
                </div>
              </div>
            )
          })}

        </div>
      }
    </div >
  );

  return (
    <div>
      {/* <button onClick={toggleDrawer(true)} className="select-address">
        Select Delivery Address
      </button> */}
      <Drawer anchor={anchor} open={open} onClose={toggleDrawer(false)}>
        {list(anchor)}
      </Drawer>
    </div>
  );
};

export default AddressSidebar;
