import React from 'react';

export default function EmployeeLog({ logs }) {
    return (
        <div className="card">
            <div className="card-header">
                <h5>Activity Log</h5>
            </div>
            <div className="card-body">
                <ul className="list-group">
                    {logs.map((log, index) => (
                        <li key={index} className="list-group-item">
                            <strong>{log.action.toUpperCase()}</strong> - {log.created_at}
                            <br />
                            <small>
                                {log.changes &&
                                    Object.entries(log.changes).map(([key, value]) => (
                                        <div key={key}>
                                            {key}: {value}
                                        </div>
                                    ))}
                            </small>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
