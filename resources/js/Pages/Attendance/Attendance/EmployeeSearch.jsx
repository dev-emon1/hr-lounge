// EmployeeSearch.jsx
import React, { useState } from "react";

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

const currentYear = new Date().getFullYear();

export default function EmployeeSearch({ onDateChange }) {
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedDay, setSelectedDay] = useState("");

    const getDaysInMonth = (monthName, year) => {
        const monthIndex = months.indexOf(monthName);
        if (monthIndex === -1) return 0;
        return new Date(year, monthIndex + 1, 0).getDate();
    };

    const days = selectedMonth !== ""
        ? Array.from({ length: getDaysInMonth(selectedMonth, currentYear) }, (_, i) => i + 1)
        : [];

    const handleDayChange = (day) => {
        setSelectedDay(day);
        const monthIndex = months.indexOf(selectedMonth);
        if (monthIndex !== -1) {
            const date = new Date(currentYear, monthIndex, day);
            const formattedDate = date.toISOString().split("T")[0];
            onDateChange(formattedDate); // 👈 Pass date back to parent
        }
    };

    return (
        <>
        <div className="col-md-3">
            <label>Select a Month</label>
            <select
                className="form-control"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
            >
                <option value="">-- Select Month --</option>
                {months.map((month, index) => (
                    <option key={index} value={month}>
                        {month} - {currentYear}
                    </option>
                ))}
            </select>
        </div>

        {selectedMonth && (
            <div className="col-md-3">
                <label>Select a Day</label>
                <select className="form-control"
                value={selectedDay}
                onChange={(e) => handleDayChange(e.target.value)}>
                    <option value="">-- Select Day --</option>
                    {days.map((day) => (
                        <option key={day} value={day}>
                            {day}
                        </option>
                    ))}
                </select>
            </div>
        )}
        
    </>
    );
}
