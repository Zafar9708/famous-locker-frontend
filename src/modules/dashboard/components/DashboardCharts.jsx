import React from "react";

import {
  codeSeries,
  donutGradient,
  salesSeries,
  metricValue,
} from "../dashboardData.js";

export default function DashboardCharts({
  metrics,
  counts,
}) {
  const sales = salesSeries(metrics);
  const codes = codeSeries(counts);

  const gradient = donutGradient(codes);

  const knownCodes = codes.every(
    (item) => item.value !== null
  );

  const total = knownCodes
    ? codes.reduce(
        (sum, item) => sum + item.value,
        0
      )
    : null;

  const maximum = Math.max(
    1,
    ...sales.map((item) => item.value ?? 0)
  );

  return (
    <div className="ad-chart-grid">
      {/* EMI sales bar chart */}

      <section className="ad-panel">
        <h2>EMI sales breakdown</h2>

        <p className="ad-muted">
          Number of sales · selected scope and date range
        </p>

        <div className="ad-bars">
          {sales.map((item) => (
            <div
              className="ad-bar-row"
              key={item.label}
            >
              <div>
                <span>{item.label}</span>

                <strong>
                  {item.value === null
                    ? "—"
                    : metricValue("", item.value)}
                </strong>
              </div>

              <div className="ad-track">
                {item.value !== null && (
                  <div
                    className="ad-fill"
                    style={{
                      width:
                        (item.value / maximum) * 100 + "%",
                      backgroundColor: item.color,
                    }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="ad-muted">
          — means unavailable or outside the selected scope.
        </p>
      </section>

      {/* FES donut chart */}

      <section className="ad-panel">
        <h2>FES code distribution</h2>

        <p className="ad-muted">
          Current inventory by code status
        </p>

        <div className="ad-donut-layout">
          <div
            className="ad-donut"
            role="img"
            aria-label={
              knownCodes
                ? "FES code inventory: " + total + " total"
                : "FES inventory unavailable"
            }
            style={
              gradient
                ? { background: gradient }
                : undefined
            }
          >
            <div className="ad-donut-center">
              <strong>
                {total === null
                  ? "—"
                  : metricValue("", total)}
              </strong>

              <small>Total codes</small>
            </div>
          </div>

          <ul className="ad-legend">
            {codes.map((item) => (
              <li key={item.label}>
                <span
                  className="ad-dot"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span>{item.label}</span>

                <strong>
                  {metricValue("", item.value)}
                </strong>
              </li>
            ))}
          </ul>
        </div>

        {!knownCodes && (
          <p className="ad-muted">
            Code status totals are incomplete.
          </p>
        )}
      </section>
    </div>
  );
}