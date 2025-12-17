import React, { useState, useEffect } from "react";
import "./LatestNews.css";

const LatestNews = () => {
  const [newsList, setNewsList] = useState([]);

  useEffect(() => {
    fetch("http://localhost/MC_Hamirpur/get_latest_news_data.php")
      .then((res) => res.json())
      .then((data) => setNewsList(data))
      .catch((err) => console.error("Error fetching news:", err));
  }, []);

  return (
    <div id="slide" className="news_top">
      <div id="toggle">
        <span>
          <i className="fa fa-spinner fa-spin" aria-hidden="true"></i> Latest News
        </span>
      </div>
      <div className="box">
        <div className="globe_outer">
          <h4>
            <img src="images/news_icon.png" alt="" /> Latest News
            <span className="more2">
              <a href="/News/PhotoGallery/38">
                <img src="https://shimlamc.hp.gov.in/Content/images/more2.png" alt="" />
              </a>
            </span>
          </h4>
          <div className="row">
            <div className="globe_inner news_outer">
              <div className="col-12">
                <div className="row flex-wrap">
                  {newsList.length > 0 ? (
                    newsList.map((news) => (
                      <div
                        key={news.id}
                        className="col-12 news_text_box padd_none_left"
                        style={{ padding: "10px" }}
                      >
                        <a href={`/News/PhotoGallery/${news.id}`} className="latest-news">
                          {news.title}
                        </a>
                        <span style={{ display: "block" }} className="date_news">
                          {new Date(news.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p style={{ paddingLeft: "30px" }}>No latest news available.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestNews;
