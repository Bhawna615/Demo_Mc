import React, { useEffect, useState } from "react";
import "./Tender.css";

const branchMap = {
  100: "Project Cell",
  101: "Road and Building",
  102: "Estate Branch",
  103: "Health Department",
  104: "Account Branch",
  105: "Shimla Jal Prabandhan Nigam",
  106: "Miscellaneous",
};

const Documents = () => {
  const [activeTab, setActiveTab] = useState("100");
  const [tenderData, setTenderData] = useState({}); // store data for each branch
  const [loading, setLoading] = useState(false);

  // Fetch data from backend for a branch
  const fetchTenderByBranch = async (branchId) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost/MC_Hamirpur/get_tenders_by_branch.php?branch=${branchId}`
      );
      const data = await res.json();
      setTenderData((prev) => ({ ...prev, [branchId]: data }));
    } catch (error) {
      console.error("Error fetching tenders:", error);
      setTenderData((prev) => ({ ...prev, [branchId]: [] }));
    } finally {
      setLoading(false);
    }
  };

  // Fetch data whenever active tab changes
  useEffect(() => {
    if (!tenderData[activeTab]) {
      fetchTenderByBranch(activeTab);
    }
  }, [activeTab]);

  // Render tender list like ActsRules page
  const renderTendersList = (list) => (
    <ul className="document-list">
      {list.map((item, index) => (
        <li key={item.id} className="document-list-item">
          <a
            href={`http://localhost/MC_Hamirpur/uploads/tenders/${item.file}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://shimlamc.hp.gov.in/Content/images/pdfico.png"
              alt="PDF"
              className="pdf-icon"
            />
            <span>
              {index + 1}. {item.file} ({item.created_at})
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="container-fluid docs_container">
      <div className="row" id="docs_side_menu">
        {/* LEFT CONTENT */}
        <div className="col-9">
          <div className="docs_tab_wrapper">
            {Object.entries(branchMap).map(([id, name]) => (
              <div
                key={id}
                className="docs_data"
                style={{ display: activeTab === id ? "block" : "none" }}
              >
                <nav aria-label="breadcrumb">
                  <ol className="docs_breadcrumb">
                    <li className="docs_breadcrumb_item">
                      <a href="#">Tenders</a>
                    </li>
                    <li className="docs_breadcrumb_item">{name}</li>
                  </ol>
                </nav>

                <h2 className="docs_section_title">{name}</h2>
                <div className="container-fluid">
                  <div className="row">
                    {loading && <p>Loading tenders...</p>}

                    {!loading && tenderData[id] && tenderData[id].length > 0
                      ? renderTendersList(tenderData[id])
                      : !loading && <p>No tenders available.</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-3">
          <nav className="docs_sidebar">
            <ul>
              {Object.entries(branchMap).map(([id, name]) => (
                <li key={id}>
                  <button
                    className={`docs_sidebar_link ${
                      activeTab === id ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(id)}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Documents;
