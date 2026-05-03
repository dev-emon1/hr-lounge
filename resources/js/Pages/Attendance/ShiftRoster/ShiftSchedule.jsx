import React, { useState, useMemo } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import SubmitButton from "@/Components/Button/SubmitButton";
import "../ShiftRoster/calendar.css";
import { useEffect } from "react";

export default function Create() {
    const { ShiftGroups, shift } = usePage().props;
    const [dateRange, setDateRange] = useState({ from: "", to: "" });
    const [filteredShifts, setFilteredShifts] = useState([]);
    const { data, setData, post, processing, errors } = useForm({
        shiftGroup_id: "",
        shift_id: [],
        from: "",
        to: "",
        off_days: [],
        schedule_days: [],
        total_hrs: {},
        status: "",
        // _method: "put",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const filtered = shift.filter(
            (item) =>
                item.shift_group_id === parseInt(data.shiftGroup_id) &&
                new Date(dateRange.to) &&
                new Date(dateRange.from)
        );
        // console.log(dateRange.to);
        // console.log(dateRange.from);
        setFilteredShifts(filtered);
    };

    const handleFinalSubmit = (e) => {
        e.preventDefault();

        // Ensure offDays structure contains only formatted dates
        const formattedOffDays = Object.keys(offDays).reduce((acc, shiftId) => {
            if (data.shift_id.includes(parseInt(shiftId))) {
                acc[shiftId] = Object.keys(offDays[shiftId]).filter(
                    (date) => offDays[shiftId][date][0] === "#ff0000"
                );
            }
            return acc;
        }, {});

        const payload = {
            shiftGroup_id: data.shiftGroup_id,
            shift_id: data.shift_id,
            from: data.from,
            to: data.to,
            off_days: formattedOffDays,
            status: data.status,
        };

        console.log(payload); // Debugging output

        post(route("saveSchedule"), payload);
    };

    const handleReset = () => {
        setData({
            shiftGroup_id: "",
            shift_id: [],
            from: "",
            to: "",
            off_days: [],
            schedule_days: [],
            status: "",
        });
        setDateRange({ from: "", to: "" });
        setFilteredShifts([]);
        setOffDays({}); // Reset off days
        setSelectedColor(""); // Reset selected color
    };

    const yearArray = useMemo(() => {
        if (!dateRange.from || !dateRange.to || filteredShifts.length === 0)
            return [];
        const startDate = new Date(dateRange.from);
        const endDate = new Date(dateRange.to);
        const dates = [];
        const monthNames = [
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

        while (startDate <= endDate) {
            const year = startDate.getFullYear();
            const month = monthNames[startDate.getMonth()];
            const formattedDate = `${month}|${year}`;
            dates.push(`${formattedDate}`);
            startDate.setDate(startDate.getDate() + 1);
        }
        return dates;
    }, [dateRange, filteredShifts]);

    const dateArray = useMemo(() => {
        if (!dateRange.from || !dateRange.to || filteredShifts.length === 0)
            return [];
        const daysOfWeek = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
        const startDate = new Date(dateRange.from);
        const endDate = new Date(dateRange.to);
        const dates = [];
        while (startDate <= endDate) {
            const dayName = daysOfWeek[startDate.getDay()];
            const date = startDate.getDate();
            dates.push(`${dayName} ${date}`);
            startDate.setDate(startDate.getDate() + 1);
        }
        return dates;
    }, [dateRange, filteredShifts]);

    // Dummy function to get a color
    const getSafeColor = () => {
        const colors = ["#ff0000"];
        // console.log(colors);
        return colors;
    };

    const [selectedColor, setSelectedColor] = useState(""); // Default color
    const [offDays, setOffDays] = useState({});
    const [isCursorSet, setIsCursorSet] = useState(false); // State to track cursor status

    // Function to pick a color
    const selectColor = (color) => {
        setSelectedColor(color);
    };

    const toggleCursor = () => {
        setIsCursorSet((prev) => !prev); // Toggle cursor state on click
    };
    
    // Function to mark a date as an off day
    const toggleOffDay = (shiftId, date) => {
        if (!selectedColor) return; // Prevent toggling if no color is selected
        // Convert "SU 2" to "02-06-2025"
        const parts = date.split(" ");
        const dayNum = parts[1];
        const targetDate = new Date(dateRange.from); // Use the correct month/year from dateRange
        const day = parseInt(dayNum, 10);
        targetDate.setDate(day);
        const dd = String(targetDate.getDate()).padStart(2, "0");
        const mm = String(targetDate.getMonth() + 1).padStart(2, "0");
        const yyyy = targetDate.getFullYear();
        const formattedDate = `${dd}-${mm}-${yyyy}`;
        // Create a copy of the current state (offDays)
        const updatedOffDays = { ...offDays };

        // Initialize shiftId object if it doesn't exist
        if (!updatedOffDays[shiftId]) {
            updatedOffDays[shiftId] = {};
        }

        // Toggle on/off: If already set, remove it; otherwise, set selectedColor
        if (updatedOffDays[shiftId][formattedDate]) {
            delete updatedOffDays[shiftId][formattedDate];
        } else {
            updatedOffDays[shiftId][formattedDate] = selectedColor;
        }

        // If shiftId is now empty after deletion, remove it entirely
        if (Object.keys(updatedOffDays[shiftId]).length === 0) {
            delete updatedOffDays[shiftId];
        }

        // console.log("update off days", updatedOffDays);

        // Iterate through the updatedOffDays and print the dates
        Object.keys(updatedOffDays).forEach((shiftId) => {
            const dates = updatedOffDays[shiftId];
            Object.keys(dates).forEach((date) => {
                // console.log(`Shift ${shiftId}: Day ${date}`);
            });
        });
        // Update state and form data
        setOffDays(updatedOffDays);
        setData("off_days", updatedOffDays);
        // console.log("Updated Off Days:", updatedOffDays); // Debugging output
    };

    const formatDateStr = (dateStr) => {
        const match = dateStr.match(/\d+/); // Extract the number part from e.g. "FR 6"
        if (!match || !dateRange?.from) return null;
    
        const day = parseInt(match[0], 10);
        const baseDate = new Date(dateRange.from);
        baseDate.setDate(day);
    
        const dd = String(baseDate.getDate()).padStart(2, '0');
        const mm = String(baseDate.getMonth() + 1).padStart(2, '0');
        const yyyy = baseDate.getFullYear();
    
        return `${dd}-${mm}-${yyyy}`;
    };
    
    const [shiftHours, setShiftHours] = useState({});

    useEffect(() => {
        const timeToHours = (time) => {
            if (!time) return 0; // Handle null/undefined cases
            if (typeof time === "number") return time; // If it's already a number, return as-is
            const [hours, minutes] = time.split(":").map(Number);
            return hours + (minutes || 0) / 60; // Convert minutes to fraction of an hour
        };

        let shiftWiseHours = {}; // Object to store total hours per shift

        filteredShifts.forEach((shift) => {
            if (data.shift_id.includes(shift.id)) {
                const workingDays = dateArray.filter((date) => {
                    const formatted = formatDateStr(date); // Convert "SU 2" to "02-06-2025"
                    return !(offDays[shift.id] && offDays[shift.id][formatted]);
                }).length;
                let duration;
                
                if (shift.duration) {
                    duration = timeToHours(shift.duration); // Use stored duration
                } else if (shift.start_time && shift.end_time) {
                    duration =
                    timeToHours(shift.end_time) -
                    timeToHours(shift.start_time);
                    if (duration < 0) {
                        duration += 24; // Adjust for overnight shifts
                    }
                } else {
                    duration = 0; // Default to 0 if neither is available
                }
                
                shiftWiseHours[shift.id] = duration * workingDays;
            } else {
                shiftWiseHours[shift.id] = 0; // If shift not selected, set to 0
            }
        });

        // console.log("Final Shift Hours:", offDays);

        setShiftHours(shiftWiseHours);
        setData("total_hrs", { ...shiftWiseHours });
    }, [filteredShifts, offDays, dateArray, data.shift_id]);

    return (
        <Layout>
            <Head title="Shift Schedule Celendar" />
            <div className="border rounded-3 p-2 mb-5 bg-body mt-3">
                <div className="row m-auto mt-3">
                    <div className="align-items-center p-2" id="title">
                        <h1 className="h2">Shift Schedule</h1>
                    </div>
                    <div className="row form_submission shadow-lg bg-transparent p-3 mt-2">
                        <h3>Select Scheduling Criteria</h3>
                        <form onSubmit={handleSubmit} className="row m-auto">
                            <div className="mb-3 col-md-3">
                                <label className="form-label">
                                    Shift Group:
                                </label>
                                <select
                                    name="shiftGroup_id"
                                    className="form-control"
                                    value={data.shiftGroup_id}
                                    onChange={(e) =>
                                        setData("shiftGroup_id", e.target.value)
                                    }
                                >
                                    <option value="">Select Shift Group</option>
                                    {ShiftGroups.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">From:</label>
                                <input
                                    type="date"
                                    name="from"
                                    className="form-control"
                                    value={data.from}
                                    onChange={(e) => {
                                        setData("from", e.target.value);
                                        setDateRange((prev) => ({
                                            ...prev,
                                            from: e.target.value,
                                        }));
                                    }}
                                />
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">To:</label>
                                <input
                                    type="date"
                                    name="to"
                                    className="form-control"
                                    value={data.to}
                                    onChange={(e) => {
                                        setData("to", e.target.value);
                                        setDateRange((prev) => ({
                                            ...prev,
                                            to: e.target.value,
                                        }));
                                    }}
                                />
                            </div>
                            <div
                                className="col-md-1 align-self-center text-center"
                                id="btnindex"
                            >
                                <SubmitButton processing={processing}>
                                    Filter
                                </SubmitButton>
                            </div>
                        </form>
                    </div>
                    {filteredShifts.length > 0 && (
                        <form onSubmit={handleFinalSubmit} className="mt-4">
                            <div className="calendar border rounded-3 shadow-sm p-3">
                                <h3 className="mb-3">Set Schedule Calendar</h3>
                                <div className="nrap">
                                    <table className="table table-bordered dt-responsive w-100">
                                        <thead>
                                            <tr className="bg-secondary">
                                                <th></th>
                                                <th>Shift Name</th>
                                                {yearArray.map(
                                                    (dateStr, index) => {
                                                        const [month, year] =
                                                            dateStr.split("|");
                                                        return (
                                                            <th key={index} className="text-center">
                                                                {month}
                                                                <br />
                                                                {year}
                                                            </th>
                                                        );
                                                    }
                                                )}

                                                <th>Total Hrs.</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredShifts.map((shift) => (
                                                <tr key={shift.id}>
                                                    <td>
                                                        <input
                                                            type="checkbox"
                                                            value={shift.id}
                                                            checked={data.shift_id.includes(
                                                                shift.id
                                                            )}
                                                            onChange={(e) => {
                                                                const selectedShifts =
                                                                    new Set(
                                                                        data.shift_id
                                                                    );
                                                                if (
                                                                    e.target
                                                                        .checked
                                                                ) {
                                                                    selectedShifts.add(
                                                                        shift.id
                                                                    );
                                                                } else {
                                                                    selectedShifts.delete(
                                                                        shift.id
                                                                    );
                                                                }
                                                                setData(
                                                                    "shift_id",
                                                                    Array.from(
                                                                        selectedShifts
                                                                    )
                                                                );
                                                            }}
                                                        />
                                                    </td>

                                                    <td>{shift.shift_name}</td>
                                                    {dateArray.map(
                                                        (dateStr, index) => (
                                                            <td
                                                                key={index}
                                                                value={
                                                                    data.off_days
                                                                }
                                                                onClick={() =>
                                                                    toggleOffDay(
                                                                        shift.id,
                                                                        dateStr
                                                                    )
                                                                } // Click to mark/unmark as off-day
                                                                style={{
                                                                    color:
                                                                        offDays[
                                                                            shift
                                                                                .id
                                                                        ]?.[
                                                                            formatDateStr(
                                                                                dateStr
                                                                            )
                                                                        ] ||
                                                                        shift.shift_color,
                                                                    // color:
                                                                    //     offDays[shift.id]?.[dateStr] ||
                                                                    //     shift.shift_color,
                                                                    cursor: isCursorSet
                                                                        ? "pointer"
                                                                        : "default", // Apply cursor style based on state
                                                                }}
                                                                className="fw-bold"
                                                            >
                                                                {dateStr}
                                                            </td>
                                                        )
                                                    )}
                                                    <td>
                                                        {shiftHours[shift.id] ??
                                                            0}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="row gap-3 justify-content-between">
                                <p className="p-2 bg-light mb-0 border rounded-top-3">
                                    Drag to Schedule
                                </p>
                                <div className="col-md-6">
                                    <table className="table table-bordered shadow">
                                        <thead className="bg-secondary">
                                            <tr>
                                                <th></th>
                                                <th>Shift Name</th>
                                                <th>Abbreviation</th>
                                                <th>Shift In</th>
                                                <th>Shift Out</th>
                                                <th>Duration</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredShifts.map((shift) => (
                                                <tr key={shift.id}>
                                                    <td>
                                                        <i
                                                            className="fa-solid fa-paintbrush fs-4"
                                                            style={{
                                                                color: shift.shift_color,
                                                            }}
                                                        ></i>
                                                    </td>
                                                    <td>
                                                        {shift.shift_name ??
                                                            "N/A "}
                                                    </td>
                                                    <td>
                                                        {shift.abbreviation ??
                                                            "N/A "}
                                                    </td>
                                                    <td>
                                                        {shift.start_time ??
                                                            "N/A "}
                                                    </td>
                                                    <td>
                                                        {shift.end_time ??
                                                            "N/A "}
                                                    </td>
                                                    <td>
                                                        {shift.duration ??
                                                            "N/A "}
                                                    </td>
                                                </tr>
                                            ))}

                                            <tr>
                                                <td className="d-flex gap-2">
                                                    <i
                                                        className="fa-solid fa-paintbrush fs-4 text-danger"
                                                        onClick={() => {
                                                            selectColor(
                                                                getSafeColor()
                                                            );
                                                            toggleCursor(); // Toggle the cursor state
                                                        }}
                                                        style={{
                                                            cursor: isCursorSet
                                                                ? "pointer"
                                                                : "default", // Apply cursor style based on state
                                                        }}
                                                    ></i>
                                                </td>
                                                <td
                                                    colSpan={5}
                                                    className="text-center fw-bold"
                                                >
                                                    Off Day
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="col-md-5 d-flex ">
                                    {/* <div className="pe-3"> */}
                                    <i className="fa-solid fa-paintbrush fs-3 p-2 pe-3"></i>
                                    {/* </div> */}
                                    <p className="p-0">
                                        Lorem, ipsum dolor sit amet consectetur
                                        adipisicing elit. Velit quis corrupti
                                        quaerat enim quisquam eius in nam ipsum
                                        eligendi totam adipisci magnam libero
                                        vero vel, possimus, excepturi
                                        reprehenderit iste explicabo!
                                    </p>
                                </div>
                            </div>

                            <div className="m-3 text-center" id="btnindex">
                                <button
                                    type="button"
                                    className="shadow shadow-lg btn btn-dark rounded-3 mx-1"
                                    onClick={handleReset}
                                >
                                    Reset
                                </button>
                                <SubmitButton processing={processing}>
                                    Save Schedule
                                </SubmitButton>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </Layout>
    );
}
