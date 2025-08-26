"use client"

import React, { useState } from "react";
import AccordionItem from "./AccordianItem";
import "./NewAccordian.css";

const faqs = [
  {
    id: "1",
    question: "What products do you offer in your student's dream store?",
    answer: `Our store provides many study-related products, including notebooks, pens, stationery, backpacks, laptop accessories, study aids, and more.`,
  },
  {
    id: "2",
    question: "How can I place an order? ",
    answer: `Ordering is easy! Simply browse our online catalogue, add the desired items to your cart, and proceed to checkout. Follow the prompts to complete your order.`,
  },
  {
    id: "3",
    question: "Do you offer discounts for students?      ",
    answer: `Yes, we understand the importance of budget-friendly options for students. Explore our student discounts section to enjoy special offers on select products.
    `,
  },
  {
    id: "4",
    question: "What payment methods do you accept?",
    answer: `We accept various payment methods, including credit/debit cards, PayPal, and other secure payment options. Choose the method that is most convenient for you during the checkout process.
    `,
  },
  {
    id: "5",
    question: "How can I track my order?  ",
    answer: `Once your order is shipped, you will receive a confirmation email with a tracking number. Use this number to track the status of your order on our website or the courier's tracking portal.`,
  },
  {
    id: "6",
    question: "What is your return policy?",
    answer: `We have a hassle-free return policy. If you are unsatisfied with your purchase, please refer to our "Returns and Exchanges" page for detailed information on initiating a return.`,
  },
  {
    id: "7",
    question: "Can I customise or personalise certain products?",
    answer: `Some of our products may be available for customisation. Check the product description or contact our customer support for customisation options.
    `,
  },
  {
    id: "8",
    question: "Are bulk orders available for schools or institutions?",
    answer: `Yes, we offer bulk ordering options for schools and institutions. Contact our sales team to discuss your requirements and get a customised quote.
    `,
  },
];

const NewAccordian = () => {
  const [active, setActive] = useState(null);

  const handleToggle = (index) => {
    if (active === index) {
      setActive(null);
    } else {
      setActive(index);
    }
  };

  return (
    <>
      <div style={{ marginBottom: "1rem" }}>
        <div className="row justify-content-center">
          <div className="col-md-8 mt-2">
            <div className="card">
              <div className="card-body">
                <h4 className="faq-title">Frequesntly Asked Questions</h4>
                {faqs.map((faq, index) => {
                  return (
                    <AccordionItem
                      key={index}
                      active={active}
                      handleToggle={handleToggle}
                      faq={faq}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewAccordian;
