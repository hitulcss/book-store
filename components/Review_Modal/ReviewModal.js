import React, { useContext, useEffect, useState } from "react";
import "./ReviewModal.css";
import Modal from "@mui/material/Modal";
import Stars from "../Stars/Stars";
import { IoClose } from "react-icons/io5";
import { useParams } from "react-router-dom";
import Textarea from '@mui/joy/Textarea';

const ReviewModal = ({ productId }) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  // const { productId } = useParams()
  const [reviewData, setReviewData] = useState(0)
  // const decoded = atob(productId)
  // console.log('ProductId', productId)
  useEffect(() => {
    // getProductReviews(productId)
  }, [])
  const handlePostReview = () => {
    postStoreReviews(reviewData, productId)
    setReviewData("")
    handleClose()
    // getProductReviews(productId)
  }
  const userDetails = JSON.parse(localStorage.getItem('userDetails'))
  //console.log(productId)

  return (
    <>
      <div className="modal_wrapper">
        <button onClick={handleOpen} className="write_review_btn">
          Write A Review
        </button>

        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <div className="review_modal_box">
            <div className="modal_header">
              <h2 id="modal-modal-title">Write a Review</h2>
              <IoClose className="close_icon" onClick={handleClose} />
            </div>

            <p style={{ border: "1px solid #e2e2e2" }}></p>
            <div className="modal_down">
              <p>Rate this book</p>
              <Stars setReviewData={setReviewData} reviewData={reviewData} />

              <p id="modal-modal-description" sx={{ mt: 2 }}>
                Add detailed Review
              </p>
              <Textarea minRows={4} maxRows={4}  placeholder="Write your review here" onChange={(e) => { setReviewData((prev) => ({ ...prev, description: e.target.value, title: 'Review', userId: userDetails?.userID })) }} />
              {/* <input placeholder="Write your review here..." onChange={(e) => { setReviewData((prev) => ({ ...prev, description: e.target.value, title: 'Review', userId: userDetails?.userID })) }} /> */}
              <button className="submit_review_btn" onClick={handlePostReview}>Submit</button>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
};

export default ReviewModal;
