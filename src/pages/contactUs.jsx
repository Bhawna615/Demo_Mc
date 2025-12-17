import React from "react";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <div className="contact-container">

      {/* Address Row */}
      <div className="contact-row address-row">
        <span className="label">Address:</span>
        <span className="value">Hamirpur, Himachal Pradeshr</span>
      </div>

      {/* Email Row */}
      <div className="contact-row email-row">
        <span className="label">Email ID:</span>
        <span className="value">
          m.corphamirpur@gmail.com
        </span>
      </div>

      {/* Contact Number Row */}
      <div className="contact-row phone-row">
        <span className="label">Contact Number:</span>
        <span className="value">+91 01972-222313 (Complaint Cell)</span>
      </div>

      {/* Map Section */}
      <div className="map-row">
        <h1 className="map-heading">Location Map</h1>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3395.1121175729218!2d76.52022827541285!3d31.685502774138882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904d44bb2ce361f%3A0xf815612089fd08d2!2sMunicipal%20Corporation%20Office!5e0!3m2!1sen!2sin!4v1758957335437!5m2!1sen!2sin"
          width="100%"
          height="260"
          style={{ border: 0, borderRadius: "10px" }}
          allowFullScreen=""
          loading="lazy"
          title="Hamirpur Map"
        ></iframe>
      </div>

    </div>
  );
};

export default ContactUs;
