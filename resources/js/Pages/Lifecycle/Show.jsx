import React from 'react';
import EmployeeLog from '../../Components/Lifecycle/EmployeeLog';

export default function Show({ employee, logs }) {
    return (
        <div>
            <h1>{employee.name}'s Profile</h1>
            <EmployeeLog logs={logs} />
        </div>
    );
}
