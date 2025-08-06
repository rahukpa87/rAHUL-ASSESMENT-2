import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import GitHub from "../component/GitHub";
import UserProfile from "../component/UserProfile";

const Routing=()=> {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GitHub />} />
        <Route path="/user/:username" element={<UserProfile/>} />
      </Routes>
    </Router>
  );
}
export default Routing;