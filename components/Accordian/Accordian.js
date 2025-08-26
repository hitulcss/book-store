import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./Accordian.css";

const Accordian = () => {
  const ques_and_ans = [
    {
      question: "What products do you offer in your student's dream store?",
      answer: `Our store provides many study-related products, including notebooks, pens, stationery, backpacks, laptop accessories, study aids, and more.`,
    },
    {
      question: "How can I place an order? ",
      answer: `Ordering is easy! Simply browse our online catalogue, add the desired items to your cart, and proceed to checkout. Follow the prompts to complete your order.`,
    },
    {
      question: "Do you offer discounts for students?      ",
      answer: `Yes, we understand the importance of budget-friendly options for students. Explore our student discounts section to enjoy special offers on select products.
      `,
    },
    {
      question: "What payment methods do you accept?",
      answer: `We accept various payment methods, including credit/debit cards, PayPal, and other secure payment options. Choose the method that is most convenient for you during the checkout process.
      `,
    },
    {
      question: "How can I track my order?  ",
      answer: `Once your order is shipped, you will receive a confirmation email with a tracking number. Use this number to track the status of your order on our website or the courier's tracking portal.`,
    },
    {
      question: "What is your return policy?",
      answer: `We have a hassle-free return policy. If you are unsatisfied with your purchase, please refer to our "Returns and Exchanges" page for detailed information on initiating a return.`,
    },
    {
      question: "Can I customise or personalise certain products?",
      answer: `Some of our products may be available for customisation. Check the product description or contact our customer support for customisation options.
      `,
    },
    {
      question: "Are bulk orders available for schools or institutions?",
      answer: `Yes, we offer bulk ordering options for schools and institutions. Contact our sales team to discuss your requirements and get a customised quote.
      `,
    },
  ];

  return (
    <>
      {ques_and_ans.map((items, index) => (
        <Accordion key={index}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            style={{ height: "60px" }}
          >
            <h3 style={{ fontWeight: "600" }} className="accordian_ques">
              {items.question}
            </h3>
          </AccordionSummary>
          <AccordionDetails>
            <p style={{ fontWeight: "500" }} className="accordian_ans">
              {items.answer}
            </p>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  );
};

export default Accordian;
