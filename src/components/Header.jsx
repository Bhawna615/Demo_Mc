import React, { useEffect, useState } from "react";
import "./Header.css";
import Logo from "../images/McLogo.jpeg";

const Header = () => {
  const [loading, setLoading] = useState(true);
  const [defaulterFiles, setDefaulterFiles] = useState([]);
  const [theme, setTheme] = useState("light");

  // Spinner timeout
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Fetch defaulter files
  useEffect(() => {
    const fetchDefaulterFiles = async () => {
      try {
        const res = await fetch(
          "http://localhost/MC_Hamirpur/get_defaulter_url.php"
        );
        const data = await res.json();
        setDefaulterFiles(data);
      } catch (error) {
        console.error("Error fetching defaulter files:", error);
      }
    };
    fetchDefaulterFiles();
  }, []);

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme === "dark" ? "dark-theme" : "light-theme";
  }, [theme]);

  // Theme toggle handler
  const toggleTheme = (selectedTheme) => {
    setTheme(selectedTheme);
  };

  // Font size handler
  const changeFontSize = (action) => {
    const html = document.documentElement;
    let currentSize = parseInt(window.getComputedStyle(html).fontSize);
    if (action === 0) currentSize = 16; // default
    else currentSize += action * 2;
    html.style.fontSize = `${currentSize}px`;
  };

  return (
    <>
      {/* Spinner */}
      {loading && (
        <div id="spinner" className="spinner-overlay">
          <div
            className="spinner-border text-primary"
            style={{ width: "3rem", height: "3rem" }}
          ></div>
        </div>
      )}

      {/* --- TOPBAR --- */}
      <div className="topbar">
        <div className="topbar-left">
          {/* Address Link (Google Maps) */}
          <a
            href="https://www.google.com/maps?q=Town+Hall,+Kohta,+Hamirpur,+Himachal+Pradesh+177001"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-map-marker-alt"></i> Town Hall, Kohta, Hamirpur,
            Himachal Pradesh 177001
          </a>

          {/* Phone Link */}
          <a href="tel:+9101972222313">
            <i className="fas fa-phone-alt"></i> +91 01972-222313
          </a>

          {/* Email Link */}
          <a href="mailto:m.corphamirpur@gmail.com">
            <i className="fas fa-envelope"></i> m.corphamirpur@gmail.com
          </a>
        </div>

        <div className="topbar-right">
          {/* Theme Toggle */}
          <div className="theme-toggle">
           <span
  className={`theme-box light-box ${theme === "light" ? "active" : ""}`}
  onClick={() => toggleTheme("light")}
></span>
<span
  className={`theme-box dark-box ${theme === "dark" ? "active" : ""}`}
  onClick={() => toggleTheme("dark")}
></span>

          </div>

          {/* Font Controls */}
          <div className="font-controls d-flex align-items-center">
            <button onClick={() => changeFontSize(-1)}>A-</button>
            <button onClick={() => changeFontSize(0)}>A</button>
            <button onClick={() => changeFontSize(1)}>A+</button>
          </div>
        </div>
      </div>

      {/* --- NAVBAR WITH LOGO ONLY --- */}
      <div className="navbar-wrapper">
        <div>
          <a href="/" className="navbar-brand p-0">
            <img className="logo-img" src={Logo} alt="Logo" />
            <h1>Municipal Corporation Hamirpur</h1>
          </a>

          <div className="navbar navbar-expand navbar-dark flex-column flex-md-row bd-navbar">
            <nav className="navbar">
              <ul className="menu">
                <li className="dropdown active" id="MenuHead_Home">
                  <a href="/">Home</a>
                </li>
                <li className="dropdown" id="MenuHead_AboutMC">
                  <a href="#">About MC</a>
                  <ul>
                    <li className="dropdown">
                      <a href="/historical-background">Historical Background</a>
                    </li>
                    <li className="dropdown">
                      <a href="/profile-at-a-glance">Profile at a Glance</a>
                    </li>
                    <li className="dropdown">
                      <a href="/Gallery">Photo Gallery</a>
                    </li>
                  </ul>
                </li>
                <li className="dropdown" id="MenuHead_ActsRules">
                  <a href="#">Acts &amp; Rules</a>
                  <ul>
                    <li className="dropdown">
                      <a href="/ActsRules">Act &amp; Rules</a>
                    </li>
                    <li className="dropdown">
                      <a href="https://shimlamc.hp.gov.in/ActsRules/Index/24">
                        Office Orders
                      </a>
                    </li>
                  </ul>
                </li>
                <li className="dropdown" id="MenuHead_Tenders">
                  <a href="#">Tenders</a>
                  <ul>
                    <li className="dropdown">
                      <a href="/Tender">Active Tenders</a>
                    </li>
                    <li className="dropdown">
                      <a href="/Tender">Archive Tenders</a>
                    </li>
                  </ul>
                </li>
                <li className="dropdown" id="MenuHead_DownloadForm">
                  <a href="/DownloadForms">Download Form</a>
                </li>
                <li className="dropdown" id="MenuHead_Contacts">
                  <a href="/contactus">Contacts</a>
                </li>

                {/* Defaulter List */}
                <li className="dropdown" id="MenuHead_DefaulterList">
                  <a href="#">Defaulter List</a>
                  <ul>
                    {defaulterFiles.length === 0 ? (
                      <li>No files available</li>
                    ) : (
                      defaulterFiles.map((file) => (
                        <li key={file.id}>
                          <a href={file.url} target="_blank" rel="noreferrer">
                            {file.file_name}
                          </a>
                        </li>
                      ))
                    )}
                  </ul>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* --- MENU BUTTONS BELOW NAVBAR --- */}
      <section className="award-buttons-section">
        <div className="container">
          <ul className="award-buttons">
            <li>
              <a href="/Rti">
                <img
                  src="http://shimlamc.hp.gov.in/Content/FileStructure/Icons/budget_icon.png"
                  alt=""
                />{" "}
                RTI
              </a>
            </li>
            <li>
              <a href="/Awards">
                <img
                  src="http://shimlamc.hp.gov.in/Content/FileStructure/Icons/award_icon.png"
                  alt=""
                />{" "}
                Awards
              </a>
            </li>
            {/* <li>
              <a href="/SmartCity">
                <img
                  src="http://shimlamc.hp.gov.in/Content/FileStructure/Icons/project_icon.png"
                  alt=""
                />{" "}
                Smart City
              </a>
            </li> */}
           <li>
  <a href="/Gallery">
    <i className="fas fa-images"></i> Photo Gallery
  </a>
</li>

            <li>
              <a href="/contact" rel="noreferrer">
                <img
                  src="http://shimlamc.hp.gov.in/Content/FileStructure/Icons/user_icon.png"
                  alt=""
                />{" "}
                Office Employee Details
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default Header;
