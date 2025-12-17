import React, { useEffect, useState } from "react";
import "./NoticeBoard.css";

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);

  // Fetch notices from backend
  const fetchNotices = async () => {
    try {
      const res = await fetch("http://localhost/MC_Hamirpur/fetch_notices.php");
      if (!res.ok) throw new Error("Failed to fetch notices");
      const data = await res.json();
      setNotices(data);
    } catch (error) {
      console.error("Error fetching notices:", error);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  return (
    <div id="slide2" className="news_top">
      <div id="toggle2">
        <span>
          <i className="fa fa-spinner fa-spin" aria-hidden="true"></i> Notice Board
        </span>
      </div>

      <div className="box2">
        <div className="globe_outer">
          <h4>
            Notice Board
            <span className="more2">
              <a href="/Notices/AllNotices">
                <img src="https://shimlamc.hp.gov.in/Content/images/more2.png" alt="More" />
              </a>
            </span>
          </h4>

          <div className="row">
            <div className="globe_inner">
              <div className="col-lg-12">
                <div className="noticebox">
                  <ul>
                    {notices.map((notice) => (
                      <li key={notice.id}>
                        <img src="https://shimlamc.hp.gov.in/Content/images/new.gif" alt="new notice" />
                        <a href="#" target="_blank" rel="noreferrer">
                          {notice.title}
                        </a>
                        <span>
                          <i className="fa fa-calendar"></i>{" "}
                          {new Date(notice.created_at).toLocaleDateString()}
                        </span>
                      </li>
                    ))}
                    {notices.length === 0 && <li>No notices available.</li>}
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;
