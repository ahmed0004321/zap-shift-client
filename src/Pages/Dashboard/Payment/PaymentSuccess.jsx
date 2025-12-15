import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const PaymentSuccess = ({ onGoDashboard }) => {
  const [paymentInfo, setPaymentInfo] = useState({})
  const axiosSecure = useAxiosSecure();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id')
  console.log(sessionId);

  useEffect(() => {
    if(sessionId){
       axiosSecure.patch(`/payment-success?session_id=${sessionId}`)
      .then(res => {
        console.log(res.data);
        setPaymentInfo({
          transactionId: res.data.transactionId,
          trackingId: res.data.trackingId,

        })
      })
      .catch(err => {
        console.log(err);
      })
    }
  },[axiosSecure, searchParams])



  const container = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
    textAlign: "center",
    padding: "20px",
  };

  const titleStyle = {
    fontSize: "2rem",
    marginTop: "20px",
    color: "#2ecc71",
    fontWeight: "bold",
  };

  const messageStyle = {
    fontSize: "1.1rem",
    color: "#555",
    marginTop: "8px",
  };

  const circleStyle = {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    backgroundColor: "#e9f9f1",
    boxShadow: "0px 0px 15px rgba(46, 204, 113, 0.4)",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    animation: "zoomIn 0.4s ease",
  };

  // FIXED checkmark alignment
  const checkmark = {
    position: "absolute",
    width: "50px",
    height: "25px",
    borderLeft: "6px solid #2ecc71",
    borderBottom: "6px solid #2ecc71",
    transform: "translate(-50%, -50%) rotate(-45deg)",
    top: "50%",
    left: "50%",
    opacity: 0,
    animation: "checkmarkDraw 0.5s ease 0.3s forwards",
  };

  const buttonStyle = {
    marginTop: "25px",
    padding: "12px 24px",
    backgroundColor: "#2ecc71",
    color: "#fff",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "0.2s ease",
  };

  const buttonHover = {
    backgroundColor: "#27ae60",
  };

  return (
    <div style={container}>
    <div>
      <h1>TransactionID: {paymentInfo.transactionId}</h1>
      <h1>TrackingID: {paymentInfo.trackingId}</h1>
    </div>
      {/* Checkmark Animation */}
      <div style={circleStyle}>
        <div style={checkmark}></div>
      </div>

      <h1 style={titleStyle}>Payment Successful!</h1>
      <p style={messageStyle}>
        Thank you! Your payment has been processed successfully.
      </p>

      {/* Go to Dashboard button */}
      <Link to='/dashboard/my-parcels'
        style={buttonStyle}
        onMouseOver={(e) => Object.assign(e.target.style, buttonHover)}
        onMouseOut={(e) =>
          Object.assign(e.target.style, { backgroundColor: "#2ecc71" })
        }
        onClick={onGoDashboard}
      >
        Go to Dashboard
      </Link>

      {/* Inline keyframes */}
      <style>
        {`
          @keyframes zoomIn {
            0% { transform: scale(0.3); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }

          @keyframes checkmarkDraw {
            0% { opacity: 0; width: 0; height: 0; }
            100% { opacity: 1; width: 50px; height: 25px; }
          }
        `}
      </style>
    </div>
  );
};

export default PaymentSuccess;
