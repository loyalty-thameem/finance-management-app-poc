import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./layout.scss";
import defaultImage from "../assets/default-profile.png";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

const Layout = () => {
  const location = useLocation();
  const [profileImageUrl, setProfileImageUrl] = useState<string>(defaultImage);
  const profile = useSelector((state: RootState) => state.profile);

console.log("profile",profile);
  useEffect(() => {
    const storedProfile = localStorage.getItem("userProfile");
    if (storedProfile) {

      const parsed = JSON.parse(storedProfile);
      if (parsed.profilePictureUrl) {
        setProfileImageUrl(parsed.profilePictureUrl);
    console.log("storedProfile",parsed.profilePictureUrl)

      }
    }
  }, []);

  const getHeaderTitle = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "Financial Dashboard";
    if (path === "/income") return "Financial Income";
    if (path === "/expenses") return "Financial Expenses";
    if (path === "/balance-sheet") return "Financial Balance Sheet";
    if (path === "/bills") return "Financial Bills & EMIs";
    if (path === "/profile") return "Financial Profile";
    return "Financial Dashboard";
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="logo">FinTrack</h2>
        <nav>
          <ul>
            <li><NavLink to="/dashboard" end>Dashboard</NavLink></li>
            <li><NavLink to="/income">Income</NavLink></li>
            <li><NavLink to="/expenses">Expenses</NavLink></li>
            <li><NavLink to="/balance-sheet">Balance Sheet</NavLink></li>
            <li><NavLink to="/bills">Bills & EMIs</NavLink></li>
            <li><NavLink to="/profile">Profile</NavLink></li>
          </ul>
        </nav>
      </aside>

      <div className="main-content">
        <header className="header">
          <div className="header-title">{getHeaderTitle()}</div>
          <div className="profile-section">
            <img src={profile.profilePicture} alt="Profile" className="profile-icon" />
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
