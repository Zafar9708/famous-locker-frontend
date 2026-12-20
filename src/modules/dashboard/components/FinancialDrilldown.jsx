import React, {
  useEffect,
  useState,
} from "react";

import useDashboardRead from "../hooks/useDashboardRead.js";

import {
  reportCells,
  reports,
  reportSortValue,
} from "../dashboardData.js";

export default function FinancialDrilldown({
  api,
  filters,
  revision,
}) {
  const [kind, setKind] = useState("sales");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [retry, setRetry] = useState(0);
  const [sort, setSort] = useState(null);

  const { data, error, loading } = useDashboardRead(
    api,
    "/drilldown/" + kind,
    {
      ...filters,
      page,
      limit,
    },
    revision + ":" + retry
  );

  const rows = Array.isArray(data?.rows)
    ? data.rows
    : [];

  const total = Number.isSafeInteger(data?.total)
    ? data.total
    : 0;

  const pages = Math.max(
    1,
    Math.ceil(total / limit)
  );

  const visible = rows.filter((row) =>
    reportCells(kind, row)
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  useEffect(() => {
    if (data && page > pages) {
      setPage(pages);
    }
  }, [data, page, pages]);

  if (sort) {
    visible.sort((a, b) => {
      const x = reportSortValue(
        kind,
        a,
        sort.index
      );

      const y = reportSortValue(
        kind,
        b,
        sort.index
      );

      if (x == null) {
        return y == null ? 0 : 1;
      }

      if (y == null) {
        return -1;
      }

      const order =
        typeof x === "number" &&
        typeof y === "number"
          ? x - y
          : String(x).localeCompare(
              String(y),
              "en-IN",
              { numeric: true }
            );

      return order * sort.direction;
    });
  }

  return (
    <section className="ad-panel">
      {/* Report heading */}

      <div className="ad-section-head">
        <div>
          <h2>Financial drilldown</h2>

          <p className="ad-muted">
            Verified server records
          </p>
        </div>

        <button
          className="ad-btn ad-outline"
          type="button"
          disabled={loading}
          onClick={() => setRetry((n) => n + 1)}
        >
          Refresh report
        </button>
      </div>

      {/* Report controls */}

      <div className="ad-report-controls">
        <label>
          Report

          <select
            value={kind}
            onChange={(e) => {
              setKind(e.target.value);
              setPage(1);
              setSearch("");
              setSort(null);
            }}
          >
            {Object.entries(reports).map(
              ([key, report]) => (
                <option key={key} value={key}>
                  {report.label}
                </option>
              )
            )}
          </select>
        </label>

        <label>
          Search this page

          <input
            type="search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search records"
          />
        </label>

        <label>
          Rows per page

          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
              setSearch("");
            }}
          >
            {[10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Loading and error handling */}

      {loading ? (
        <p role="status">Loading records…</p>
      ) : error ? (
        <p className="ad-error" role="alert">
          {error}
        </p>
      ) : (
        <>
          {/* Financial report table */}

          <div className="ad-table-scroll">
            <table className="ad-table">
              <thead>
                <tr>
                  {reports[kind].heads.map(
                    (head, index) => (
                      <th
                        key={head}
                        scope="col"
                        aria-sort={
                          sort?.index === index
                            ? sort.direction === 1
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                      >
                        <button
                          className="ad-sort"
                          type="button"
                          onClick={() =>
                            setSort((previous) => ({
                              index,
                              direction:
                                previous?.index === index
                                  ? -previous.direction
                                  : 1,
                            }))
                          }
                        >
                          {head}{" "}
                          {sort?.index === index
                            ? sort.direction === 1
                              ? "↑"
                              : "↓"
                            : "↕"}
                        </button>
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {visible.map((row, i) => (
                  <tr key={row._id || i}>
                    {reportCells(kind, row).map(
                      (cell, j) => (
                        <td key={j}>{cell}</td>
                      )
                    )}
                  </tr>
                ))}

                {!visible.length && (
                  <tr>
                    <td
                      colSpan={
                        reports[kind].heads.length
                      }
                    >
                      No matching records.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Single server-side pagination */}

          <div className="ad-pagination">
            <small>
              {total} server records · Page {page} of{" "}
              {pages}
            </small>

            <div className="ad-actions">
              <button
                type="button"
                className="ad-btn ad-outline"
                disabled={page <= 1}
                onClick={() => {
                  setPage((n) => n - 1);
                  setSearch("");
                }}
              >
                Previous
              </button>

              <button
                type="button"
                className="ad-btn ad-outline"
                disabled={
                  page >= pages || page >= 10000
                }
                onClick={() => {
                  setPage((n) => n + 1);
                  setSearch("");
                }}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}