import React from 'react';

export default function FilterControls({ 
  search, 
  setSearch, 
  statusFilter, 
  setStatusFilter, 
  minCtc, 
  setMinCtc,
  maxCtc,
  setMaxCtc,
  onClearFilters 
}) {
  return (
    <div className="glass-card filter-container" aria-label="Filters panel">
      <div className="filter-grid">
        <div className="form-group">
          <label htmlFor="search-input" className="form-label">Search</label>
          <input
            id="search-input"
            type="text"
            className="form-input"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="status-select" className="form-label">Status</label>
          <select
            id="status-select"
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="OA">Online Assessment</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offered">Offered</option>
            <option value="Rejected">Rejected</option>
            <option value="Withdrawn">Withdrawn</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="min-ctc-input" className="form-label">Min CTC (LPA)</label>
          <input
            id="min-ctc-input"
            type="number"
            min="0"
            className="form-input"
            placeholder="e.g. 10"
            value={minCtc}
            onChange={(e) => setMinCtc(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="max-ctc-input" className="form-label">Max CTC (LPA)</label>
          <input
            id="max-ctc-input"
            type="number"
            min="0"
            className="form-input"
            placeholder="e.g. 50"
            value={maxCtc}
            onChange={(e) => setMaxCtc(e.target.value)}
          />
        </div>

        <div className="form-group clear-btn-wrapper">
          <button className="btn btn-secondary clear-btn" onClick={onClearFilters}>
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}
