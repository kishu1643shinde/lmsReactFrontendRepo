import React, { useState, useEffect } from "react";

import "../assets/css/AdminSidebar.css";

import profilePic from "../assets/images/cupple.webp";

import { NavLink } from "react-router-dom";



const sections = [

  {

    title: "User",

    icon: "👤",

    links: [

      { label: "Add Users", href: "/add-student", nav: true },

      { label: "View Users", href: "/view-all-users" },

    ],

  },

  {

    title: "Category",

    icon: "📂",

    links: [

      { label: "Add Categories", href: "/add-category" },

      { label: "View Categories", href: "/view-category" },

    ],

  },

  {

    title: "Books",

    icon: "📚",

    links: [

      { label: "Add Books", href: "/add-book" },

      { label: "View Books", href: "#" },

    ],

  },

  {

    title: "Issued Books",

    icon: "✅",

    links: [

      { label: "Add Issued Books", href: "#" },

      { label: "Return Books", href: "#" },

    ],

  },

];



const AdminSidebar = () => {

  const [openIndex, setOpenIndex] = useState(null);

  const [darkMode, setDarkMode] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);



  const handleToggle = (idx) => {

    setOpenIndex(openIndex === idx ? null : idx);

  };



  const toggleTheme = () => {

    setDarkMode(!darkMode);

  };



  const handleSidebarToggle = () => {

    setSidebarOpen(!sidebarOpen);

  };



  useEffect(() => {

    document.body.classList.toggle("dark-mode", darkMode);

  }, [darkMode]);



  return (

    <>

      <button className="sidebar-toggle" onClick={handleSidebarToggle}>

        ☰

      </button>



      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div>

          <div className="admin-profile">

            <img src={profilePic} alt="Admin" />

            <h3>Mr.Kishor S.</h3>

            <p>UI/UX Designer</p>

          </div>



          {sections.map((section, idx) => (

            <div className="admin-sidebar-section" key={section.title}>

              <div

                className={`admin-sidebar-title${

                  openIndex === idx ? " active" : ""

                }`}

                onClick={() => handleToggle(idx)}

              >

                <span className="admin-sidebar-icon">{section.icon}</span>

                <span>{section.title}</span>

                <span className="admin-sidebar-arrow">

                  {openIndex === idx ? "▲" : "▼"}

                </span>

              </div>

              {openIndex === idx && (

                <div className="admin-sidebar-links">

                  {section.links.map((link) =>

                    link.nav ? (

                      <NavLink

                        to={link.href}

                        className="admin-sidebar-link"

                        key={link.label}

                        onClick={() => setSidebarOpen(false)}

                      >

                        {link.label}

                      </NavLink>

                    ) : (

                      <a

                        href={link.href}

                        className="admin-sidebar-link"

                        key={link.label}

                        onClick={() => setSidebarOpen(false)}

                      >

                        {link.label}

                      </a>

                    )

                  )}

                </div>

              )}

            </div>

          ))}

        </div>



        <button className="mode-toggle" onClick={toggleTheme}>

          <span>{darkMode ? "🌙 Dark Mode" : "☀ Light Mode"}</span>

        </button>

      </aside>

    </>

  );

};



export default AdminSidebar;