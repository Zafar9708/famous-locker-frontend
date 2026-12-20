
import React from 'react';
import { Icon } from '../components/Icon.jsx';
import { PublicContact } from './ContactDesk.jsx';
import './login-screen.css';

function PasswordField({
  label,
  name,
  creating = false
}) {
  const [visible, setVisible] = React.useState(false);

  return (
    <label
      className="fc-auth-field"
      htmlFor={`auth-${name}`}
    >
      <span>{label}</span>

      <div className="fc-auth-input">
        <Icon name="lock" size={19} />

        <input
          id={`auth-${name}`}
          name={name}
          type={visible ? 'text' : 'password'}
          placeholder={
            creating
              ? 'At least 12 characters'
              : 'Enter your password'
          }
          autoComplete={
            creating
              ? 'new-password'
              : 'current-password'
          }
          required
          minLength={creating ? 12 : undefined}
          maxLength={128}
        />

        <button
          type="button"
          className="fc-auth-eye"
          aria-label={
            visible ? 'Hide password' : 'Show password'
          }
          aria-pressed={visible}
          onClick={() => setVisible(v => !v)}
        >
          <Icon name="eye" size={19} />
        </button>
      </div>
    </label>
  );
}

export default function LoginScreen({
  roles,
  api,
  loading,
  busy,
  error,
  recovery,
  recoveryComplete,
  recoverySent,
  activation,
  onSubmit,
  onRecovery,
  onActivation,
  onCode
}) {
  const [role, setRole] = React.useState('');
  const [contact, setContact] = React.useState(false);

  const title = recoveryComplete
    ? activation
      ? 'Activate your account'
      : 'Reset your password'
    : recovery
    ? 'Recover your account'
    : 'Welcome back';

  return (
    <main className="fc-auth">
      <div className="fc-auth-shell">

        {/* LEFT BRANDING SECTION */}

        <aside className="fc-auth-brand">
          <div className="fc-auth-brandname">
            <span className="fc-auth-mark">
              <Icon name="lock" size={28} />
            </span>

            <span>
              Famous
              <br />
              Communication
            </span>
          </div>

          <div className="fc-auth-intro">
            <span className="fc-auth-kicker">
              BUSINESS MANAGEMENT PLATFORM
            </span>

            <h2>
              Manage your business.
              <br />
              Stay connected.
            </h2>

            <p>
              Access your financing, inventory and
              customer operations in one dedicated
              workspace.
            </p>

            <div className="fc-auth-features">
              {[
                [
                  'users',
                  'Distribution & customers'
                ],
                [
                  'wallet',
                  'EMI & financial operations'
                ],
                [
                  'box',
                  'Inventory & device records'
                ]
              ].map(([icon, label]) => (
                <div key={icon}>
                  <span>
                    <Icon name={icon} size={22} />
                  </span>

                  {label}
                </div>
              ))}
            </div>
          </div>

          <small>
            Role-based access · Protected account sign-in
          </small>
        </aside>

        {/* RIGHT LOGIN SECTION */}

        <section
          className="fc-auth-content"
          aria-labelledby="auth-title"
        >
          <div className="fc-auth-card">

            {/* LOGIN HEADING */}

            <div className="fc-auth-heading">
              <span className="fc-auth-tag">
                <Icon name="lock" size={15} />
                Account access
              </span>

              <h1 id="auth-title">
                {title}
              </h1>

              <p>
                {recoveryComplete
                  ? 'Enter the code provided for your account.'
                  : recovery
                  ? 'Enter your account details to request recovery.'
                  : 'Sign in to your Famous Communication workspace.'}
              </p>
            </div>

            {/* API ERROR */}

            {!api && (
              <p
                className="fc-auth-error"
                role="alert"
              >
                Invalid backend configuration.
              </p>
            )}

            {/* SERVER ERROR */}

            {error && (
              <p
                className="fc-auth-error"
                role="alert"
              >
                {error}
              </p>
            )}

            {loading ? (
              <p
                className="fc-auth-status"
                role="status"
              >
                Checking session…
              </p>
            ) : (
              <form
                key={`${recovery}-${recoveryComplete}-${activation}`}
                className="fc-auth-form"
                onSubmit={onSubmit}
                aria-busy={busy}
              >

                {/* ROLE SELECT */}

                <label
                  className="fc-auth-field"
                  htmlFor="auth-role"
                >
                  <span>Account role</span>

                  <div className="fc-auth-input">
                    <Icon name="users" size={19} />

                    <select
                      id="auth-role"
                      name="role"
                      required
                      value={role}
                      onChange={e =>
                        setRole(e.target.value)
                      }
                    >
                      <option value="">
                        Select your account role
                      </option>

                      {roles.map(r => (
                        <option
                          key={r}
                          value={r}
                        >
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                {/* MOBILE NUMBER */}

                <label
                  className="fc-auth-field"
                  htmlFor="auth-mobile"
                >
                  <span>Mobile number</span>

                  <div className="fc-auth-input">
                    <Icon name="phone" size={19} />

                    <span className="fc-auth-prefix">
                      +91
                    </span>

                    <input
                      id="auth-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="Enter 10-digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                    />
                  </div>
                </label>

                {/* NORMAL LOGIN */}

                {!recovery && (
                  <>
                    <PasswordField
                      name="password"
                      label="Password"
                    />

                    {/* ADMIN AUTHENTICATOR */}

                    {role === 'Admin' && !(import.meta.env.DEV && import.meta.env.VITE_ADMIN_MFA_REQUIRED === "false") &&  (
                      <label
                        className="fc-auth-field"
                        htmlFor="auth-mfa"
                      >
                        <span>
                          Authenticator code
                        </span>

                        <div className="fc-auth-input">
                          <Icon
                            name="key"
                            size={19}
                          />

                          <input
                            id="auth-mfa"
                            name="mfaCode"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            placeholder="6-digit code"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            required
                          />
                        </div>

                        <small>
                          Enter the current code from
                          your authenticator app.
                        </small>
                      </label>
                    )}

                    <div className="fc-auth-actions">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={onRecovery}
                      >
                        Forgot password?
                      </button>
                    </div>
                  </>
                )}

                {/* RESET PASSWORD / ACTIVATION */}

                {recoveryComplete && (
                  <>
                    <label
                      className="fc-auth-field"
                      htmlFor="auth-code"
                    >
                      <span>
                        {activation
                          ? 'Invitation code'
                          : 'Recovery code'}
                      </span>

                      <div className="fc-auth-input">
                        <Icon
                          name="key"
                          size={19}
                        />

                        <input
                          id="auth-code"
                          name="code"
                          autoComplete="one-time-code"
                          placeholder={
                            activation
                              ? 'Enter invitation code'
                              : 'Enter recovery code'
                          }
                          minLength={6}
                          maxLength={128}
                          required
                        />
                      </div>
                    </label>

                    <PasswordField
                      creating
                      name="password"
                      label="New password"
                    />

                    <PasswordField
                      creating
                      name="confirmPassword"
                      label="Confirm new password"
                    />
                  </>
                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="fc-auth-submit"
                  disabled={busy || !api}
                >
                  {busy
                    ? 'Connecting…'
                    : recoveryComplete
                    ? activation
                      ? 'Activate account'
                      : 'Complete account recovery'
                    : recovery
                    ? 'Request account recovery'
                    : 'Sign in'}

                  {!busy && (
                    <Icon
                      name="chevron"
                      size={19}
                    />
                  )}
                </button>

                {/* RECOVERY MESSAGE */}

                {recoverySent &&
                  !recoveryComplete && (
                    <p
                      role="status"
                      className="fc-auth-status"
                    >
                      If eligible, follow the recovery
                      instructions provided by your
                      financing business. This response
                      does not confirm message delivery.
                    </p>
                  )}

                {/* BOTTOM ACTIONS */}

                <div className="fc-auth-bottom">
                  {recovery ? (
                    <>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={onRecovery}
                      >
                        Return to sign in
                      </button>

                      {!recoveryComplete && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={onCode}
                        >
                          I have a recovery code
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <span>
                        New invited account?
                      </span>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={onActivation}
                      >
                        Activate account
                      </button>
                    </>
                  )}
                </div>
              </form>
            )}

            {/* SECURITY FOOTER */}

            <footer className="fc-auth-footer">
              <Icon name="lock" size={15} />

              Secure workspace · Famous Communication
              <button type="button" className="fc-auth-contact" onClick={() => setContact(true)}>Contact us</button>
            </footer>
          </div>
        </section>
      </div>
      {contact && <PublicContact api={api} onClose={() => setContact(false)}/>}
    </main>
  );
}
