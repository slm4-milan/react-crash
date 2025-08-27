import React from "react";
import { NavLink } from "react-router-dom";

const Nav = ({ links = [] }) => {
  return (
    <nav className={"p-4"}>
      <ul className={"flex gap-2 justify-evenly"}>
        {links.map(({ text, path }) => {
          return (
            <li key={path}>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-red-600 bg-red-100 p-2 rounded"
                    : "p-2 rounded"
                }
                to={path}
              >
                {text}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Nav;
