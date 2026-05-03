import React, { useState } from "react";
import Select from "react-select";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import EmployeeSearch from "./EmployeeSearch copy";
import { useEffect } from "react";

export default function BulkAttendance() {
    const { employees, selectedDate, result } = usePage().props;
    // console.log(employees);
    const { data, setData, post, processing, errors } = useForm({
        attendance_date: selectedDate || "",
        employee_id: [],
        in_time: "",
        out_time: "",
        reason: "",
    });
    const [date, setDate] = useState("");
    // State to store selected employee IDs
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    // console.log(employees);
    const [selectedEmployeeType, setSelectedEmployeeType] =
        useState("Monthly Basis");
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [absentData, setAbsentData] = useState([]);

    // Convert employees into react-select options
    const employeeOptions = employees.map((emp) => ({
        value: emp.id,
        label: `${emp.first_name} ${emp.last_name} (${emp.employee_id})`,
    }));
    // console.log(employeeOptions);

    const handleDateChange = (selected) => {
        // console.log("Selected date from child:", selected);
        setDate(selected);
    };

    // Handle individual checkbox change
    const handleCheckboxChange = (id) => {
        setSelectedEmployees(
            (prevSelected) =>
                prevSelected.includes(id)
                    ? prevSelected.filter((empId) => empId !== id) // Remove if already selected
                    : [...prevSelected, id] // Add if not selected
        );
    };

    // Handle "Select All" checkbox change
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedEmployees(employees.map((emp) => emp.id)); // Select all
        } else {
            setSelectedEmployees([]); // Deselect all
        }
    };
    useEffect(() => {
        const $table = $("#example");
        if ($table.length && employees.length > 0) {
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, []);

    const handleSubmit = () => {
        if (selectedEmployees.length === 0) {
            alert("Please select at least one employee.");
            return;
        }
        // Submit the selected employee IDs to the server or perform desired action
        console.log("Selected Employees:", selectedEmployees);
    };

    const handleView = async () => {
        const params = {
            month: selectedEmployeeType === "Monthly Basis" ? date : undefined,
            date: selectedEmployeeType === "Daily Basis" ? date : undefined,
            employee_id: selectedEmployee?.value,
        };
        // try {
        //     const res = await fetch("/api/attendance/absent-employees", {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify(params),
        //     });
        //     const data = await res.json();
        //     setAbsentData(data);
        // } catch (err) {
        //     alert("Error fetching absent employees");
        // }
    };

    return (
        <Layout>
            <Head title="Bulk Attendance" />
            <div className="min-vh-100 p-4">
                <div className="container bg-white rounded-3 shadow-lg p-4">
                    {/* Header */}
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h1 className="h4 fw-bold text-dark">
                            Adjust Attendance
                        </h1>
                        <button
                            type="button"
                            className="btn btn-primary rounded-3"
                            onClick={() => setIsModalOpen(true)}
                        >
                            Change Attendance
                        </button>
                    </div>

                    {/* Filters */}
                    <div className="row g-3 mb-4">
                        <div className="col-sm-6 col-md-3">
                            <label className="form-label">
                                Employee Search Type
                                <span className="text-danger">*</span>
                            </label>
                            <select
                                value={selectedEmployeeType}
                                onChange={(e) =>
                                    setSelectedEmployeeType(e.target.value)
                                }
                                className="form-select rounded-3"
                            >
                                <option value="Monthly Basis">
                                    Monthly Basis
                                </option>
                                <option value="Daily Basis">Daily Basis</option>
                            </select>
                        </div>
                        {selectedEmployeeType === "Monthly Basis" && (
                            <EmployeeSearch onDateChange={handleDateChange} />
                        )}

                        {selectedEmployeeType === "Daily Basis" && (
                            <div className="col-sm-6 col-md-3">
                                <label className="form-label">
                                    Select a Date
                                    <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="form-control rounded-3"
                                />
                            </div>
                        )}
                        <div className="col-sm-6 col-md-3">
                            <label className="form-label">
                                Select an Employee(Optional)
                            </label>
                            <div className="input-group">
                                <Select
                                    options={employeeOptions}
                                    value={selectedEmployee}
                                    onChange={setSelectedEmployee}
                                    placeholder="Search Min 2 char"
                                    isClearable
                                    isSearchable
                                />
                            </div>
                        </div>

                        <div className="col-sm-6 col-md-3 d-flex align-items-end">
                            <button className="btn btn-success w-50 rounded-3" onClick={handleView}>
                                VIEW
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="table-responsive">
                        <table className="table table-bordered table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>
                                        <input
                                            type="checkbox"
                                            onChange={handleSelectAll}
                                            checked={
                                                selectedEmployees.length ===
                                                employees.length
                                            }
                                        />
                                    </th>
                                    <th>SL</th>
                                    <th>Employee Name</th>
                                    <th>Employee ID</th>
                                    <th>Department</th>
                                    <th>Designation</th>
                                    <th>Section</th>
                                    <th>Calendar Name</th>
                                    <th>Attendance Date</th>
                                    <th>Punch In/Out</th>
                                    <th>Manual In/Out</th>
                                    <th>Calendar Out</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees
                                    .filter((emp) =>
                                        selectedEmployees.includes(emp.id)
                                    )
                                    .map((emp, index) => (
                                        <tr key={emp.id}>
                                            <td>{index + 1}</td>
                                            <td>{`${emp.first_name} ${emp.last_name}`}</td>
                                            <td>{emp.employee_id}</td>
                                            <td>
                                                <input
                                                    type="date"
                                                    defaultValue={selectedDate}
                                                    className="form-control form-control-sm"
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="time"
                                                    defaultValue="09:00"
                                                    className="form-control form-control-sm"
                                                />
                                            </td>
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="date"
                                                    defaultValue={selectedDate}
                                                    className="form-control form-control-sm"
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="time"
                                                    defaultValue="18:00"
                                                    className="form-control form-control-sm"
                                                />
                                            </td>
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    placeholder="Write reason"
                                                    className="form-control form-control-sm"
                                                />
                                            </td>
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Table for absent employees */}
                    {absentData.length > 0 && (
                        <div className="table-responsive mt-4">
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Employee Name</th>
                                        <th>Employee ID</th>
                                        <th>Absent Dates</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {absentData.map((row, idx) => (
                                        <tr key={idx}>
                                            <td>{row.employee.first_name} {row.employee.last_name}</td>
                                            <td>{row.employee.employee_id}</td>
                                            <td>
                                                {row.absent_days.join(", ")}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Modal */}
                    {isModalOpen && (
                        <div
                            className="modal fade show d-block h-100"
                            tabIndex="-1"
                            style={{ background: "rgba(0,0,0,0.4)" }}
                        >
                            <div className="modal-dialog modal-xl modal-dialog-centered me-5">
                                <div className="modal-content rounded-3">
                                    {/* Header */}
                                    <div className="modal-header">
                                        <h5 className="modal-title">
                                            Are You Sure To Update Attendance?
                                        </h5>
                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={() =>
                                                setIsModalOpen(false)
                                            }
                                        ></button>
                                    </div>

                                    {/* Body */}
                                    <div className="modal-body">
                                        <div className="table-responsive">
                                            <table className="table table-bordered table-hover align-middle">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>SL</th>
                                                        <th>Employee Name</th>
                                                        <th>Employee ID</th>
                                                        <th>
                                                            Select From Date
                                                        </th>
                                                        <th>In-Time</th>
                                                        <th>Apply All?</th>
                                                        <th>Select To Date</th>
                                                        <th>Out-Time</th>
                                                        <th>Apply All?</th>
                                                        <th>
                                                            Reason (optional)
                                                        </th>
                                                        <th>Apply All?</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>1</td>
                                                        <td>
                                                            PeopleDesk a Product
                                                            of IBOS Limited
                                                        </td>
                                                        <td>001</td>
                                                        <td>
                                                            <input
                                                                type="text"
                                                                defaultValue="01/02/2025"
                                                                className="form-control form-control-sm"
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="text"
                                                                defaultValue="09:00 AM"
                                                                className="form-control form-control-sm"
                                                            />
                                                        </td>
                                                        <td className="text-center">
                                                            <input
                                                                type="checkbox"
                                                                className="form-check-input"
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="text"
                                                                defaultValue="01/02/2025"
                                                                className="form-control form-control-sm"
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="text"
                                                                defaultValue="03:03 AM"
                                                                className="form-control form-control-sm"
                                                            />
                                                        </td>
                                                        <td className="text-center">
                                                            <input
                                                                type="checkbox"
                                                                className="form-check-input"
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="text"
                                                                placeholder="Write reason"
                                                                className="form-control form-control-sm"
                                                            />
                                                        </td>
                                                        <td className="text-center">
                                                            <input
                                                                type="checkbox"
                                                                className="form-check-input"
                                                            />
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setIsModalOpen(false)
                                            }
                                        >
                                            NO
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-success"
                                            disabled={processing}
                                            onClick={() => {
                                                handleSubmit();
                                                // Handle update logic here
                                                // setIsModalOpen(false);
                                            }}
                                        >
                                            {processing ? "Saving..." : "YES"}
                                            {/* YES */}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
