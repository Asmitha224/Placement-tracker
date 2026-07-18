import React, { useState, useEffect } from 'react';

const INITIAL_STATE = {
  companyName: '',
  role: '',
  ctc: '',
  eligibility: '',
  status: 'Applied',
  round: 'None',
  dateApplied: new Date().toISOString().split('T')[0],
  notes: ''
};

export default function ApplicationForm({ onSubmit, editApplication, onClose }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editApplication) {
      setFormData({
        companyName: editApplication.companyName || '',
        role: editApplication.role || '',
        ctc: editApplication.ctc !== undefined ? editApplication.ctc : '',
        eligibility: editApplication.eligibility || '',
        status: editApplication.status || 'Applied',
        round: editApplication.round || 'None',
        dateApplied: editApplication.dateApplied || '',
        notes: editApplication.notes || ''
      });
    } else {
      setFormData({
        ...INITIAL_STATE,
        dateApplied: new Date().toISOString().split('T')[0]
      });
    }
  }, [editApplication]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.companyName.trim() || !formData.role.trim()) {
      setError('Company Name and Role are required.');
      return;
    }
    setError('');
    onSubmit({
      ...formData,
      ctc: formData.ctc === '' ? 0 : Number(formData.ctc)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="application-form" aria-label="Job Application Form">
      {error && <p className="form-error-msg" style={{ color: 'hsl(var(--danger))', marginBottom: '1rem', fontWeight: 600 }}>{error}</p>}
      
      <div className="grid-cols-2">
        <div className="form-group">
          <label htmlFor="form-companyName" className="form-label">Company Name *</label>
          <input
            id="form-companyName"
            type="text"
            name="companyName"
            className="form-input"
            required
            placeholder="e.g. Google"
            value={formData.companyName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="form-role" className="form-label">Role *</label>
          <input
            id="form-role"
            type="text"
            name="role"
            className="form-input"
            required
            placeholder="e.g. Software Engineer"
            value={formData.role}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid-cols-2" style={{ marginTop: '1.25rem' }}>
        <div className="form-group">
          <label htmlFor="form-ctc" className="form-label">CTC (LPA)</label>
          <input
            id="form-ctc"
            type="number"
            name="ctc"
            min="0"
            step="0.1"
            className="form-input"
            placeholder="e.g. 24.5"
            value={formData.ctc}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="form-dateApplied" className="form-label">Date Applied</label>
          <input
            id="form-dateApplied"
            type="date"
            name="dateApplied"
            className="form-input"
            value={formData.dateApplied}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid-cols-2" style={{ marginTop: '1.25rem' }}>
        <div className="form-group">
          <label htmlFor="form-status" className="form-label">Application Status</label>
          <select
            id="form-status"
            name="status"
            className="form-select"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="OA">Online Assessment</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offered">Offered</option>
            <option value="Rejected">Rejected</option>
            <option value="Withdrawn">Withdrawn</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="form-round" className="form-label">Interview Round / Current Stage</label>
          <input
            id="form-round"
            type="text"
            name="round"
            className="form-input"
            placeholder="e.g. Technical Round 2, HR Screen"
            value={formData.round}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group" style={{ marginTop: '1.25rem' }}>
        <label htmlFor="form-eligibility" className="form-label">Eligibility Criteria</label>
        <input
          id="form-eligibility"
          type="text"
          name="eligibility"
          className="form-input"
          placeholder="e.g. CGPA >= 8.0, B.Tech CSE/IT"
          value={formData.eligibility}
          onChange={handleChange}
        />
      </div>

      <div className="form-group" style={{ marginTop: '1.25rem' }}>
        <label htmlFor="form-notes" className="form-label">Notes / Action Items</label>
        <textarea
          id="form-notes"
          name="notes"
          className="form-textarea"
          placeholder="Add links to preparation resources, questions asked, or general logs..."
          value={formData.notes}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '2rem' }}>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {editApplication ? 'Save Changes' : 'Add Application'}
        </button>
      </div>
    </form>
  );
}
