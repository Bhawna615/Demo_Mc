import React from "react";
import "./SmartCity.css";

// Importing your gallery images for Smart City Services
import HamirpurImg1 from "../images/Mc-Hamirpur.jpeg";
import HamirpurImg2 from "../images/mc-img1.jpeg";
import HamirpurImg3 from "../images/mc-img2.jpeg";
import HamirpurImg4 from "../images/mc-img3.jpeg";
import HamirpurImg5 from "../images/mc-img4.jpeg";
import HamirpurImg6 from "../images/mc-img5.jpeg";

// ---------------------- SERVICES (Status Removed) ----------------------
const servicesData = [
  {
    id: 1,
    title: "Head Office Services",
    description:
      "Administrative services, citizen grievance support, approvals and daily updates from MC Hamirpur Head Office.",
    image: HamirpurImg1,
  },
  {
    id: 2,
    title: "City Mall Zone",
    description:
      "Shopping facilities, mall timings, parking availability and visitor guidelines for Hamirpur mall area.",
    image: HamirpurImg2,
  },
  {
    id: 3,
    title: "Smart Parking System",
    description:
      "Real-time parking slot updates, parking fee details, and vehicle assistance across Hamirpur.",
    image: HamirpurImg3,
  },
  {
    id: 4,
    title: "Local Market Services",
    description:
      "Market cleanliness updates, shop information, crowd alerts and daily bazaar notices.",
    image: HamirpurImg4,
  },
  {
    id: 5,
    title: "City Infrastructure",
    description:
      "Road development, streetlight updates, maintenance work, and progress of ongoing civic projects.",
    image: HamirpurImg5,
  },
  {
    id: 6,
    title: "Public Parks & Recreation",
    description:
      "Park facilities, cleanliness updates, walking areas, greenery development and outdoor activities.",
    image: HamirpurImg6,
  },
];

// ---------------------- CONTACTS ----------------------
const contactsData = [
  {
    id: 1,
    role: "District Magistrate",
    name: "Sh. Rakesh Kumar",
    phone: "+91 98120 11223",
    office: "DC Office, Hamirpur",
  },
  {
    id: 2,
    role: "Hospital Emergency",
    name: "Hamirpur Civil Hospital",
    phone: "+91 1972 654321",
    office: "Near Main Bus Stand, Hamirpur",
  },
  {
    id: 3,
    role: "Police Control",
    name: "Hamirpur Police Station",
    phone: "100",
    office: "Police Lines, Hamirpur",
  },
  {
    id: 4,
    role: "Fire Brigade",
    name: "Hamirpur Fire Dept.",
    phone: "+91 1972 123987",
    office: "Near Town Center, Hamirpur",
  },
];

// ---------------------- SMART CITY PAGE ----------------------
export default function SmartCityHamirpur() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 smartcity_container">
      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ---------------- SERVICES SECTION ---------------- */}
        <section className="lg:col-span-2 smartcity_services">
          <h1 className="section_title">Smart City Hamirpur</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {servicesData.map((s) => (
              <article key={s.id} className="service_card">
                <img src={s.image} alt={s.title} className="service_img" />

                <div className="service_info">
                  <div className="service_header">
                    <h1 className="service_title">{s.title}</h1>
                  </div>
                  <p className="service_desc">{s.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- SIDEBAR: EMERGENCY CONTACTS ---------------- */}
        {/* <aside className="sidebar_area">
          <div className="contacts_box">
            <h3 className="contacts_title">Emergency Contacts</h3>

            <ul className="contacts_list">
              {contactsData.map((c) => (
                <li key={c.id} className="contact_item">
                  <div className="contact_icon">{c.role[0]}</div>

                  <div className="contact_info">
                    <div className="contact_name">{c.name}</div>
                    <div className="contact_details">
                      {c.role} • {c.office}
                    </div>
                  </div>

                  <a href={`tel:${c.phone}`} className="contact_call">
                    Call
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside> */}
      </main>
    </div>
  );
}
