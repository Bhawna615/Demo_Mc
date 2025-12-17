import React from 'react';
import './Footer.css';


import Logo from "../images/McLogo.jpeg";
const Footer = () => {
    return (
        <>
            {/* Main Footer */}
            <div className="container-fluid footer">
                <div className="container py-3 footer-inner">
                    <div className="row g-5">
                        {/* Logo & Description */}
                        <div className="col-4">
                            <div className="footer-item"style={{padding:"15px"}}>
                                 <a
    href="/"style={{display:"flex",alignItems: "anchor-center"}}
    className="p-0"
  >
    <img
       className="footer-logo-img"style={{display:"flex",marginRight:"10px",alignItems: "anchor-center"}}
      src={Logo}
      alt="Logo"
    />
    <h3>
        Municipal Corporation Hamirpur
    </h3>
  </a>
                                <p className="footer-desc">
                                    MC Hamirpur is a local government institution in the town that is responsible for providing essential civic services such as water supply, sanitation, waste management, street lighting, property tax collection, and urban planning.
                                </p>
                                 <a className="admin-login" href="/admin/login"><i className="fa fa-sign-in-alt"></i> Admin Login</a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-3">
                            <div className="footer-item">
                                <h4>Important Links</h4>
                                <a href="https://ud.hp.gov.in/"><i className="fas fa-angle-right"></i> UD Shimla</a>
                                <a href="https://tcp.hp.gov.in"><i className="fas fa-angle-right"></i> TCP Himachal Pradesh</a>
                                <a href="https://cmsankalp.hp.gov.in/"><i className="fas fa-angle-right"></i> मुख्यमंत्री सेवा संकल्प 1100</a>
                                <a href="https://edistrict.hp.gov.in/"><i className="fas fa-angle-right"></i>e-District Himachal Pradesh</a>
                                <a href="https://india.gov.in/"><i className="fas fa-angle-right"></i> National Portal of India</a>
                                <a href="https://propertytax.hp.gov.in/searchrecord.aspx"><i className="fas fa-angle-right"></i> UD- Pay Property Tax</a>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="col-2">
                            <div className="footer-item">
                                <h4>Map</h4>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3395.1121175729218!2d76.52022827541285!3d31.685502774138882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904d44bb2ce361f%3A0xf815612089fd08d2!2sMunicipal%20Corporation%20Office!5e0!3m2!1sen!2sin!4v1758957335437!5m2!1sen!2sin"
                                    width="100%"
                                    height="250"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="MC Hamirpur Map"
                                ></iframe>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="col-3">
                            <div className="footer-item">
                                <h4>Contact Info</h4>
                                <div className="contact-info">
                                   <a
    href="https://www.google.com/maps?q=Hamirpur,+Himachal+Pradesh"
    target="_blank"
    rel="noopener noreferrer"
  >
    <i className="fas fa-map-marker-alt"></i> Hamirpur, Himachal Pradesh
  </a>

  {/* Email Link */}
  <a href="mailto:m.corphamirpur@gmail.com">
    <i className="fas fa-envelope"></i> m.corphamirpur@gmail.com
  </a>

  {/* Phone Link */}
  <a href="tel:+9101972222313">
    <i className="fas fa-phone-alt"></i> +91 01972-222313
  </a>
</div>
                                <div className="social-icons">
                                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                                    <a href="#"><i className="fab fa-twitter"></i></a>
                                    <a href="#"><i className="fab fa-instagram"></i></a>
                                    <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="copyright">
                <div className="footer-container">
                    <span>
                        &copy; {new Date().getFullYear()} Municipal Corporation Hamirpur, All rights reserved.
                    </span>
                    <a href="http://itacademics.co.in/">
                        <img src="https://itacademics.co.in/hamirpur3/assets/web/img/logo_footer_light.png" alt="Footer Logo" className="footer-bottom-logo"/>
                    </a>
                </div>
            </div>
        </>
    );
};

export default Footer;
