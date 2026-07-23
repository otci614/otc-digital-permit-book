/*
  EDIT THIS FILE TO ADD REAL OTC DATA.
  Each document may use a Google Drive sharing URL or any public PDF URL.
  Keep missing links as an empty string: "".
*/
window.OTC_CONFIG = {
  companyName: "Ohio Transit Company",
  safetyPhone: "",
  dispatchPhone: "",
  safetyEmail: "",
  sheetCsvUrl: "" // Optional published Google Sheet CSV URL. Leave blank to use units below.
};

window.OTC_GLOBAL_DOCUMENTS = [
  { name: "Samsara Driver App Manual", category: "Driver Apps & Manuals", url: "" },
  { name: "Driver Handbook", category: "Driver Apps & Manuals", url: "" },
  { name: "Hours of Service Guide", category: "Driver Apps & Manuals", url: "" },
  { name: "ELD Guide", category: "Driver Apps & Manuals", url: "" },
  { name: "DOT Inspection Guide", category: "Driver Apps & Manuals", url: "" },
  { name: "Accident Procedures", category: "Safety & Forms", url: "" },
  { name: "DVIR Form", category: "Safety & Forms", url: "" },
  { name: "Maintenance Request", category: "Safety & Forms", url: "" },
  { name: "UCR", category: "Company & State Permits", url: "" },
  { name: "KYU", category: "Company & State Permits", url: "" },
  { name: "NY HUT", category: "Company & State Permits", url: "" },
  { name: "Connecticut Permit", category: "Company & State Permits", url: "" },
  { name: "Oregon Weight-Mile Permit", category: "Company & State Permits", url: "" },
  { name: "New Mexico Weight Distance Permit", category: "Company & State Permits", url: "" }
];

window.OTC_UNITS = [
  {
    type: "Truck", unit: "LT2251", driver: "Ismail Gurhan", vin: "", plate: "",
    documents: {
      "Registration": "",
      "Insurance": "documents/OTC_Insurance_2026.pdf",
      "Annual Inspection": "",
      "Cab Card / IRP": "",
      "IFTA": "",
      "Lease Agreement": "",
      "KYU": "",
      "NY HUT": "",
      "Connecticut Permit": "",
      "Other Permits": ""
    }
  },
  {
    type: "Truck", unit: "3097", driver: "", vin: "", plate: "",
    documents: {
      "Registration": "", "Insurance": "documents/OTC_Insurance_2026.pdf", "Annual Inspection": "",
      "Cab Card / IRP": "", "IFTA": "", "Lease Agreement": "", "KYU": "", "NY HUT": "",
      "Connecticut Permit": "", "Other Permits": ""
    }
  },
  {
    type: "Truck", unit: "1005", driver: "Abrham Kahsaye", vin: "1FUJGLD50FLGK7999", plate: "PWP3680",
    documents: {
      "Registration": "", "Insurance": "documents/OTC_Insurance_2026.pdf", "Annual Inspection": "",
      "Cab Card / IRP": "", "IFTA": "", "Lease Agreement": "", "KYU": "", "NY HUT": "",
      "Connecticut Permit": "", "Other Permits": ""
    }
  },
  {
    type: "Trailer", unit: "ST508825", driver: "", vin: "", plate: "",
    documents: {
      "Registration": "", "Insurance": "documents/OTC_Insurance_2026.pdf", "Annual Inspection": "",
      "Lease Agreement": "", "Other Permits": ""
    }
  }
];
