import React, { useEffect,useState } from "react"; 
import "./Contact.css";

const Contact = () => {
  // Tab names as constants to avoid typos
  const employeesTab = "Municipal Corporation Hamirpur Employees Contact List";
  const outsourceTab = "Municipal Corporation Hamirpur Outsourse Employees Contact List";
  const mcContactsTab = "MC Hamirpur Contacts"; // New tab

  
  const [mcContacts, setMcContacts] = useState([]); // To store MC Hamirpur contacts from DB

  const [activeTab, setActiveTab] = useState(employeesTab);

  // Hardcoded MC Hamirpur Employees data
  const mcEmployees = [
    { sr: 1, name: "Sh. Rakesh Kumar", designation: "Commissioner", phone: "70184-22546" },
    { sr: 2, name: "Sh. Ram Prasad", designation: "Additional Commissioner", phone: "94180-52771" },
    { sr: 3, name: "Sh. Ashwani Kumar", designation: "Assistant Engineer", phone: "82198-32810" },
    { sr: 4, name: "Sh. Jagddep Singh", designation: "Planning Officer (Additional Charge)", phone: "82195-56970" },
    { sr: 5, name: "Sh. Vinay Kumar", designation: "SO (F&A) (Additional Charge)", phone: "9418656496" },
    { sr: 6, name: "Sh. Dharmender Thakur", designation: "Suprentendent Grade-II", phone: "98173-16524" },
    { sr: 7, name: "Smt. Anita Thakur", designation: "Clerk", phone: "70181-31784" },
    { sr: 8, name: "Smt. Pooja", designation: "Clerk", phone: "82199-28732" },
    { sr: 9, name: "Munish Guleria", designation: "JOA (IT)", phone: "70183-69392" },
    { sr: 10, name: "Sh. Harpreet Singh", designation: "JOA (IT)", phone: "98160-12910" },
    { sr: 11, name: "Sh. Sushil Kumar", designation: "Driver", phone: "94180-50313" },
    { sr: 12, name: "Sh. Jagan Nath", designation: "Driver", phone: "94590-52600" },
    { sr: 13, name: "Sh. Vijay Kumar", designation: "Driver", phone: "94186-35553" },
    { sr: 14, name: "Sh. Nek Mohamad", designation: "Mason", phone: "94591-65585" },
    { sr: 15, name: "Sh. Manoj Kumar", designation: "Mason", phone: "88946-11419" },
    { sr: 16, name: "Sh. Ravi Kumar", designation: "Chowkidar", phone: "76500-62461" },
    { sr: 17, name: "Sh. Pawan Kumar", designation: "Beldar", phone: "98053-50278" },
    { sr: 18, name: "Smt. Kunta Devi", designation: "Peon", phone: "94180-27585" },
    { sr: 19, name: "Sh. Suresh Kumar", designation: "Beldar", phone: "90154-71670" },
    { sr: 20, name: "Sanjeev Kumar (1) S/o Prem Lal", designation: "Beldar", phone: "94182-00118" },
    { sr: 21, name: "Sunil Kumar", designation: "Beldar", phone: "89880-86509" },
    { sr: 22, name: "Sanjeev Kumar (2)", designation: "Beldar", phone: "94188-78039" },
    { sr: 23, name: "Sh. Ranjeet Singh", designation: "Beldar", phone: "98598-09482" },
    { sr: 24, name: "Sh. Deep Kumar", designation: "Beldar", phone: "98164-40361" },
    { sr: 25, name: "Sh. Vijay Kumar", designation: "Beldar", phone: "78763-12455" },
    { sr: 26, name: "Sh. Sat Pal", designation: "Beldar", phone: "94183-28499" },
    { sr: 27, name: "Sh. Naresh Kumar", designation: "Beldar", phone: "82787-04718" },
    { sr: 28, name: "Sh. Shamsher Singh", designation: "Beldar", phone: "94594-58965" },
    { sr: 29, name: "Smt. Nirmla Devi", designation: "Beldar", phone: "98171-12851" },
    { sr: 30, name: "Sh. Tilak Raj", designation: "Safai Karamchari", phone: "88943-30458" },
    { sr: 31, name: "Sh. Kamal Jeet", designation: "Safai Karamchari", phone: "94188-88634" },
    { sr: 32, name: "Sh. Ram Lal", designation: "Safai Karamchari", phone: "82194-10658" },
    { sr: 33, name: "Sh. Balwant Kumar", designation: "Safai Karamchari", phone: "82787-73897" },
    { sr: 34, name: "Sh. Gurdass", designation: "Safai Karamchari", phone: "78339-24923" },
    { sr: 35, name: "Sh. Budhu Ram", designation: "Safai Karamchari", phone: "94185-83842" },
    { sr: 36, name: "Sh. Raj Kumar", designation: "Safai Karamchari", phone: "78766-21323" },
    { sr: 37, name: "Smt. Shama Devi", designation: "Safai Karamchari", phone: "98052-96216" },
    { sr: 38, name: "Sh. Rakesh Kumar", designation: "Safai Karamchari", phone: "97361-45715" },
    { sr: 39, name: "Sh. Rajesh Kumar", designation: "Safai Karamchari", phone: "98167-41307" }
  ];

  // Placeholder for outsource employees
  const outsourceEmployees = [
  { sr: 1, name: "Smt. Reeta Sharma", designation: "Accountant CLC", phone: "70180-95035" },
  { sr: 2, name: "Sh. Ankit Sharma", designation: "Distt. Cord. SBM", phone: "94598-11980" },
  { sr: 3, name: "Sh. Rakesh Kumar", designation: "CMM DAY NULM", phone: "99901-64054" },
  { sr: 4, name: "Smt. Kumari Priya", designation: "CO", phone: "70180-36476" },
  { sr: 5, name: "Sh. Abhishek Sharma", designation: "MIS Specialist", phone: "70186-73157" },
  { sr: 6, name: "Sh. Abhishek Sharma", designation: "SDS Specialist", phone: "70186-02217" },
  { sr: 7, name: "Sh. Surya Katwal", designation: "J.E.", phone: "82193-36571" },
  { sr: 8, name: "Sh. VishwaNath", designation: "Accountant", phone: "70187-79869" },
  { sr: 9, name: "Ms. Shalini", designation: "JOA IT", phone: "70189-94623" },
  { sr: 10, name: "Ms. Simriti", designation: "JOA IT", phone: "90153-85570" },
  { sr: 11, name: "Ms. Amisha", designation: "JOA IT", phone: "85807-16399" },
  { sr: 12, name: "Sh. Partap Singh", designation: "Kanungoo", phone: "94180-12929" },
  { sr: 13, name: "Mr. Ashish Kumar", designation: "Clerk through CLC", phone: "78762-02936" },
  { sr: 14, name: "Mr. Ashutosh", designation: "Work supervisor through CLC", phone: "86289-15199" }
];
// Fetch MC Hamirpur contacts when new tab is active
  useEffect(() => {
    if (activeTab === mcContactsTab) {
      fetch("http://localhost/MC_Hamirpur/get_contacts.php")
        .then((res) => res.json())
        .then((data) => {
          setMcContacts(
            data.map((item, index) => ({
              sr: index + 1,
              branch: item.branch,
              designation: item.designation,
              name: item.name,
              office_no: item.office_no,
              epbax_no: item.epbax_no,
              mobile_no: item.mobile_no
            }))
          );
        })
        .catch((err) => console.error("Failed to fetch MC contacts:", err));
    }
  }, [activeTab]);

  return (
    <div className="contact_container_wrap">
      <div className="contact_outer_box">
        <div className="contact_tab_content">
          <div className="row contact_layout_row">
            {/* LEFT SIDE TABS */}
            <div className="col-3">
              <div className="contact_sidebar">
                <ul>
                  {[employeesTab, outsourceTab, mcContactsTab].map((tab) => (
                    <li key={tab}>
                      <button
                        className={`contact_sidebar_btn ${activeTab === tab ? "active" : ""}`}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT SIDE CONTENT */}
            <div className="col-9">
              <div className="contact_tab_panel active">
                <h4>{activeTab} Contact Directory</h4>

                {activeTab === employeesTab ? (
                  <table className="table table-bordered contact_table">
                    <thead>
                      <tr>
                        <th>Sr. No.</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Phone No.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mcEmployees.map((c) => (
                        <tr key={c.sr}>
                          <td>{c.sr}</td>
                          <td>{c.name}</td>
                          <td>{c.designation}</td>
                          <td>{c.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : activeTab === outsourceTab ? (
                  <table className="table table-bordered contact_table">
                    <thead>
                      <tr>
                        <th>Sr. No.</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Phone No.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outsourceEmployees.map((c) => (
                        <tr key={c.sr}>
                          <td>{c.sr}</td>
                          <td>{c.name}</td>
                          <td>{c.designation}</td>
                          <td>{c.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : activeTab === mcContactsTab ? (
                  <table className="table table-bordered contact_table">
                    <thead>
                      <tr>
                        <th>Sr. No.</th>
                        <th>Branch</th>
                        <th>Designation</th>
                        <th>Name</th>
                        <th>Office No.</th>
                        <th>EPBAX No.</th>
                        <th>Mobile No.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mcContacts.map((c) => (
                        <tr key={c.sr}>
                          <td>{c.sr}</td>
                          <td>{c.branch}</td>
                          <td>{c.designation}</td>
                          <td>{c.name}</td>
                          <td>{c.office_no || "-"}</td>
                          <td>{c.epbax_no || "-"}</td>
                          <td>{c.mobile_no || "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p>No contacts found for this tab.</p>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;