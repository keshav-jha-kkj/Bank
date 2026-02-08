import React from "react";

const Button = ({ styles }) => (
  <button type="button" className={`py-4 px-6 font-poppins font-medium text-[18px] text-primary bg-blue-gradient rounded-[10px] outline-none transform hover:scale-105 hover:bg-blue-600 hover:text-white transition-all duration-300 ${styles}`}>
    Get Started
  </button>
);

export default Button;
