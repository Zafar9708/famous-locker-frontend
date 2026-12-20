import React from 'react';

import {
  Button,
  money
} from '../components/UI.jsx';

export default function CollectAutoPay({
  loan,
  get,
  post,
  act,
  busy
}) {
  const base = `/collect/loans/${loan.id}`;

  const [record, setRecord] =
    React.useState(null);

  const [method, setMethod] =
    React.useState('upi-autopay');

  const load = () =>
    act(async () => {
      const result = await get(base);

      setRecord(result);

      if (result.method) {
        setMethod(result.method);
      }
    });

  const prepare = () =>
    act(async () => {
      const confirmed = window.confirm(
        'Prepare a local AutoPay draft? ' +
        'No mandate or automatic debit will occur.'
      );

      if (!confirmed) return;

      const result = await post(
        `${base}/prepare`,
        { method }
      );

      setRecord(result);
    });

  const withdraw = () =>
    act(async () => {
      const confirmed = window.confirm(
        'Withdraw the local AutoPay draft? ' +
        'No external mandate will be affected.'
      );

      if (!confirmed) return;

      const result = await post(
        `${base}/withdraw`,
        {}
      );

      setRecord(result);
    });

  const statusLabel = {
    'not-prepared': 'Not Prepared',
    prepared: 'Prepared — Not Active',
    stale: 'Schedule Changed',
    withdrawn: 'Draft Withdrawn'
  };

  return (
    <section
      className="card"
      style={{
        borderLeft: '4px solid #8053d3',
        padding: '16px',
        margin: '16px 0',
        borderRadius: '12px'
      }}
    >
      <h3>Collect AutoPay</h3>

      <p>
        Prepare UPI AutoPay or Bank eNACH
        for this EMI account.
      </p>

      <div style={{ marginBottom: '16px' }}>
        <Button
          disabled={busy}
          onClick={load}
        >
          Refresh AutoPay Status
        </Button>
      </div>

      {record && (
        <>
          <p>
            <strong>Status: </strong>

            {statusLabel[record.state] ||
              record.state}
          </p>

          {record.state !== 'not-prepared' && (
            <div className="formgrid">
              <div>
                <small>Total Outstanding</small>

                <h3>
                  {money(
                    record.scheduleTotalPaise / 100
                  )}
                </h3>
              </div>

              <div>
                <small>Remaining Installments</small>

                <h3>
                  {record.installmentCount}
                </h3>
              </div>

              <div>
                <small>Next EMI Date</small>

                <h3>
                  {record.nextDueDate || '—'}
                </h3>
              </div>

              <div>
                <small>Next EMI Amount</small>

                <h3>
                  {money(
                    record.nextAmountPaise / 100
                  )}
                </h3>
              </div>
            </div>
          )}
        </>
      )}

      {loan.status === 'active' &&
        loan.outstandingAmount > 0 && (
          <div className="form">
            <label>
              AutoPay Method

              <select
                value={method}
                onChange={(event) =>
                  setMethod(event.target.value)
                }
              >
                <option value="upi-autopay">
                  UPI AutoPay
                </option>

                <option value="enach">
                  Bank eNACH
                </option>
              </select>
            </label>

            <Button
              disabled={busy}
              onClick={prepare}
            >
              Prepare AutoPay Draft
            </Button>
          </div>
        )}

      {record &&
        ['prepared', 'stale'].includes(
          record.state
        ) && (
          <Button
            disabled={busy}
            kind="outline"
            onClick={withdraw}
          >
            Withdraw AutoPay Draft
          </Button>
        )}

      <div
        style={{
          marginTop: '16px',
          padding: '12px',
          borderRadius: '8px',
          background: 'rgba(128, 83, 211, 0.08)'
        }}
      >
        <strong>
          Collect Provider Status
        </strong>

        <p>
          Official API integration pending.
          No active mandate or automatic payment
          has been verified.
        </p>
      </div>
    </section>
  );
}