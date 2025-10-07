import React from "react";

const Navbar = ({ name }) => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="navbar">
      <div style={{ fontWeight: 800, letterSpacing: 0.5 }}>Trackify</div>
      <div>Welcome {name}</div>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Navbar;
