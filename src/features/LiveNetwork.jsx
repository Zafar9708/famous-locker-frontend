import React from "react";

import {
  Button,
  Card,
  Heading,
  Field,
  Table,
  Status,
  values,
  money,
} from "../components/UI.jsx";

import { downloadXlsx } from "./xlsx.js";

import {
  networkRoles,
  permissionList,
  profilePayload,
} from "./network-policy.js";

import NetworkSummary, {
  roleLabels,
} from "../modules/network/components/NetworkSummary.jsx";

import {
  NetworkTable,
  NetworkPager,
} from "../modules/network/components/NetworkTable.jsx";

import "../modules/network/network.css";

/* ======================================================
   DOCUMENT DOWNLOAD
====================================================== */

function download(data) {
  const url = URL.createObjectURL(
    new Blob(
      [
        Uint8Array.from(
          atob(data.base64),
          (x) => x.charCodeAt(0)
        ),
      ],
      { type: data.mime }
    )
  );

  const a = document.createElement("a");

  a.href = url;
  a.download = data.filename || data.name || "document";
  a.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ======================================================
   API DATA FETCHING
====================================================== */

function useRead(api, path, query) {
  const [result, setResult] = React.useState(null);

  const [version, reload] = React.useReducer(
    (n) => n + 1,
    0
  );

  const key = JSON.stringify(query || {});

  const identity = JSON.stringify([
    path,
    key,
    version,
  ]);

  React.useEffect(() => {
    if (!path) return;

    let active = true;

    const controller = new AbortController();

    api(path, {
      query: JSON.parse(key),
      signal: controller.signal,
    })
      .then((r) => {
        if (active) {
          setResult({
            identity,
            data: r.data,
            error: "",
          });
        }
      })
      .catch((e) => {
        if (active) {
          setResult({
            identity,
            data: null,
            error: e.message,
          });
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [api, path, key, version]);

  return {
    data:
      path && result?.identity === identity
        ? result.data
        : null,

    error:
      path && result?.identity === identity
        ? result.error
        : "",

    reload, version,
  };
}

/* ======================================================
   REUSABLE PROFILE FIELDS
====================================================== */

function ProfileFields({ p = {}, staff = false }) {
  return (
    <div className="formgrid">

      <Field
        label="Name"
        name="name"
        value={p.name}
      />

      {!staff && (
        <Field
          label="Business name"
          name="businessName"
          value={p.businessName}
        />
      )}

      <Field
        label="Email"
        name="email"
        type="email"
        required={false}
        value={p.email}
      />

      <Field
        label="Alternate mobile"
        name="alternateMobile"
        type="tel"
        required={false}
        value={p.alternateMobile}
      />

      <Field
        label="Address"
        name="address"
        required={false}
        value={p.address}
      />

      <Field
        label="City"
        name="city"
        required={false}
        value={p.city}
      />

      <Field
        label="State"
        name="state"
        required={false}
        value={p.state}
      />

      <Field
        label="PIN"
        name="pin"
        required={false}
        value={p.pin}
        pattern="[0-9]{6}"
      />

      <Field
        label="GSTIN"
        name="gstin"
        required={false}
        value={p.gstin}
      />

    </div>
  );
}

/* ======================================================
   STAFF PERMISSIONS
====================================================== */

function Permissions({ selected = [] }) {
  return (
    <fieldset>

      <legend>Action permissions</legend>

      <div className="fc-pills">

        {permissionList.map((p) => (
          <label
            key={p}
            className="fc-permission"
          >
            <input
              type="checkbox"
              name="permission"
              value={p}
              defaultChecked={selected.includes(p)}
            />

            {p}
          </label>
        ))}

      </div>

    </fieldset>
  );
}

/* ======================================================
   MAIN DISTRIBUTION NETWORK
====================================================== */

export default function LiveNetwork({
  ctx,
  staff = false,
  forcedRole,
  pageConfig = {},
}) {
  const api = ctx.networkApi;

  const [role, setRole] = React.useState(
    staff ? "staff" : networkRoles[forcedRole] || ""
  );

  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState("");

  const [page, setPage] = React.useState(1);
  const [limit, setLimit] = React.useState(20);

  const [detail, setDetail] = React.useState(null);
  const [create, setCreate] = React.useState(false);

  const [message, setMessage] = React.useState("");
  const [invitation, setInvitation] = React.useState("");

  const [busy, setBusy] = React.useState(false);
  const [template, setTemplate] = React.useState("");

  const lock = React.useRef(false);

  const createRef = React.useRef(null);
  const detailRef = React.useRef(null);
  const invitationRef = React.useRef(null);

  /* Account filters */

  const query = {
    page,
    limit,

    ...(role ? { role } : {}),

    ...(search ? { search } : {}),

    ...(status ? { status } : {}),
  };

  /* Live API data */

  const list = useRead(
    api,
    "/accounts",
    query
  );

  const dash = useRead(
    api,
    "/dashboard"
  );

  const record = useRead(
    api,
    detail ? "/accounts/" + detail : null
  );

  const files = useRead(
    api,

    detail &&
      record.data &&
      list.data?.rows.some(
        (r) => r.id === detail && r.manageable
      )
      ? "/accounts/" + detail + "/files"
      : null
  );

  const templates = useRead(
    api,
    staff ? "/staff-roles" : null
  );

  /* Auto-scroll to account creation form */

  React.useEffect(() => {
    if (create) {
      createRef.current?.scrollIntoView({
        block: "start",
      });

      createRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [create]);

  /* Auto-scroll to account details */

  React.useEffect(() => {
    if (detail) {
      detailRef.current?.scrollIntoView({
        block: "start",
      });

      detailRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [detail]);

  /* Auto-scroll to the activation code */

  React.useEffect(() => {
    if (invitation) {
      invitationRef.current?.scrollIntoView({
        block: "start",
      });

      invitationRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [invitation]);

  /* ======================================================
     PERFORMANCE REPORT
  ====================================================== */

  const [perfFrom, setPerfFrom] = React.useState("");
  const [perfTo, setPerfTo] = React.useState("");
  const [perfPage, setPerfPage] = React.useState(1);

  const performance = useRead(
    api,
    "/performance",
    {
      page: perfPage,
      limit: 20,

      ...(role ? { role } : {}),

      ...(perfFrom ? { from: perfFrom } : {}),

      ...(perfTo ? { to: perfTo } : {}),
    }
  );

  React.useEffect(() => {
    setPerfPage(1);
  }, [role]);

  const audit = useRead(
    api,
    "/audit",
    {
      page: 1,
      limit: 20,
    }
  );

  /* Keep pagination within the available records */

  React.useEffect(() => {
    if (
      list.data &&
      page >
        Math.max(
          1,
          Math.ceil(list.data.total / limit)
        )
    ) {
      setPage(
        Math.max(
          1,
          Math.ceil(list.data.total / limit)
        )
      );

      setDetail(null);
    }
  }, [list.data, page, limit]);

  React.useEffect(() => {
    if (
      performance.data &&
      perfPage >
        Math.max(
          1,
          Math.ceil(performance.data.total / 20)
        )
    ) {
      setPerfPage(
        Math.max(
          1,
          Math.ceil(performance.data.total / 20)
        )
      );
    }
  }, [performance.data, perfPage]);

  /* Account management permission */

  const managed = list.data?.rows.some(
    (r) => r.id === detail && r.manageable
  );

  const r = record.data;

  /* API mutation handling */

  async function action(fn) {
    if (lock.current) return;

    lock.current = true;

    setBusy(true);
    setMessage("");

    try {
      await fn();

      list.reload();
      record.reload();
      files.reload();
      dash.reload();
      templates.reload();
      performance.reload();
      audit.reload();
    } catch (e) {
      setMessage(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  const Summary = pageConfig.Summary;
  const write = (
    path,
    body,
    method = "POST"
  ) =>
    api(path, {
      method,
      body,
    });

  const createRoles = (
    list.data?.createRoles || []
  ).filter((x) =>
    staff
      ? x === "staff"
      : x !== "staff" &&
        (!forcedRole || x === role)
  );

  /* ======================================================
     MAIN PAGE UI
  ====================================================== */

  return (
    <div className="nw-page">

      {/* ==================================================
          PAGE HEADER
      ================================================== */}

      <header className="nw-header">

        <div>
          <h1>
            {pageConfig.title || (staff ? "Staff management" : forcedRole ? (roleLabels[networkRoles[forcedRole]] || forcedRole) + "s" : "Distribution network")}
          </h1>

          <p>{pageConfig.description || "Manage accounts and authorized business hierarchy"}</p>
        </div>

        <Button
          disabled={!createRoles.length || busy}
          onClick={() => {
            setCreate((v) => !v);
            setInvitation("");
            setTemplate("");
            setMessage("");
          }}
        >
          {create ? "Close form" : (pageConfig.addLabel || "Add account")}
        </Button>

      </header>

      {/* Success and error feedback */}

      {message && !create && (
        <p
          className="nw-feedback"
          role="status"
        >
          {message}
        </p>
      )}

      {/* ==================================================
          PRIVATE ACTIVATION INVITATION
      ================================================== */}

      {invitation && (
        <section
          className="nw-panel nw-invite-panel"
          ref={invitationRef}
          tabIndex={-1}
        >

          <h3>
            Private activation code — valid 24 hours
          </h3>

          <p>
            Share securely with the verified account holder
            only. No message has been sent automatically.
          </p>

          <input
            className="nw-invitation"
            readOnly
            value={invitation}
            aria-label="Activation code"
          />

          <div className="nw-actions">
            <Button onClick={() => setInvitation("")}>
              Hide code
            </Button>
          </div>

        </section>
      )}

      {/* ==================================================
          NETWORK STATISTICS CARDS
      ================================================== */}

      {!Summary && dash.error && <p className="nw-feedback" role="alert">{dash.error}</p>}
      {Summary ? <Summary api={api} refreshKey={dash.version} /> : <NetworkSummary counts={dash.data?.counts} />}

      {/* ==================================================
          ADD ACCOUNT FORM
      ================================================== */}

      {create && (
        <section
          className="nw-panel nw-create-panel"
          ref={createRef}
          tabIndex={-1}
        >

          <div className="nw-panel-head">

            <div>
              <h2>{pageConfig.addLabel || "Add account"}</h2>

              <p>
                Create an authorized account and secure
                activation invitation.
              </p>
            </div>

            <Button
              kind="outline"
              disabled={busy}
              onClick={() => setCreate(false)}
            >
              Cancel
            </Button>

          </div>

          <form
            className="form nw-create-form"

            onSubmit={(e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const v = values(e);

              const perms = new FormData(
                form
              ).getAll("permission");

              action(async () => {
                const result = await write(
                  "/accounts",
                  {
                    role: staff ? "staff" : v.role,
                    mobile: v.mobile,
                    profile: profilePayload(v),
                    permissions: perms,
                    requestKey: crypto.randomUUID(),
                  }
                );

                setInvitation(
                  result.data.invitation || ""
                );

                setCreate(false);

                setMessage(
                  result.data.invitation
                    ? "Account created; activation required."
                    : "Account already exists; use reissue invitation if needed."
                );
              });
            }}
          >

            {/* Account information */}

            <fieldset
              className="nw-form-section"
              disabled={busy}
            >

              <legend>
                Account information
              </legend>

              <div className="nw-form-grid">

                {!staff && (
                  <Field
                    name="role"
                    label="Role"

                    options={createRoles.map(
                      (value) => ({
                        value,

                        label:
                          roleLabels[value] || value,
                      })
                    )}

                    value={
                      createRoles.length === 1
                        ? createRoles[0]
                        : ""
                    }
                  />
                )}

                <Field
                  name="mobile"
                  label="Mobile number"
                  type="tel"
                />

              </div>

            </fieldset>

            {/* Profile information */}

            <fieldset
              className="nw-form-section"
              disabled={busy}
            >

              <legend>
                Profile and business details
              </legend>

              <ProfileFields
                staff={staff}
              />

            </fieldset>

            {/* Staff permission configuration */}

            {staff && (
              <fieldset
                className="nw-form-section"
                disabled={busy}
              >

                <legend>
                  Staff access
                </legend>

                <label>
                  Permission template

                  <select
                    value={template}
                    onChange={(e) =>
                      setTemplate(e.target.value)
                    }
                  >

                    <option value="">
                      Custom
                    </option>

                    {(templates.data || []).map(
                      (t) => (
                        <option
                          key={t._id}
                          value={t._id}
                        >
                          {t.name}
                        </option>
                      )
                    )}

                  </select>

                </label>

                <Permissions
                  key={template}

                  selected={
                    templates.data?.find(
                      (t) => t._id === template
                    )?.permissions || []
                  }
                />

              </fieldset>
            )}

            {/* Form feedback */}

            {message && (
              <p
                className="nw-feedback"
                role="status"
              >
                {message}
              </p>
            )}

            {/* Form action buttons */}

            <div className="nw-form-footer">

              <Button
                kind="outline"
                disabled={busy}
                onClick={() => setCreate(false)}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={
                  busy || !createRoles.length
                }
              >
                {busy
                  ? "Creating…"
                  : "Create secure invitation"}
              </Button>

            </div>

          </form>

        </section>
      )}

      {/* ==================================================
          ACCOUNT DIRECTORY
      ================================================== */}

      <Card className="nw-directory">

        <div className="nw-panel-head">

          <div>
            <h2>{pageConfig.directoryTitle || "Account directory"}</h2>

            <p>
              Search and manage accounts within your
              permitted hierarchy.
            </p>
          </div>

          <Button
            kind="outline"
            disabled={busy}
            onClick={() => { list.reload(); dash.reload(); }}
          >
            Refresh
          </Button>

        </div>

        {/* Account filters */}

        <div className="nw-filter-grid">

          <label>

            Search name

            <input
              type="search"
              placeholder="Enter account name"
              value={search}
              maxLength={100}

              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
                setDetail(null);
              }}
            />

          </label>

          {!staff && !forcedRole && (
            <label>

              Role

              <select
                value={role}

                onChange={(e) => {
                  setRole(e.target.value);
                  setPage(1);
                  setDetail(null);
                }}
              >

                <option value="">
                  All roles
                </option>

                {Object.entries(roleLabels).map(
                  ([value, label]) => (
                    <option
                      key={value}
                      value={value}
                    >
                      {label}
                    </option>
                  )
                )}

              </select>

            </label>
          )}

          <label>

            Account status

            <select
              value={status}

              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
                setDetail(null);
              }}
            >

              <option value="">
                All statuses
              </option>

              <option value="active">
                Active
              </option>

              <option value="suspended">
                Suspended
              </option>

            </select>

          </label>

          <label>

            Rows per page

            <select
              value={limit}

              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
                setDetail(null);
              }}
            >

              {[10, 20, 50].map((n) => (
                <option
                  key={n}
                  value={n}
                >
                  {n}
                </option>
              ))}

            </select>

          </label>

          <Button
            kind="outline"

            onClick={() => {
              setSearch("");
              setStatus("");

              setRole(
                staff
                  ? "staff"
                  : networkRoles[forcedRole] || ""
              );

              setPage(1);
              setDetail(null);
            }}
          >
            Reset filters
          </Button>

        </div>

        {/* Accounts table */}

        {list.error ? (
          <p role="alert">
            {list.error}
          </p>
        ) : !list.data ? (
          <p role="status">
            Loading accounts…
          </p>
        ) : (
          <>

            <NetworkTable
              key={JSON.stringify(query)}

              heads={[
                "Name",
                "Business",
                "Role",
                "Mobile",
                "Effective status",
                "Action",
              ]}

              rowKeys={list.data.rows.map(
                (x) => x.id
              )}

              actionColumn

              rows={list.data.rows.map((x) => [
                x.name,
                x.businessName,

                roleLabels[x.role] || x.role,

                x.mobile,

                <Status
                  value={x.effectiveStatus}
                />,

                <Button
                  kind="outline"

                  onClick={() => {
                    setDetail(x.id);
                    setInvitation("");
                  }}
                >
                  View
                </Button>,
              ])}
            />

            {/* Single server-side pagination */}

            <NetworkPager
              page={page}
              total={list.data.total}
              limit={limit}
              busy={busy}

              onPage={(p) => {
                setPage(p);
                setDetail(null);
              }}
            >

              {/* PDF export */}

              <Button
                disabled={busy}

                onClick={() =>
                  action(async () =>
                    download(
                      (
                        await api(
                          "/report-export",
                          {
                            query: {
                              ...query,
                              format: "pdf",
                            },
                          }
                        )
                      ).data
                    )
                  )
                }
              >
                PDF page
              </Button>

              {/* Excel export */}

              <Button
                disabled={busy}

                onClick={() =>
                  downloadXlsx(pageConfig.exportFilename || "network-accounts.xlsx",
                    [
                      [
                        "Name",
                        "Business",
                        "Role",
                        "Status",
                      ],

                      ...list.data.rows.map((x) => [
                        x.name,
                        x.businessName,
                        x.role,
                        x.effectiveStatus,
                      ]),
                    ]
                  )
                }
              >
                Excel page
              </Button>

            </NetworkPager>

          </>
        )}

      </Card>

      {/* ==================================================
          ACCOUNT DETAILS AND PROFILE MANAGEMENT
      ================================================== */}

      {detail && (
        <section
          className="nw-panel nw-detail"
          ref={detailRef}
          tabIndex={-1}
        >

          {record.error ? (
            <p role="alert">
              {record.error}
            </p>
          ) : !r ? (
            <p>
              Loading profile…
            </p>
          ) : (
            <>

              <Heading
                title={r.name}
                subtitle={r.effectiveStatus}
              >

                <Button
                  onClick={() => {
                    setDetail(null);
                    setInvitation("");
                  }}
                >
                  Close
                </Button>

              </Heading>

              <p>
                {r.businessName} · {r.role} · {r.mobile}
              </p>

              {managed && (
                <>

                  {/* Edit profile */}

                  <form
                    key={r.id + ":" + r.revision}
                    className="form"

                    onSubmit={(e) => {
                      e.preventDefault();

                      const v = values(e);

                      const perms = new FormData(
                        e.currentTarget
                      ).getAll("permission");

                      action(async () => {
                        await write(
                          "/accounts/" + r.id,
                          {
                            profile: profilePayload({
                              ...r.profile,
                              ...v,
                            }),

                            permissions: perms,
                            revision: r.revision,
                          },
                          "PUT"
                        );

                        setMessage(
                          "Profile saved; previous sessions revoked."
                        );
                      });
                    }}
                  >

                    <ProfileFields
                      p={{
                        name: r.name,
                        businessName: r.businessName,
                        ...r.profile,
                      }}

                      staff={r.role === "staff"}
                    />

                    {r.role === "staff" && (
                      <Permissions
                        selected={r.permissions}
                      />
                    )}

                    <Button
                      type="submit"
                      disabled={busy}
                    >
                      Save profile
                    </Button>

                  </form>

                  {/* Account status management */}

                  <Button
                    disabled={busy}

                    onClick={() => {
                      if (
                        confirm("Change account status?")
                      ) {
                        action(async () => {
                          await write(
                            "/accounts/" +
                              r.id +
                              "/status",

                            {
                              status:
                                r.status === "active"
                                  ? "suspended"
                                  : "active",
                            }
                          );

                          setMessage(
                            "Account status updated."
                          );
                        });
                      }
                    }}
                  >
                    {r.status === "active"
                      ? "Suspend account"
                      : "Restore account"}
                  </Button>

                  {/* Reissue invitation */}

                  {r.setupPending && (
                    <Button
                      disabled={
                        busy || r.status !== "active"
                      }

                      onClick={() =>
                        action(async () =>
                          setInvitation(
                            (
                              await write(
                                "/accounts/" +
                                  r.id +
                                  "/invite",
                                {}
                              )
                            ).data.invitation
                          )
                        )
                      }
                    >
                      Reissue invitation
                    </Button>
                  )}

                  {/* ======================================
                      PRIVATE KYC DOCUMENTS
                  ====================================== */}

                  <h3>
                    Private KYC documents
                  </h3>

                  {files.error && (
                    <p role="alert">
                      {files.error}
                    </p>
                  )}

                  <p>
                    Independent documentary review only;
                    not government identity verification
                    or automatic account activation.
                    Reviewed evidence cannot be deleted here.
                  </p>

                  <Table
                    heads={[
                      "File",
                      "Review",
                      "Action",
                    ]}

                    rows={(files.data || []).map(
                      (x) => [
                        x.name,

                        <>
                          {x.kycDecision ||
                            (!x.uploadedBy
                              ? "Legacy — upload again"
                              : "Pending")}

                          {x.kycNote && (
                            <small>
                              {" · " + x.kycNote}
                            </small>
                          )}
                        </>,

                        <>

                          {/* Download document */}

                          <Button
                            disabled={busy}

                            onClick={() =>
                              action(async () =>
                                download(
                                  (
                                    await api(
                                      "/accounts/" +
                                        r.id +
                                        "/files/" +
                                        x._id
                                    )
                                  ).data
                                )
                              )
                            }
                          >
                            Download
                          </Button>

                          {/* Remove unreviewed document */}

                          {!x.kycDecision && (
                            <Button
                              disabled={busy}

                              onClick={() => {
                                if (
                                  confirm(
                                    "Remove this document?"
                                  )
                                ) {
                                  action(() =>
                                    api(
                                      "/accounts/" +
                                        r.id +
                                        "/files/" +
                                        x._id,

                                      {
                                        method: "DELETE",
                                      }
                                    )
                                  );
                                }
                              }}
                            >
                              Remove
                            </Button>
                          )}

                          {/* Independent KYC review */}

                          {x.reviewable && (
                            <form
                              className="form"

                              onSubmit={(e) => {
                                e.preventDefault();

                                const v = values(e);

                                action(async () => {
                                  await write(
                                    "/accounts/" +
                                      r.id +
                                      "/files/" +
                                      x._id +
                                      "/review",

                                    {
                                      decision: v.decision,
                                      note: v.note,

                                      reviewed:
                                        v.reviewed === "on",
                                    }
                                  );

                                  setMessage(
                                    "Independent documentary review recorded."
                                  );
                                });
                              }}
                            >

                              <Field
                                name="decision"
                                label="KYC decision"
                                options={[
                                  "approved",
                                  "rejected",
                                ]}
                              />

                              <Field
                                name="note"
                                label="Review reason"
                                minLength={8}
                                maxLength={300}
                              />

                              <label>
                                <input
                                  type="checkbox"
                                  name="reviewed"
                                  required
                                />

                                I independently checked
                                this document
                              </label>

                              <Button
                                type="submit"
                                disabled={busy}
                              >
                                Record review
                              </Button>

                            </form>
                          )}

                        </>,
                      ]
                    )}
                  />

                  {/* Upload KYC document */}

                  <form
                    className="form"

                    onSubmit={(e) => {
                      e.preventDefault();

                      const form = e.currentTarget;

                      const file = new FormData(
                        form
                      ).get("file");

                      action(async () => {
                        if (
                          !file?.size ||
                          file.size > 2 * 1024 * 1024
                        ) {
                          throw Error(
                            "Select a PDF or image up to 2 MB"
                          );
                        }

                        const bytes = new Uint8Array(
                          await file.arrayBuffer()
                        );

                        let binary = "";

                        for (
                          let i = 0;
                          i < bytes.length;
                          i += 8192
                        ) {
                          binary += String.fromCharCode(
                            ...bytes.subarray(
                              i,
                              i + 8192
                            )
                          );
                        }

                        await write(
                          "/accounts/" +
                            r.id +
                            "/files",

                          {
                            kind: "document",
                            name: file.name,
                            mime: file.type,
                            base64: btoa(binary),
                          }
                        );

                        form.reset();

                        setMessage(
                          "Document uploaded."
                        );
                      });
                    }}
                  >

                    <input
                      name="file"
                      type="file"
                      accept="application/pdf,image/png,image/jpeg"
                      required
                    />

                    <Button
                      type="submit"
                      disabled={busy}
                    >
                      Upload document
                    </Button>

                  </form>

                </>
              )}

            </>
          )}

        </section>
      )}

      {/* ==================================================
          STAFF PERMISSION TEMPLATES
      ================================================== */}

      {staff && (
        <Card>

          <h3>
            Permission templates
          </h3>

          {templates.error && (
            <p>
              {templates.error}
            </p>
          )}

          <Table
            heads={[
              "Template",
              "Permissions",
            ]}

            rows={(templates.data || []).map(
              (t) => [
                t.name,
                t.permissions.join(", "),
              ]
            )}
          />

          <form
            className="form"

            onSubmit={(e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const v = values(e);

              const perms = new FormData(
                form
              ).getAll("permission");

              action(async () => {
                await write(
                  "/staff-roles",
                  {
                    name: v.name,
                    permissions: perms,
                  }
                );

                form.reset();
              });
            }}
          >

            <Field
              name="name"
              label="Template name"
            />

            <Permissions />

            <Button
              disabled={busy}
              type="submit"
            >
              Create template
            </Button>

          </form>

        </Card>
      )}

      {/* ==================================================
          SALES AND COLLECTION PERFORMANCE
      ================================================== */}

      <Card className="nw-performance">

        <div className="nw-panel-head">

          <div>

            <h2>
              Recorded sales and collection performance
            </h2>

            <p>
              Posted records only. Dates reflect posting
              time (IST).
            </p>

          </div>

          <Button
            kind="outline"

            onClick={() => {
              setPerfFrom("");
              setPerfTo("");
              setPerfPage(1);
            }}
          >
            All dates
          </Button>

        </div>

        {/* Date filters */}

        <div className="nw-filter-grid nw-date-grid">

          <label>

            From date (IST)

            <input
              type="date"
              value={perfFrom}
              max={perfTo || undefined}

              onChange={(e) => {
                setPerfFrom(e.target.value);
                setPerfPage(1);
              }}
            />

          </label>

          <label>

            To date (IST)

            <input
              type="date"
              value={perfTo}
              min={perfFrom || undefined}

              onChange={(e) => {
                setPerfTo(e.target.value);
                setPerfPage(1);
              }}
            />

          </label>

        </div>

        {/* Performance table */}

        {performance.error ? (
          <p role="alert">
            {performance.error}
          </p>
        ) : !performance.data ? (
          <p role="status">
            Loading performance…
          </p>
        ) : (
          <>

            <NetworkTable
              key={JSON.stringify([
                role,
                perfFrom,
                perfTo,
                perfPage,
              ])}

              searchable

              heads={[
                "Account",
                "Sales recorded",
                "Collections recorded",
                "Collected amount",
              ]}

              rowKeys={performance.data.rows.map(
                (x) => x.id
              )}

              rows={performance.data.rows.map(
                (x) => [
                  x.name,
                  x.sales,
                  x.collections,

                  Number.isSafeInteger(x.amount)
                    ? money(x.amount / 100)
                    : "—",
                ]
              )}
            />

            <NetworkPager
              page={perfPage}
              total={performance.data.total}
              onPage={setPerfPage}
              busy={busy}
            />

          </>
        )}

      </Card>

      {/* ==================================================
          RECENT NETWORK AUDIT
      ================================================== */}

      <Card className="nw-audit">

        <div className="nw-panel-head">

          <h2>
            Recent network audit
          </h2>

          <Button
            kind="outline"
            onClick={audit.reload}
          >
            Refresh
          </Button>

        </div>

        {audit.error ? (
          <p role="alert">
            {audit.error}
          </p>
        ) : !audit.data ? (
          <p role="status">
            Loading audit…
          </p>
        ) : (
          <NetworkTable
            heads={[
              "Action",
              "Time",
            ]}

            rowKeys={audit.data.rows.map(
              (x) => x._id
            )}

            rows={audit.data.rows.map((x) => [
              x.event,

              new Date(
                x.createdAt
              ).toLocaleString(
                "en-IN",
                {
                  timeZone: "Asia/Kolkata",
                }
              ),
            ])}
          />
        )}

      </Card>

    </div>
  );
}

/* ======================================================
   ACCOUNT SECURITY
====================================================== */

export function NetworkSecurity({ api }) {
  const sessions = useRead(
    api,
    "/security/sessions"
  );

  const [message, setMessage] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  async function run(path, opts) {
    if (busy) return;

    setBusy(true);

    try {
      await api(path, opts);

      sessions.reload();

      setMessage(
        "Security change saved. Sign in again if your session was revoked."
      );
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>

      <h3>
        Account security
      </h3>

      {message && (
        <p role="status">
          {message}
        </p>
      )}

      {sessions.error && (
        <p>
          {sessions.error}
        </p>
      )}

      <Table
        heads={[
          "Created",
          "Expires",
          "Session",
          "Action",
        ]}

        rows={(sessions.data || []).map(
          (x) => [
            new Date(
              x.createdAt
            ).toLocaleString(),

            new Date(
              x.expiresAt
            ).toLocaleString(),

            x.current ? "Current" : "Other",

            <Button
              disabled={busy}

              onClick={() =>
                run(
                  "/security/sessions/" + x.id,
                  {
                    method: "DELETE",
                  }
                )
              }
            >
              Revoke
            </Button>,
          ]
        )}
      />

      <form
        className="form"

        onSubmit={(e) => {
          e.preventDefault();

          run(
            "/security/password",
            {
              method: "POST",
              body: values(e),
            }
          );
        }}
      >

        <Field
          name="currentPassword"
          label="Current password"
          type="password"
        />

        <Field
          name="newPassword"
          label="New password"
          type="password"
          minLength={12}
          maxLength={128}
        />

        <Button
          disabled={busy}
          type="submit"
        >
          Change password
        </Button>

      </form>

    </Card>
  );
}

/* ======================================================
   OWN PRIVATE KYC DOCUMENTS
====================================================== */

export function OwnKycDocuments({
  api,
  actorId,
}) {
  const files = useRead(
    api,

    actorId
      ? "/accounts/" + actorId + "/files"
      : null
  );

  const [message, setMessage] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const lock = React.useRef(false);

  const path =
    "/accounts/" +
    actorId +
    "/files";

  async function act(fn) {
    if (lock.current) return;

    lock.current = true;

    setBusy(true);
    setMessage("");

    try {
      await fn();
      files.reload();
    } catch (e) {
      setMessage(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <Card>

      <h3>
        My private KYC documents
      </h3>

      <p>
        Submit your own evidence for independent documentary
        review by an authorized manager. Review does not
        certify identity or change account status.
      </p>

      {files.error && (
        <p role="alert">
          {files.error}
        </p>
      )}

      {message && (
        <p role="status">
          {message}
        </p>
      )}

      <Table
        heads={[
          "Document",
          "Review",
          "Action",
        ]}

        rows={(files.data || []).map(
          (x) => [
            x.name,
            x.kycDecision || "Pending",

            <Button
              disabled={busy}

              onClick={() =>
                act(async () =>
                  download(
                    (
                      await api(
                        path + "/" + x._id
                      )
                    ).data
                  )
                )
              }
            >
              Download
            </Button>,
          ]
        )}
      />

      <form
        className="form"

        onSubmit={(e) => {
          e.preventDefault();

          const form = e.currentTarget;

          const file = new FormData(
            form
          ).get("file");

          act(async () => {
            if (
              !file?.size ||
              file.size > 2 * 1024 * 1024
            ) {
              throw Error(
                "Select a PDF or image up to 2 MB"
              );
            }

            const bytes = new Uint8Array(
              await file.arrayBuffer()
            );

            let binary = "";

            for (
              let i = 0;
              i < bytes.length;
              i += 8192
            ) {
              binary += String.fromCharCode(
                ...bytes.subarray(
                  i,
                  i + 8192
                )
              );
            }

            await api(path, {
              method: "POST",

              body: {
                kind: "document",
                name: file.name,
                mime: file.type,
                base64: btoa(binary),
              },
            });

            form.reset();

            setMessage(
              "Protected evidence submitted for review."
            );
          });
        }}
      >

        <input
          type="file"
          name="file"
          accept="application/pdf,image/png,image/jpeg"
          required
        />

        <Button
          type="submit"
          disabled={busy}
        >
          Submit KYC document
        </Button>

      </form>

    </Card>
  );
}