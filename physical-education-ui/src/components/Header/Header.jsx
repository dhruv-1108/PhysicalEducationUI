import React from "react";
import  Logo  from '../../assets/logo.png' 
import './Header.css'

export default function Header() {
    return(
        <div className="navbar">
            {/* logo and title */}
            <div className="logo-section">
                <img src = {Logo} alt="Physical Education Logo" />
                <h3 className="title">Physical Education 12</h3>
            </div>

            {/* Links */}
            <div className="link-section">
                <a href="">Courses</a>
                <a href="">About</a>
                <a href="">Resources</a>
            </div>

            {/* Search-bar */}
            <div className="search-section">
                <input type="text" placeholder="Search courses..." />
            </div>

            {/* Buttons */}
            <div className="buttons">
                <button className="sign-in">Sign in</button>
                <button className="sign-up">Sign Up</button>
            </div>
        </div>
    )
}