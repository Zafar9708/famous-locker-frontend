import React from "react";

import { Icon } from "../../../components/Icon.jsx";

import { metricValue } from "../dashboardData.js";

/* ==========================================
   DASHBOARD METRIC CONFIGURATION
========================================== */

const metricCards = [
  ["Direct customers", "user"],
  ["Network customers", "users"],
  ["Total customers", "users"],
  ["Financed products", "box"],
  ["Registered devices", "phone"],

  ["Pending devices", "calendar"],
  ["Active devices", "phone"],
  ["Restricted devices", "lock"],
  ["Released devices", "unlock"],
  ["Online devices", "phone"],

  ["Offline devices", "power"],
  ["Today's activation", "check"],
  ["Super Distributors", "users"],
  ["Distributors", "users"],
  ["Retailers", "users"],

  ["Available codes", "key"],
  ["Used codes", "check"],
  ["Reserved codes", "lock"],
  ["Transferred codes", "refresh"],
  ["Direct EMI sales", "wallet"],

  ["Network business", "chart"],
  ["Today's collections", "wallet"],
  ["Overdue installments", "calendar"],
  ["Outstanding EMI", "wallet"],
  ["Wallet balance", "wallet"],

  ["Pending support requests", "support"],
];

/* ==========================================
   DASHBOARD METRICS COMPONENT
========================================== */

export default function DashboardMetrics({
  metrics,
  wallet,
  children,
}) {
  const known = new Set(
    metricCards.map(([name]) => name)
  );

  // Automatically display additional metrics
  // if they are returned by the backend.

  const extraCards = Object.keys(metrics || {})
    .filter((name) => !known.has(name))
    .map((name) => [name, "chart"]);

  return (
    <>
      {/* ==================================
          ALL DASHBOARD STATISTICS CARDS
      ================================== */}

      <section
        className="ad-metrics-section"
        aria-label="Dashboard overview"
      >
        <div className="ad-metrics-heading">
          <h2>Business statistics</h2>
        </div>

        <div className="ad-all-metrics-grid">
          {[...metricCards, ...extraCards].map(
            ([name, icon]) => {
              const metric = metrics?.[name];

              const value = metricValue(
                name,
                metric?.value
              );

              const unavailable = value === "—";

              return (
                <article
                  className="ad-metric-card"
                  key={name}
                >
                  {/* Card heading and icon */}

                  <div className="ad-metric-card-header">
                    <span className="ad-metric-label">
                      {name}
                    </span>

                    <span className="ad-metric-icon">
                      <Icon
                        name={icon}
                        size={20}
                      />
                    </span>
                  </div>

                  {/* Card value */}

                  <div className="ad-metric-card-body">
                    <strong
                      className="ad-metric-value"
                      title={value}
                    >
                      {value}
                    </strong>

                    {unavailable && (
                      <small className="ad-metric-note">
                        {metric?.reason ||
                          "Data unavailable"}
                      </small>
                    )}
                  </div>
                </article>
              );
            }
          )}
        </div>
      </section>

      {/* ==================================
          EXISTING BAR AND DONUT CHARTS
      ================================== */}

      {children}

      {/* ==================================
          WALLET OVERVIEW
      ================================== */}

      <section className="ad-panel">
        <h2>Wallet overview</h2>

        <dl className="ad-metric-list">
          <div>
            <dt>Available balance</dt>

            <dd>
              {metricValue(
                "Wallet balance",
                wallet?.available
              )}
            </dd>
          </div>

          <div>
            <dt>Reserved balance</dt>

            <dd>
              {metricValue(
                "Wallet balance",
                wallet?.reserved
              )}
            </dd>
          </div>

          <div>
            <dt>Wallet accounts</dt>

            <dd>
              {metricValue(
                "",
                wallet?.accounts
              )}
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}