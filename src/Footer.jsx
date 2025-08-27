import React from "react";

const Footer = ({ year = new Date().getFullYear() }) => {
  return (
    <footer className={"p-4 bg-gray-400"}>
      <p className={"text-xl font-bold text-center "}>
        @ {year} My App. All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
