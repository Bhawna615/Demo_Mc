import React, { useState, useEffect } from "react";
import "./ActsRules.css";

const ActsRules = () => {
  const [activeTab, setActiveTab] = useState("acts");
  const [actsList, setActsList] = useState([]);
  const [ordersList, setOrdersList] = useState([]);

  const fetchActs = async () => {
    const res = await fetch("http://localhost/MC_Hamirpur/get_acts_rules.php");
    const data = await res.json();
    setActsList(data);
  };

  const fetchOrders = async () => {
    const res = await fetch("http://localhost/MC_Hamirpur/get_office_orders.php");
    const data = await res.json();
    setOrdersList(data);
  };

  useEffect(() => {
    fetchActs();
    fetchOrders();
  }, []);

  const renderDocumentsList = (list) => (
    <ul className="document-list">
      {list.map((item, index) => (
        <li key={index}className="document-list-item">
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            <img
              src="https://shimlamc.hp.gov.in/Content/images/pdfico.png"
              alt="PDF"
              className="pdf-icon"
            />
            <span>{index + 1}. {item.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="container-fluid container_fluid">
      <div className="row" id="side_menu">
        <div className="col-9">
          <div className="tab-content project">
            {activeTab === "acts" && (
              <div className="prdata active" id="acts">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item" style={{ marginRight: "5px" }}>
                      <a href="#">Acts & Rules</a>
                    </li>
                    <li className="breadcrumb-item">
                      <a href="#">Act & Rules</a>
                    </li>
                  </ol>
                </nav>

                <div className="tab_content">
                  <h2>Act & Rules</h2>
                  <div className="globe_outer document">
                    <h5>
                      <img
                        src="https://shimlamc.hp.gov.in/Content/images/notice_icon.png"
                        alt=""
                      /> Documents
                    </h5>
                    {actsList.length === 0 ? <p>No documents available.</p> : renderDocumentsList(actsList)}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="prdata active" id="orders">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                      <a href="#">Acts & Rules</a>
                    </li>
                    <li className="breadcrumb-item">
                      <a href="#">Office Orders</a>
                    </li>
                  </ol>
                </nav>

                <div className="tab_content">
                  <h2>Office Orders</h2>
                  <div className="globe_outer document">
                    {ordersList.length === 0 ? <p>No office orders available.</p> : renderDocumentsList(ordersList)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="col-3">
          <nav className="navigation catogery_top">
            <ul className="mainmenu">
              <li>
                <button className={`liproject ${activeTab === "acts" ? "active" : ""}`} onClick={() => setActiveTab("acts")}>
                  Act & Rules
                </button>
              </li>
              <li>
                <button className={`liproject ${activeTab === "orders" ? "active" : ""}`} onClick={() => setActiveTab("orders")}>
                  Office Orders
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default ActsRules;
