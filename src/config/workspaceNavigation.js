import {
  aliases,
  canPage,
  nav,
} from "../services/workspace.js";

export const labels = {
  home: ["Dashboard", "home", "डैशबोर्ड"],
  network: ["Distribution network", "users", "वितरण नेटवर्क"],
  superdistributors: ["Super Distributors", "users", "सुपर वितरक"],
  distributors: ["Distributors", "users", "वितरक"],
  retailers: ["Retailers", "users", "रिटेलर"],

  customers: ["Customers", "users", "ग्राहक"],
  add: ["Add customer", "plus", "ग्राहक जोड़ें"],
  products: ["Products", "box", "उत्पाद"],
  inventory: ["Inventory", "box", "स्टॉक"],

  sales: ["EMI sales", "wallet", "ईएमआई बिक्री"],
  installments: ["Installments", "calendar", "किस्तें"],
  collections: ["Collections", "wallet", "वसूली"],
  wallet: ["Wallet", "wallet", "वॉलेट"],
  cashbook: ["Cashbook & expenses", "wallet", "कैशबुक"],

  devices: ["Devices", "phone", "डिवाइस"],
  codes: ["FES codes", "key", "एफईएस कोड"],
  history: ["Code history", "qr", "कोड इतिहास"],

  staff: ["Staff management", "users", "स्टाफ"],
  audit: ["Activity log", "file", "गतिविधि"],
  reports: ["Reports", "chart", "रिपोर्ट"],

  support: ["Call for service", "support", "सहायता"],
  notifications: ["Notifications", "bell", "सूचनाएं"],
  profile: ["Profile & settings", "user", "प्रोफाइल"],

  myproducts: ["My products", "phone", "मेरे उत्पाद"],
  payments: ["Payments", "wallet", "भुगतान"],
  receipts: ["Receipts", "file", "रसीदें"],
  agreement: ["Agreement", "file", "समझौता"],
};

const groups = [
  [
    "Overview",
    "अवलोकन",
    ["home"],
  ],
  [
    "Distribution",
    "वितरण",
    [
      "network",
      "superdistributors",
      "distributors",
      "retailers",
      "staff",
    ],
  ],
  [
    "Customers & stock",
    "ग्राहक और स्टॉक",
    [
      "customers",
      "add",
      "products",
      "inventory",
      "myproducts",
    ],
  ],
  [
    "Finance",
    "वित्त",
    [
      "sales",
      "installments",
      "collections",
      "wallet",
      "cashbook",
      "payments",
      "receipts",
      "agreement",
    ],
  ],
  [
    "Devices & codes",
    "डिवाइस और कोड",
    ["devices", "codes", "history"],
  ],
  [
    "Reports",
    "रिपोर्ट",
    ["reports", "audit"],
  ],
  [
    "Account",
    "खाता",
    ["notifications", "support", "profile"],
  ],
];

export function pageLabel(page, hindi = false) {
  return labels[page]?.[hindi ? 2 : 0] || page;
}

export function activePage(page) {
  return aliases[page] || page;
}

export function navigationGroups(actor, hindi = false) {
  const allowed = (nav[actor.role] || []).filter(
    (page) => canPage(actor, page)
  );

  const result = groups
    .map(([en, hi, pages]) => ({
      id: en,
      title: hindi ? hi : en,
      pages: pages.filter((page) => allowed.includes(page)),
    }))
    .filter((group) => group.pages.length > 0);

  const remaining = allowed.filter(
    (page) =>
      !result.some((group) => group.pages.includes(page))
  );

  if (remaining.length) {
    result.push({
      id: "other",
      title: hindi ? "अन्य" : "Other",
      pages: remaining,
    });
  }

  return result;
}

export function mobilePages(actor) {
  const pages =
    actor.role === "Customer"
      ? ["home", "installments", "support", "profile"]
      : (nav[actor.role] || []).includes("history") &&
          canPage(actor, "history")
        ? ["home", "support", "history", "profile"]
        : ["home", "customers", "support", "profile"];

  return pages.filter((page) => canPage(actor, page));
}