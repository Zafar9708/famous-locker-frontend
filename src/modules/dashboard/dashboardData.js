const moneyMetrics = new Set([
  "Today's collections",
  "Outstanding EMI",
  "Wallet balance",
]);

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const count = new Intl.NumberFormat("en-IN");

export const validCount = (value) =>
  Number.isSafeInteger(value) && value >= 0;

export const rupees = (value) =>
  Number.isSafeInteger(value)
    ? currency.format(value / 100)
    : "—";

export function metricValue(name, value) {
  return moneyMetrics.has(name)
    ? rupees(value)
    : validCount(value)
      ? count.format(value)
      : "—";
}

export const metricMap = (metrics) =>
  Object.fromEntries(
    (Array.isArray(metrics) ? metrics : []).map(
      (metric) => [metric.name, metric]
    )
  );

export const primaryMetrics = [
  ["Total customers", "users"],
  ["Financed products", "box"],
  ["Outstanding EMI", "wallet"],
  ["Today's collections", "calendar"],
];

export const metricGroups = [
  [
    "Customer activity",
    [
      "Direct customers",
      "Network customers",
      "Pending support requests",
    ],
  ],
  [
    "Distribution network",
    [
      "Super Distributors",
      "Distributors",
      "Retailers",
    ],
  ],
  [
    "Finance & FES",
    [
      "Overdue installments",
      "Wallet balance",
      "Direct EMI sales",
      "Network business",
      "Available codes",
      "Used codes",
      "Reserved codes",
      "Transferred codes",
    ],
  ],
  [
    "Device overview",
    [
      "Registered devices",
      "Pending devices",
      "Active devices",
      "Restricted devices",
      "Released devices",
      "Online devices",
      "Offline devices",
      "Today's activation",
    ],
  ],
];

export function salesSeries(metrics) {
  return [
    {
      label: "Direct sales",
      value: metrics["Direct EMI sales"]?.value,
      color: "#7639f5",
    },
    {
      label: "Network sales",
      value: metrics["Network business"]?.value,
      color: "#b69afa",
    },
  ].map((item) => ({
    ...item,
    value: validCount(item.value) ? item.value : null,
  }));
}

export function codeSeries(counts) {
  return [
    ["Available", "available", "#7639f5"],
    ["Reserved", "reserved", "#b69afa"],
    ["Used", "consumed", "#5720d0"],
    ["Disabled", "disabled", "#88799e"],
    ["Invalid", "invalid", "#d8cde9"],
  ].map(([label, key, color]) => ({
    label,
    color,
    value: validCount(counts?.[key])
      ? counts[key]
      : null,
  }));
}

export function donutGradient(series) {
  if (series.some((item) => !validCount(item.value))) {
    return null;
  }

  const total = series.reduce(
    (sum, item) => sum + item.value,
    0
  );

  if (!Number.isSafeInteger(total) || total === 0) {
    return null;
  }

  let cursor = 0;

  return (
    "conic-gradient(" +
    series
      .map((item) => {
        const start = cursor;

        cursor += (item.value / total) * 100;

        return (
          item.color +
          " " +
          start +
          "% " +
          cursor +
          "%"
        );
      })
      .join(",") +
    ")"
  );
}

export const reports = {
  sales: {
    label: "EMI sales",
    heads: ["Invoice reference", "Created date"],
  },
  loans: {
    label: "Loan accounts",
    heads: [
      "Loan account",
      "Outstanding",
      "Status",
      "Created date",
    ],
  },
  collections: {
    label: "Collections",
    heads: ["Payment method", "Received", "Created date"],
  },
};

export function reportCells(kind, row) {
  const parsed = row.createdAt
    ? new Date(row.createdAt)
    : null;

  const date =
    parsed && Number.isFinite(+parsed)
      ? parsed.toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
        })
      : "—";

  if (kind === "sales") {
    return [
      row.invoiceLabel || "—",
      date,
    ];
  }

  if (kind === "loans") {
    return [
      row.accountNumber || "—",
      rupees(row.outstandingAmount),
      row.status || "—",
      date,
    ];
  }

  return [
    row.method || "—",
    rupees(row.amount),
    date,
  ];
}

export function reportSortValue(kind, row, index) {
  const fields =
    kind === "sales"
      ? ["invoiceLabel", "createdAt"]
      : kind === "loans"
        ? [
            "accountNumber",
            "outstandingAmount",
            "status",
            "createdAt",
          ]
        : ["method", "amount", "createdAt"];

  const field = fields[index];

  if (field === "createdAt") {
    return row[field] ? Date.parse(row[field]) : null;
  }

  return row[field] ?? null;
}