import React, { useState, useEffect, useMemo } from 'react';
import DashboardStats from './components/DashboardStats';
import FilterControls from './components/FilterControls';
import ApplicationTable from './components/ApplicationTable';
import ApplicationForm from './components/ApplicationForm';
import Modal from './components/Modal';

const STORAGE_KEY = 'auratrack_applications';

const MOCK_APPLICATIONS = [
  {
    id: 'mock-1',
    companyName: 'Stripe',
    role: 'Software Engineer',
    ctc: 45.0,
    eligibility: 'Open to all branches, requires solid JS/React projects',
    status: 'Offered',
    round: 'Finished',
    dateApplied: '2026-06-28',
    notes: 'Offer letter received! Base CTC: 28 LPA, Stock Options: $45,000, Performance bonus: 15%.\nAccepted the offer!'
  },
  {
    id: 'mock-2',
    companyName: 'Google',
    role: 'Associate Software Engineer',
    ctc: 32.5,
    eligibility: 'CGPA >= 8.5, B.Tech CSE/IT/ECE',
    status: 'Interviewing',
    round: 'Technical Round 2',
    dateApplied: '2026-07-05',
    notes: 'Round 1 went well (focused on Tree traversals and dynamic programming).\nRound 2 is scheduled for July 18th (system design & coding).'
  },
  {
    id: 'mock-3',
    companyName: 'Microsoft',
    role: 'Data Scientist Intern',
    ctc: 24.0,
    eligibility: 'CGPA >= 8.0, B.Tech/M.Tech CSE/IT/Math',
    status: 'OA',
    round: 'Online Assessment',
    dateApplied: '2026-07-14',
    notes: 'Assessment scheduled on Codility. Focus on probability, statistics, and 2 medium DSA questions.'
  },
  {
    id: 'mock-4',
    companyName: 'Adobe',
    role: 'Product Engineer',
    ctc: 21.0,
    eligibility: 'B.Tech/M.Tech/MCA, CGPA >= 7.5',
    status: 'Applied',
    round: 'None',
    dateApplied: '2026-07-15',
    notes: 'Applied via referral. Waiting for HR screening.'
  }
];

export default function App() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse applications from localStorage', e);
      }
    }
    // Seed with mock data on first load
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_APPLICATIONS));
    return MOCK_APPLICATIONS;
  });

  // Filter States
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [minCtc, setMinCtc] = useState('');
  const [maxCtc, setMaxCtc] = useState('');

  // Sorting Config
  const [sortConfig, setSortConfig] = useState({ key: 'dateApplied', direction: 'desc' });

  // Modal Controls
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editApp, setEditApp] = useState(null);
  const [activeNotesApp, setActiveNotesApp] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);

  // Sort handler
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Form submit handler (Add / Edit)
  const handleFormSubmit = (formData) => {
    if (editApp) {
      // Editing
      setApplications(prev => prev.map(app => 
        app.id === editApp.id ? { ...formData, id: editApp.id } : app
      ));
    } else {
      // Adding
      const newApp = {
        ...formData,
        id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };
      setApplications(prev => [newApp, ...prev]);
    }
    setIsFormOpen(false);
    setEditApp(null);
  };

  // Delete handler
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      setApplications(prev => prev.filter(app => app.id !== id));
    }
  };

  // Trigger form for editing
  const handleEditTrigger = (app) => {
    setEditApp(app);
    setIsFormOpen(true);
  };

  // Trigger form for new addition
  const handleAddTrigger = () => {
    setEditApp(null);
    setIsFormOpen(true);
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setMinCtc('');
    setMaxCtc('');
  };

  // JSON Data Export
  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(applications, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `auratrack_placement_data_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // JSON Data Import
  const handleImportData = (e) => {
    const fileReader = new FileReader();
    const file = e.target.files[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
          // Basic schema verification
          const isValid = imported.every(app => app.companyName && app.role && app.status);
          if (isValid) {
            if (window.confirm(`Found ${imported.length} applications. Do you want to replace your current tracker data?`)) {
              setApplications(imported);
            }
          } else {
            alert('Import error: File format is invalid. Check fields schema.');
          }
        } else {
          alert('Import error: Data must be a JSON array of applications.');
        }
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    fileReader.readAsText(file);
    // Reset file input value
    e.target.value = null;
  };

  // Process applications: filter, then sort
  const filteredAndSortedApplications = useMemo(() => {
    let result = [...applications];

    // 1. Search Filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(app => 
        app.companyName.toLowerCase().includes(q) || 
        app.role.toLowerCase().includes(q)
      );
    }

    // 2. Status Filter
    if (statusFilter !== 'All') {
      result = result.filter(app => app.status === statusFilter);
    }

    // 3. Min CTC Filter
    if (minCtc !== '') {
      const min = Number(minCtc);
      result = result.filter(app => app.ctc && Number(app.ctc) >= min);
    }

    // 4. Max CTC Filter
    if (maxCtc !== '') {
      const max = Number(maxCtc);
      result = result.filter(app => app.ctc && Number(app.ctc) <= max);
    }

    // 5. Sorting
    if (sortConfig.key) {
      const { key, direction } = sortConfig;
      result.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];

        // Format values for proper comparison
        if (key === 'ctc') {
          valA = valA ? Number(valA) : 0;
          valB = valB ? Number(valB) : 0;
        } else if (key === 'dateApplied') {
          valA = valA ? new Date(valA).getTime() : 0;
          valB = valB ? new Date(valB).getTime() : 0;
        } else {
          valA = valA ? String(valA).toLowerCase() : '';
          valB = valB ? String(valB).toLowerCase() : '';
        }

        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [applications, search, statusFilter, minCtc, maxCtc, sortConfig]);

  return (
    <div className="app-container">
      {/* Background glow effects */}
      <div className="ambient-glow glow-top-left"></div>
      <div className="ambient-glow glow-bottom-right"></div>

      {/* Header section */}
      <header className="app-header">
        <div className="brand-section">
          <h1 className="brand-title">AuraTrack</h1>
          <p className="brand-tagline">Track your job applications, interviews, and CTC package stats in one place.</p>
        </div>
        <div className="actions-section">
          <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
            📥 Import Data
            <input 
              type="file" 
              accept=".json" 
              style={{ display: 'none' }} 
              onChange={handleImportData} 
            />
          </label>
          <button className="btn btn-secondary" onClick={handleExportData}>
            📤 Export Data
          </button>
          <button className="btn btn-primary" onClick={handleAddTrigger}>
            ➕ Add Job Application
          </button>
        </div>
      </header>

      {/* KPI Stats Overview */}
      <DashboardStats applications={applications} />

      {/* Search & Filters */}
      <FilterControls 
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        minCtc={minCtc}
        setMinCtc={setMinCtc}
        maxCtc={maxCtc}
        setMaxCtc={setMaxCtc}
        onClearFilters={handleClearFilters}
      />

      {/* Applications Table */}
      <ApplicationTable 
        applications={filteredAndSortedApplications}
        onEdit={handleEditTrigger}
        onDelete={handleDelete}
        onViewNotes={setActiveNotesApp}
        sortConfig={sortConfig}
        onSort={handleSort}
      />

      {/* Modal form for Add/Edit */}
      <Modal 
        isOpen={isFormOpen} 
        onClose={() => { setIsFormOpen(false); setEditApp(null); }} 
        title={editApp ? `Edit Application: ${editApp.companyName}` : 'Add Job Application'}
      >
        <ApplicationForm 
          onSubmit={handleFormSubmit}
          editApplication={editApp}
          onClose={() => { setIsFormOpen(false); setEditApp(null); }}
        />
      </Modal>

      {/* Modal for viewing detailed application notes */}
      <Modal
        isOpen={!!activeNotesApp}
        onClose={() => setActiveNotesApp(null)}
        title={activeNotesApp ? `${activeNotesApp.companyName} — Application Notes` : ''}
        footer={
          <button className="btn btn-primary" onClick={() => setActiveNotesApp(null)}>
            Close
          </button>
        }
      >
        {activeNotesApp && (
          <div>
            <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="badge badge-status-applied" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                💼 {activeNotesApp.role}
              </span>
              {activeNotesApp.ctc > 0 && (
                <span className="badge badge-status-offered" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                  💰 {activeNotesApp.ctc} LPA
                </span>
              )}
            </div>
            <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'hsl(var(--text-secondary))', marginBottom: '0.5rem' }}>Notes & Action Items</h4>
            <div className="notes-preview-container">
              {activeNotesApp.notes || 'No notes added for this job application.'}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
