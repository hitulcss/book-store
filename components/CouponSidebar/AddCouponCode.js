import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CloseIcon from "@mui/icons-material/Close";
import "./AddCouponCode.css";

export default function AddCouponCode({
  couponCode,
  handleCouponInput,
  handleVerifyCouponCode,
  setCouponCode,
  amount,
  cartTotalValue ,
  deliveryCharges
}) {
  const [state, setState] = React.useState({
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    // console.log("18" , anchor , event.type , event.key , open)
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    // console.log('hello');
    setState({ ...state, [anchor]: open });
  };

  const couponList = [
    { code: "OFFER5", minValue: 201, maxValue: 400, off: 5 },
    { code: "OFFER10", minValue: 401, maxValue: 700, off: 10 },
    { code: "OFFER15", minValue: 701, maxValue: 999999, off: 15 },
  ];
  let newAmount =  parseFloat(cartTotalValue);
  // console.log( newAmount , cartTotalValue , deliveryCharges);

  let filterList =
  newAmount > 700
      ? couponList
      : newAmount <= 700 && newAmount > 400
        ? couponList?.slice(0, 2)
        : newAmount <= 400 && newAmount > 200
          ? couponList?.slice(0, 1)
          : couponList?.slice(0, 0);
  // let filterList =
  //   amount > 700
  //     ? couponList
  //     : amount < 700 && amount > 400
  //       ? couponList?.slice(0, 2)
  //       : amount < 400 && amount > 200
  //         ? couponList?.slice(0, 1)
  //         : couponList?.slice(0, 0);

  const handleApplyCode = (index) => {
    let code = document.getElementById(`coupon-code-${index}`);

    setCouponCode(code.innerText.toUpperCase());
    // handleVerifyCouponCode();
    // toggleDrawer("right", false)
  };
  React.useEffect(() => {
    if (couponCode) {
      handleVerifyCouponCode();
      setState({ right: false });


    }
    // handleVerifyCouponCode();
  }, [couponCode])

  const list = (anchor) => (
    <Box
      sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 300 }}
      role="presentation"
    >
      <div className="coupon-code-container">
        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 10px",
          }}
        >
          {" "}
          <h1 style={{ fontSize: "20px" }}>Apply Coupon </h1>
          <CloseIcon id="close-icon" onClick={toggleDrawer(anchor, false)} />
        </p>
        <p style={{ border: "1px solid #dfdfdf" }}></p>

        <div className="coupon-code-lower">
          <div style={{ padding: "10px 1rem" }}>
            {" "}
            <div className="coupon_applied drawer-coupon">
              <input
                type="text"
                className="coupon_input"
                placeholder="Enter Coupon Code"
                onChange={handleCouponInput}
                value={couponCode}
              />
              <span
                className="coupon_input_select_button primary_color"
                onClick={() => {
                  setState({ ...state, right: false });
                  handleVerifyCouponCode();
                }}
              >
                Apply
              </span>
              <span className="coupon_input_select_button primary_color cross_coupon"></span>
            </div>{" "}
          </div>

          <h2 style={{ paddingLeft: "10px" }}>Available Coupons</h2>

          {filterList?.map((item, index) => {
            return (
              <div style={{ padding: "15px" }} key={index}>
                {" "}
                <div className="avail-coupon-box">
                  <div className="avail-coupon-box-upper">
                    <p
                      className="drawer-coupon-code"
                      id={`coupon-code-${index}`}
                    >
                      {item?.code}
                    </p>
                    <button
                      onClick={() => {
                        handleApplyCode(index);
                        // handleVerifyCouponCode();
                      }}
                    >
                      Apply
                    </button>
                  </div>
                  <p style={{ border: "1px dashed #dfdfdf" }}></p>
                  <div className="avail-coupon-box-lower">
                    <p>
                      Orders above Rs. {item?.minValue} (only on Product
                      purchase).
                    </p>
                    <p style={{ color: "var(--primaryColor)" }}>
                      Get {item?.off} % off (on cart value of {item?.minValue} &
                      Above)
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Box>
  );

  return (
    <div>
      {["right"].map((anchor) => (
        <React.Fragment key={anchor}>
          <button
            onClick={toggleDrawer(anchor, true)}
            className="apply-coupon-code"
          >
            Available {filterList?.length} Coupon
          </button>
          <Drawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
