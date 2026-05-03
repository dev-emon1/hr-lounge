import React, { useState } from "react";

const EmployeeStatus = ({ employeeId, initialStatus }) => {

    const [status, setStatus] = useState(initialStatus);

    const handleChange = async (event) => {
        const newStatus = event.target.checked ? 1 : 0;
        setStatus(newStatus);
        console.log("ID- ". newStatus);

        try {
            const response = await axios.put(`/changeStatus/${employeeId}`, {
                status: newStatus,
            });
            return response.data
            // console.log("Status updated successfully:", response.data);

        } catch (error) {
            // console.error("Failed to update status:", error);

            // Optionally revert the status in case of an error
            setStatus(initialStatus);
        }
    };

    return (
        <div className="form-check form-switch">
            <input
                className="form-check-input"
                type="checkbox"
                id={`statusSwitch-${employeeId}`}
                checked={status === 1}
                onChange={handleChange}
            />
            <label
                className="form-check-label"
                htmlFor={`statusSwitch-${employeeId}`}
            >
                <span style={{ color: status === 1 ? 'green' : 'red' }}>
                {status === 1 ? 'Active' : 'Inactive'}
                </span>
            </label>
        </div>
    );
};

export default EmployeeStatus;
