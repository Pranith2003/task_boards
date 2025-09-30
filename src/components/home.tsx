import React from "react";
import { NavLink } from "react-router";

const Home = () => {
  return (
    <div>
      <NavLink to="/table">Take me to the table</NavLink>
    </div>
  );
};

export default Home;
