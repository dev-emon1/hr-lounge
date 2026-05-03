import React from "react";

export default function EmployeeFilter({ filter, onFilterChange }) {
    return (
        <div className="d-flex mb-2" id="emfilter">
            <button
                className={`btn ${
                    filter === "all" ? "btn-primary" : "btn-secondary"
                }`}
                onClick={() => onFilterChange("all")}
            >
                All Employees
            </button>
            <button
                className={`btn mx-2 ${
                    filter === "active" ? "btn-primary" : "btn-secondary"
                }`}
                onClick={() => onFilterChange("active")}
            >
                Active Employees
            </button>
            <button
                className={`btn mx-2 ${
                    filter === "inactive" ? "btn-primary" : "btn-secondary"
                }`}
                onClick={() => onFilterChange("inactive")}
            >
                Inactive Employees
            </button>
        </div>
    );
}
