import React, { useState, useEffect } from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout"; // Assuming your Layout component path
import SubmitButton from "@/Components/Button/SubmitButton";

const LeaveCalendar = () => {
    const { flash, year, calendarGroups, dayType } = usePage().props;
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [calendarGroup, setCalendarGroup] = useState("Default");
    const [importCalendar, setImportCalendar] = useState(false);
    // Removed selectDayTypeColor as it's not directly needed for the display logic

    const { data, setData, post, put, processing, errors } = useForm({
        year_id: "",
        calendar_group_id: "",
        day_type_id: "", // This will hold the day_type_id for the currently opened modal interaction
        selectedDays: [], // This will hold the final assigned days {date: 'YYYY-MM-DD', day_type_id: ID, color: '#HEX'}
    });

    const [tempSelectedDates, setTempSelectedDates] = useState([]); // Temporary selection for the current modal interaction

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

    const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

    const getMonthDays = (month, year) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (month, year) => {
        return new Date(year, month, 1).getDay();
    };

    // When a day is clicked, add it to tempSelectedDates and open the modal
    const handleDayClick = (month, day) => {
        const dateKey = `${selectedYear}-${String(month).padStart(
            2,
            "0"
        )}-${String(day).padStart(2, "0")}`;

        setTempSelectedDates((prev) => {
            if (prev.includes(dateKey)) {
                return prev.filter((d) => d !== dateKey);
            } else {
                return [...prev, dateKey];
            }
        });

        // Open the modal if it's not already open or if there are selected dates
        // This relies on Bootstrap's modal JS for showing. Ensure jQuery/Bootstrap JS is loaded.
        if (typeof window !== "undefined" && window.$ && window.$.fn.modal) {
            $("#addDaytype").modal("show");
        }
    };

    // This function will be called when a day type is selected from the modal
    const handleSelectDayType = (typeId) => {
        const typeData = dayType.find((dt) => dt.id === typeId);
        if (!typeData) return;

        setData((prevData) => {
            const updatedSelectedDays = [...prevData.selectedDays];

            tempSelectedDates.forEach((date) => {
                const existingIndex = updatedSelectedDays.findIndex(
                    (d) => d.date === date
                );
                if (existingIndex !== -1) {
                    // Update existing date's day type and color
                    updatedSelectedDays[existingIndex] = {
                        date: date,
                        day_type_id: typeId,
                        color: typeData.display_color,
                    };
                } else {
                    // Add new date with day type and color
                    updatedSelectedDays.push({
                        date: date,
                        day_type_id: typeId,
                        color: typeData.display_color,
                    });
                }
            });
            // console.log("Updated Selected Days:", updatedSelectedDays);
            return { ...prevData, selectedDays: updatedSelectedDays };
        });

        setTempSelectedDates([]); // Clear temporary selected dates after applying
        // Close the modal after applying the day type
        if (typeof window !== "undefined" && window.$ && window.$.fn.modal) {
            $("#addDaytype").modal("hide");
        }
    };

    const renderMonthDays = (month) => {
        const days = [];
        const daysInMonth = getMonthDays(month, selectedYear);
        const firstDay = getFirstDayOfMonth(month, selectedYear);

        for (let i = 0; i < firstDay; i++) {
            days.push(<td key={`empty-${month}-${i}`}></td>);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const dateKey = `${selectedYear}-${String(month + 1).padStart(
                2,
                "0"
            )}-${String(day).padStart(2, "0")}`;

            // Check if the current date is in the tempSelectedDates for highlighting
            const isTempSelected = tempSelectedDates.includes(dateKey);

            // Find the assigned day type from data.selectedDays
            const assigned = data.selectedDays.find((d) => d.date === dateKey);
            console.log("Assigned Data for date:", dateKey, "is:", assigned);
            const typeData = dayType.find(
                (dt) => dt.id === assigned?.day_type_id
            );
            // Determine background color: temp selection (yellow) overrides permanent color if both apply
            const permanentBgColor = typeData?.display_color; // Permanent assigned color
            const displayColor = isTempSelected
                ? "#FFF8DC"
                : permanentBgColor || ""; // Light yellow for temporary selection

            // Determine text color for contrast
            const textColor = displayColor
                ? // Simple heuristic: if color is dark, use white text, else black
                  parseInt(displayColor.replace("#", ""), 16) > 0xffffff / 2
                    ? "#000"
                    : "#fff"
                : "#000"; // Default black if no color

            const titleText = typeData?.name ?? ""; // Tooltip for the day type

            days.push(
                <td
                    key={dateKey}
                    className="text-center position-relative"
                    onClick={() => handleDayClick(month + 1, day)}
                    style={{
                        cursor: "pointer",
                        backgroundColor: displayColor, // Apply the chosen display color
                        color: textColor,
                        // Optional border for selected days, if desired in addition to background color
                        border: isTempSelected
                            ? "2px solid #007bff"
                            : "1px solid #dee2e6", // Add border for selected days
                        borderRadius: "5px",
                    }}
                    title={titleText}
                >
                    <span className="small">{day}</span>
                </td>
            );
        }

        const rows = [];
        let cells = [];

        days.forEach((day, index) => {
            if (index % 7 === 0 && index !== 0) {
                rows.push(<tr key={`row-${month}-${index}`}>{cells}</tr>);
                cells = [];
            }
            cells.push(day);
        });

        if (cells.length > 0) {
            while (cells.length < 7) {
                cells.push(
                    <td key={`end-empty-${month}-${cells.length}`}></td>
                );
            }
            rows.push(<tr key={`final-row-${month}`}>{cells}</tr>);
        }

        return rows;
    };

    useEffect(() => {
        // Make the modal draggable using jQuery UI Draggable
        if (
            typeof window !== "undefined" &&
            window.$ &&
            window.$.fn.draggable
        ) {
            $("#addDaytype").draggable({
                handle: ".modal-header",
            });
        }
    }, []);

    // Handle form submission to save data
    const handleSubmit = (e) => {
        e.preventDefault();
        // Set year_id and calendar_group_id before submitting
        const selectedYearId = year.find((y) => y.year === selectedYear)?.id;
        const selectedCalendarGroupId =
            calendarGroups.find((cg) => cg.name === calendarGroup)?.id || null; // Handle "Default" or actual ID

        setData((prevData) => ({
            ...prevData,
            year_id: selectedYearId,
            calendar_group_id: selectedCalendarGroupId,
        }));

        // Use a timeout to ensure state update before post, or use a callback if useForm supports it.
        // For simplicity, we'll directly call post/put here and rely on the state being updated.
        // In a real app, you might want to structure this differently if state updates are asynchronous.
        post(route("HCalendar.store"), {
            onSuccess: () => {
                alert(flash.success || "Holiday calendar saved successfully!");
            },
            onError: (err) => {
                console.error("Error saving holiday calendar:", err);
                alert("Failed to save holiday calendar.");
            },
        });
    };

    return (
        <Layout>
            <Head title="Add Holiday Calendar" />
            <form onSubmit={handleSubmit}>
                {" "}
                {/* Wrap your calendar and buttons in a form */}
                <div className="d-flex gap-5 mb-4">
                    {/* Year */}
                    <div className="mb-3 d-flex align-items-center col-md-6">
                        <label className="form-label col-md-3">Year</label>
                        <select
                            className="form-select-sm w-50"
                            value={selectedYear}
                            onChange={(e) =>
                                setSelectedYear(parseInt(e.target.value))
                            }
                        >
                            {year.map((item) => (
                                <option key={item.id} value={item.year}>
                                    {item.year}
                                </option>
                            ))}
                        </select>

                        {errors?.year_id && (
                            <div className="text-danger small">
                                {errors.year_id}
                            </div>
                        )}
                    </div>
                    <div className="mb-3 d-flex align-items-center col-md-6">
                        <label className="form-label col-md-3">
                            Calendar Group
                        </label>
                        <select
                            className="form-select-sm w-50"
                            value={calendarGroup}
                            onChange={(e) => setCalendarGroup(e.target.value)}
                        >
                            <option value="Default">Default</option>
                            {calendarGroups.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                        {errors?.calendar_group_id && (
                            <div className="text-danger small">
                                {errors.calendar_group_id}
                            </div>
                        )}
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="form-check mb-4">
                        <input
                            type="checkbox"
                            className="form-check-input me-2"
                            id="importCalendar"
                            checked={importCalendar}
                            onChange={(e) =>
                                setImportCalendar(e.target.checked)
                            }
                        />
                        <label
                            className="form-check-label"
                            htmlFor="importCalendar"
                        >
                            Import Calendar
                        </label>
                    </div>
                </div>
                {importCalendar ? (
                    <div className="d-flex gap-5 mb-4">
                        {/* Import Calendar fields */}
                        <div className="mb-3 d-flex align-items-center col-md-6">
                            <label className="form-label col-md-3">
                                Import Year
                            </label>
                            <select
                                className="form-select-sm w-50"
                                // You might want a separate state for import year
                                // or handle the logic based on the 'selectedYear'
                                value={selectedYear}
                                onChange={(e) =>
                                    setSelectedYear(parseInt(e.target.value))
                                }
                            >
                                {year.map((item) => (
                                    <option key={item.id} value={item.year}>
                                        {item.year}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3 d-flex align-items-center col-md-6">
                            <label className="form-label col-md-3">
                                Import Calendar Group
                            </label>
                            <select
                                className="form-select-sm w-50"
                                // You might want a separate state for import calendar group
                                // or handle the logic based on the 'calendarGroup'
                                value={calendarGroup}
                                onChange={(e) =>
                                    setCalendarGroup(e.target.value)
                                }
                            >
                                <option value="Default">Default</option>
                                {calendarGroups.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                ) : (
                    <div className="d-flex gap-5 mb-4">
                        {/* Non-import specific fields if any, or just leave this empty if no difference */}
                    </div>
                )}
                <div className="row">
                    {months.map((month, index) => (
                        <div key={month} className="col-md-3 mb-4">
                            <div className="card">
                                <div className="card-header bg-light">
                                    <h6 className="mb-0">{month}</h6>
                                </div>
                                <div className="card-body p-1">
                                    <table className="table table-sm table-bordered mb-0">
                                        <thead>
                                            <tr>
                                                {weekDays.map((day) => (
                                                    <th
                                                        key={day}
                                                        className="text-center"
                                                    >
                                                        <span className="small">
                                                            {day}
                                                        </span>
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>{renderMonthDays(index)}</tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Day Type Selection Modal */}
                <div
                    className="modal fade"
                    id="addDaytype"
                    tabIndex="-1"
                    data-bs-backdrop="static" // Prevents closing on outside click
                    data-bs-keyboard="false" // Prevents closing on ESC key
                    aria-labelledby="addDaytypeLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5
                                    className="modal-title"
                                    id="addDaytypeLabel"
                                >
                                    Select Day Type
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                ></button>
                            </div>
                            <div className="modal-body shadow-lg">
                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                                    id="example"
                                >
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Color</th>
                                            <th id="ac">Apply</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dayType.length > 0 ? (
                                            dayType.map((type) => (
                                                <tr key={type.id}>
                                                    <td>{type.name}</td>
                                                    <td className="text-center">
                                                        <div
                                                            style={{
                                                                backgroundColor:
                                                                    type.display_color,
                                                                height: 20,
                                                                width: 20,
                                                                display:
                                                                    "inline-block",
                                                                boxShadow:
                                                                    "0px 0px 5px rgba(0,0,0,0.5)",
                                                                borderRadius:
                                                                    "4px",
                                                            }}
                                                        ></div>
                                                    </td>
                                                    <td className="text-center">
                                                        <button
                                                            type="button" // Use type="button" to prevent form submission
                                                            className="btn btn-sm btn-primary"
                                                            onClick={() =>
                                                                handleSelectDayType(
                                                                    type.id
                                                                )
                                                            }
                                                        >
                                                            Apply
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3">
                                                    No Day Types found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col-md-6">
                        <button type="button" className="btn btn-success me-2">
                            Holiday Schedule
                        </button>
                        <button type="button" className="btn btn-primary me-2">
                            Continuous Holidays
                        </button>
                        <button type="button" className="btn btn-warning">
                            Recurring Holidays
                        </button>
                    </div>
                    <div className="col-md-6 text-end">
                        <button type="button" className="btn btn-light me-2">
                            Edit
                        </button>
                        <button type="button" className="btn btn-light me-2">
                            Delete
                        </button>
                        <button type="button" className="btn btn-light me-2">
                            Reset
                        </button>
                        <SubmitButton processing={processing} />
                        {/* Changed to type="submit" */}
                    </div>
                </div>
            </form>
            {/* End of the form */}
        </Layout>
    );
};

export default LeaveCalendar;
