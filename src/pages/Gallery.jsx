import React, { useEffect, useState } from "react"; 
import "lightbox2/dist/css/lightbox.min.css";
import lightbox from "lightbox2";
import "./Gallery.css";

// Static images
import HamirpurImg1 from "../images/Mc-Hamirpur.jpeg";
import HamirpurImg2 from "../images/mc-img1.jpeg";
import HamirpurImg3 from "../images/mc-img2.jpeg";
import HamirpurImg4 from "../images/mc-img3.jpeg";
import HamirpurImg5 from "../images/mc-img4.jpeg";
import HamirpurImg6 from "../images/mc-img5.jpeg";

const staticGallery = [
  { category: "Head Office", image: HamirpurImg1 },
  { category: "Mall", image: HamirpurImg2 },
  { category: "Parking", image: HamirpurImg3 },
  { category: "Market", image: HamirpurImg4 },
  { category: "Infrastructure", image: HamirpurImg5 },
  { category: "Park", image: HamirpurImg6 },
];

const Gallery = () => {
  const [dynamicGallery, setDynamicGallery] = useState([]);

  useEffect(() => {
    lightbox.option({
      resizeDuration: 200,
      wrapAround: true,
    });

    // Fetch admin uploaded images
    fetch("http://localhost/MC_Hamirpur/get_photos.php")
      .then((res) => res.json())
      .then((data) => {
        setDynamicGallery(
          data.map((item) => ({
            category: item.category,
            image: `http://localhost/MC_Hamirpur/${item.image_path}`, // prepend server URL
          }))
        );
      })
      .catch((err) => console.error("Failed to fetch gallery:", err));
  }, []);

  // Combine static + dynamic
  const galleryData = [...staticGallery, ...dynamicGallery];

  return (
    <div className="gallery-wrapper">
      <h1 className="gallery-title">Photo Gallery</h1>

      {galleryData.map((item, idx) => (
        <div key={idx} className="gallery-category">
          <h3>{item.category}</h3>
          <div className="gallery-grid">
            <a href={item.image} data-lightbox={`gallery-${idx}`}>
              <img src={item.image} alt={item.category} />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
