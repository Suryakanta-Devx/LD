import React, { useState } from 'react';
import { X, Search, Filter, ArrowUpDown, CheckCircle, Clock, AlertTriangle, Download, Plus } from 'lucide-react';

export default function ViewAllModal({ modalType, onClose }) {
  const [modalSearch, setModalSearch] = useState('');

  if (!modalType) return null;

  const modalData = {
    categories: {
      title: 'All Asset Categories',
      subtitle: 'Complete breakdown of hardware and software inventory categories.',
      columns: ['Category Name', 'Total Items', 'Assigned', 'Available', 'Share %', 'Actions'],
      rows: [
        { name: 'Laptops', total: 438, assigned: 390, available: 48, share: '35%', color: '#8b5cf6' },
        { name: 'Desktops', total: 250, assigned: 210, available: 40, share: '20%', color: '#3b82f6' },
        { name: 'Printers', total: 188, assigned: 140, available: 48, share: '15%', color: '#10b981' },
        { name: 'Mobiles & Tablets', total: 125, assigned: 105, available: 20, share: '10%', color: '#f59e0b' },
        { name: 'Networking Equipment', total: 100, assigned: 85, available: 15, share: '8%', color: '#ef4444' },
        { name: 'Monitors & Displays', total: 95, assigned: 80, available: 15, share: '7.6%', color: '#6366f1' },
        { name: 'Peripherals & Others', total: 54, assigned: 45, available: 9, share: '4.4%', color: '#94a3b8' }
      ]
    },
    assignments: {
      title: 'All Asset Assignments',
      subtitle: 'Audit log of currently assigned and recently transferred company equipment.',
      columns: ['Asset Tag', 'Item Name', 'Assigned To', 'Department', 'Assigned Date', 'Status'],
      rows: [
        { tag: 'AST-1024', name: 'Dell Latitude 5420', user: 'Rahul Kumar', dept: 'IT Department', date: '20 May 2024', status: 'Assigned' },
        { tag: 'AST-1023', name: 'HP LaserJet Pro', user: 'Priya Singh', dept: 'Admin Department', date: '19 May 2024', status: 'Assigned' },
        { tag: 'AST-1022', name: 'iPhone 14 (128GB)', user: 'Amit Verma', dept: 'Marketing', date: '18 May 2024', status: 'Assigned' },
        { tag: 'AST-1021', name: 'MacBook Pro 16"', user: 'Sarah Jenkins', dept: 'Design Studio', date: '15 May 2024', status: 'Assigned' },
        { tag: 'AST-1020', name: 'Dell UltraSharp 27"', user: 'Marcus Chen', dept: 'Engineering', date: '12 May 2024', status: 'Assigned' },
        { tag: 'AST-1019', name: 'Logitech MX Master 3S', user: 'Elena Rostova', dept: 'Sales & Ops', date: '10 May 2024', status: 'Assigned' }
      ]
    },
    maintenance: {
      title: 'Maintenance & Service Log',
      subtitle: 'Track active repair tickets, diagnostics, and scheduled hardware servicing.',
      columns: ['Ticket #', 'Asset Tag & Device', 'Reported Issue', 'Reported Date', 'Priority', 'Status'],
      rows: [
        { ticket: 'TCK-8821', device: 'AST-1001 - Dell Inspiron 15', issue: 'Screen flickering issue', date: '20 May 2024', priority: 'High', status: 'In Progress' },
        { ticket: 'TCK-8819', device: 'AST-0998 - HP Printer', issue: 'Paper jam and roller squeak', date: '19 May 2024', priority: 'Medium', status: 'Pending' },
        { ticket: 'TCK-8815', device: 'AST-0995 - Cisco Router', issue: 'Port 4 packet drop & connectivity', date: '18 May 2024', priority: 'Critical', status: 'In Progress' },
        { ticket: 'TCK-8809', device: 'AST-0950 - MacBook Air M1', issue: 'Battery drain below 60% health', date: '14 May 2024', priority: 'Low', status: 'Scheduled' },
        { ticket: 'TCK-8804', device: 'AST-0942 - Dell OptiPlex', issue: 'RAM expansion & cleaning', date: '11 May 2024', priority: 'Low', status: 'In Progress' }
      ]
    },
    warranty: {
      title: 'Warranty Status & Renewals',
      subtitle: 'Hardware assets requiring maintenance renewal, warranty extension, or refresh.',
      columns: ['Asset ID', 'Device Model', 'Serial Number', 'Purchase Date', 'Expiry Date', 'Time Left', 'Action'],
      rows: [
        { id: 'AST-1010', name: 'MacBook Air M2', serial: 'C02G8901ABCD', purchase: '04 Jun 2021', expiry: '04 Jun 2024', left: '15 Days', urgent: true },
        { id: 'AST-1005', name: 'Dell UltraSharp 4K', serial: 'CN-0982-1102', purchase: '11 Jun 2021', expiry: '11 Jun 2024', left: '22 Days', urgent: false },
        { id: 'AST-0990', name: 'Lenovo ThinkPad X1', serial: 'PF-289410-L', purchase: '19 Jun 2021', expiry: '19 Jun 2024', left: '30 Days', urgent: false },
        { id: 'AST-0985', name: 'Apple iPad Pro 11"', serial: 'DLX-4491-K', purchase: '02 Jul 2021', expiry: '02 Jul 2024', left: '43 Days', urgent: false },
        { id: 'AST-0972', name: 'HP LaserJet Enterprise', serial: 'VNB3B00918', purchase: '15 Jul 2021', expiry: '15 Jul 2024', left: '56 Days', urgent: false }
      ]
    }
  };

  const current = modalData[modalType] || modalData.categories;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{current.title}</h2>
            <p className="modal-subtitle">{current.subtitle}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="modal-toolbar">
          <div className="modal-search-box">
            <Search size={16} className="modal-search-icon" />
            <input
              type="text"
              placeholder="Filter records..."
              value={modalSearch}
              onChange={(e) => setModalSearch(e.target.value)}
              className="modal-search-input"
            />
          </div>
          <div className="modal-actions-group">
            <button className="modal-btn outline">
              <Download size={15} />
              <span>Export CSV</span>
            </button>
            <button className="modal-btn primary">
              <Plus size={15} />
              <span>Add Record</span>
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="modal-table-container">
          <table className="modal-table">
            <thead>
              <tr>
                {current.columns.map((col, idx) => (
                  <th key={idx}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modalType === 'categories' && current.rows.map((row, i) => (
                <tr key={i}>
                  <td className="font-semibold flex-center-td">
                    <span className="table-color-dot" style={{ backgroundColor: row.color }}></span>
                    {row.name}
                  </td>
                  <td>{row.total}</td>
                  <td className="text-blue">{row.assigned}</td>
                  <td className="text-green">{row.available}</td>
                  <td><span className="table-badge">{row.share}</span></td>
                  <td>
                    <button className="table-action-link">Manage</button>
                  </td>
                </tr>
              ))}

              {modalType === 'assignments' && current.rows.map((row, i) => (
                <tr key={i}>
                  <td className="font-mono text-dark font-semibold">{row.tag}</td>
                  <td>{row.name}</td>
                  <td className="font-medium">{row.user}</td>
                  <td className="text-secondary">{row.dept}</td>
                  <td>{row.date}</td>
                  <td>
                    <span className="status-badge badge-assigned">{row.status}</span>
                  </td>
                </tr>
              ))}

              {modalType === 'maintenance' && current.rows.map((row, i) => (
                <tr key={i}>
                  <td className="font-mono">{row.ticket}</td>
                  <td className="font-medium">{row.device}</td>
                  <td>{row.issue}</td>
                  <td>{row.date}</td>
                  <td>
                    <span className={`priority-tag ${row.priority.toLowerCase()}`}>
                      {row.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge badge-${row.status.toLowerCase().replace(/\s+/g, '_')}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}

              {modalType === 'warranty' && current.rows.map((row, i) => (
                <tr key={i}>
                  <td className="font-mono font-semibold">{row.id}</td>
                  <td className="font-medium">{row.name}</td>
                  <td className="font-mono text-secondary">{row.serial}</td>
                  <td>{row.purchase}</td>
                  <td>{row.expiry}</td>
                  <td>
                    <span className={`status-badge badge-warranty-${row.urgent ? 'urgent' : 'moderate'}`}>
                      {row.left}
                    </span>
                  </td>
                  <td>
                    <button className="table-action-link">Renew</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <span className="modal-record-count">Showing {current.rows.length} total entries</span>
          <button className="modal-btn secondary" onClick={onClose}>Close Window</button>
        </div>
      </div>
    </div>
  );
}
