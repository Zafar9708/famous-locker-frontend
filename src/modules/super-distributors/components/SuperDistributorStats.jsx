import React from "react";

import {
  Icon,
} from "../../../components/Icon.jsx";

import {
  useSuperDistributorStats,
} from "../hooks/useSuperDistributorStats.js";

const metrics = [
  {
    key: "total",
    label: "Total super distributors",
    icon: "users",
  },
  {
    key: "active",
    label: "Active account status",
    icon: "check",
  },
  {
    key: "suspended",
    label: "Suspended account status",
    icon: "lock",
  },
];

export default function SuperDistributorStats({
  api,
  refreshKey,
}) {
  const {
    data,
    error,
  } = useSuperDistributorStats(
    api,
    refreshKey
  );

  return (
    <section
      className="sd-overview"
      aria-label="Super distributor statistics"
    >

      <div
        className="sd-metrics"
        aria-busy={!data && !error}
      >

        {metrics.map(
          ({ key, label, icon }) => (
            <article
              className="sd-metric"
              key={key}
            >

              <div className="sd-metric-top">

                <span>
                  {label}
                </span>

                <span className="sd-metric-icon">

                  <Icon
                    name={icon}
                    size={22}
                  />

                </span>

              </div>

              <strong>
                {data
                  ? data[key].toLocaleString("en-IN")
                  : "—"}
              </strong>

            </article>
          )
        )}

      </div>

      {error && (
        <p
          className="nw-feedback"
          role="alert"
        >
          {error}
        </p>
      )}

      <p className="sd-status-note">
        Counts use recorded account status.
        Activation and inherited restrictions
        appear under Effective status.
      </p>

    </section>
  );
}