import React from "react";
import { Link } from "react-router";

const PaymentCancelled = ({ onRetry }) => {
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
    color: "#e74c3c",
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
    backgroundColor: "#fbeaea",
    boxShadow: "0px 0px 15px rgba(231, 76, 60, 0.4)",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    animation: "zoomIn 0.4s ease",
  };

  const xLine = {
    position: "absolute",
    width: "70px",
    height: "6px",
    backgroundColor: "#e74c3c",
    borderRadius: "4px",
    animation: "drawX 0.5s ease forwards",
    opacity: 0,
  };

  const buttonStyle = {
    marginTop: "25px",
    padding: "12px 24px",
    backgroundColor: "#e74c3c",
    color: "#fff",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "0.2s ease",
  };

  const buttonHover = {
    backgroundColor: "#c0392b",
  };

  return (
    <div style={container}>
      {/* Animated X-circle */}
      <div style={circleStyle}>
        <div
          style={{
            ...xLine,
            transform: "rotate(45deg)",
            animationDelay: "0.2s",
          }}
        />
        <div
          style={{
            ...xLine,
            transform: "rotate(-45deg)",
            animationDelay: "0.35s",
          }}
        />
      </div>

      <h1 style={titleStyle}>Payment Cancelled</h1>
      <p style={messageStyle}>
        Your payment was not completed. Please try again.
      </p>

      {/* Try Again button */}
      <Link to='/dashboard/my-parcels'
        style={buttonStyle}
        onMouseOver={(e) => Object.assign(e.target.style, buttonHover)}
        onMouseOut={(e) =>
          Object.assign(e.target.style, { backgroundColor: "#e74c3c" })
        }
        onClick={onRetry}
      >
        Try Again
      </Link>

      {/* Inline keyframes */}
      <style>
        {`
          @keyframes zoomIn {
            0% { transform: scale(0.3); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }

          @keyframes drawX {
            0% { width: 0; opacity: 0; }
            100% { width: 70px; opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default PaymentCancelled;
