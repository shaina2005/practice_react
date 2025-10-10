import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/alltasks">All</Link>
        <Link to="/postTask">Add </Link>
        <Link to="/dball">DbAll</Link>
        <Link to="/dbadd">DbAdd</Link>
        <Link to="/proping"> Prop</Link>
      </nav>
    </>
  );
}

export default Navbar;
