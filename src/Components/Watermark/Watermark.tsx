import React from "react";
import "../../styles/Watermark.css";

interface WatermarkProps {
  image?: string;
  size?: number;
  opacity?: number;
}

const Watermark: React.FC<WatermarkProps> = ({
  image = "/Firstenough.png",
  size = 600,
  opacity = 0.1,
}) => {
  return (
    <div
      className="watermark"
      style={{
        backgroundImage: `url(${image})`,
        opacity: opacity,
        width: `${size}px`,
        height: `${size}px`,
      }}
    />
  );
};

export default Watermark;
