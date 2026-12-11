/* =========================================================
   NeoLink Services · open jobs
   ---------------------------------------------------------
   THESE ARE SAMPLE LISTINGS. Replace them with real roles
   before launch, then set SAMPLE_DATA to false in site.js.

   To add a job, copy one block and change the values.
   - id:      unique, lowercase, hyphens only (used in the URL)
   - spec:    "tech" | "biz" | "ops" | "fin"
   - model:   "Contract" | "Contract-to-hire" | "Direct hire"
   - setup:   "On-site" | "Hybrid" | "Remote"
   - pay:     {min, max, unit:"HOUR" | "YEAR"}, or null to hide
   - posted:  "YYYY-MM-DD"
   - hot:     true shows an "Urgent" badge
   - status:  "filled" keeps the role on the board as Filled
              (dimmed, at the bottom). Its page says the role
              is filled and suggests similar open roles.
   To remove a job completely, delete its block.
   ========================================================= */
window.NL = window.NL || {};
NL.JOBS = [
  {
    id:"netsuite-administrator", ref:"NL-1041", title:"NetSuite Administrator",
    spec:"biz", model:"Contract-to-hire", setup:"Hybrid", location:"Milwaukee, WI",
    pay:{min:40, max:48, unit:"HOUR"}, posted:"2026-11-20", hot:true,
    summary:"Own day-to-day NetSuite administration for a growing distributor, from user roles and workflows to the saved searches the finance team relies on.",
    skills:["NetSuite","SuiteFlow","Saved searches","Order-to-cash"],
    duties:["Manage users, roles and permissions across finance, sales and warehouse teams","Build and maintain SuiteFlow workflows and approval routings","Create saved searches, reports and dashboards for month-end and daily operations","Triage support tickets and work with the NetSuite partner on larger changes","Document processes and train end users on new features"],
    requirements:["3+ years administering NetSuite in a live business","Hands-on experience with SuiteFlow and saved searches","Solid understanding of order-to-cash and procure-to-pay","Clear communicator who can explain system changes to non-technical teams"],
    nice:["SuiteScript or JavaScript basics","NetSuite Administrator certification","Experience with a warehouse management integration"],
    perks:["Hybrid schedule, three days on site","Clear path to a permanent offer after the contract period"],
    client:"Our client is an established Milwaukee-area wholesale distributor with a busy NetSuite environment and a small, close-knit systems team."
  },
  {
    id:"senior-software-engineer-dotnet", ref:"NL-1038", title:"Senior Software Engineer (.NET)",
    spec:"tech", model:"Direct hire", setup:"Hybrid", location:"Waukesha, WI",
    pay:{min:115000, max:135000, unit:"YEAR"}, posted:"2026-11-19",
    summary:"Design and build the customer-facing and internal applications behind a regional manufacturer's ordering and service platform.",
    skills:[".NET 8","C#","Azure","SQL Server"],
    duties:["Design, build and test features across APIs and web front ends","Lead code reviews and help set engineering standards","Work with product and operations to turn requirements into working software","Improve performance, reliability and monitoring of production systems"],
    requirements:["6+ years building production software in C# and .NET","Experience with REST APIs, SQL Server and cloud hosting (Azure preferred)","Comfortable owning features from design to release","Experience mentoring other developers"],
    nice:["Front-end experience with React or Angular","CI/CD pipelines in Azure DevOps or GitHub Actions","Manufacturing or ERP domain knowledge"],
    perks:["Permanent role on the client's payroll","Hybrid schedule with flexible hours"],
    client:"Our client is a Waukesha-based manufacturer investing in its own software team to modernise how customers order and get support."
  },
  {
    id:"data-engineer-remote", ref:"NL-1036", title:"Data Engineer",
    spec:"tech", model:"Contract", setup:"Remote", location:"Remote (Wisconsin)",
    pay:{min:55, max:65, unit:"HOUR"}, posted:"2026-11-18",
    summary:"Build and maintain the data pipelines that feed a retailer's reporting, from store sales to eCommerce and inventory.",
    skills:["SQL","Python","Azure Data Factory","Power BI"],
    duties:["Build and schedule pipelines that load data from ERP, eCommerce and POS systems","Model data for reporting and analytics","Monitor data quality and fix pipeline failures","Work with analysts to make new data available quickly"],
    requirements:["4+ years in data engineering or a closely related role","Strong SQL and working Python","Experience with a cloud data platform (Azure, AWS or Snowflake)","Able to work independently in a remote team"],
    nice:["Power BI or Tableau experience","Retail or eCommerce data background"],
    perks:["Fully remote within Wisconsin","Six-month contract with a likely extension"],
    client:"Our client is a multi-store retailer with a growing eCommerce business and a small central data team."
  },
  {
    id:"demand-planner", ref:"NL-1033", title:"Demand Planner",
    spec:"ops", model:"Direct hire", setup:"On-site", location:"Menomonee Falls, WI",
    pay:{min:70000, max:82000, unit:"YEAR"}, posted:"2026-11-16",
    summary:"Forecast demand across a large product catalogue and keep purchasing, production and sales working from the same plan.",
    skills:["Forecasting","Excel","ERP planning","S&OP"],
    duties:["Build and maintain demand forecasts by product family and customer","Lead the monthly demand review in the S&OP process","Track forecast accuracy and explain the gaps","Work with purchasing and production on supply plans and stock targets"],
    requirements:["3+ years in demand planning, forecasting or supply planning","Advanced Excel skills","Experience with planning modules in an ERP","Comfortable presenting numbers to sales and leadership"],
    nice:["APICS / ASCM certification","Experience with a dedicated forecasting tool"],
    perks:["Permanent role on the client's payroll","Day shift, Monday to Friday"],
    client:"Our client is a manufacturer in the Menomonee Falls area supplying products to distributors across the Midwest."
  },
  {
    id:"manufacturing-engineer", ref:"NL-1031", title:"Manufacturing Engineer",
    spec:"ops", model:"Direct hire", setup:"On-site", location:"New Berlin, WI",
    pay:{min:82000, max:95000, unit:"YEAR"}, posted:"2026-11-14",
    summary:"Improve throughput, quality and safety on a busy production floor, from line layouts to new product launches.",
    skills:["Lean","CAD","Process improvement","PFMEA"],
    duties:["Lead process improvement projects using lean methods","Develop work instructions, fixtures and line layouts","Support new product introductions from prototype to production","Investigate quality issues and put lasting fixes in place"],
    requirements:["Bachelor's degree in mechanical, manufacturing or industrial engineering","3+ years in a manufacturing environment","Working knowledge of CAD and lean tools","Comfortable on the shop floor every day"],
    nice:["Six Sigma Green Belt","Experience with automation or robotics"],
    perks:["Permanent role on the client's payroll","Tuition support offered by the client"],
    client:"Our client is a New Berlin manufacturer of industrial components with a strong focus on continuous improvement."
  },
  {
    id:"staff-accountant", ref:"NL-1029", title:"Staff Accountant",
    spec:"fin", model:"Contract-to-hire", setup:"Hybrid", location:"Brookfield, WI",
    pay:{min:28, max:34, unit:"HOUR"}, posted:"2026-11-12",
    summary:"Support month-end close, reconciliations and reporting for a mid-sized professional services firm.",
    skills:["Month-end close","Reconciliations","GAAP","Excel"],
    duties:["Prepare journal entries and account reconciliations","Support month-end and year-end close","Help prepare financial statements and audit schedules","Investigate and resolve variances"],
    requirements:["Degree in accounting or finance","1–3 years of general ledger accounting","Strong Excel skills","Detail-oriented and organised"],
    nice:["Experience with NetSuite, Sage Intacct or Dynamics","Working toward a CPA"],
    perks:["Hybrid after the first month","Path to a permanent role"],
    client:"Our client is a Brookfield professional services firm with a small, supportive finance team."
  },
  {
    id:"cybersecurity-analyst", ref:"NL-1027", title:"Cybersecurity Analyst",
    spec:"tech", model:"Contract-to-hire", setup:"Hybrid", location:"Milwaukee, WI",
    pay:{min:45, max:55, unit:"HOUR"}, posted:"2026-11-10",
    summary:"Monitor, investigate and harden the security of a healthcare-adjacent organisation's systems.",
    skills:["SIEM","Incident response","Vulnerability management","Microsoft 365"],
    duties:["Monitor alerts in the SIEM and investigate suspicious activity","Run vulnerability scans and follow remediation to closure","Help write and test incident response procedures","Support security awareness and phishing exercises"],
    requirements:["2+ years in a security operations or analyst role","Hands-on experience with a SIEM and endpoint protection","Understanding of networking, identity and cloud security basics","Clear written communication for incident reports"],
    nice:["Security+, CySA+ or similar certification","Experience in a regulated industry"],
    perks:["Hybrid schedule","Conversion to a permanent role expected"],
    client:"Our client is a Milwaukee organisation in a regulated industry building out its internal security team."
  },
  {
    id:"erp-business-analyst-sap", ref:"NL-1024", title:"ERP Business Analyst (SAP)",
    spec:"biz", model:"Contract", setup:"Hybrid", location:"Pewaukee, WI",
    pay:{min:55, max:68, unit:"HOUR"}, posted:"2026-11-07",
    summary:"Gather requirements, map processes and test changes for an SAP upgrade at a multi-site manufacturer.",
    skills:["SAP S/4HANA","Requirements","Process mapping","UAT"],
    duties:["Run workshops with finance, supply chain and plant teams","Document current and future-state processes","Write functional specifications for configuration and development","Plan and lead user acceptance testing"],
    requirements:["4+ years as a business analyst on ERP projects","Hands-on SAP experience (S/4HANA preferred)","Strong facilitation and documentation skills","Experience across at least one of finance, procurement or production"],
    nice:["Manufacturing industry background","Experience with a full SAP implementation or upgrade"],
    perks:["Nine-month project","Hybrid, two days on site"],
    client:"Our client is a Pewaukee-headquartered manufacturer upgrading its SAP platform across several sites."
  },
  {
    id:"warehouse-operations-lead", ref:"NL-1021", title:"Warehouse Operations Lead",
    spec:"ops", model:"Contract-to-hire", setup:"On-site", location:"Oak Creek, WI",
    pay:{min:24, max:28, unit:"HOUR"}, posted:"2026-11-05", hot:true,
    summary:"Lead a shift team in a fast-moving distribution centre ahead of peak season.",
    skills:["Team leadership","WMS","Safety","Inventory control"],
    duties:["Lead and coach a team of warehouse associates on your shift","Hit daily targets for picking, packing and shipping","Keep the floor safe and organised","Resolve inventory discrepancies with the inventory team"],
    requirements:["2+ years leading a team in a warehouse or distribution centre","Experience with a warehouse management system","Forklift certified or willing to certify","Reliable and calm under pressure"],
    nice:["Bilingual English and Spanish","Lean or 5S experience"],
    perks:["Second shift with a shift differential from the client","Permanent offer for strong performers"],
    client:"Our client operates a distribution centre in Oak Creek serving retailers across the region."
  },
  {
    id:"payroll-specialist", ref:"NL-1018", title:"Payroll Specialist",
    spec:"fin", model:"Direct hire", setup:"Hybrid", location:"Waukesha, WI",
    pay:{min:58000, max:66000, unit:"YEAR"}, posted:"2026-11-03",
    summary:"Run accurate multi-state payroll for around 600 employees and be the go-to person for pay questions.",
    skills:["Multi-state payroll","ADP","Tax filings","Excel"],
    duties:["Process bi-weekly payroll for hourly and salaried staff","Handle deductions, garnishments and adjustments","Reconcile payroll to the general ledger","Answer employee pay questions and support audits"],
    requirements:["3+ years processing payroll","Experience with multi-state payroll","Working knowledge of ADP, Paylocity or a similar system","High attention to detail and discretion"],
    nice:["CPP or FPC certification","Experience with a union workforce"],
    perks:["Permanent role on the client's payroll","Hybrid after onboarding"],
    client:"Our client is a Waukesha employer with operations in several states."
  },
  {
    id:"it-support-specialist", ref:"NL-1015", title:"IT Support Specialist",
    spec:"tech", model:"Contract", setup:"On-site", location:"Waukesha, WI",
    pay:{min:24, max:29, unit:"HOUR"}, posted:"2026-10-30",
    summary:"Keep staff productive with hands-on desktop, account and device support during a hardware refresh.",
    skills:["Windows 11","Microsoft 365","Active Directory","Help desk"],
    duties:["Resolve help desk tickets in person and remotely","Set up and deploy laptops, printers and phones","Manage user accounts and access","Document fixes in the knowledge base"],
    requirements:["1+ year in a help desk or desktop support role","Working knowledge of Windows and Microsoft 365","Friendly, patient manner with non-technical users"],
    nice:["CompTIA A+","Experience with Intune or SCCM"],
    perks:["Four-month project","Day shift, Monday to Friday"],
    client:"Our client is a Waukesha organisation replacing laptops and phones across several departments."
  },
  {
    id:"ecommerce-developer-bigcommerce", ref:"NL-1012", title:"eCommerce Developer (BigCommerce)",
    spec:"biz", model:"Contract", setup:"Remote", location:"Remote (US)",
    pay:{min:50, max:60, unit:"HOUR"}, posted:"2026-10-28",
    summary:"Build storefront features and integrations for a B2B brand moving more of its ordering online.",
    skills:["BigCommerce","Stencil","JavaScript","REST APIs"],
    duties:["Build and customise storefront themes and templates","Develop integrations with the ERP and shipping tools","Improve site speed and checkout conversion","Work with the marketing team on launches and promotions"],
    requirements:["3+ years of eCommerce development","Hands-on BigCommerce (Stencil) experience","Strong JavaScript and API integration skills"],
    nice:["B2B Edition experience","Experience integrating with NetSuite or another ERP"],
    perks:["Fully remote","Flexible hours with weekly check-ins"],
    client:"Our client is a B2B products brand growing its online ordering channel."
  },

  /* ---------- recently filled (shown dimmed at the bottom of the board) ---------- */
  {
    id:"quality-specialist", ref:"NL-1009", title:"Quality Specialist",
    spec:"ops", model:"Contract-to-hire", setup:"On-site", location:"Waukesha, WI",
    pay:{min:30, max:36, unit:"HOUR"}, posted:"2026-10-21", status:"filled",
    summary:"Run inspections, audits and corrective actions for a precision parts manufacturer.",
    skills:["ISO 9001","Root cause analysis","Inspection","CAPA"],
    duties:[], requirements:[], client:""
  },
  {
    id:"financial-analyst", ref:"NL-1006", title:"Financial Analyst",
    spec:"fin", model:"Direct hire", setup:"Hybrid", location:"Milwaukee, WI",
    pay:{min:72000, max:84000, unit:"YEAR"}, posted:"2026-10-14", status:"filled",
    summary:"Build forecasts, budgets and monthly reporting for a growing distribution business.",
    skills:["FP&A","Forecasting","Excel","Power BI"],
    duties:[], requirements:[], client:""
  }
];
