import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate(-1);
    }, 3000);
  }, [navigate]);

  return (
    <div className={"p-6 text-center"}>
      <h1 className={"text-3xl font-bold"}>404</h1>
      <p>This page does not exist, redirecting you back...</p>
    </div>
  );
};

export default NotFound;
