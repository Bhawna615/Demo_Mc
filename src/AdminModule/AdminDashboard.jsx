import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [profileName, setProfileName] = useState("");
const [profilePost, setProfilePost] = useState("");
const [profileImage, setProfileImage] = useState(null);
// ---------- Category Images States ----------
const [imgAction, setImgAction] = useState("photos");
const [category, setCategory] = useState("");
const [photo, setPhoto] = useState(null);
const [imageList, setImageList] = useState([]);
const [selectedImgId, setSelectedImgId] = useState(null);

const [showImgSaveModal, setShowImgSaveModal] = useState(false);
const [showImgUpdateModal, setShowImgUpdateModal] = useState(false);

  // ---------- Latest News States ----------
  const [newsAction, setNewsAction] = useState("save");
  const [newsList, setNewsList] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
// ---------- Mayor & Commissioner Images ----------
const [mayorImage, setMayorImage] = useState(null);
const [commissionerImage, setCommissionerImage] = useState(null);
const [showProfileModal, setShowProfileModal] = useState(false);

  // ---------- Acts & Rules / Office Orders ----------
  const [docBranch, setDocBranch] = useState("Acts & Rules");
  const [docFile, setDocFile] = useState(null);
  const [docList, setDocList] = useState([]);
  const [showDocModal, setShowDocModal] = useState(false);


  // ---------- Tender States ----------
  const [tenderBranch, setTenderBranch] = useState("Project Cell");
  const [tenderFile, setTenderFile] = useState(null);
  const [tenderList, setTenderList] = useState([]);
  const [showTenderModal, setShowTenderModal] = useState(false);
  // ---------- Contacts States ----------

const [contactBranch, setContactBranch] = useState("");
const [contactDesignation, setContactDesignation] = useState("");
const [contactName, setContactName] = useState("");
const [contactOfficeNo, setContactOfficeNo] = useState("");
const [contactEPBAX, setContactEPBAX] = useState("");
const [contactMobile, setContactMobile] = useState("");
const [showContactModal, setShowContactModal] = useState(false);
const [contacts, setContacts] = useState([]); // <--- Add this line
// ---------- Flash News States ----------
const [flashAction, setFlashAction] = useState("view"); // to control sidebar selection
const [flashList, setFlashList] = useState([]);
const [flashTitle, setFlashTitle] = useState("");
const [flashImage, setFlashImage] = useState(null);
const [selectedFlashId, setSelectedFlashId] = useState(null);
const [showFlashModal, setShowFlashModal] = useState(false);
const [flashContent, setFlashContent] = useState("");

const [noticeList, setNoticeList] = useState([]);
const [noticeTitle, setNoticeTitle] = useState("");
const [noticeText, setNoticeText] = useState("");
const [selectedNoticeId, setSelectedNoticeId] = useState(null);

const [showNoticeSaveModal, setShowNoticeSaveModal] = useState(false);
const [showNoticeUpdateModal, setShowNoticeUpdateModal] = useState(false);
// ---------- Defaulter List States ----------
const [defaulterFile, setDefaulterFile] = useState(null);
const [defaulterList, setDefaulterList] = useState([]);
const [defaulterAction, setDefaulterAction] = useState("save");
const [selectedDefaulterId, setSelectedDefaulterId] = useState(null);
const [showDefaulterModal, setShowDefaulterModal] = useState(false);

// ---------- Fetch Defaulter Files ----------
const fetchDefaulterFiles = async () => {
  try {
    const res = await fetch("http://localhost/MC_Hamirpur/get_defaulter_files.php");
    const data = await res.json();
    setDefaulterList(data);
  } catch (error) {
    console.error("Error fetching defaulter files:", error);
  }
};

// ---------- Save Defaulter File ----------
const handleSaveDefaulter = async () => {
  if (!defaulterFile) return alert("Please select a file (PDF/Word)");

  const formData = new FormData();
  formData.append("file", defaulterFile);

  try {
    const res = await fetch("http://localhost/MC_Hamirpur/save_defaulter_file.php", {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    alert(result.message);
    fetchDefaulterFiles();
    setDefaulterFile(null);
    setShowDefaulterModal(false);
  } catch (error) {
    console.error("Error saving defaulter file:", error);
    alert("Failed to save file");
  }
};

// ---------- Update Defaulter File ----------
// ---------- Open Update Modal ----------
const handleUpdateDefaulter = (id) => {
  const file = defaulterList.find(item => item.id === id);
  setSelectedDefaulterId(id);
  setDefaulterAction("update");
  setShowDefaulterModal(true);
};

// ---------- Submit Update ----------
const handleSubmitUpdateDefaulter = async () => {
  if (!defaulterFile) return alert("Please select a file (PDF/Word)");

  const formData = new FormData();
  formData.append("id", selectedDefaulterId);
  formData.append("file", defaulterFile);

  try {
    const res = await fetch("http://localhost/MC_Hamirpur/update_defaulter_file.php", {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    alert(result.message);
    fetchDefaulterFiles();
    setDefaulterFile(null);
    setSelectedDefaulterId(null);
    setDefaulterAction("save");
    setShowDefaulterModal(false);
  } catch (error) {
    console.error("Error updating defaulter file:", error);
    alert("Failed to update file");
  }
};

// ---------- Delete Defaulter File ----------
const handleDeleteDefaulter = async (id) => {
  if (!window.confirm("Are you sure you want to delete this file?")) return;

  try {
    const res = await fetch("http://localhost/MC_Hamirpur/delete_defaulter_file.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const result = await res.json();
    alert(result.message);
    fetchDefaulterFiles();
  } catch (error) {
    console.error("Error deleting defaulter file:", error);
    alert("Failed to delete file");
  }
};

// ---------- Open Edit Modal ----------
const handleEditDefaulter = (file) => {
  setSelectedDefaulterId(file.id);
  setDefaulterAction("update");
  setShowDefaulterModal(true);
};

const fetchImages = async () => {
  const res = await fetch("http://localhost/MC_Hamirpur/get_gallery.php");
  const data = await res.json();
  setImageList(data);
};
const handleSaveImage = async () => {
  if (!category.trim()) return alert("Category is required");
  if (!photo) return alert("Please select an image");

  const formData = new FormData();
  formData.append("category", category);
  formData.append("image", photo);

  const res = await fetch("http://localhost/MC_Hamirpur/upload_gallery.php", {
    method: "POST",
    body: formData
  });

  const result = await res.json();
  alert(result.message);

  fetchImages();
  setCategory("");
  setPhoto(null);
  setShowImgSaveModal(false);
};
const handleUpdateImage = (id) => {
  const item = imageList.find(p => p.id === id);
  setSelectedImgId(id);
  setCategory(item.category);
  setShowImgUpdateModal(true);
};
const handleSubmitUpdateImage = async () => {
  const formData = new FormData();
  formData.append("id", selectedImgId);
  formData.append("category", category);
  if (photo) formData.append("image", photo);

  try {
    const res = await fetch("http://localhost/MC_Hamirpur/update_gallery.php", {
      method: "POST",
      body: formData
    });

    const result = await res.json();  // parse JSON
    alert(result.message);
    fetchImages();
    setShowImgUpdateModal(false);
    setSelectedImgId(null);
    setCategory("");
    setPhoto(null);
  } catch (error) {
    console.error("JSON parse error:", error);
    alert("Failed to update image. Check PHP error in console or server logs.");
  }
};

const handleDeleteImage = async (id) => {
  if (!window.confirm("Delete this photo?")) return;

  const formData = new FormData();
  formData.append("id", id);

  const res = await fetch("http://localhost/MC_Hamirpur/delete_gallery.php", {
    method: "POST",
    body: formData,
  });

  const result = await res.json();
  alert(result.message);
  fetchImages();
};

const fetchNotices = async () => {
  const res = await fetch("http://localhost/MC_Hamirpur/get_notice.php");
  const data = await res.json();
  setNoticeList(data);
};
const handleSaveNotice = async () => {
  const formData = new FormData();
  formData.append("title", noticeTitle);        // Make sure your state variable is named noticeTitle
  formData.append("notice_text", noticeText);

  try {
    const res = await fetch("http://localhost/MC_Hamirpur/save_notice.php", {
      method: "POST",
      body: formData
    });

    if (!res.ok) throw new Error("Network response was not ok");

    const result = await res.json();
    alert(result.message);
    
    fetchNotices();             // Refresh the notice list
    setNoticeTitle("");         // Clear input fields
    setNoticeText("");
    setShowNoticeSaveModal(false);
  } catch (error) {
    console.error("Error saving notice:", error);
    alert("Failed to save notice. Please try again.");
  }
};

const handleUpdateNotice = (id) => {
  const n = noticeList.find(item => item.id === id);
  setSelectedNoticeId(id);
  setNoticeTitle(n.title);
  setNoticeText(n.notice_text);
  setShowNoticeUpdateModal(true);
};

const handleSubmitUpdateNotice = async () => {
  const formData = new FormData();
  formData.append("id", selectedNoticeId);
  formData.append("title", noticeTitle);
  formData.append("notice_text", noticeText);

  const res = await fetch("http://localhost/MC_Hamirpur/update_notice.php", {
    method: "POST",
    body: formData
  });

  const result = await res.json();
  alert(result.message);
  fetchNotices();
  setShowNoticeUpdateModal(false);
};
const handleDeleteNotice = async (id) => {
  if (!window.confirm("Delete this notice?")) return;

  const formData = new FormData();
  formData.append("id", id);

  const res = await fetch("http://localhost/MC_Hamirpur/delete_notice.php", {
    method: "POST",
    body: formData
  });

  const result = await res.json();
  alert(result.message);
  fetchNotices();
};

// ---------- Fetch Flash News ----------
// ---------- Fetch Flash News ----------
const fetchFlashNews = async () => {
  try {
    const res = await fetch("http://localhost/MC_Hamirpur/get_flash_news.php");
    const data = await res.json();
    if (data.status === "success") {
      setFlashList(data.data); // use data.data from PHP
    } else {
      console.error("Error fetching flash news:", data.message);
    }
  } catch (error) {
    console.error("Error fetching flash news:", error);
  }
};

// ---------- Save Flash News ----------
const handleSaveFlashNews = async () => {
  if (!flashTitle.trim()) return alert("Title required");
  if (!flashContent.trim()) return alert("Content required"); // optional validation

  const formData = new FormData();
  formData.append("title", flashTitle);
  formData.append("content", flashContent); // <-- Add this line
  if (flashImage) formData.append("image", flashImage);

  const res = await fetch("http://localhost/MC_Hamirpur/save_flash_news.php", {
    method: "POST",
    body: formData,
  });

  const result = await res.json();
  if (result.status === "success") {
    alert("Flash News uploaded successfully!");
    setFlashTitle("");
    setFlashContent(""); // reset content
    setFlashImage(null);
    setShowFlashModal(false);
    fetchFlashNews();
  } else {
    alert("Failed: " + result.message);
  }
};

// ---------- Delete Flash News ----------
const handleDeleteFlashNews = async (id) => {
  if (!window.confirm("Are you sure you want to delete this flash news?")) return;

  const formData = new FormData();
  formData.append("id", id);

  const res = await fetch("http://localhost/MC_Hamirpur/delete_flash_news.php", {
    method: "POST",
    body: formData,
  });

  const result = await res.json();
  if (result.status === "success") {
    alert("Flash News deleted successfully!");
    fetchFlashNews();
  } else {
    alert("Failed: " + result.message);
  }
};
// ---------- Fetch Contacts ----------
const fetchContacts = async () => {
  try {
    const response = await fetch("http://localhost/MC_Hamirpur/get_contacts.php");
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    setContacts(data);
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }
};
{/* ---------- Upload Profile Modal ---------- */}
{showProfileModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Upload Profile</h2>

      {/* Branch / Designation Select */}
      <select
        value={contactBranch} // reuse the same state as contact branch
        onChange={(e) => setContactBranch(e.target.value)}
        className="input-field"
      >
        <option value="">Select Branch</option>
        <option value="Mayor">Mayor</option>
        <option value="Commissioner">Commissioner</option>
        <option value="Additional Commissioner">Additional Commissioner </option>
      </select>

      {/* Profile Image Upload */}
      <label className="mt-2">Profile Image:</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setMayorImage(e.target.files[0])} // you can rename this state to profileImage if needed
        className="input-field"
      />

      <div className="modal-actions">
        <button
          onClick={async () => {
            if (!contactBranch) return alert("Please select a branch");
            if (!mayorImage) return alert("Please select an image");

            const formData = new FormData();
            formData.append("branch", contactBranch);
            formData.append("profile", mayorImage); // send as "profile"

            const res = await fetch("http://localhost/MC_Hamirpur/upload_profiles.php", {
              method: "POST",
              body: formData,
            });

            const result = await res.json();
            if (result.status === "success") {
              alert("Profile uploaded successfully!");
              setShowProfileModal(false);
              setMayorImage(null);
              setContactBranch("");
            } else {
              alert("Failed: " + result.message);
            }
          }}
        >
          Upload
        </button>
        <button onClick={() => setShowProfileModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}


  // ---------- Fetch Latest News ----------
  const fetchNews = async () => {
    const res = await fetch("http://localhost/MC_Hamirpur/get_latest_news.php");
    const data = await res.json();
    setNewsList(data);
  };

  // ---------- Fetch Documents ----------
  const fetchDocuments = async () => {
    const res = await fetch("http://localhost/MC_Hamirpur/get_documents.php");
    const data = await res.json();
    setDocList(data);
  };

  // ---------- Fetch Tenders ----------
  const fetchTenders = async () => {
    const res = await fetch("http://localhost/MC_Hamirpur/get_tenders.php");
    const data = await res.json();
    setTenderList(data);
  };

  useEffect(() => {
    fetchNews();
    fetchDocuments();
    fetchTenders();
    fetchContacts();
  }, []);
  // ---------- Save Contact ----------
const handleSaveContact = async (contactData) => {
  try {
    const response = await fetch("http://localhost/MC_Hamirpur/save_contact.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactData),
    });
    const result = await response.json();
    if (result.status === "success") {
      alert("Contact saved successfully");
      fetchContacts(); // refresh list
    } else {
      alert("Failed to save contact. Check console for details.");
      console.error(result.message);
    }
  } catch (error) {
    console.error("Fetch error:", error);
  }
};


  // ---------- Save Latest News ----------
  const handleSave = async () => {
    if (!title.trim()) return alert("Title required");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);

    const res = await fetch("http://localhost/MC_Hamirpur/save_latest_news.php", {
      method: "POST",
      body: formData,
    });

    alert(await res.text());
    setTitle("");
    setContent("");
    setShowSaveModal(false);
    fetchNews();
  };

  // ---------- Update Latest News ----------
  const handleUpdate = (id) => {
    const newsItem = newsList.find((n) => n.id === id);
    if (!newsItem) return;

    setSelectedId(newsItem.id);
    setTitle(newsItem.title);
    setContent(newsItem.content);
    setShowUpdateModal(true);
  };

  const handleSubmitUpdate = async () => {
    if (!selectedId) return alert("No item selected");

    const formData = new FormData();
    formData.append("id", selectedId);
    formData.append("title", title);
    formData.append("content", content);

    const res = await fetch("http://localhost/MC_Hamirpur/update_latest_news.php", {
      method: "POST",
      body: formData,
    });

    alert(await res.text());
    setSelectedId(null);
    setTitle("");
    setContent("");
    setShowUpdateModal(false);
    fetchNews();
  };

  // ---------- Delete News ----------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this news?")) return;

    const formData = new FormData();
    formData.append("id", id);

    const res = await fetch("http://localhost/MC_Hamirpur/delete_latest_news.php", {
      method: "POST",
      body: formData,
    });

    alert(await res.text());
    fetchNews();
  };

  // ---------- Upload Documents ----------
  const handleDocFileChange = (e) => setDocFile(e.target.files[0]);

  const handleUploadDocument = async () => {
    if (!docFile) return alert("Please select a file");

    const formData = new FormData();
    formData.append("branch", docBranch);
    formData.append("document", docFile);

    const res = await fetch("http://localhost/MC_Hamirpur/save_documents.php", {
      method: "POST",
      body: formData,
    });

    alert(await res.text());
    setDocFile(null);
    setShowDocModal(false);
    fetchDocuments();
  };

  // ---------- Upload Tender ----------
  const handleUploadTender = async () => {
  if (!tenderFile) return alert("Please select a tender file");

  const formData = new FormData();
  formData.append("branch", tenderBranch);
  formData.append("file", tenderFile); // key must match PHP

  const res = await fetch("http://localhost/MC_Hamirpur/save_tender.php", {
    method: "POST",
    body: formData,
  });

  const result = await res.json(); // assuming PHP returns JSON
  if (result.error) {
    alert("Error: " + result.error);
  } else {
    alert("Tender uploaded successfully!");
  }

  setTenderFile(null);
  setShowTenderModal(false);
  fetchTenders();
};


  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Menu</h2>
        <ul>
          <li onClick={() => setNewsAction("save")}>Latest News</li>
          <li onClick={() => setNewsAction("docs")}>Acts & Rules / Office Orders</li>
          <li onClick={() => setNewsAction("tenders")}>Tenders</li>
          <li onClick={() => setNewsAction("contacts")}>Contacts</li>
          <li onClick={() => setShowProfileModal(true)}>Upload Profile</li>
          <li onClick={() => { setNewsAction("flash"); fetchFlashNews(); }}>Flash News</li>
          <li onClick={() => { setNewsAction("notices"); fetchNotices(); }}>Notices</li>
          <li onClick={() => { setNewsAction("photos"); fetchImages(); }}>
  Gallery Photos
</li>
<li onClick={() => {
    setNewsAction("defaulters"); // show the Defaulter List section
    fetchDefaulterFiles();       // fetch files from backend
}}>
  Upload Defaulter List
</li>



        </ul>
      </div>


      {/* Main Content */}
      <div className="main">
        <h1>Welcome to Admin Dashboard</h1>

        {/* ---------- Latest News Section ---------- */}
        {newsAction === "save" && (
          <>
            <div className="action-buttons">
              <button onClick={() => setShowSaveModal(true)} className="btn action-btn">
                Save Latest News
              </button>
            </div>

            <h3 className="table-heading">All News</h3>
            {newsList.length === 0 ? (
              <p>No news available.</p>
            ) : (
              <table className="news-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Title</th>
                    <th>Details</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {newsList.map((item) => (
                    <tr key={item.id}>
                      <td>{item.created_at}</td>
                      <td>{item.title}</td>
                      <td>{item.content}</td>
                      <td>
                        <button className="table-btn update-btn" onClick={() => handleUpdate(item.id)}>
                          Update
                        </button>
                        <button className="table-btn delete-btn" onClick={() => handleDelete(item.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
{/* ---------- Flash News Section ---------- */}
{newsAction === "flash" && (
  <div className="dashboard-content">
    <h2>All Flash News</h2>
    <div className="action-buttons">
      <button onClick={() => setShowFlashModal(true)} className="btn action-btn">
        Upload Flash News
      </button>
    </div>

    {flashList.length === 0 ? (
      <p>No flash news found.</p>
    ) : (
      <table className="news-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Title</th>
            <th>Content</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flashList.map((item) => (
            <tr key={item.id}>
              <td>{item.created_at}</td>
              <td>{item.title}</td>
              <td>{item.content}</td>
              <td>
                <button
                  className="table-btn delete-btn"
                  onClick={() => handleDeleteFlashNews(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
)}


        {/* ---------- Acts / Office Orders Section ---------- */}
        {newsAction === "docs" && (
          <div>
            <div className="action-buttons">
              <button onClick={() => setShowDocModal(true)} className="btn action-btn">
                Upload Document
              </button>
            </div>

            <h3 className="table-heading">All Documents</h3>
            {docList.length === 0 ? (
              <p>No documents uploaded yet.</p>
            ) : (
              <table className="news-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Document</th>
                    <th>Branch</th>
                  </tr>
                </thead>
                <tbody>
                  {docList.map((item) => (
                    <tr key={item.id}>
                      <td>{item.created_at}</td>
                      <td>
                        <a
                          href={`http://localhost/MC_Hamirpur/uploads/${item.document}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.document}
                        </a>
                      </td>
                      <td>{item.branch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ---------- Tender Section ---------- */}
        {newsAction === "tenders" && (
          <div>
            <div className="action-buttons">
              <button onClick={() => setShowTenderModal(true)} className="btn action-btn">
                Upload Tender
              </button>
            </div>

            <h3 className="table-heading">All Tenders</h3>
            {tenderList.length === 0 ? (
              <p>No tenders found.</p>
            ) : (
              <table className="news-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Tender File</th>
                    <th>Branch</th>
                  </tr>
                </thead>
                <tbody>
                  {tenderList.map((item) => (
                    <tr key={item.id}>
                      <td>{item.created_at}</td>
                      <td>
                        <a
                          href={`http://localhost/MC_Hamirpur/uploads/tenders/${item.tender_file}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.tender_file}
                        </a>
                      </td>
                      <td>{item.branch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
{showNoticeSaveModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Add Notice</h2>

      <input
        type="text"
        placeholder="Title"
        className="input-field"
        value={noticeTitle}
        onChange={(e) => setNoticeTitle(e.target.value)}
      />

      <textarea
        placeholder="Enter Notice Text"
        className="input-field"
        value={noticeText}
        onChange={(e) => setNoticeText(e.target.value)}
      ></textarea>

      <div className="modal-actions">
        <button onClick={handleSaveNotice}>Save</button>
        <button onClick={() => setShowNoticeSaveModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}

        {/* ---------- Save News Modal ---------- */}
        {showSaveModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Save Latest News</h2>
              <input
                type="text"
                placeholder="News Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
              />
              <textarea
                placeholder="News Details"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="textarea-field"
              />
              <div className="modal-actions">
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setShowSaveModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- Update News Modal ---------- */}
        {showUpdateModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Update News</h2>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
              />
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="textarea-field"
              />
              <div className="modal-actions">
                <button onClick={handleSubmitUpdate}>Update</button>
                <button onClick={() => setShowUpdateModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- Upload Document Modal ---------- */}
        {showDocModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Upload Acts / Office Orders</h2>

              <select
                value={docBranch}
                onChange={(e) => setDocBranch(e.target.value)}
                className="input-field"
              >
                <option>Acts & Rules</option>
                <option>Office Orders</option>
              </select>

              <input type="file" onChange={handleDocFileChange} className="input-field mt-2" />

              <div className="modal-actions">
                <button onClick={handleUploadDocument}>Upload</button>
                <button onClick={() => setShowDocModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ---------- Upload Tender Modal ---------- */}
        {showTenderModal && (
          <div className="modal-overlay">
            <div className="modal-content">

              <h2>Upload Tender</h2>

              <select
                value={tenderBranch}
                onChange={(e) => setTenderBranch(e.target.value)}
                className="input-field"
              >
                <option>Project Cell</option>
                <option>Road and Building</option>
                <option>Estate Branch</option>
                <option>Health Department</option>
                <option>Account Branch</option>
                <option>Shimla Jal Prabandhan Nigam</option>
                <option>Miscellaneous</option>
              </select>

              <input
                type="file"
                onChange={(e) => setTenderFile(e.target.files[0])}
                className="input-field mt-2"
              />

              <div className="modal-actions">
                <button onClick={handleUploadTender}>Upload</button>
                <button onClick={() => setShowTenderModal(false)}>Cancel</button>
              </div>

            </div>
          </div>
        )}
{/* ---------- Contacts Section ---------- */}
{newsAction === "contacts" && (
  <div>
    <div className="action-buttons">
      <button onClick={() => setShowContactModal(true)} className="btn action-btn">
        Add Contact
      </button>
    </div>

    <h3 className="table-heading">All Contacts</h3>
    {contacts.length === 0 ? (
  <p>No contacts found.</p>
) : (
  <table className="news-table">
    <thead>
      <tr>
        <th>Branch</th>
        <th>Designation</th>
        <th>Name</th>
        <th>Office No</th>
        <th>EPBAX No</th>
        <th>Mobile No</th>
        <th>Created At</th>
      </tr>
    </thead>
    <tbody>
      {contacts.map((item) => (
        <tr key={item.id}>
          <td>{item.branch}</td>
          <td>{item.designation}</td>
          <td>{item.name}</td>
          <td>{item.office_no}</td>
          <td>{item.epbax_no}</td>
          <td>{item.mobile_no}</td>
          <td>{item.created_at}</td>
        </tr>
      ))}
    </tbody>
  </table>
)}

  </div>
)}

{/* ---------- Add Contact Modal ---------- */}
{/* ---------- Add Contact Modal ---------- */}
{showContactModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Add Contact</h2>

      {/* Branch select */}
      <select
        value={contactBranch}
        onChange={(e) => setContactBranch(e.target.value)}
        className="input-field"
      >
        <option value="">Select Branch</option>
        <option value="Mayor">Mayor</option>
        <option value="Deputy Commissioner">Deputy Commissioner</option>
        <option value="MC Commissioner Office">MC Commissioner Office</option>
      </select>

      {/* Other fields */}
      <input
        type="text"
        placeholder="Designation"
        value={contactDesignation}
        onChange={(e) => setContactDesignation(e.target.value)}
        className="input-field"
      />
      <input
        type="text"
        placeholder="Name"
        value={contactName}
        onChange={(e) => setContactName(e.target.value)}
        className="input-field"
      />
      <input
        type="text"
        placeholder="Office No"
        value={contactOfficeNo}
        onChange={(e) => setContactOfficeNo(e.target.value)}
        className="input-field"
      />
      <input
        type="text"
        placeholder="EPBAX No"
        value={contactEPBAX}
        onChange={(e) => setContactEPBAX(e.target.value)}
        className="input-field"
      />
      <input
        type="text"
        placeholder="Mobile No"
        value={contactMobile}
        onChange={(e) => setContactMobile(e.target.value)}
        className="input-field"
      />

      <div className="modal-actions">
        <button
          onClick={() =>
            handleSaveContact({
              branch: contactBranch,
              designation: contactDesignation,
              name: contactName,
              office_no: contactOfficeNo,
              epbax_no: contactEPBAX,
              mobile_no: contactMobile,
            })
          }
        >
          Save
        </button>
        <button onClick={() => setShowContactModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}
{/* ---------- Upload Profile Modal ---------- */}
{showProfileModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Upload Profile</h2>

      {/* Name Input */}
      <input
        type="text"
        placeholder="Enter Name"
        value={profileName}
        onChange={(e) => setProfileName(e.target.value)}
        className="input-field"
      />

      {/* Post / Branch select */}
      <label className="mt-2">Select Post:</label>
      <select
        value={profilePost}
        onChange={(e) => setProfilePost(e.target.value)}
        className="input-field"
      >
        <option value="">Select Post</option>
        <option value="Mayor">Mayor</option>
        <option value="Commissioner"> Commissioner</option>
        <option value="MC Commissioner Office">Additional Commissioner </option>
      </select>

      {/* Profile Image */}
      <label className="mt-2">Profile Image:</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setProfileImage(e.target.files[0])}
        className="input-field"
      />

      <div className="modal-actions">
        <button
          onClick={async () => {
            if (!profileName) return alert("Please enter name");
            if (!profilePost) return alert("Please select post");
            if (!profileImage) return alert("Please select an image");

            const formData = new FormData();
            formData.append("name", profileName);
            formData.append("post", profilePost);
            formData.append("image", profileImage);

            try {
              const res = await fetch("http://localhost/MC_Hamirpur/upload_profiles.php", {
                method: "POST",
                body: formData,
              });

              const result = await res.json();
              if (result.status === "success") {
                alert("Profile uploaded successfully!");
                setShowProfileModal(false);
                setProfileName("");
                setProfilePost("");
                setProfileImage(null);
              } else {
                alert("Failed: " + result.message);
              }
            } catch (err) {
              console.error(err);
              alert("Upload failed");
            }
          }}
        >
          Upload
        </button>
        <button onClick={() => setShowProfileModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}

{/* ---------- Upload Flash News Modal ---------- */}
{showFlashModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Upload Flash News</h2>
      
      {/* Title input */}
      <input
        type="text"
        placeholder="Flash News Title"
        value={flashTitle}
        onChange={(e) => setFlashTitle(e.target.value)}
        className="input-field"
      />

      {/* Content input */}
      <textarea
        placeholder="Flash News Content"
        value={flashContent}
        onChange={(e) => setFlashContent(e.target.value)}
        className="input-field mt-2"
        rows={4}
      />

      <div className="modal-actions">
        <button onClick={handleSaveFlashNews}>Upload</button>
        <button onClick={() => setShowFlashModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}
{newsAction === "notices" && (
  <>
  <div className="action-buttons">
  <button
    onClick={() => {
      setNoticeTitle("");       // Clear title
      setNoticeText("");        // Clear notice text
      setShowNoticeSaveModal(true); // Open modal
    }}
    className="btn action-btn"
  >
    Add Notice
  </button>
</div>



    <h3 className="table-heading">All Notices</h3>

    {noticeList.length === 0 ? (
      <p>No notices available.</p>
    ) : (
      <table className="news-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Title</th>
            <th>Notice Text</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {noticeList.map((n) => (
            <tr key={n.id}>
              <td>{n.created_at}</td>
              <td>{n.title}</td>
              <td>{n.notice_text}</td>
              <td>
                <button className="table-btn update-btn" onClick={() => handleUpdateNotice(n.id)}>Update</button>
                <button className="table-btn delete-btn" onClick={() => handleDeleteNotice(n.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </>
)}
{/* ---------- Update Notice Modal ---------- */}
{showNoticeUpdateModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Update Notice</h2>
      <input
        type="text"
        value={noticeTitle}
        onChange={(e) => setNoticeTitle(e.target.value)}
        className="input-field"
        placeholder="Title"
      />
      <textarea
        value={noticeText}
        onChange={(e) => setNoticeText(e.target.value)}
        className="textarea-field"
        placeholder="Notice text"
      />
      <div className="modal-actions">
        <button onClick={handleSubmitUpdateNotice}>Update</button>
        <button
          onClick={() => {
            setShowNoticeUpdateModal(false);
            setSelectedNoticeId(null);
            setNoticeTitle("");
            setNoticeText("");
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}
{/* ---------- Upload Photo Modal ---------- */}
{newsAction === "photos" && (
  <div>
    <h2>Category Photos</h2>

    <div className="action-buttons">
      <button onClick={() => setShowImgSaveModal(true)} className="btn action-btn">
        Add Photo
      </button>
    </div>

    {imageList.length === 0 ? (
      <p>No photos uploaded.</p>
    ) : (
      <table className="news-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {imageList.map((item) => (
            <tr key={item.id}>
              <td>{item.created_at}</td>
              <td>{item.category}</td>
              <td>
                <img
                  src={`http://localhost/MC_Hamirpur/uploads/${item.image}`}
                  alt="img"
                  height="60"
                />
              </td>
              <td>
                <button className="table-btn update-btn"
                  onClick={() => handleUpdateImage(item.id)}>
                  Update
                </button>

                <button className="table-btn delete-btn"
                  onClick={() => handleDeleteImage(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    )}
  </div>
)}
{showImgSaveModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Add Photo</h2>

      <input
        type="text"
        placeholder="Enter Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="input-field"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPhoto(e.target.files[0])}
        className="input-field"
      />

      <div className="modal-actions">
        <button onClick={handleSaveImage}>Save</button>
        <button onClick={() => setShowImgSaveModal(false)}>Cancel</button>
      </div>
    </div>
  </div>
)}

{showImgUpdateModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Update Image</h2>

      {/* Category */}
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="input-field"
        placeholder="Category"
      />

      {/* Image File */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPhoto(e.target.files[0])}
        className="input-field"
      />

      <div className="modal-actions">
        <button onClick={handleSubmitUpdateImage}>Update</button>

        <button
          onClick={() => {
            setShowImgUpdateModal(false);
            setSelectedImgId(null);
            setCategory("");
            setPhoto(null);
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}
{/* ---------- Defaulter List Section ---------- */}
{newsAction === "defaulters" && (
  <div>
    <h2>Defaulter List</h2>

    <div className="action-buttons">
      <button
        onClick={() => {
          setDefaulterAction("save");
          setShowDefaulterModal(true);
        }}
        className="btn action-btn"
      >
        Add Defaulter List
      </button>
    </div>

    {defaulterList.length === 0 ? (
      <p>No defaulter files uploaded.</p>
    ) : (
      <table className="news-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>File Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
  {defaulterList.map((item) => (
    <tr key={item.id}>
      <td>{item.uploaded_at}</td>  {/* Use uploaded_at instead of created_at */}
      <td>
        <a
          href={`http://localhost/MC_Hamirpur/uploads_defaulters/${item.file_name}`} 
          target="_blank"
          rel="noreferrer"
        >
          {item.file_name}  {/* Display file_name */}
        </a>
      </td>
      <td>
        <button
          className="table-btn update-btn"
          onClick={() => {
            setSelectedDefaulterId(item.id);
            setDefaulterAction("update");
            setShowDefaulterModal(true);
          }}
        >
          Update
        </button>

        <button
          className="table-btn delete-btn"
          onClick={() => handleDeleteDefaulter(item.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    )}
  </div>
)}

{/* ---------- Defaulter Upload Modal ---------- */}
{showDefaulterModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>{defaulterAction === "update" ? "Update" : "Add"} Defaulter List</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setDefaulterFile(e.target.files[0])}
        className="input-field"
      />

      <div className="modal-actions">
        <button
          onClick={defaulterAction === "update" ? handleSubmitUpdateDefaulter : handleSaveDefaulter}
        >
          {defaulterAction === "update" ? "Update" : "Save"}
        </button>

        <button
          onClick={() => {
            setShowDefaulterModal(false);
            setDefaulterFile(null);
            setSelectedDefaulterId(null);
            setDefaulterAction("save");
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}


 
      </div>
    </div>
  );
};

export default AdminDashboard;
