const CompanyProfile = () => {
  return (
    <>
    <br /><br />
        <section id="company-profile" style={{ background: "#ffffff", padding: "80px 0" }}>
      <div className="container" style={{ maxWidth: "1100px" }}>

        {/* ================= HEADER ================= */}
        <div className="text-center mb-5">
          <h2 style={titleStyle}>
            Nepal Engineering, Management and Development Consultancy Pvt. Ltd. (NEMDEC)
          </h2>
        </div>

        {/* ================= 1.1 INTRODUCTION ================= */}
        <Section title="1.1 Introduction">
          <p style={paraStyle}>
            Nepal Engineering, Management and Development Consultancy (NEMDEC) is a
            research-based consulting firm focusing on governance, public policy,
            planning, and development. It provides services for deeper impact of
            policy, plan, and development processes with due attention to social,
            economic, and environmental issues at national and sub-national levels.
          </p>

          <p style={paraStyle}>
            Established in 2009 (2066 BS) under the Company Act of Nepal, NEMDEC
            facilitates the development process through institutional reform and
            effective development delivery. The firm offers technical assistance in:
          </p>

          <ul style={listStyle}>
            <li>Agribusiness and value chain development, Business Development Services</li>
            <li>Access to finance services for enterprise development</li>
            <li>Governance and policy, institutional and capacity development</li>
            <li>Survey, research, spatial and evidence-based planning</li>
            <li>Planning, monitoring, evaluation, learning and reflection</li>
          </ul>
        </Section>

        {/* ================= 1.2 FIRM IDENTIFICATION ================= */}
        <Section title="1.2 Firm Identification">
          <InfoTable
            rows={[
              ["Name of the Firm", "Nepal Engineering, Management and Development Consultancy Pvt. Ltd."],
              ["Address", "Mahalaxmi Municipality-1, Imadol, Lalitpur, Nepal"],
              ["Telephone", "9841918607"],
              ["Email", "nemdec.nepal@gmail.com"],
              ["Year of Establishment", "2009 (2066 BS)"],
              ["Registration Details", "Company Reg. No: 63917/2009 | VAT/PAN: 303695291"],
            ]}
          />
        </Section>

        {/* ================= 1.3 ORGANIZATIONAL STRUCTURE ================= */}
        <Section title="1.3 Organizational Structure of NEMDEC">
          <p style={paraStyle}>
            NEMDEC operates through a lean and efficient organizational structure,
            allowing flexibility and expert mobilization based on project needs.
          </p>

          <div style={structureBox}>
            <img src="/structure.png" alt="" style={{height:'320px'}}/>
          </div>
        </Section>

        {/* ================= 1.4 ORGANIZATIONAL CAPACITY ================= */}
        <Section title="1.4 General Organizational Capacity">
          <p style={paraStyle}>
            NEMDEC has evolved as a multi-disciplinary research and consulting company
            with innovative, technical, and management competencies. The firm has
            delivered quality services to government agencies, development partners,
            INGOs/NGOs, and the private sector across Nepal.
          </p>

          <p style={paraStyle}>
            The company operates with a small core team of full-time experts,
            supported by staff and a pool of over 30 professionals including
            engineers, planners, economists, environmentalists, sociologists,
            and GIS experts. This structure enables flexible expert mobilization
            as per project requirements.
          </p>
        </Section>

        {/* ================= 1.5 KEY PERSONNEL ================= */}
        <Section title="1.5 Key Personnel">

          <h5 style={subTitleStyle}>Board of Directors</h5>
          <DataTable
            headers={["SN", "Name & Position", "Experience", "Specialization"]}
            rows={[
              ["1", "Kul Prasad Niraula, Chairperson & Director (MBA)", "26 Years", "Development & Financial Management, Value Chain, Marketing"],
              ["2", "Ramesh Bhandari, Director (MPhil)", "25 Years", "Agribusiness Value Chain, Enterprise Development, R&D"],
              ["3", "Dipendra S. Ghimire, Executive Director (MA Economics)", "25 Years", "Economic Development, Planning, Governance, M&E"],
            ]}
          />

          <h5 style={{ ...subTitleStyle, marginTop: "40px" }}>Full-Time Staff</h5>
          <DataTable
            headers={["SN", "Name", "Experience", "Specialization"]}
            rows={[
              ["1", "Bijaya Raj Pant, Director (M.Phil Education Management)", "10 Years", "Education Reform, GESI, GRB"],
              ["2", "Puspa Pandey, Associate Director (MBA)", "8 Years", "Financial Management & Administration"],
              ["3", "Santosh Dhakal, Manager (MBA)", "7 Years", "Administration, Finance, Public Relations"],
              ["4", "Purusottam Ghimire, Researcher (MA)", "7 Years", "Survey, Research & Monitoring"],
            ]}
          />

          <h5 style={{ ...subTitleStyle, marginTop: "40px" }}>Part-Time Specialists</h5>
          <p style={paraStyle}>
            NEMDEC also collaborates with 13+ senior specialists and a roster of
            30+ professionals covering:
          </p>

          <ul style={listStyle}>
            <li>Climate Change, NRM, Civil Engineering & Infrastructure</li>
            <li>Public Policy, Governance, Regional Development</li>
            <li>Procurement, Financial Governance</li>
            <li>Public Health, Sociology, Statistics, Rural Development</li>
            <li>Transport, Hydropower, Fiscal Decentralization</li>
          </ul>
        </Section>

        {/* ================= 1.6 SUMMARY ================= */}
        <Section title="1.6 Summarized Organizational Information">
          <DataTable
            headers={["SN", "Title", "Status"]}
            rows={[
              ["1", "Year of Registration", "63917/2009"],
              ["2", "VAT/PAN", "303695291"],
              ["3", "Tax Clearance FY 080/81", "Yes"],
              ["4", "Experience", "15+ Years"],
              ["5", "Worked with International Agencies", "Yes"],
              ["6", "Full-time Experts", "5"],
              ["7", "Audit Report FY 080/81", "Yes"],
            ]}
          />
        </Section>

        {/* ================= DOWNLOAD CTA ================= */}
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <button className="btn">
            📄 Download Company Profile (PDF)
          </button>
        </div>

      </div>
    </section>
    </>

  );
};

/* ================= REUSABLE COMPONENTS & STYLES ================= */

const Section = ({ title, children }: any) => (
  <div style={{ marginBottom: "50px" }}>
    <h4 style={sectionTitleStyle}>{title}</h4>
    {children}
  </div>
);

const InfoTable = ({ rows }: any) => (
  <table style={tableStyle}>
    <tbody>
      {rows.map((r: any, i: number) => (
        <tr key={i}>
          <td style={thStyle}>{r[0]}</td>
          <td style={tdStyle}>{r[1]}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const DataTable = ({ headers, rows }: any) => (
  <table style={tableStyle}>
    <thead>
      <tr>
        {headers.map((h: string, i: number) => (
          <th key={i} style={thStyle}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r: any, i: number) => (
        <tr key={i}>
          {r.map((c: string, j: number) => (
            <td key={j} style={tdStyle}>{c}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

/* ================= STYLES ================= */

const titleStyle = { fontWeight: 700, fontSize: "28px", color: "#212529" };
const sectionTitleStyle = { fontWeight: 600, marginBottom: "16px" };
const subTitleStyle = { fontWeight: 600, marginBottom: "10px" };
const paraStyle = { fontSize: "15px", lineHeight: "1.8", color: "#495057" };
const listStyle = { paddingLeft: "18px", color: "#495057", lineHeight: "1.8" };

const tableStyle:React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "15px",
};

const thStyle = {
  border: "1px solid #dee2e6",
  padding: "10px",
  background: "#f8f9fa",
  fontWeight: 600,
};

const tdStyle = {
  border: "1px solid #dee2e6",
  padding: "10px",
};

const structureBox:React.CSSProperties = {
  padding: "20px",
  background: "#f8f9fb",
  borderRadius: "10px",
  textAlign: "center",
  fontWeight: 500,
};



export default CompanyProfile;
