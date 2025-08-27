import React from "react";
import Button from "./Button.jsx";

const Header = ({ title = "My App", children }) => {
  return (
    <header>
      <h1
        className={"text-3xl font-bold text-center p-4 bg-blue-600 text-white"}
      >
        {title}
      </h1>
      {children}
    </header>
  );
};

export default Header;
