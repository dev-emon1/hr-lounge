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
        status: "",
        // _method: "put",
    });

    const handleDateChange = (key, value) => {
        setDateRange((prev) => ({ ...prev, [key]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const filtered = shift.filter(
            (item) =>
                item.shift_group_id === parseInt(data.shiftGroup_id) &&
                new Date(dateRange.to) &&
                new Date(dateRange.from)
        );
        setFilteredShifts(filtered);
    };

    // const handleFinalSubmit = (e) => {
    //     e.preventDefault();
    //     console.log(data); // Debugging output
    //     post(route("saveSchedule"));
    // };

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

    // const handleReset = () => {
    //     setData({
    //         shiftGroup_id: "",
    //         shift_id: [],
    //         from: "",
    //         to: "",
    //         off_days: [],
    //         schedule_days: [],
    //         status: "",
    //     });
    //     setDateRange({ from: "", to: "" });
    //     setFilteredShifts([]);
    // };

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

    const [color, setColor] = useState("");

    // Dummy function to get a color
    const getSafeColor = () => {
        const colors = ["#ff0000"];
        // console.log(colors);
        // return colors[Math.floor(Math.random() * colors.length)];

        return colors;
    };

    const [selectedColor, setSelectedColor] = useState(""); // Default color
    const [offDays, setOffDays] = useState({});

    // Function to pick a color
    const selectColor = (color) => {
        setSelectedColor(color);
        // console.log();
    };

    // Function to mark a date as an off day
    const toggleOffDay = (shiftId, date) => {
        if (!selectedColor) return; // Prevent toggling if no color is selected

        // Create a copy of the current state (offDays)
        const updatedOffDays = { ...offDays };

        // Initialize shiftId object if it doesn't exist
        if (!updatedOffDays[shiftId]) {
            updatedOffDays[shiftId] = {};
        }

        // Toggle on/off: If already set, remove it; otherwise, set selectedColor
        if (updatedOffDays[shiftId][date]) {
            delete updatedOffDays[shiftId][date]; // Remove date when toggling off
        } else {
            updatedOffDays[shiftId][date] = selectedColor; // Set color when toggling on
        }

        // If shiftId is now empty after deletion, remove it entirely
        if (Object.keys(updatedOffDays[shiftId]).length === 0) {
            delete updatedOffDays[shiftId];
        }

        console.log(updatedOffDays);
        // Map weekdays to their corresponding index (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
        const weekDays = {SU: 0,MO: 1,TU: 2,WE: 3,TH: 4,FR: 5,SA: 6,};

        const getFormattedDate = (dayString) => {
            // Get the day abbreviation and the day number
            const [weekDayAbbr, day] = dayString.split(" ");

            // Get the current year and month
            const today = new Date();
            const year = today.getFullYear();
            const month = today.getMonth(); // January is 0, February is 1, etc.

            // Create a new Date object using the current year, month, and the given day
            const date = new Date(year, month, day);

            // Format the date as 'yyyy/mm/dd'
            const formattedDate = `${date.getFullYear()}/${String(
                date.getMonth() + 1
            ).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}`;

            return formattedDate;
        };

        // Iterate through the object and convert the dates to the desired format
        const formattedOffDays = {};
        for (const [key, value] of Object.entries(updatedOffDays)) {
            const formattedDate = getFormattedDate(key);
            formattedOffDays[formattedDate] = value;
        }

        console.log(formattedOffDays);
        // Update state and form data
        setOffDays(updatedOffDays);
        setData("off_days", updatedOffDays);
    };

    return (
        <Layout>
            <Head title="Add Shift Group" />
            <div className="border rounded-3 p-3 mb-5 bg-body mt-3">
                <div className="row w-75 m-auto mt-3">
                    <h3>Select Scheduling Criteria</h3>
                    <form onSubmit={handleSubmit} className="row m-auto">
                        <div className="mb-3 col-md-3">
                            <label className="form-label">Roster Group:</label>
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

                    {filteredShifts.length > 0 && (
                        <form onSubmit={handleFinalSubmit} className="mt-4">
                            <div className="calendar border rounded-3 shadow-sm p-3">
                                <h3 className="mb-3">Schedule Calendar Set</h3>
                                <div className="nrap">
                                    <table className="table table-bordered dt-responsive w-100">
                                        <thead>
                                            <tr className="bg-secondary">
                                                <th></th>
                                                <th>Shift Name</th>
                                                {dateArray.map(
                                                    (dateStr, index) => (
                                                        <th key={index}>
                                                            {dateStr}
                                                        </th>
                                                    )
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
                                                                            dateStr
                                                                        ] ||
                                                                        shift.shift_color,
                                                                }}
                                                                className="fw-bold"
                                                            >
                                                                {dateStr}
                                                            </td>
                                                        )
                                                    )}
                                                    <td>Hrs</td>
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
                                <div className="col-md-5">
                                    <table className="table table-bordered shadow">
                                        <thead>
                                            <tr>
                                                <th>Color picking</th>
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
                                                        class="fa-solid fa-paintbrush fs-4 text-danger"
                                                        onClick={() =>
                                                            selectColor(
                                                                getSafeColor()
                                                            )
                                                        } // Function to select a color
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
                                    <i class="fa-solid fa-paintbrush fs-3 p-2 pe-3"></i>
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
