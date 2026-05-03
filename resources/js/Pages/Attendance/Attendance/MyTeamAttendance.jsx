import React, { useState, useEffect } from "react";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import EmployeeList from "./EmployeeList";
import SelfLayout from "@/Layouts/SelfLayout";

export default function Create() {
    const { attendances, employees, shiftEmployees } = usePage().props;
    const [showPeriod, setShowPeriod] = useState(false);
    const [selectedRange, setSelectedRange] = useState("");
    const [dates, setDates] = useState([]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    // Handle dynamic date generation
    useEffect(() => {
        if (!selectedRange) return;
        let dateArray = [];
        const today = new Date();

        if (selectedRange === "custom" && fromDate && toDate) {
            let start = new Date(fromDate);
            let end = new Date(toDate);
            while (start <= end) {
                dateArray.push(start.toISOString().split("T")[0]);
                start.setDate(start.getDate() + 1);
            }
        } else {
            const days = selectedRange === "7" ? 7 : 30;
            for (let i = 0; i < days; i++) {
                const date = new Date();
                date.setDate(today.getDate() - i);
                dateArray.push(date.toISOString().split("T")[0]);
            }
        }

        setDates(dateArray.reverse());
    }, [selectedRange, fromDate, toDate]);

    const selectedAttendances = attendances.filter(
        (a) => a.employee_id === selectedEmployeeId
    );
    const selectedShift = shiftEmployees.find(
        (se) => se.employee_id === selectedEmployeeId
    );

    // Handle Range Selection
    const handleRangeChange = (value) => {
        setSelectedRange(value);
        setShowPeriod(value === "custom");
    };

    return (
        <SelfLayout>
            <Head title="View My Team Attendance" />
            <div className="row m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">View My Team Attendance</h1>
                </div>
                <div className="row form_submission p-2">
                    {/* Search Criteria */}
                    <div className="col-md-3">
                        <div className="card">
                            <div className="card-header text-start">
                                <strong>Search By Criteria</strong>
                            </div>
                            <div className="card-body m-auto">
                                <div className="d-flex gap-2">
                                    <div className="d-flex gap-1">
                                        <input
                                            type="radio"
                                            name="day"
                                            checked={selectedRange === "7"}
                                            onChange={() =>
                                                handleRangeChange("7")
                                            }
                                        />
                                        <label>Last 7 Days</label>
                                    </div>
                                    <div className="d-flex gap-1">
                                        <input
                                            type="radio"
                                            name="day"
                                            checked={selectedRange === "30"}
                                            onChange={() =>
                                                handleRangeChange("30")
                                            }
                                        />
                                        <label>Last 30 Days</label>
                                    </div>
                                    <div className="d-flex gap-1">
                                        <input
                                            type="radio"
                                            name="day"
                                            checked={selectedRange === "custom"}
                                            onChange={() =>
                                                handleRangeChange("custom")
                                            }
                                        />
                                        <label>By Period</label>
                                    </div>
                                </div>

                                {/* Period Selection */}
                                {showPeriod && (
                                    <div className="mt-4 w-75 m-auto">
                                        <div className="d-flex justify-content-between">
                                            <label>From</label>
                                            <input
                                                type="date"
                                                className="form-control w-50"
                                                value={fromDate}
                                                onChange={(e) =>
                                                    setFromDate(e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="d-flex justify-content-between mt-2">
                                            <label>To</label>
                                            <input
                                                type="date"
                                                className="form-control w-50"
                                                value={toDate}
                                                onChange={(e) =>
                                                    setToDate(e.target.value)
                                                }
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="card">
                            <EmployeeList
                                employees={employees}
                                onSelectEmployee={setSelectedEmployeeId}
                            ></EmployeeList>
                        </div>
                    </div>

                    {/* Attendance Form */}
                    <div className="col-md-9">
                        <div className="card">
                            <div className="card-body" id="attendance">
                                <div className="gap-3 d-flex mb-2">
                                    <button className="btn btn-mute border p-2">
                                        View All{" "}
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            0
                                        </span>
                                    </button>
                                    <button className="btn btn-mute border p-2">
                                        Regularize
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            0
                                        </span>
                                    </button>
                                    <button className="btn btn-mute border p-2">
                                        Pending
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            0
                                        </span>
                                    </button>
                                    <button className="btn btn-mute border p-2">
                                        Valid Swipes
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            0
                                        </span>
                                    </button>
                                </div>
                                <table className="table table-bordered table-hover text-center">
                                    <thead>
                                        <tr>
                                            <th>Shift</th>
                                            <th>Date</th>
                                            <th>In Date</th>
                                            <th>In Time</th>
                                            <th>Out Date</th>
                                            <th>Out Time</th>
                                            <th>Reason</th>
                                            <th>Leave</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedAttendances.length > 0 &&
                                        dates.length > 0 ? (
                                            dates.map((date) => {
                                                const record =
                                                    selectedAttendances.find(
                                                        (a) =>
                                                            a.in_date === date
                                                    );

                                                return (
                                                    <tr
                                                        key={`${selectedEmployeeId}-${date}`}
                                                    >
                                                        <td>
                                                            {selectedShift
                                                                ?.shift
                                                                ?.shift_name ||
                                                                "N/A"}{" "}
                                                            (
                                                            {selectedShift
                                                                ?.shift
                                                                ?.abbreviation ||
                                                                ""}
                                                            )
                                                        </td>

                                                        <td>{date}</td>
                                                        {/* <td>{record?.date ||
                                                                "-"}</td> */}
                                                        <td>
                                                            {record?.in_date ||
                                                                "-"}
                                                        </td>
                                                        <td>
                                                            {record?.in_time ||
                                                                "-"}
                                                        </td>
                                                        <td>
                                                            {record?.out_date ||
                                                                "-"}
                                                        </td>
                                                        <td>
                                                            {record?.out_time ||
                                                                "-"}
                                                        </td>
                                                        <td>
                                                            {record?.reason ||
                                                                "-"}
                                                        </td>
                                                        <td>
                                                            <Link
                                                                href={route(
                                                                    "dashboard"
                                                                )}
                                                            >
                                                                <i className="fa-solid fa-up-right-from-square"></i>
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan="8">
                                                    Select an employee and date
                                                    range
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SelfLayout>
    );
}
