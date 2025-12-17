import React, { useState } from "react";
import "./Rti.css";

const RTI = () => {
  const [activeTab, setActiveTab] = useState("About");

  const tabs = ["About", "PIO", "How to Apply", "Disclosure under sec (4)"];

  const content = {
    About: (
      <div>
        <h2>RTI</h2>
        <p>The Right to Information Act, 2005 (15th June, 2005).</p>
        <p>
          a) It is expedient for a public authority to provide certain
          information to the citizens who desire to have it.
        </p>
        <h3>OBLIGATION FOR PUBLIC AUTHORITY</h3>
        <h3>OBJECTIVES:</h3>
        <ul>
          <li>To ensure greater and effective access to information under the control of public authorities.</li>
          <li>To promote transparency and accountability in working of public institutions/organization.</li>
        </ul>
        <h4>What does it include?</h4>
        <ul>
          <li>Statutory provisions made for Right to Information.</li>
          <li>Public authority is under the obligation to provide information within 30 days from the date of request in normal cases or within 48 hours if life or liberty is involved.</li>
        </ul>
        <h4>What does Right to Information mean?</h4>
        <ul>
          <li>Inspection of work, Document Records</li>
          <li>Taking notes, extracts or certified copies of documents or records</li>
          <li>Taking certified samples of material</li>
        </ul>
        <h4>What does information mean?</h4>
        <p>Information means any material in any form including:</p>
        <ul>
          <li>Record</li>
          <li>Documents</li>
          <li>Memos</li>
          <li>E-Mails</li>
          <li>Opinions</li>
          <li>Advices</li>
          <li>Press Releases</li>
        </ul>
        <h4>Record Means:</h4>
        <ul>
          <li>Any Document, manuscript, and file</li>
          <li>Any Microfilm, Microfiche, Facsimile copy of a document</li>
          <li>Any reproduction of the image embodied in such microfilm</li>
          <li>Any other material produced by a computer or any other device</li>
        </ul>
        <h4>Institutional setup:</h4>
        <p><strong>LEVEL 1:</strong> Individual institution /organization/Department/Office/Establishment will have:</p>
        <ul>
          <li>Public information officer PIO (Designated)</li>
          <li>Assistant PIO (Designated)</li>
        </ul>
        <p>Appellant Authority: LEVEL 2: State Government Level: The State Information Commission...</p>
        <p>LEVEL 3: Central Government Level: The Central Information Commission...</p>
      </div>
    ),
    PIO: (
  <div>
    <h2>List of Appellate Authority / Public Information Officer</h2>

    <p>A. General Department, Municipal Corporation Shimla</p>
    <table className="rti_table">
      <thead>
        <tr>
          <th>PIO</th>
          <th>Name of Department/Branch</th>
          <th>Nodal Officer</th>
          <th>Appellate Authority</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Superintendent General</td>
          <td>General Deptt.</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td>Mayor & Deputy Mayor Office, IT Cell</td>
          <td>—</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td>Assistant Secretary (Tax)</td>
          <td>Tax Department</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td>Superintendent Estate</td>
          <td>Estate Branch</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td>Secretary</td>
          <td>BPL Survey, Marriage Registration</td>
          <td>—</td>
          <td>—</td>
        </tr>
        <tr>
          <td>Accounts Officer</td>
          <td>Accounts Branch</td>
          <td>Addl. Commissioner</td>
          <td>Addl. Commissioner</td>
        </tr>
        <tr>
          <td>Municipal Transport Officer</td>
          <td>MTO Cell</td>
          <td>—</td>
          <td>—</td>
        </tr>
      </tbody>
    </table>

    <p>B. Law Branch, Municipal Corporation Shimla</p>
    <table className="rti_table">
      <thead>
        <tr>
          <th>PIO</th>
          <th>Name of Department/Branch</th>
          <th>Nodal Officer</th>
          <th>Appellate Authority</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Senior Assistant</td>
          <td>Law Branch</td>
          <td>Addl. Commissioner</td>
          <td>Additional Commissioner (Legal)</td>
        </tr>
      </tbody>
    </table>

    <p>C. Road & Building Department, MC, Shimla</p>
    <table className="rti_table">
      <thead>
        <tr>
          <th>PIO</th>
          <th>Name of Department/Branch</th>
          <th>Nodal Officer</th>
          <th>Appellate Authority</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Assistant Engineer</td>
          <td>Road & Building Department</td>
          <td>Joint Commissioner</td>
          <td>Executive Engineer (R&B)</td>
        </tr>
      </tbody>
    </table>

    <p>D. Health Department, Municipal Corporation, Shimla</p>
    <table className="rti_table">
      <thead>
        <tr>
          <th>PIO</th>
          <th>Name of Department/Branch</th>
          <th>Nodal Officer</th>
          <th>Appellate Authority</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Supdt. Grade-II</td>
          <td>Health Department</td>
          <td>Addl. Commissioner</td>
          <td>Corporation Health Officer</td>
        </tr>
        <tr>
          <td>Vety. Public Health Officer</td>
          <td>Veterinary Public Health Office</td>
          <td>—</td>
          <td>—</td>
        </tr>
      </tbody>
    </table>

    <p>E. Architect Planner Branch, MC, Shimla</p>
    <table className="rti_table">
      <thead>
        <tr>
          <th>PIO</th>
          <th>Name of Department/Branch</th>
          <th>Nodal Officer</th>
          <th>Appellate Authority</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Architect Planner</td>
          <td>Architect Planner Branch</td>
          <td>Addl. Commissioner</td>
          <td>Addl. Commissioner</td>
        </tr>
      </tbody>
    </table>

    <p>F. Project Cell, Municipal Corporation, Shimla</p>
    <table className="rti_table">
      <thead>
        <tr>
          <th>PIO</th>
          <th>Name of Department/Branch</th>
          <th>Nodal Officer</th>
          <th>Appellate Authority</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Assistant Engineer</td>
          <td>Project Cell</td>
          <td>Addl. Commissioner</td>
          <td>Project Director</td>
        </tr>
      </tbody>
    </table>
  </div>
)
,
    "How to Apply": (
      <div>
        <h2>How to Apply</h2>
        <ul>
          <li>On a simple application</li>
          <li>May contact PIO/APIO in the office.</li>
          <li>May ask by mail at mcs_shimla@yahoo.com</li>
          <li>Application Fee under R.T.I. Act is Rs. 10</li>
          <li>Copying fee under R.T.I. Act is Rs. 2 per copy</li>
        </ul>
      </div>
    ),
    "Disclosure under sec (4)": (
      <div className="rti_table_container">
        <table className="rti_table">
          <thead>
            <tr>
              <th>S.N.</th>
              <th>Particulars</th>
              <th>Brief Description</th>
              <th>Links</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>(i)</td>
              <td>Organisation, Functions and Duties</td>
              <td>Shimla Municipal Corporation is one of the oldest municipalities of India and has passed through many slings and arrows during its last one hundred and forty five years of existence. It was first constituted as Municipal Committee in December, 1851, under the provisions of Act XXVI of 1850… <a href="#">(read more)</a></td>
              <td><a href="#">HP MC Act</a></td>
            </tr>
            <tr>
              <td>(ii)</td>
              <td>Powers & Duties of Officers and Employees</td>
              <td>Duties are distributed amongst various MC officers/officials by Commissioner, MC Shimla as per provision confined under MC Act.</td>
              <td><a href="#">Powers & duties of officers & employees</a></td>
            </tr>
            <tr>
              <td>(iii)</td>
              <td>Procedures followed in decision making</td>
              <td>Administrative decisions are taken by Commissioner or by various HOD's as per duties mentioned in point No. 2. The policy decision are taken by the General House of MCS after recommendations of standing committees of the House.</td>
              <td><a href="#">Powers & duties of officers & employees</a></td>
            </tr>
            <tr>
              <td>(iv)</td>
              <td>Norms for discharge of functions</td>
              <td>As per HP Public Service Guarantee Act for various services.</td>
              <td><a href="#">HP Public Service Guarantee Act, 2011</a></td>
            </tr>
            <tr>
              <td>(v)</td>
              <td>Rules, Regulations, Instructions, Manuals and Records</td>
              <td>Rules, Regulations, Instructions, Manuals are available and uploaded on MC Official Website.</td>
              <td><a href="#">Click here</a></td>
            </tr>
            <tr>
              <td>(vi)</td>
              <td>Statement of categories of documents held</td>
              <td>Please click on the link to access statements</td>
              <td><a href="#">Documents Maintained</a></td>
            </tr>
            <tr>
              <td>(vii)</td>
              <td>Public consultation arrangements</td>
              <td>Public can visit MCS on working days, submit application/ suggestions to HODs / Nigam Suvidha Kendra or on e-mail.</td>
              <td><a href="#">Contact Us</a></td>
            </tr>
            <tr>
              <td>(viii)</td>
              <td>Statement of Boards, Councils, Committees & Other Bodies</td>
              <td>There are 03 Nos. Statutory Committees of MC House. Apart from these various committees are notified by Govt/Commissioner as per link.</td>
              <td><a href="#">HP MC ACT</a></td>
            </tr>
            <tr>
              <td>(ix)</td>
              <td>Directory of officers and employees</td>
              <td>The Directory of officers and employees are available on the MC Website.</td>
              <td><a href="#">Contact List</a></td>
            </tr>
            <tr>
              <td>(x)</td>
              <td>Monthly remuneration received by each officers & employees</td>
              <td>Please refer the link. The detail of posts exist in MCS along with pay scale</td>
              <td><a href="#">Link</a></td>
            </tr>
            <tr>
              <td>(xi)</td>
              <td>Budget allocated to each of its agency</td>
              <td>Different kinds of budgets allocated to different branches/department of MCS such as Water System Budget, Sewerage Budget, Budget for R&B, Vehicle Budget, Employee Salary Budget</td>
              <td><a href="#">Budget Estimates 2015-16</a></td>
            </tr>
            <tr>
              <td>(xii)</td>
              <td>Manner of execution of subsidy programmes</td>
              <td>The main subsidy programmes of MCS are NULM and SBM.</td>
              <td><a href="#">NULM</a></td>
            </tr>
            <tr>
              <td>(xiii)</td>
              <td>Particulars of recipients of concessions, permits or authorizations granted</td>
              <td>Permits for shops (Non FSA) are issued by MCS</td>
              <td><a href="#">Link</a></td>
            </tr>
            <tr>
              <td>(xiv)</td>
              <td>Details in respect of information available in electronic form</td>
              <td>Kindly refer the link.</td>
              <td><a href="#">Procedures & Forms</a></td>
            </tr>
            <tr>
              <td>(xv)</td>
              <td>Facilities available to citizens for obtaining information</td>
              <td>Working hours of library, reading room, and other facilities for public use</td>
              <td><a href="#">Inquiry No. 1916</a></td>
            </tr>
            <tr>
              <td>(xvi)</td>
              <td>Names, designations & other particulars of Public Information Officer</td>
              <td>Kindly refer the link.</td>
              <td><a href="#">Names, designations of PIO & APIO</a></td>
            </tr>
            <tr>
              <td>(xvii)</td>
              <td>Such other information as may be prescribed</td>
              <td>MC Shimla is responsible for execution & planning of various projects relating to department</td>
              <td><a href="#">Link</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  };

  return (
    <div className="rti_container">
        <div className="rti_content">{content[activeTab]}</div>
      <div className="rti_sidebar">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`rti_tab_btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      
    </div>
  );
};

export default RTI;
