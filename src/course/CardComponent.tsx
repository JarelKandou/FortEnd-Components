import React from "react";

type CardProps = {
  header: string;
  description: string;
  footer: string;
};

const CardComponent: React.FC<CardProps> = ({ header, description, footer }) => {
  return (
    <div
      style={{
        width: "250px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        margin: "10px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>{header}</h2>
      <p style={{ fontSize: "14px", color: "#555" }}>{description}</p>
      <hr />
      <small style={{ color: "#888" }}>{footer}</small>
    </div>
  );
};

export default CardComponent;
