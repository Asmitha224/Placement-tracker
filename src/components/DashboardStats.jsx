import React from 'react';

export default function DashboardStats({ applications = [] }) {
  const total = applications.length;
  const offered = applications.filter(a => a.status === 'Offered').length;
  const interviewing = applications.filter(a => a.status === 'Interviewing').length;
  
  // Calculate average CTC of active/offered/applied cases that specify numeric CTC
  const ctcApps = applications.filter(a => a.ctc && Number(a.ctc) > 0);
  const avgCtc = ctcApps.length > 0 
    ? (ctcApps.reduce((sum, a) => sum + Number(a.ctc), 0) / ctcApps.length).toFixed(1)
    : '0.0';

  const pendingOA = applications.filter(a => a.status === 'OA').length;

  const stats = [
    {
      label: 'Total Applications',
      value: total,
      desc: 'All jobs registered',
      color: 'hsl(var(--primary))'
    },
    {
      label: 'Interviews Scheduled',
      value: interviewing,
      desc: 'Active screening rounds',
      color: 'hsl(var(--status-interviewing))'
    },
    {
      label: 'Offers Received',
      value: offered,
      desc: 'Congratulations!',
      color: 'hsl(var(--status-offered))'
    },
    {
      label: 'Pending OAs',
      value: pendingOA,
      desc: 'Online assessments to take',
      color: 'hsl(var(--status-oa))'
    },
    {
      label: 'Average CTC',
      value: `${avgCtc} LPA`,
      desc: 'From reported packages',
      color: '#a7f3d0'
    }
  ];

  return (
    <section className="stats-grid" aria-label="Quick metrics overview">
      {stats.map((stat, idx) => (
        <div key={idx} className="glass-card stat-card" style={{ borderLeft: `4px solid ${stat.color}` }}>
          <span className="stat-label">{stat.label}</span>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-desc">{stat.desc}</span>
        </div>
      ))}
    </section>
  );
}
