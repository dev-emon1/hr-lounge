import React, { useState } from "react";

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

const currentYear = new Date().getFullYear();

export default function EmployeeSearch({ onDateChange }) {
    const [selectedMonth, setSelectedMonth] = useState("");

    const handleMonthChange = (month) => {
        setSelectedMonth(month);
        const monthIndex = months.indexOf(month) + 1; // 1-based month
        if (monthIndex > 0) {
            const formatted = `${currentYear}-${monthIndex.toString().padStart(2, "0")}`;
            onDateChange(formatted); // Send "YYYY-MM" to parent
        }
    };

    return (
        <>
            <div className="col-sm-6 col-md-3">
                <label className="form-label">
                    Select a Month <span className="text-danger">*</span>
                </label>
                <select
                    className="form-control rounded-3"
                    value={selectedMonth}
                    onChange={(e) => handleMonthChange(e.target.value)}
                >
                    <option value="">-- Select Month --</option>
                    {months.map((month, index) => (
                        <option key={index} value={month}>
                            {month} - {currentYear}
                        </option>
                    ))}
                </select>
            </div>
        </>
    );
}