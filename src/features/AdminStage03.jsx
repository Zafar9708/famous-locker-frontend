import React from "react";

import ProviderAccountCheck from "./ProviderAccountCheck.jsx";
import AdminFinancingPlans from "./AdminFinancingPlans.jsx";

import {
  Button,
  Card,
  Heading,
  Field,
  values,
  Table,
  date,
} from "../components/UI.jsx";

// New Premium Admin Dashboard Integration

export {
  AdminDashboard,
} from "../modules/dashboard/AdminDashboard.jsx";

/* ==========================================
   COMMON API READ HOOK
========================================== */

function useRead(api, path, query) {
  const [data, setData] = React.useState(null);
  const [error, setError] = React.useState("");

  const [version, reload] = React.useReducer(
    (x) => x + 1,
    0
  );

  const key = JSON.stringify(query || {});

  React.useEffect(() => {
    const ctrl = new AbortController();

    let active = true;

    setData(null);
    setError("");

    api(path, {
      query: JSON.parse(key),
      signal: ctrl.signal,
    })
      .then((r) => {
        if (active) {
          setData(r.data);
        }
      })
      .catch((e) => {
        if (active) {
          setError(e.message);
        }
      });

    return () => {
      active = false;
      ctrl.abort();
    };
  }, [api, path, key, version]);

  return {
    data,
    error,
    reload,
    setData,
  };
}

/* ==========================================
   ADMIN PROVIDER CONFIGURATION
========================================== */

function AdminProviders({ api }) {
  const profiles = useRead(api, "/providers", {
    limit: 100,
  });

  const creds = useRead(
    api,
    "/provider-credentials"
  );

  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const lock = React.useRef(false);

  const providers = [
    "android-financing",
    "knox-guard",
    "other-official",
  ];

  async function submit(path, body, form) {
    if (lock.current) return;

    lock.current = true;

    setBusy(true);
    setMessage("");

    try {
      await api(path, {
        method: "POST",
        body: {
          ...body,
          requestKey: crypto.randomUUID(),
        },
      });

      form?.reset();

      profiles.reload();
      creds.reload();

      setMessage(
        "Saved by server. Provider connectivity is not verified."
      );
    } catch (e) {
      setMessage(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <Card>
      <h3>Authorized provider configuration</h3>

      <p>
        Credential storage and revocation only. No
        enrollment, live restriction or provider
        verification is triggered.
      </p>

      {[
        profiles.error,
        creds.error,
        message,
      ]
        .filter(Boolean)
        .map((m, i) => (
          <p key={i} role="status">
            {m}
          </p>
        ))}

      <Table
        heads={[
          "Provider",
          "Profile",
          "Status",
        ]}
        rows={(profiles.data?.rows || []).map(
          (r) => [
            r.provider,
            r.name,
            r.status,
          ]
        )}
      />

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();

          submit(
            "/providers",
            values(e),
            e.currentTarget
          );
        }}
      >
        <Field
          name="provider"
          label="Provider"
          options={providers}
        />

        <Field
          name="name"
          label="Provider display name"
          maxLength={100}
        />

        <Field
          name="reference"
          label="Authorization reference"
          maxLength={500}
        />

        <Field
          name="capabilityNotes"
          label="Approved capabilities / notes"
          type="textarea"
          maxLength={1000}
        />

        <Button
          type="submit"
          disabled={busy}
        >
          Save provider profile
        </Button>
      </form>

      <Table
        heads={[
          "Provider",
          "Tenant credential",
          "Vault",
          "Action",
        ]}
        rows={(creds.data || []).map(
          (r) => [
            r.provider,

            r.tenantConfigured
              ? "Stored"
              : "Not stored",

            r.vaultReady
              ? "Configured"
              : "Unavailable",

            r.tenantConfigured ? (
              <Button
                key={r.provider}
                disabled={busy}
                onClick={() => {
                  if (
                    window.confirm(
                      "Revoke stored credential?"
                    )
                  ) {
                    submit(
                      "/provider-credentials/revoke",
                      {
                        provider: r.provider,
                        revision: String(r.revision),
                      }
                    );
                  }
                }}
              >
                Revoke
              </Button>
            ) : (
              "—"
            ),
          ]
        )}
      />

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();

          submit(
            "/provider-credentials",
            values(e),
            e.currentTarget
          );
        }}
      >
        <Field
          name="provider"
          label="Provider"
          options={providers}
        />

        <Field
          name="secret"
          label="Authorized credential"
          type="password"
          minLength={8}
          maxLength={4096}
        />

        <Button
          disabled={
            busy ||
            !creds.data?.some(
              (x) => x.vaultReady
            )
          }
          type="submit"
        >
          Save encrypted credential
        </Button>
      </form>
    </Card>
  );
}

/* ==========================================
   ADMIN SECURITY MANAGEMENT
========================================== */

function AdminSecurity({ api }) {
  const [setup, setSetup] = React.useState(null);

  const [message, setMessage] = React.useState("");

  const [busy, setBusy] = React.useState(false);

  const lock = React.useRef(false);

  async function run(path, body, form) {
    if (lock.current) return;

    lock.current = true;

    setBusy(true);
    setMessage("");

    try {
      const r = await api(
        "/security/" + path,
        {
          method: "POST",
          body,
        }
      );

      form.reset();

      if (path === "mfa/setup") {
        setSetup(r.data);

        setMessage(
          "Enter the new key into your authenticator and confirm within five minutes."
        );
      } else {
        setSetup(null);

        setMessage(
          "Updated. All sessions were revoked; sign in again."
        );
      }
    } catch (e) {
      setMessage(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <Card>
      <h3>Administrator security</h3>

      {message && (
        <p role="status">{message}</p>
      )}

      {/* Change administrator password */}

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();

          run(
            "password",
            values(e),
            e.currentTarget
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
          Change password and revoke sessions
        </Button>
      </form>

      {/* MFA setup */}

      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();

          run(
            "mfa/setup",
            values(e),
            e.currentTarget
          );
        }}
      >
        <Field
          name="password"
          label="Password for MFA rotation"
          type="password"
        />

        <Field
          name="currentCode"
          label="Current authenticator code"
          pattern="[0-9]{6}"
          maxLength={6}
        />

        <Button
          disabled={busy}
          type="submit"
        >
          Prepare new authenticator
        </Button>
      </form>

      {/* MFA confirmation */}

      {setup && (
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();

            run(
              "mfa/confirm",
              {
                ...values(e),
                setupToken: setup.setupToken,
              },
              e.currentTarget
            );
          }}
        >
          <p>
            Private authenticator key
            (do not share):{" "}

            <code>{setup.secret}</code>
          </p>

          <Field
            name="password"
            label="Password"
            type="password"
          />

          <Field
            name="newCode"
            label="New authenticator code"
            pattern="[0-9]{6}"
            maxLength={6}
          />

          <Button
            disabled={busy}
            type="submit"
          >
            Confirm rotation
          </Button>

          <Button
            kind="outline"
            onClick={() => setSetup(null)}
          >
            Hide key / cancel
          </Button>
        </form>
      )}
    </Card>
  );
}

/* ==========================================
   ADMIN SESSION MANAGEMENT
========================================== */

function AdminSessions({ api }) {
  const {
    data,
    error,
    reload,
  } = useRead(api, "/sessions");

  const [message, setMessage] =
    React.useState("");

  const [busy, setBusy] =
    React.useState(false);

  return (
    <Card>
      <h3>Active administrator sessions</h3>

      {error && (
        <p role="alert">{error}</p>
      )}

      {message && (
        <p role="status">{message}</p>
      )}

      <Button onClick={reload}>
        Refresh sessions
      </Button>

      <Table
        heads={[
          "Channel",
          "Started",
          "Expires",
          "MFA",
          "Action",
        ]}
        rows={(data?.rows || []).map(
          (r) => [
            r.channel,

            date(r.createdAt),

            date(r.expiresAt),

            r.mfaVerified
              ? "Verified"
              : "Not verified",

            r.current ? (
              "Current session"
            ) : (
              <Button
                key={r._id}
                disabled={busy}
                onClick={async () => {
                  if (
                    !window.confirm(
                      "Revoke this session?"
                    )
                  ) {
                    return;
                  }

                  setBusy(true);

                  try {
                    await api(
                      "/sessions/" +
                        r._id +
                        "/revoke",
                      {
                        method: "POST",
                        body: {},
                      }
                    );

                    setMessage(
                      "Session revoked"
                    );

                    reload();
                  } catch (e) {
                    setMessage(e.message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                Revoke
              </Button>
            ),
          ]
        )}
      />

      <h3>Recent account security events</h3>

      <Table
        heads={[
          "Event",
          "Outcome",
          "Date",
        ]}
        rows={(data?.history || []).map(
          (r) => [
            r.event,
            r.outcome,
            date(r.createdAt),
          ]
        )}
      />
    </Card>
  );
}

/* ==========================================
   BUSINESS SETTINGS CONFIGURATION
========================================== */

const fields = [
  ["name", "Business name"],
  ["email", "Business email"],
  ["phone", "Business phone"],
  ["address", "Business address"],
  ["gst", "GSTIN"],
  ["supportPhone", "Support phone"],
  ["supportEmail", "Support email"],
  ["serviceHours", "Service hours"],
  ["invoicePrefix", "Invoice prefix"],
  ["agreement", "Agreement text"],
  ["notificationTemplate", "Notification template"],
  ["preferences", "Preferences"],
];

/* ==========================================
   MAIN ADMIN SETTINGS COMPONENT
========================================== */

export function AdminSettings({ api }) {
  const settings = useRead(
    api,
    "/settings"
  );

  const extra = useRead(
    api,
    "/extra"
  );

  const files = useRead(
    api,
    "/files"
  );

  const audit = useRead(
    api,
    "/audit",
    {
      limit: 20,
    }
  );

  const [error, setError] =
    React.useState("");

  const [message, setMessage] =
    React.useState("");

  const [busy, setBusy] =
    React.useState(false);

  const lock = React.useRef(false);

  /* ======================================
     SAVE SETTINGS API
  ====================================== */

  async function save(
    path,
    body,
    target,
    method = "PUT"
  ) {
    if (lock.current) return false;

    lock.current = true;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const r = await api(path, {
        method,
        body,
      });

      target.setData(r.data);

      audit.reload();

      setMessage("Saved by server");

      return true;
    } catch (e) {
      setError(e.message);

      return false;
    } finally {
      lock.current = false;

      setBusy(false);
    }
  }

  const s = settings.data;
  const x = extra.data;

  return (
    <>
      {/* ==================================
          ADMIN SETTINGS HEADER
      ================================== */}

      <Heading
        title="Admin business settings"
        subtitle="Revision-protected business configuration"
      />

      <Button
        kind="outline"
        onClick={() => {
          settings.reload();
          extra.reload();
          files.reload();
          audit.reload();
        }}
      >
        Reload all settings
      </Button>

      {[
        error,
        settings.error,
        extra.error,
        files.error,
        audit.error,
      ]
        .filter(Boolean)
        .map((v, i) => (
          <p key={i} role="alert">
            {v}
          </p>
        ))}

      {message && (
        <p role="status">{message}</p>
      )}

      {/* ==================================
          BUSINESS PROFILE
      ================================== */}

      {s && (
        <>
          <Card>
            <h3>Business profile</h3>

            <form
              key={s.revision}
              className="form"
              onSubmit={(e) => {
                e.preventDefault();

                save(
                  "/settings",
                  {
                    revision: s.revision,
                    settings: values(e),
                  },
                  settings
                );
              }}
            >
              <div className="formgrid">
                {fields.map(
                  ([name, label]) => (
                    <Field
                      key={name}
                      name={name}
                      label={label}
                      value={
                        s.settings[name] || ""
                      }
                      required={name === "name"}
                      type={
                        [
                          "agreement",
                          "notificationTemplate",
                          "preferences",
                        ].includes(name)
                          ? "textarea"
                          : "text"
                      }
                      maxLength={
                        name === "agreement"
                          ? 6000
                          : undefined
                      }
                    />
                  )
                )}
              </div>

              <Button
                type="submit"
                disabled={busy}
              >
                Save profile
              </Button>
            </form>
          </Card>

          {/* ==============================
              DASHBOARD BANNER MANAGEMENT
          ============================== */}

          <Card>
            <h3>Dashboard banners</h3>

            {s.banners.map((b) => (
              <form
                key={
                  b.id +
                  ":" +
                  s.revision
                }
                className="form"
                onSubmit={(e) => {
                  e.preventDefault();

                  const v = values(e);

                  save(
                    "/banners",
                    {
                      revision: s.revision,
                      operation: "edit",
                      id: b.id,
                      banner: {
                        title: v.title,
                        message: v.message,
                        active: v.active === "on",
                      },
                    },
                    settings,
                    "POST"
                  );
                }}
              >
                <Field
                  name="title"
                  label="Title"
                  value={b.title}
                />

                <Field
                  name="message"
                  label="Message"
                  value={b.message}
                  required={false}
                />

                <label>
                  <input
                    type="checkbox"
                    name="active"
                    defaultChecked={b.active}
                  />

                  {" "}Active
                </label>

                <Button
                  type="submit"
                  disabled={busy}
                >
                  Save banner
                </Button>

                {[
                  "up",
                  "down",
                  "remove",
                ].map((operation) => (
                  <Button
                    key={operation}
                    kind="outline"
                    disabled={busy}
                    onClick={() =>
                      save(
                        "/banners",
                        {
                          revision: s.revision,
                          operation,
                          id: b.id,
                        },
                        settings,
                        "POST"
                      )
                    }
                  >
                    {operation}
                  </Button>
                ))}
              </form>
            ))}

            {/* Add new dashboard banner */}

            <form
              className="form"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const v = values(e);

                if (
                  await save(
                    "/banners",
                    {
                      revision: s.revision,
                      operation: "add",
                      banner: {
                        title: v.title,
                        message: v.message,
                        active: v.active === "on",
                      },
                    },
                    settings,
                    "POST"
                  )
                ) {
                  form.reset();
                }
              }}
            >
              <Field
                name="title"
                label="New banner title"
              />

              <Field
                name="message"
                label="Message"
                required={false}
              />

              <label>
                <input
                  type="checkbox"
                  name="active"
                  defaultChecked
                />

                {" "}Active
              </label>

              <Button
                type="submit"
                disabled={busy}
              >
                Add banner
              </Button>
            </form>
          </Card>
        </>
      )}

      {/* ==================================
          ADVANCED BUSINESS SETTINGS
      ================================== */}

      {x && (
        <>
          {/* ==============================
              BANK DETAILS
          ============================== */}

          <Card>
            <h3>Bank details</h3>

            <p>
              Stored account:{" "}
              {x.bankLast4
                ? "••••" + x.bankLast4
                : "Not configured"}
            </p>

            <form
              className="form"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;

                if (
                  await save(
                    "/bank",
                    {
                      revision: x.revision,
                      bank: values(e),
                    },
                    extra
                  )
                ) {
                  form.reset();
                }
              }}
            >
              <Field
                name="holder"
                label="Account holder"
              />

              <Field
                name="account"
                label="Account number"
                type="password"
                pattern="[0-9]{6,18}"
              />

              <Field
                name="ifsc"
                label="IFSC"
                pattern="[A-Z]{4}0[A-Z0-9]{6}"
              />

              <Button
                type="submit"
                disabled={busy}
              >
                Save encrypted bank details
              </Button>
            </form>
          </Card>

          {/* ==============================
              FINANCIAL CONFIGURATION
          ============================== */}

          <Card>
            <h3>
              Financial and notification
              configuration (draft)
            </h3>

            <p>
              These values do not activate financial
              rules or provider actions.
            </p>

            <form
              key={x.revision}
              className="form"
              onSubmit={(e) => {
                e.preventDefault();

                const configuration =
                  values(e);

                for (const k of [
                  "taxPercent",
                  "annualInterestPercent",
                  "minTenure",
                  "maxTenure",
                ]) {
                  configuration[k] =
                    configuration[k] === ""
                      ? null
                      : Number(configuration[k]);
                }

                save(
                  "/configuration",
                  {
                    revision: x.revision,
                    configuration,
                  },
                  extra
                );
              }}
            >
              {[
                "taxPercent",
                "annualInterestPercent",
                "minTenure",
                "maxTenure",
              ].map((k) => (
                <Field
                  key={k}
                  name={k}
                  label={k}
                  type="number"
                  min={0}
                  required={false}
                  value={
                    x.configuration[k] ?? ""
                  }
                />
              ))}

              <Field
                name="interestMethod"
                label="Interest method"
                options={[
                  "unconfirmed",
                  "flat",
                  "reducing",
                  "zero-interest",
                ]}
                value={
                  x.configuration.interestMethod ||
                  "unconfirmed"
                }
              />

              {[
                "invoiceFooter",
                "notificationEnglish",
                "notificationHindi",
              ].map((k) => (
                <Field
                  key={k}
                  name={k}
                  label={k}
                  type="textarea"
                  required={false}
                  value={
                    x.configuration[k] || ""
                  }
                />
              ))}

              <Button
                type="submit"
                disabled={busy}
              >
                Save configuration draft
              </Button>
            </form>

            <p>
              Next invoice sequence:{" "}
              {x.invoiceNext}
            </p>
          </Card>

          {/* ==============================
              EMI REMINDER CONFIGURATION
          ============================== */}

          <Card>
            <h3>
              Publish bilingual in-app EMI
              reminder text
            </h3>

            <p>
              The verified amount and due date remain
              authoritative. This optional text is
              appended only to in-app reminders;
              SMS and other external templates remain
              provider-controlled.
            </p>

            <form
              key={
                "reminder:" + x.revision
              }
              className="form"
              onSubmit={(e) => {
                e.preventDefault();

                const v = values(e);

                save(
                  "/reminder-template",
                  {
                    revision: x.revision,
                    confirmed:
                      v.confirmed === "on",
                    en: v.en,
                    hi: v.hi,
                  },
                  extra
                );
              }}
            >
              <Field
                name="en"
                label="English reminder text"
                value={
                  x.notificationPublished?.en ||
                  ""
                }
                required={false}
                maxLength={500}
              />

              <Field
                name="hi"
                label="Hindi reminder text"
                value={
                  x.notificationPublished?.hi ||
                  ""
                }
                required={false}
                maxLength={500}
              />

              <label>
                <input
                  type="checkbox"
                  name="confirmed"
                  required
                />

                {" "}
                Publish this text to customer
                in-app reminders (empty clears).
              </label>

              <Button
                type="submit"
                disabled={busy}
              >
                Publish reminder text
              </Button>
            </form>
          </Card>

          {/* ==============================
              AGREEMENT MANAGEMENT
          ============================== */}

          <Card>
            <h3>Agreement versions</h3>

            <Table
              heads={[
                "Version",
                "Created",
                "Status",
              ]}
              rows={x.agreements.map(
                (a) => [
                  a.version,
                  date(a.createdAt),
                  a.status,
                ]
              )}
            />

            <form
              className="form"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;

                if (
                  await save(
                    "/agreements",
                    {
                      revision: x.revision,
                      text: values(e).text,
                    },
                    extra,
                    "POST"
                  )
                ) {
                  form.reset();
                }
              }}
            >
              <Field
                name="text"
                label="New agreement draft"
                type="textarea"
                maxLength={1000}
              />

              <Button
                type="submit"
                disabled={busy}
              >
                Create version
              </Button>
            </form>
          </Card>

          {/* ==============================
              BUSINESS LOGO AND DOCUMENTS
          ============================== */}

          <Card>
            <h3>Logo and documents</h3>

            <form
              className="form"
              onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const v = values(e);
                const file = v.file;

                if (
                  !file?.size ||
                  file.size > 2 * 1024 * 1024
                ) {
                  setError(
                    "Choose a file up to 2 MB"
                  );

                  return;
                }

                try {
                  const bytes =
                    new Uint8Array(
                      await file.arrayBuffer()
                    );

                  let binary = "";

                  for (
                    let i = 0;
                    i < bytes.length;
                    i += 8192
                  ) {
                    binary +=
                      String.fromCharCode(
                        ...bytes.subarray(
                          i,
                          i + 8192
                        )
                      );
                  }

                  if (
                    await save(
                      "/files",
                      {
                        revision: x.revision,
                        kind: v.kind,
                        bannerId: v.bannerId,
                        name: file.name,
                        mime: file.type,
                        base64: btoa(binary),
                      },
                      extra,
                      "POST"
                    )
                  ) {
                    files.reload();

                    form.reset();
                  }
                } catch (e) {
                  setError(e.message);
                }
              }}
            >
              <Field
                name="kind"
                label="File category"
                options={[
                  "logo",
                  "document",
                  "banner",
                ]}
                value="document"
              />

              <Field
                name="bannerId"
                label="Banner (for banner images)"
                options={
                  (s?.banners || []).map(
                    (b) => ({
                      value: b.id,
                      label: b.title,
                    })
                  )
                }
                required={false}
              />

              <label>
                File

                <input
                  name="file"
                  type="file"
                  accept="image/png,image/jpeg,application/pdf"
                  required
                />
              </label>

              <Button
                type="submit"
                disabled={busy}
              >
                Upload
              </Button>
            </form>

            <Table
              heads={[
                "Name",
                "Type",
                "Created",
                "File",
              ]}
              rows={(files.data || []).map(
                (f) => [
                  f.name,

                  f.kind,

                  date(f.createdAt),

                  <Button
                    key={f._id}
                    onClick={async () => {
                      try {
                        const r = await api(
                          "/files/" + f._id
                        );

                        const blob = new Blob(
                          [
                            Uint8Array.from(
                              atob(
                                r.data.base64
                              ),
                              (c) =>
                                c.charCodeAt(0)
                            ),
                          ],
                          {
                            type: r.data.mime,
                          }
                        );

                        const url =
                          URL.createObjectURL(
                            blob
                          );

                        const a =
                          document.createElement(
                            "a"
                          );

                        a.href = url;

                        a.download =
                          r.data.name;

                        a.click();

                        setTimeout(
                          () =>
                            URL.revokeObjectURL(
                              url
                            ),
                          1000
                        );
                      } catch (e) {
                        setError(
                          e.message
                        );
                      }
                    }}
                  >
                    Download
                  </Button>,
                ]
              )}
            />
          </Card>
        </>
      )}

      {/* ==================================
          ADMIN FINANCING PLAN MANAGEMENT
      ================================== */}

      {x && s && (
        <AdminFinancingPlans
          api={api}
          configuration={x.configuration}
          settings={s.settings}
          agreements={x.agreements}
        />
      )}

      {/* ==================================
          PROVIDER MANAGEMENT
      ================================== */}

      <AdminProviders api={api} />

      <Card>
        <ProviderAccountCheck
          api={api}
          accountControls
        />
      </Card>

      {/* ==================================
          SECURITY MANAGEMENT
      ================================== */}

      <AdminSecurity api={api} />

      <AdminSessions api={api} />

      {/* ==================================
          ADMIN AUDIT TRAIL
      ================================== */}

      {audit.data && (
        <Card>
          <h3>Recent server audit events</h3>

          <Table
            heads={[
              "Date",
              "Event",
              "Outcome",
            ]}
            rows={audit.data.rows.map(
              (a) => [
                date(a.createdAt),
                a.event,
                a.outcome,
              ]
            )}
          />
        </Card>
      )}
    </>
  );
}