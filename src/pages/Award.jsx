import React from "react";
import "./Award.css"; 

const awardsData = [
  {
    id: 1,
    title: "MC Hamirpur Ranks First in Ease of Living Index",
    content: `Hamirpur City ranked first in the Ease Of Living Index (EoLI) among the cities having population below 10 lac. 
    This is a matter of pride for the State Govt. and the Citizens of Hamirpur. Ease of living Index is an objective evaluation of the liveability of a city.`,
    date: "08/12/2025",
  },
  {
    id: 2,
    title: "MC Hamirpur Ranks No. 1 in Sustainable Development Goals (SDGs)",
    content: `The State of Himachal Pradesh, with Hamirpur as a leading city, achieved top ranking in Sustainable Development Goals for the year 2025. 
    This reflects the commitment of the local administration towards sustainable development and public welfare.`,
    date: "01/11/2025",
  },
  {
    id: 3,
    title: "Best Municipal Governance Award 2024 for Hamirpur",
    content: `MC Hamirpur was awarded the Best Municipal Governance Award 2024 for excellent implementation of urban schemes, sanitation programs, and citizen services.`,
    date: "15/10/2024",
  },
  {
    id: 4,
    title: "Swachh Bharat Mission Recognition",
    content: `MC Hamirpur received recognition under the Swachh Bharat Mission 2024 for outstanding cleanliness and sanitation efforts across the city.`,
    date: "20/09/2024",
  },
  {
    id: 5,
    title: "Best Smart City Initiative Award",
    content: `Hamirpur was awarded the Best Smart City Initiative for innovative citizen services, digital governance, and sustainable urban planning.`,
    date: "05/08/2024",
  },
];

const Award = () => {
  return (
    <div className="award_container_main">
      <h2 className="award_page_title">MC Hamirpur Awards & Recognitions</h2>

      <div className="award_list_wrapper">
        {awardsData.map((award) => (
          <div key={award.id} className="award_item_box">
            <h3>{award.title}</h3>
            <p className="award_item_content">{award.content}</p>
            <span className="award_item_date">{award.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Award;
