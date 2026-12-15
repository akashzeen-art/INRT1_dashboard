import { useState } from 'react';
import { LOCKED_DSP } from './utils';

export default function DspExportModal({
  startDate: initialStart,
  endDate: initialEnd,
  onConfirm,
  onClose,
}) {
  const [startDate, setStartDate] = useState(initialStart || '');
  const [endDate, setEndDate] = useState(initialEnd || '');

  function handleExport() {
    if (!startDate || !endDate) {
      alert('Please select start and end date.');
      return;
    }
    if (startDate > endDate) {
      alert('Start date must be before end date.');
      return;
    }
    onConfirm({ startDate, endDate, dsp: LOCKED_DSP });
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-content" style={{ maxWidth: 480 }}>
        <div className="modal-header">
          <h2>DSP-Wise Download</h2>
          <span className="modal-close" onClick={onClose}>&times;</span>
        </div>
        <div className="modal-body">
          <p className="confirm-save-text">
            Day-wise Clicks, Conversion &amp; STP with Link (no hourly). Each campaign ends with a TOTAL row.
          </p>

          <div className="svc-edit-grid" style={{ marginBottom: 14 }}>
            <div className="svc-edit-field">
              <label>Start Date</label>
              <input
                type="date"
                className="date-input"
                style={{ width: '100%' }}
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
              />
            </div>
            <div className="svc-edit-field">
              <label>End Date</label>
              <input
                type="date"
                className="date-input"
                style={{ width: '100%' }}
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="svc-edit-field">
            <label>DSP</label>
            <input className="svc-edit-input" value={LOCKED_DSP} readOnly disabled />
          </div>
        </div>
        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="confirm-btn" onClick={handleExport}>Download CSV</button>
        </div>
      </div>
    </div>
  );
}
