import React, { useState } from "react";
import { Button } from "../../../components/UI.jsx";
import { useT } from "../../../features/i18n.jsx";

function cellText(value) {
  if (value == null) return "";

  if (React.isValidElement(value)) {
    return value.props.value != null
      ? String(value.props.value)
      : cellText(value.props.children);
  }

  if (Array.isArray(value)) {
    return value.map(cellText).join(" ");
  }

  return String(value);
}

export function NetworkTable({
  heads,
  rows,
  rowKeys = [],
  actionColumn = false,
  searchable = false,
}) {
  const t = useT();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(null);

  const items = rows
    .map((cells, index) => ({
      cells,
      key: rowKeys[index] ?? index,
    }))
    .filter(({ cells }) =>
      cells.some((cell) =>
        cellText(cell)
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
    );

  if (sort) {
    items.sort(
      (a, b) =>
        cellText(a.cells[sort.index]).localeCompare(
          cellText(b.cells[sort.index]),
          "en-IN",
          { numeric: true }
        ) * sort.direction
    );
  }

  return (
    <div className="nw-table-section">

      {searchable && (
        <label className="nw-page-search">
          Find on this page

          <input
            type="search"
            value={search}
            placeholder="Search displayed records"
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      )}

      <div
        className="nw-table-scroll"
        tabIndex={0}
        role="region"
        aria-label="Scrollable records table"
      >
        <table className="nw-table">

          <thead>
            <tr>
              {heads.map((head, index) => (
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
                  {actionColumn &&
                  index === heads.length - 1 ? (
                    t(head)
                  ) : (
                    <button
                      type="button"
                      className="nw-sort"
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
                      {t(head)}

                      {sort?.index === index
                        ? sort.direction === 1
                          ? " ↑"
                          : " ↓"
                        : ""}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {items.length ? (
              items.map(({ cells, key }) => (
                <tr key={key}>
                  {cells.map((cell, index) => (
                    <td key={index}>
                      {cell ?? "—"}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={heads.length}
                  className="nw-empty"
                >
                  No records found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export function NetworkPager({
  page,
  total,
  limit = 20,
  onPage,
  busy,
  children,
}) {
  const pages = Math.max(
    1,
    Math.ceil(total / limit)
  );

  return (
    <div className="nw-pagination">

      <small>
        {total} records · Page {page} of {pages}
      </small>

      <div className="nw-actions">

        <Button
          kind="outline"
          disabled={busy || page <= 1}
          onClick={() => onPage(page - 1)}
        >
          Previous
        </Button>

        <Button
          kind="outline"
          disabled={
            busy ||
            page >= pages ||
            page >= 10000
          }
          onClick={() => onPage(page + 1)}
        >
          Next
        </Button>

        {children}

      </div>
    </div>
  );
}