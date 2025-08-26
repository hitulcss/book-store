import React from "react";
import Wrapper from "../../Wrapper/Wrapper";
import "./R_R_Policy.css";

const R_R_Policy = () => {
  return (
    <div className="refund_return_policy">
      <Wrapper>
        <div className="shipping_policy">
          <Wrapper>
            <div className="shipping_container">
              <h1>Return and Refund Policy</h1>
              <p>Last updated on February 07, 2025</p><br />
              <p>Please carefully review our Shipping & Delivery policy, it applies to all orders you place with us.</p>
              <br />
              <h2>Order Tracking</h2>
              <p>Refer to the table below for tracking and delivery partner information:</p>
              <table>
                <tr>
                  <th>Delivery Partner</th>
                  <td>Delhivery (+91 8069856101)</td>
                </tr>
                <tr>
                  <th>Order Tracking</th>
                  <td><a href="https://www.delhivery.com/" target="_blank">https://www.delhivery.com/</a></td>
                </tr>
                <tr>
                  <th>Standard Delivery Time</th>
                  <td>4-5 Business Days</td>
                </tr>
              </table>
              <br />
              <h2>Delivery Charges</h2>
              <p>All prepaid orders are eligible for free delivery. For COD orders, refer to the table below:</p>
              <table>
                <tr>
                  <th>Order</th>
                  <th>Charges</th>
                </tr>
                <tr>
                  <td>Prepaid Order</td>
                  <td>FREE</td>
                </tr>
              </table>
              <br />
              <h3>Delivery Charges on COD</h3>
              <table>
                <tr>
                  <th>Order Value</th>
                  <th>Charges</th>
                </tr>
                <tr>
                  <td>1 - 499</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>500 and above</td>
                  <td>60</td>
                </tr>
              </table>
              <br />
              <h2>Return and Refund Policy</h2>
              <p>We follow a simple return and refund policy. Ensure that the product is in its original packing. Reasons for return include damaged or wrong product received.</p>
              <p>If you have received a damaged book or a different product than ordered, we apologize for the inconvenience. Place a return request by visiting the portal. The return window for all wrong orders is 2 days after receiving the product.</p>
              <p>Once the product reaches the warehouse, the refund will be initiated. You will be notified once we receive the product, and the refund will be processed to the original payment method. You will receive a full refund.</p>
              <p><strong>Note:</strong> Return requests placed within 2 days of receiving the product will only be accepted for refunds.</p>

              <h2>Order Cancellation Policy</h2>
              <p>If you want to cancel your order, you can do so and the refund will be processed.</p>
              <p><strong>Note:</strong> Orders can be cancelled only during the processing stage. Post-order confirmation cancellation is not possible.</p>

              <h2>Contact Us</h2>
              <p>Thank you for shopping with us! We strive to enhance your shopping experience. If you have any grievances, feel free to reach out to us for further assistance:</p>
              <div class="contact">
                <p><strong>Email:</strong> <a href="mailto:care@sdpublication.com">care@sdpublication.com</a></p>
                <p><strong>Call us:</strong> +91 7428648174</p>
                <p>Support staff at SD Publication is always there for you and happy to assist you better.</p>
              </div>
            </div>
          </Wrapper>
        </div>
      </Wrapper>
    </div>
  );
};

export default R_R_Policy;
