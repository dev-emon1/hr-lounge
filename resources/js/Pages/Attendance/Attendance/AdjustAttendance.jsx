import Layout from "@/Layouts/Layout";
import { usePage } from "@inertiajs/react";
import React from "react";
import { useState } from "react";
import ChangeAttendanceModal from "./ChangeAttendanceModal";
import { useEffect } from "react";
import EmployeeSearch from "./EmployeeSearch";
import { router } from "@inertiajs/react";

export default function AdjustAttendance() {
    const { shifts, employees, selectedDate } = usePage().props;
    const [date, setDate] = useState(selectedDate);
    // State to store selected employee IDs
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    // console.log(employees);

    const handleDateChange = (selected) => {
        setDate(selected);
        router.post(route('attendance.missing'), { date: selected }, {
            preserveState: true,
            replace: true,
        });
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

        router.post(route("attendance.store"), {
            date: selectedDate,
            employees: selectedEmployees,
        });
    };
    return (
        <Layout>
            <div className="row m-auto">
                <div
                    className="d-flex align-items-center justify-content-between"
                    id="attendanceTitle"
                >
                    <h1 className="h2">Adjust Attendance</h1>
                </div>
                <div className="card">
                    <div className="card-body">
                        <div className="row">
                            <EmployeeSearch onDateChange={handleDateChange} />
                            <div className="col-md-3">
                                <div className="d-flex gap-3 pt-3">
                                    <button className="btn btn-primary rounded-3" onClick={handleSubmit}>
                                        Attend
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card">
                    <div className="card-body" id="attendance">
                        <table
                            className="table table-bordered table-hover dt-responsive w-100 text-center"
                            id="example"
                        >
                            <thead>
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
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map((item, index) => (
                                    <tr key={item}>
                                        <td>
                                            <input
                                                type="checkbox"
                                                checked={selectedEmployees.includes(
                                                    item.id
                                                )}
                                                onChange={() =>
                                                    handleCheckboxChange(
                                                        item.id
                                                    )
                                                }
                                            />
                                        </td>
                                        <td>{index + 1}</td>
                                        <td>{`${item.first_name} ${item.last_name}`}</td>
                                        <td>{item.employee_id}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
