import React from 'react';

export default function EmployeeRow({ employeeInfo, data, handleDelete,handleDeleteSelected, isNew = false, getFullName, name }) {
    // Determine the employee's name based on whether it's new or existing.
    const empName = isNew ? getFullName(data.first_name, data.last_name) || name(data.user_id) : employeeInfo.name;
    const empDesignation = isNew ? data.designation_name : employeeInfo.designation;
    const employeeId = isNew ? data.employee_id : employeeInfo.employeeIds;
    const ids = isNew ? data.id : employeeInfo.ids;

    return (
        <tr key={`employee-${ids}`} className="text-start">
            <td>
                <input type="text" value={employeeId} disabled className="border-0 bg-transparent" />
                <input type="hidden" value={ids} name="direct_subordinates_id[]" />
            </td>
            <td>
                <input type="text" value={empName} disabled className="border-0 bg-transparent" />
            </td>
            <td>
                <input type="text" value={empDesignation} disabled className="border-0 bg-transparent" />
            </td>
            <td className="text-center">
                <i
                    className="fa-solid fa-delete-left"
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={(e) => {
                        // e.stopPropagation();
                        handleDelete(ids);
                    }}
                ></i>
            </td>
        </tr>
    );
}
