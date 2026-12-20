
import React from 'react';
import { values } from '../components/UI.jsx';
import LoginScreen from './LoginScreen.jsx';
import { createApiClient } from '../services/api/client.js';
import WorkspaceView from '../WorkspaceView.jsx';

const allowedRoles = [
  'Admin',
  'Super Distributor',
  'Distributor',
  'Retailer',
  'Staff',
  'Customer'
];

const listKeys = [
  'customers',
  'loans',
  'products',
  'children',
  'staff',
  'codes',
  'payments',
  'tickets',
  'notifications',
  'movements'
];

export function validateWorkspace(w) {
  if (
    !w?.actor?.id ||
    !allowedRoles.includes(w.actor.role) ||
    !w.scope ||
    typeof w.csrfToken !== 'string' ||
    !w.csrfToken ||
    listKeys.some(k => !Array.isArray(w.scope[k])) ||
    typeof w.scope.wallet !== 'number'
  ) {
    throw Error('Invalid workspace response');
  }

  return w;
}

export default function LiveApp({ base, router }) {
  const [workspace, setWorkspace] = React.useState(null);
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  const [recovery, setRecovery] = React.useState(false);
  const [recoverySent, setRecoverySent] = React.useState(false);
  const [recoveryComplete, setRecoveryComplete] =
    React.useState(false);

  const [activation, setActivation] = React.useState(false);

  const running = React.useRef(false);

  const api = React.useMemo(() => {
    try {
      return createApiClient(base || '/api/v1');
    } catch {
      return null;
    }
  }, [base]);

  async function refresh() {
    const w = validateWorkspace(
      await api('/web/workspace')
    );

    setWorkspace(w);
    return w;
  }

  React.useEffect(() => {
    let active = true;
    const ctrl = new AbortController();

    if (!api) {
      setLoading(false);
      return;
    }

    api('/web/workspace', {
      signal: ctrl.signal
    })
      .then(w => {
        if (active) {
          setWorkspace(validateWorkspace(w));
        }
      })
      .catch(e => {
        if (active && e.status !== 401) {
          setError(
            e.message === 'Failed to fetch'
              ? 'Backend unavailable.'
              : e.message
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
      ctrl.abort();
    };
  }, [api]);

  async function login(e) {
    e.preventDefault();

    if (running.current || !api) return;

    const form = values(e);

    running.current = true;
    setBusy(true);
    setError('');

    try {
      await api('/web/session', {
        method: 'POST',
        body: form
      });

      await refresh();

      if (router) {
        router.go('home');
      } else {
        location.hash = 'home';
      }
    } catch (e) {
      setError(
        e.message === 'Failed to fetch'
          ? 'Backend unavailable. No local login or sample data used.'
          : e.message
      );
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  async function recover(e) {
    e.preventDefault();

    if (running.current || !api) return;

    running.current = true;
    setBusy(true);
    setError('');

    try {
      await api('/web/recovery/request', {
        method: 'POST',
        body: values(e)
      });

      setRecoverySent(true);
    } catch (e) {
      setError(
        e.message === 'Failed to fetch'
          ? 'Backend unavailable. Recovery request not sent.'
          : e.message
      );
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  async function completeRecovery(e) {
    e.preventDefault();

    if (running.current || !api) return;

    const f = values(e);

    if (f.password !== f.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    running.current = true;
    setBusy(true);
    setError('');

    try {
      await api(
        activation
          ? '/web/activation/complete'
          : '/web/recovery/complete',
        {
          method: 'POST',
          body: {
            role: f.role,
            mobile: f.mobile,
            code: f.code,
            password: f.password
          }
        }
      );

      setRecoveryComplete(false);
      setRecovery(false);
      setActivation(false);
      setRecoverySent(false);

      setError(
        'Password set by server. Sign in with your new password.'
      );
    } catch (e) {
      setError(
        e.message === 'Failed to fetch'
          ? 'Backend unavailable. Password was not changed.'
          : e.message
      );
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  async function logout() {
    if (running.current) return;

    running.current = true;
    setBusy(true);

    try {
      await api('/web/session/logout', {
        method: 'POST',
        csrfToken: workspace.csrfToken
      });

      setWorkspace(null);
      setError('');

      if (router) {
        router.go('home');
      } else {
        location.hash = 'home';
      }
    } catch (e) {
      if (e.status === 401) {
        setWorkspace(null);
      } else {
        setError(e.message);
      }
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  async function execute(name, payload) {
    if (running.current) {
      throw Error('Another request is in progress');
    }

    running.current = true;
    setBusy(true);

    let applied = false;

    try {
      await api('/web/commands', {
        method: 'POST',
        csrfToken: workspace.csrfToken,
        body: {
          name,
          payload,
          idempotencyKey: crypto.randomUUID()
        }
      });

      applied = true;

      await refresh();
    } catch (e) {
      if (e.status === 401) {
        setWorkspace(null);
        setError('Session expired. Sign in again.');
      }

      if (applied) {
        setWorkspace(null);

        setError(
          'Operation accepted, but refresh failed. Sign in and check the record before retrying.'
        );

        throw Error(
          'Operation accepted but refresh failed. Check the record before retrying.'
        );
      }

      throw e;
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  const adminApi = React.useCallback(
    async (path, opts = {}) => {
      try {
        const result = await api('/web/admin' + path, {
          ...opts,
          csrfToken: workspace?.csrfToken
        });

        if (
          opts.method === 'POST' &&
          [
            '/security/password',
            '/security/mfa/confirm'
          ].includes(path)
        ) {
          setWorkspace(null);

          setError(
            'Security settings updated. Sign in again.'
          );
        }

        return result;
      } catch (e) {
        if (e.status === 401) {
          setWorkspace(null);
          setError('Session expired. Sign in again.');
        }

        throw e;
      }
    },
    [api, workspace?.csrfToken]
  );

  const networkApi = React.useCallback(
    async (path, opts = {}) => {
      try {
        return await api(
          path.startsWith('/wallet/') ||
            path.startsWith('/fes/')
            ? '/web' + path
            : '/web/network' + path,
          {
            ...opts,
            csrfToken: workspace?.csrfToken
          }
        );
      } catch (e) {
        if (e.status === 401) {
          setWorkspace(null);
          setError('Session expired. Sign in again.');
        }

        throw e;
      }
    },
    [api, workspace?.csrfToken]
  );

  const catalogApi = React.useCallback(
    async (path, opts = {}) => {
      try {
        return await api('/web/catalog' + path, {
          ...opts,
          csrfToken: workspace?.csrfToken
        });
      } catch (e) {
        if (e.status === 401) {
          setWorkspace(null);
          setError('Session expired. Sign in again.');
        }

        throw e;
      }
    },
    [api, workspace?.csrfToken]
  );

  const emiApi = React.useCallback(
    async (path, opts = {}) => {
      try {
        return await api('/web' + path, {
          ...opts,
          csrfToken: workspace?.csrfToken
        });
      } catch (e) {
        if (e.status === 401) {
          setWorkspace(null);
          setError('Session expired. Sign in again.');
        }

        throw e;
      }
    },
    [api, workspace?.csrfToken]
  );

  const portalApi = React.useCallback(
    (path, opts = {}) =>
      api('/web/portal' + path, {
        ...opts,
        csrfToken: workspace?.csrfToken
      }),
    [api, workspace?.csrfToken]
  );

  if (workspace) {
    return (
      <>
        {error && (
          <p role="alert" className="fc-device-note">
            {error}
          </p>
        )}

        <WorkspaceView
          key={workspace.actor.id}
          router={router}
          actor={workspace.actor}
          s={workspace.scope}
          data={{
            accounts: workspace.supportAccounts?.length
              ? workspace.supportAccounts
              : (workspace.portalAccounts || []),
            settings: {
              platform: {
                secondarySupportPhone: workspace.secondarySupportPhone || workspace.preferences?.platform?.secondarySupportPhone || ''
              },
              [workspace.actor.id]:
                workspace.preferences || {}
            },
            supportDesk: workspace.scope?.supportDesk
          }}
          execute={execute}
          logout={logout}
          refreshWorkspace={refresh}
          mode="live"
          networkApi={networkApi}
          catalogApi={catalogApi}
          portalApi={portalApi}
          emiApi={emiApi}
          busy={busy}
          adminApi={
            workspace.actor.role === 'Admin'
              ? adminApi
              : null
          }
        />
      </>
    );
  }

  return (
    <LoginScreen
      roles={allowedRoles}
      api={api}
      loading={loading}
      busy={busy}
      error={error}
      recovery={recovery}
      recoveryComplete={recoveryComplete}
      recoverySent={recoverySent}
      activation={activation}
      onSubmit={
        recoveryComplete
          ? completeRecovery
          : recovery
          ? recover
          : login
      }
      onRecovery={() => {
        setRecovery(v => !v);
        setActivation(false);
        setRecoverySent(false);
        setRecoveryComplete(false);
        setError('');
      }}
      onActivation={() => {
        setActivation(true);
        setRecovery(true);
        setRecoveryComplete(true);
        setError('');
      }}
      onCode={() => {
        setRecoveryComplete(true);
        setError('');
      }}
    />
  );
}
