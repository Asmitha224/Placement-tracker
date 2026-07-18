import React from 'react';

export default function ApplicationTable({ 
  applications = [], 
  onEdit, 
  onDelete, 
  onViewNotes,
  sortConfig = { key: 'dateApplied', direction: 'desc' }, 
  onSort 
}) {
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Applied': return 'badge badge-status-applied';
      case 'OA': return 'badge badge-status-oa';
      case 'Interviewing': return 'badge badge-status-interviewing';
      case 'Offered': return 'badge badge-status-offered';
      case 'Rejected': return 'badge badge-status-rejected';
      case 'Withdrawn': return 'badge badge-status-withdrawn';
      default: return 'badge';
    }
  };

  const renderSortIndicator = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? ' ▴' : ' ▾';
  };

  return (
    <div className="table-wrapper" aria-label="Placement applications table">
      {applications.length === 0 ? (
        <div className="empty-state">
          <svg style={{ width: '48px', height: '48px', opacity: 0.4, marginBottom: '1rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          <p>No job applications found matching the current criteria.</p>
        </div>
      ) : (
        <table className="table-main">
          <thead>
            <tr>
              <th className="table-header-cell" onClick={() => onSort('companyName')}>
                Company & Role {renderSortIndicator('companyName')}
              </th>
              <th className="table-header-cell" onClick={() => onSort('ctc')}>
                CTC (LPA) {renderSortIndicator('ctc')}
              </th>
              <th className="table-header-cell" onClick={() => onSort('eligibility')}>
                Eligibility
              </th>
              <th className="table-header-cell" onClick={() => onSort('status')}>
                Status {renderSortIndicator('status')}
              </th>
              <th className="table-header-cell" onClick={() => onSort('round')}>
                Round / Stage
              </th>
              <th className="table-header-cell" onClick={() => onSort('dateApplied')}>
                Date Applied {renderSortIndicator('dateApplied')}
              </th>
              <th className="table-header-cell" style={{ cursor: 'default' }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="table-row">
                <td className="table-cell">
                  <div className="company-cell">
                    <span className="company-name">{app.companyName}</span>
                    <span className="company-role">{app.role}</span>
                  </div>
                </td>
                <td className="table-cell">
                  <span style={{ fontWeight: 600 }}>{app.ctc > 0 ? `${app.ctc} LPA` : '—'}</span>
                </td>
                <td className="table-cell" style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <span style={{ color: 'hsl(var(--text-secondary))' }} title={app.eligibility}>
                    {app.eligibility || '—'}
                  </span>
                </td>
                <td className="table-cell">
                  <span className={getStatusBadgeClass(app.status)}>{app.status}</span>
                </td>
                <td className="table-cell">
                  <span style={{ color: 'hsl(var(--text-primary))' }}>{app.round || 'None'}</span>
                </td>
                <td className="table-cell">
                  <span style={{ color: 'hsl(var(--text-secondary))' }}>
                    {app.dateApplied ? new Date(app.dateApplied).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}
                  </span>
                </td>
                <td className="table-cell">
                  <div className="actions-cell-content">
                    {app.notes && (
                      <button 
                        className="btn btn-secondary btn-icon" 
                        title="View Notes"
                        onClick={() => onViewNotes(app)}
                        aria-label={`View notes for ${app.companyName}`}
                      >
                        📝
                      </button>
                    )}
                    <button 
                      className="btn btn-secondary btn-icon" 
                      title="Edit Application"
                      onClick={() => onEdit(app)}
                      aria-label={`Edit application for ${app.companyName}`}
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn btn-danger btn-icon" 
                      title="Delete Application"
                      onClick={() => onDelete(app.id)}
                      aria-label={`Delete application for ${app.companyName}`}
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
