import React from "react";
import { Icon } from "../../../components/Icon.jsx";

export const roleLabels = {
  "super-distributor": "Super Distributor",
  distributor: "Distributor",
  retailer: "Retailer",
  staff: "Staff",
};

export default function NetworkSummary({ counts }) {
  if (!counts) return null;

  return (
    <div className="nw-summary">
      {Object.entries(counts).map(([role, value]) => (
        <article key={role} className="nw-stat">
          <div>
            <span>{roleLabels[role] || role}</span>

            <span className="nw-stat-icon">
              <Icon
                name={role === "staff" ? "user" : "users"}
                size={20}
              />
            </span>
          </div>

          <strong>
            {Number.isSafeInteger(value)
              ? value.toLocaleString("en-IN")
              : "—"}
          </strong>
        </article>
      ))}
    </div>
  );
}