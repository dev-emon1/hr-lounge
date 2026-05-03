import React, { useState, useEffect } from "react";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import TimePicker from "./TimePicker";
import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import EmployeeList from "./EmployeeList";
import SelfLayout from "@/Layouts/SelfLayout";
import Toaster from "@/Components/Toaster";

export default function Create() {
    const { attendance, shiftEmployees, flash } = usePage().props;
    const [showPeriod, setShowPeriod] = useState(false);
    const [selectedRange, setSelectedRange] = useState("");
    const [dates, setDates] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [filterType, setFilterType] = useState("all");

    const filteredAttendance = attendance.filter((record) => {
        switch (filterType) {
            case "overtime":
                return record.attendance_status === "overtime";
            case "late_early":
                return (
                    record.attendance_status === "late" ||
                    record.attendance_status === "early"
                );
            case "no_pay":
                return (
                    record.attendance_status === "no_pay" ||
                    record.attendance_status === "absent"
                );
            default:
                return true; // View All
        }
    });
    const viewAllCount = attendance.length;
    const overtimeCount = attendance.filter(
        (record) => record.attendance_status === "overtime"
    ).length;
    const lateEarlyCount = attendance.filter(
        (record) =>
            record.attendance_status === "late" ||
            record.attendance_status === "early"
    ).length;
    const noPayCount = attendance.filter(
        (record) =>
            record.attendance_status === "no_pay" ||
            record.attendance_status === "absent"
    ).length;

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

    // Handle Range Selection
    const handleRangeChange = (value) => {
        setSelectedRange(value);
        setShowPeriod(value === "custom");
    };

    return (
        <SelfLayout>
            <Toaster message={flash?.success} type={flash?.type} />
            <Head title="Manual Attendance" />
            <div className="row m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">View My Attendance</h1>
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
                    </div>

                    {/* Attendance Form */}
                    <div className="col-md-9">
                        <div className="card">
                            <div className="card-body" id="attendance">
                                <div className="gap-3 d-flex mb-2">
                                    <button
                                        className={`btn btn-mute border p-2 ${
                                            filterType === "all"
                                                ? "btn-primary text-white"
                                                : ""
                                        }`}
                                        onClick={() => setFilterType("all")}
                                    >
                                        View All
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            {viewAllCount}
                                        </span>
                                    </button>
                                    <button
                                        className={`btn btn-mute border p-2 ${
                                            filterType === "overtime"
                                                ? "btn-primary text-white"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            setFilterType("overtime")
                                        }
                                    >
                                        Overtime
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            {overtimeCount}
                                        </span>
                                    </button>
                                    <button
                                        className={`btn btn-mute border p-2 ${
                                            filterType === "late_early"
                                                ? "btn-primary text-white"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            setFilterType("late_early")
                                        }
                                    >
                                        Late/Early
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            {lateEarlyCount}
                                        </span>
                                    </button>
                                    <button
                                        className={`btn btn-mute border p-2 ${
                                            filterType === "no_pay"
                                                ? "btn-primary text-white"
                                                : ""
                                        }`}
                                        onClick={() => setFilterType("no_pay")}
                                    >
                                        No Pay
                                        <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                            {noPayCount}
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
                                            <th>Attendance Status</th>
                                            <th>Reason</th>
                                            <th>Leave</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredAttendance.length > 0 ? (
                                            filteredAttendance.map(
                                                (record, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            {shiftEmployees?.[0]
                                                                ?.shift
                                                                ?.shift_name ||
                                                                "N/A"}
                                                        </td>
                                                        <td>{record.date}</td>
                                                        <td>
                                                            {record.in_date}
                                                        </td>
                                                        <td>
                                                            {record.in_time}
                                                        </td>
                                                        <td>
                                                            {record.out_date}
                                                        </td>
                                                        <td>
                                                            {record.out_time}
                                                        </td>
                                                        <td>
                                                            {
                                                                record.attendance_status
                                                            }
                                                        </td>
                                                        <td>{record.reason}</td>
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
                                                )
                                            )
                                        ) : (
                                            <tr>
                                                <td colSpan="9">
                                                    No attendance records found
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
