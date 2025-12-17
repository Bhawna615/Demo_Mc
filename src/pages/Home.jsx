import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "./Home.css";

import Hamirpur_Img from "../images/Mc-Hamirpur.jpeg";
import Hamirpur_Img2 from "../images/mc-img1.jpeg";
import Manirpur_Img3 from "../images/mc-img2.jpeg";
import Manirpur_Img4 from "../images/mc-img3.jpeg";
import Manirpur_Img5 from "../images/mc-img4.jpeg";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import LatestNews from "./LatestNews";
import NoticeBoard from "./NoticeBoard";
import HamirpurAbout from "../images/Hamirpur_about.png";

const Home = () => {
  const tickerRef = useRef(null);
  const containerRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);

  // --- PROFILES ---
  const [mayor, setMayor] = useState(null);
  const [commissioner, setCommissioner] = useState(null);
  const [additionalCommissioner, setAdditionalCommissioner] = useState(null);

  // Flash News
  const [flashNews, setFlashNews] = useState([]);

  // FETCH FLASH NEWS
  useEffect(() => {
    fetch("http://localhost/MC_Hamirpur/get_flash_admin.php")
      .then((res) => res.json())
      .then((data) => setFlashNews(data))
      .catch((err) => console.log("Flash news error:", err));
  }, []);

  // FETCH PROFILES
  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await fetch("http://localhost/MC_Hamirpur/get_profiles.php");
        const data = await res.json();

        setMayor(data.find((item) => item.post === "Mayor"));
        setCommissioner(data.find((item) => item.post === "Commissioner"));
        setAdditionalCommissioner(
          data.find((item) => item.post === "Additional Commissioner")
        );
      } catch (error) {
        console.error("Error fetching profiles:", error);
      }
    };

    fetchProfiles();
  }, []);

  return (
    <main>
      {/* ================================
          IMAGE SLIDER
      ================================ */}
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 3500 }}
        loop={true}
        navigation={{ nextEl: ".owl-next", prevEl: ".owl-prev" }}
        slidesPerView={1}
        className="header-carousel"
      >
        <SwiperSlide>
          <div className="header-carousel-item">
            <img src={Hamirpur_Img} className="img-fluid w-100" alt="Image 1" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="header-carousel-item">
            <img src={Hamirpur_Img2} className="img-fluid w-100" alt="Image 2" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="header-carousel-item">
            <img src={Manirpur_Img3} className="img-fluid w-100" alt="Image 3" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="header-carousel-item">
            <img src={Manirpur_Img4} className="img-fluid w-100" alt="Image 4" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="header-carousel-item">
            <img src={Manirpur_Img5} className="img-fluid w-100" alt="Image 5" />
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Custom arrows */}
      <div className="owl-nav">
        <div className="owl-next"><i className="bi bi-arrow-left"></i></div>
        <div className="owl-prev"><i className="bi bi-arrow-right"></i></div>
      </div>

      {/* ================================
          FLASH NEWS TICKER
      ================================ */}
      <section className="news_sec_land">
        <div ref={containerRef}>
          <div className="tickercontainer">
            <div className="mask">
              <ul className="newsticker" style={{ marginLeft: "300px" }}>

                {/* STATIC ITEMS */}
                <li className="news-item">
                  <a target="_blank" rel="noreferrer" href="">
                    “हमीरपुर को सुन्दर और स्वच्छ बनाने के लिए नगर निगम हमीरपुर का सहयोग करें।” 
                  </a>
                </li>

                {/* DATABASE FLASH NEWS */}
                {flashNews.map((item) => (
                  <li className="news-item" key={item.id}>
                    <a target="_blank" rel="noreferrer" href="">
                      {item.content}
                    </a>
                  </li>
                ))}

                {/* MORE STATIC ITEMS */}
                <li className="news-item">
                  <a target="_blank" rel="noreferrer" href="">
                    "कृपया गीला और सूखा कचरा अलग-अलग दें।"
                  </a>
                </li>

                <li className="news-item">
                  <a target="_blank" rel="noreferrer" href="https://mcslogin.hp.gov.in/SecureFileStructure/FlashNews/DOC/SHG_for_Tiffin_Services_07Ma2025.pdf">
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/FlashNews/Image/SHGlist_3_7_2025_24_677.jpg" alt="SHG" />
                  </a>
                </li>

                <li className="news-item">
                  <a target="_blank" rel="noreferrer" href="https://mcslogin.hp.gov.in/SecureFileStructure/FlashNews/DOC/ContactMCSEHB.pdf">
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/FlashNewsBanner/garbage_img.png" alt="Garbage" />
                  </a>
                </li>

              </ul>
            </div>

            <div className="scroll_title">Flash News</div>
          </div>
        </div>
      </section>

      <LatestNews />
      <NoticeBoard />

      {/* ================================
          PROFILES SECTION
      ================================ */}
      <div className="row" style={{ padding: "50px", backgroundColor: "lightyellow" }}>
        <div className="col-6 profile-box">
          <div className="row nospace">

            {/* Chief Minister */}
            <div className="col-md-6 col-sm-6 bg-white">
              <div className="bg-white p-lg text-center">
                <div className="cm-profile">
                  <img
                    src="https://mcslogin.hp.gov.in/SecureFileStructure/Member/CM_9_1_2025_33_497.png"
                    alt="CM"
                  />
                </div>
                <h3>Sh. Sukhvinder Singh Sukhu</h3>
                <div>Hon'ble Chief Minister</div>
              </div>
            </div>

            {/* Ministers Wrapper */}
            <div className="ministers-wrapper col-6">

              {/* UD Minister */}
              <div className="bg-litegray">
                <div className="minister-profile hvr-sweep-to-right">
                  <div className="pfolie-img">
                    <img
                      src="https://mcslogin.hp.gov.in/SecureFileStructure/Member/vikramaditya-singh_11_12_2024_32_721.jpg"
                      alt="UD Minister"
                    />
                  </div>
                  <h4>
                    <small>Hon'ble UD Minister</small>
                    <div>Sh. Vikramaditya Singh</div>
                  </h4>
                </div>
              </div>

              {/* COMMISSIONER */}
              <div className="bg-litegray">
                <div className="minister-profile hvr-sweep-to-right">
                  <div className="pfolie-img">
                    <img
                      src={
                        commissioner?.image
                          ? `http://localhost/MC_Hamirpur/uploads/profiles/${commissioner.image}`
                          : "#"
                      }
                      alt="Commissioner"
                    />
                  </div>
                  <h4>
                    <small>Commissioner</small>
                    <div>{commissioner?.name || "Loading..."}</div>
                  </h4>
                </div>
              </div>

              {/* ADDITIONAL COMMISSIONER */}
              <div className="bg-litegray">
                <div className="minister-profile hvr-sweep-to-right">
                  <div className="pfolie-img">
                    <img
                      src={
                        additionalCommissioner?.image
                          ? `http://localhost/MC_Hamirpur/uploads/profiles/${additionalCommissioner.image}`
                          : "#"
                      }
                      alt="Additional Commissioner"
                    />
                  </div>
                  <h4>
                    <small>Additional Commissioner</small>
                    <div>{additionalCommissioner?.name || "Loading..."}</div>
                  </h4>
                </div>
              </div>

                </div>
              </div>
            </div>

            <div className="col-6">
              <div className="about_mc_content_land">
                <h2>Municipal Corporation Hamirpur</h2>
                
                <p style={{ textAlign: "justify", lineHeight: "150%" ,fontStyle:"italic"}}>
                  Hamirpur Municipal Corporation is one of the oldest municipalities of India and dates back to 1851. This was the first municipality in pre-Independence Punjab.
                </p>
                <p style={{ textAlign: "justify",fontStyle:"italic"}}>
                  Today, the Hamirpur Municipal Corporation has three authorities - the House, the House Committees and the Municipal Commissioner.
                </p>
                <span><a href="/historical-background" className="read_more_btn">Read More...</a></span>
              </div>
            </div>
          </div>
        {/* </div>
        
      </div> */}

      {/* About MC Hamirpur Section (Newly Added) */}
      {/* About MC Hamirpur Section */}
{/* About MC Hamirpur Section EXACTLY like Screenshot */}
<div className="container-fluid py-5 about-section">
  <div className="container py-4 about-container">
    <div className="row g-5 align-items-center">

      {/* Left Text Section */}
      <div className="col-6">
        <div className="about-left-box full-box shadow-lg">
          <h1 className="about-title">About Us</h1>

          <h4 className="about-subtitle">
            MC Hamirpur with Smart Tax Solutions
          </h4>

          <p className="about-text">
            The Municipal Corporation Hamirpur (MC Hamirpur) is the local
            self-government body responsible for delivering essential civic
            services such as water supply, sanitation, waste management,
            street lighting, property tax collection, and urban planning.
          </p>

          <p className="about-text">
            With the introduction of Smart Tax Solutions, MC Hamirpur has
            streamlined property tax, water tax, and other municipal
            collections.
          </p>

          <p className="about-text">
            Beyond tax collection, these smart initiatives are part of a
            broader vision for digital governance.
          </p>

          {/* Features */}
          <div className="row mt-3">
            {/* Feature 1 */}
            <div className="col-6">
              <div className="feature-box">
                <i className="fas fa-city feature-icon"></i>
                <h3 className="feature-title">Smart Governance</h3>
              </div>

              <div className="ms-3">
                <p className="feature-text">
                  Digitized services ensuring better governance & convenience.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="col-6">
              <div className="feature-box">
                <i className="fas fa-file-invoice-dollar feature-icon"></i>
                <h3 className="feature-title">Tax Management</h3>
              </div>

              <div className="ms-3">
                <p className="feature-text">
                  Efficient tracking of tax payments & rentals.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Right Image Section */}
     <div className="col-6">
  <div className="row g-3"> 
    <div className="col-12">
      <img
        src={HamirpurAbout}
        className="about-img1 about-right-img shadow-lg img-fluid"
        alt="MC Hamirpur"
      />
    </div>
  </div>
</div>


    </div>
  </div>
</div>
{/* Utility Services Section (MC Hamirpur) */}
{/* Utility Services Section (MC Hamirpur) */}
{/* Utility Services Section (MC Hamirpur) */}
{/* Utility Services Section (MC Hamirpur) */}
<section className="utility_services">
  <div className="cd-fixed-bg cd-bg-2">
    <div className="container">
      <h2>Utility Services</h2>

      {/* First Row */}
      <div className="row mb-4">
        {/* Property Tax Collection */}
        <div className="col-4">
          <div className="card-design">
            <div className="outerborder smart_city_border">
              <div className="utility-card button hvr-sweep-to-right1">
                <a href="http://www.mybill.shimlamc.org/admin/viewBill.aspx" className="btn smart_city">
                  <h4>
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/Utility/incometax.png" alt="Property Tax Collection" />
                    <span>Property Tax Collection</span>
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Building Planning */}
        <div className="col-4">
          <div className="card-design">
            <div className="outerborder smart_city_border">
              <div className="utility-card button hvr-sweep-to-right1">
                <a href="http://edistrict.hp.gov.in/pages/staticSite/serviceLogin.xhtml" className="btn smart_city">
                  <h4>
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/Utility/bpa.png" alt="Building Planning" />
                    <span>Building Planning</span>
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Garbage Bill Payment */}
        <div className="col-4">
          <div className="card-design">
            <div className="outerborder smart_city_border">
              <div className="utility-card button hvr-sweep-to-right1">
                <a href="http://mybill.shimlamc.org/admin/viewGarbageBill.aspx" className="btn smart_city">
                  <h4>
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/Utility/garbage.png" alt="Garbage Bill Payment" />
                    <span>Garbage Bill Payment</span>
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="row">
        {/* Street Vendor Registration */}
        <div className="col-4">
          <div className="card-design">
            <div className="outerborder smart_city_border">
              <div className="utility-card button hvr-sweep-to-right1">
                <a href="http://svmcshimla.hp.gov.in/" className="btn smart_city">
                  <h4>
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/Utility/Streetvendor.jpg" alt="Street Vendor Registration" />
                    <span>Street Vendor Registration</span>
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Property Tax Payment */}
        <div className="col-4">
          <div className="card-design">
            <div className="outerborder smart_city_border">
              <div className="utility-card button hvr-sweep-to-right1">
                <a href="http://www.mybill.shimlamc.org/admin/viewBill.aspx" className="btn smart_city">
                  <h4>
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/Utility/incometax.png" alt="Property Tax Payment" />
                    <span>Property Tax Payment</span>
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lease Rent Payment */}
        <div className="col-4">
          <div className="card-design">
            <div className="outerborder smart_city_border">
              <div className="utility-card button hvr-sweep-to-right1">
                <a href="http://edistrict.hp.gov.in/pages/staticSite/McSmlServices.xhtml" className="btn smart_city">
                  <h4>
                    <img src="https://mcslogin.hp.gov.in/SecureFileStructure/Utility/leaserent.png" alt="Lease Rent Payment" />
                    <span>Lease Rent Payment</span>
                  </h4>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  </div>
</section>




      

    </main>
  );
};

export default Home;
