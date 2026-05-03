import React, { useState, useEffect } from "react";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import TimePicker from "./TimePicker";
import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import SelfLayout from "@/Layouts/SelfLayout";

export default function Create() {
    const { shiftEmployees, shifts, employees } = usePage().props;
    const [showPeriod, setShowPeriod] = useState(false);
    const [selectedRange, setSelectedRange] = useState("");
    const [dates, setDates] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [selectAllChecked, setSelectAllChecked] = useState(false); // Track "Select All" checkbox state
    const [selectedDates, setSelectedDates] = useState([]); // Track selected individual dates
    // Form Data
    const { data, setData, post, processing, errors} = useForm({
        in_date: {},
        in_time: {},
        out_date: {},
        out_time: {},
        // date: {},
        reason: {},
        // status: {},
    });
    // console.log("Initial Data:", data);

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

    const handleChange = (e, dateKey) => {
        // Handle TimePicker event structure
        if (e && typeof e === "object" && "type" in e && e.type === "time") {
            setData((prevData) => ({
                ...prevData,
                [e.name]: {
                    ...prevData[e.name],
                    [dateKey]: e.value,
                },
            }));
            return;
        }

        // Handle regular input event
        const { name, value } = e.target;
        const field = name.replace(/\[.*\]/, "");
        setData((prev) => ({
        ...prev,
        [field]: {
            ...prev[field],
            [dateKey]: value,
        },
    }));
    };

    // Handle Time Change
    const handleTimeChange = (name, shiftId, value) => {
        setData((prevData) => ({
            ...prevData,
            [name]: {
                ...prevData[name],
                [shiftId]: value,
            },
        }));
    };

    // Handle Select All Checkbox Change
    const handleSelectAllChange = (e) => {
        const { checked } = e.target;
        setSelectAllChecked(checked);
        if (checked) {
            setSelectedDates(dates); // Check all dates
        } else {
            setSelectedDates([]); // Uncheck all dates
        }
    };

    // Handle Individual Checkbox Change
    const handleIndividualCheckboxChange = (date) => {
        setSelectedDates((prevSelectedDates) => {
            let newSelectedDates;
            if (prevSelectedDates.includes(date)) {
                // Uncheck the individual checkbox
                newSelectedDates = prevSelectedDates.filter((d) => d !== date);
            } else {
                // Check the individual checkbox
                newSelectedDates = [...prevSelectedDates, date];
            }
            // Check if all individual checkboxes are checked, then select "Select All"
            setSelectAllChecked(newSelectedDates.length === dates.length);

            return newSelectedDates;
        });
    };

    // Handle Form Submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("mymanual.store"));
    };

    return (
        <SelfLayout>
            <Head title="My In and Out" />
            <div className="row m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">My In and Out</h1>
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
                        <form onSubmit={handleSubmit}>
                            <div className="card">
                                <div className="card-body" id="attendance">
                                    {/* <div className="gap-3 d-flex mb-2">
                                        <button className="btn btn-mute border p-2">
                                            View All{" "}
                                            <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                                0
                                            </span>
                                        </button>
                                        <button className="btn btn-mute border p-2">
                                            Overtime
                                            <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                                0
                                            </span>
                                        </button>
                                        <button className="btn btn-mute border p-2">
                                            Late/Early
                                            <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                                0
                                            </span>
                                        </button>
                                        <button className="btn btn-mute border p-2">
                                            No Pay
                                            <span className="bg-light p-1 mx-1 text-dark rounded-pill">
                                                0
                                            </span>
                                        </button>
                                    </div> */}
                                    <table className="table table-bordered table-hover text-center">
                                        <thead>
                                            <tr>
                                                <th>
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            selectAllChecked
                                                        }
                                                        onChange={
                                                            handleSelectAllChange
                                                        }
                                                    />
                                                </th>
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
                                            {shiftEmployees.length > 0 &&
                                            dates.length > 0 ? (
                                                shiftEmployees.map((group) =>
                                                    dates.map((date) => (
                                                        <tr
                                                            key={`${group.id}-${date}`}
                                                        >
                                                            <td>
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedDates.includes(
                                                                        date
                                                                    )}
                                                                    onChange={() =>
                                                                        handleIndividualCheckboxChange(
                                                                            date
                                                                        )
                                                                    }
                                                                />
                                                            </td>
                                                            <td>
                                                                {group.shift
                                                                    ?.shift_name ||
                                                                    "N/A"}
                                                            </td>
                                                            <td>
                                                                {date}
                                                                
                                                            </td>
                                                            <td>
                                                                <input
                                                                    type="date"
                                                                    name={`in_date[${date}]`}
                                                                    value={
                                                                        data
                                                                            .in_date[
                                                                            date
                                                                        ] ||
                                                                        date
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        handleChange(
                                                                            e,
                                                                            date
                                                                        )
                                                                    }
                                                                    className="form-control"
                                                                />
                                                                {errors?.[`in_date.${date}`] && (
                                                                <div className="text-danger small">
                                                                    {errors[`in_date.${date}`]}
                                                                </div>
                                                            )}

                                                            </td>
                                                            <td>
                                                                <TimePicker
                                                                    type="time"
                                                                    name="in_time"
                                                                    value={
                                                                        data
                                                                            .in_time[
                                                                            date
                                                                        ] || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        handleChange(
                                                                            e,
                                                                            date
                                                                        )
                                                                    }
                                                                />
                                                            </td>
                                                            <td>
                                                                <input
                                                                    type="date"
                                                                    name="out_date"
                                                                    value={
                                                                        data
                                                                            .out_date[
                                                                            date
                                                                        ] ||
                                                                        date
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        handleChange(
                                                                            e,
                                                                            date
                                                                        )
                                                                    }
                                                                    className="form-control"
                                                                />
                                                            </td>
                                                            <td>
                                                                <TimePicker
                                                                    type="time"
                                                                    name="out_time"
                                                                    value={
                                                                        data
                                                                            .out_time[
                                                                            date
                                                                        ] || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        handleChange(
                                                                            e,
                                                                            date
                                                                        )
                                                                    }
                                                                />
                                                            </td>
                                                            <td>
                                                                <textarea
                                                                    name="reason"
                                                                    className="form-control"
                                                                    value={
                                                                        data
                                                                            .reason[
                                                                            date
                                                                        ] || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        handleChange(
                                                                            e,
                                                                            date
                                                                        )
                                                                    }
                                                                />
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
                                                    ))
                                                )
                                            ) : (
                                                <tr>
                                                    <td colSpan="9">
                                                        No shift employees or
                                                        dates available
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="m-3 text-center" id="btnindex">
                                    <BackButton
                                        href={route("attendance.index")}
                                    />
                                    <SubmitButton processing={processing} />
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </SelfLayout>
    );
}
