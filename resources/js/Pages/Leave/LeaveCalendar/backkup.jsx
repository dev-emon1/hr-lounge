import React, { useState, useEffect } from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout"; // Assuming your Layout component path
import "./LeaveCalendar.css"; // Assuming you have a CSS file for styles
import SubmitButton from "@/Components/Button/SubmitButton";
import Toaster from "@/Components/Toaster";
import Select from "react-select";

const LeaveCalendar = () => {
    // Replace usePage().props with mock data
    const { flash, year, calendarGroups, dayType, holidayCalendars } =
        usePage().props;

    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [calendarGroup, setCalendarGroup] = useState("Default");
    const [importCalendar, setImportCalendar] = useState(false);

    // Replace useForm with mockUseForm
    const { data, setData, post, put, processing, errors } = useForm({
        year_id: "",
        calendar_group_id: "",
        selectedDays: [],
    });
    console.log("calendar Group state:", data);
    // console.log("calendar Group data state:", calendarGroups);

    // tempSelectedDates holds dates clicked for the *current* modal interaction
    const [tempSelectedDates, setTempSelectedDates] = useState([]);
    const [message, setMessage] = useState(null); // For custom message box
    const [isEditing, setIsEditing] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const calendarGroupOptions = calendarGroups.map((item) => ({
    value: item.id,
    label: item.name,
}));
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

        // Programmatically open the modal using Bootstrap's JS
        const addDaytypeModalElement = document.getElementById("addDaytype");
        if (addDaytypeModalElement) {
            // Ensure Bootstrap Modal is initialized for this element
            // If it's already initialized, getInstance will return it. Otherwise, new Modal() will create it.
            const modalInstance =
                window.bootstrap.Modal.getInstance(addDaytypeModalElement) ||
                new window.bootstrap.Modal(addDaytypeModalElement);
            modalInstance.show();
        }
    };
    const handleSelectDayType = (typeId) => {
        const typeData = dayType.find((dt) => dt.id === typeId);
        if (!typeData) return; // Should not happen if data is valid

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
            // console.log("Updated selected days:", updatedSelectedDays);

            return { ...prevData, selectedDays: updatedSelectedDays };
        });

        setTempSelectedDates([]); // Clear temporary selected dates after applying

        // Close the modal using Bootstrap's JS
        const addDaytypeModalElement = document.getElementById("addDaytype");
        if (addDaytypeModalElement) {
            const modalInstance =
                window.bootstrap.Modal.getInstance(addDaytypeModalElement) ||
                new window.bootstrap.Modal(addDaytypeModalElement);
            modalInstance.hide();
        }
    };
    const handleModalClose = () => {
        setTempSelectedDates([]);
    };
    const showMessage = (msg, type) => {
        setMessage({ text: msg, type: type });
        setTimeout(() => setMessage(null), 3000); // Hide after 3 seconds
    };
    const renderMonthDays = (month) => {
        const days = [];
        const daysInMonth = getMonthDays(month, selectedYear);
        const firstDay = getFirstDayOfMonth(month, selectedYear);

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDay; i++) {
            days.push(<td key={`empty-${month}-${i}`}></td>);
        }

        // Add the actual days
        for (let day = 1; day <= daysInMonth; day++) {
            const dateKey = `${selectedYear}-${String(month + 1).padStart(
                2,
                "0"
            )}-${String(day).padStart(2, "0")}`;

            // Check if the current date is in the tempSelectedDates for highlighting
            const isTempSelected = tempSelectedDates.includes(dateKey);

            // Find the assigned day type from data.selectedDays (for permanent color)
            const assigned = data.selectedDays.find((d) => d.date === dateKey);
            // console.log("Render Month:", month, "Selected Days:", data.selectedDays);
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
                    onClick={() => handleDayClick(month + 1, day)}
                    className="text-center align-middle"
                    style={{
                        backgroundColor: displayColor,
                        color: textColor,
                        border: isTempSelected
                            ? "2px solid #0d6efd"
                            : "1px solid #dee2e6",
                        borderRadius: "0.375rem",
                        cursor: "pointer",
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

    // Make the modal draggable and attach event listener for closing
    useEffect(() => {
        const addDaytypeModalElement = document.getElementById("addDaytype");
        // Check if jQuery and Bootstrap are loaded globally
        if (
            addDaytypeModalElement &&
            window.jQuery &&
            window.jQuery.fn.draggable &&
            window.bootstrap &&
            window.bootstrap.Modal
        ) {
            // Make draggable
            window.jQuery(addDaytypeModalElement).draggable({
                handle: ".modal-header",
            });

            // Attach listener for modal close event to clear temp selected dates
            window
                .jQuery(addDaytypeModalElement)
                .on("hidden.bs.modal", handleModalClose);
        }
        // Cleanup: remove event listener when component unmounts
        return () => {
            if (addDaytypeModalElement && window.jQuery) {
                window
                    .jQuery(addDaytypeModalElement)
                    .off("hidden.bs.modal", handleModalClose);
            }
        };
    }, []); // Empty dependency array means this runs once on mount

    useEffect(() => {
        if (importCalendar) {
            const selectedYearObj = year.find((y) => y.year === selectedYear);
            const selectedCalendarGroupObj = calendarGroups.find(
                (cg) => cg.id === parseInt(calendarGroup)
            );

            if (!selectedYearObj || !selectedCalendarGroupObj) return;

            const matchingCalendars = holidayCalendars.filter(
                (item) =>
                    item.leave_year_id === selectedYearObj.id &&
                    item.calendar_group_id === selectedCalendarGroupObj.id
            );
            // console.log("Matching Calendars:", matchingCalendars);

            if (matchingCalendars.length > 0) {
                const importedDays = matchingCalendars.map((calendar) => {
                    const type = dayType.find(
                        (dt) => dt.id === calendar.day_type_id
                    );
                    console.log("Imported Date:", type?.display_color);

                    return {
                        date: calendar.date,
                        day_type_id: calendar.day_type_id,
                        color: type?.display_color || "#999999",
                    };
                });

                // console.log("Imported Days:", importedDays);
                setData((prev) => ({
                    ...prev,
                    selectedDays: importedDays,
                    year_id: selectedYearObj.id,
                    calendar_group_id: selectedCalendarGroupObj.id,
                }));
                setIsEditing(true);
                setMessage({
                    text: "Calendar data imported successfully.",
                    type: "success",
                });
                setTimeout(() => setMessage(null), 3000);
            } else {
                setData((prev) => ({
                    ...prev,
                    selectedDays: [],
                }));

                setMessage({
                    text: "No calendar data found for selected year & group.",
                    type: "warning",
                });
                setTimeout(() => setMessage(null), 3000);
            }
        }
    }, [importCalendar, selectedYear, calendarGroup]);

    const handleReset = () => {
        setData({
            year_id: "",
            calendar_group_id: "",
            selectedDays: [],
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        const selectedYearObj = year.find((y) => y.year === selectedYear);
        // console.log(selectedYearObj);
        
        const selectedCalendarGroupObj = calendarGroups.find(
            (cg) => cg.id === calendarGroup
        );

        // ✅ Manually update the data object before calling post()
        data.year_id = selectedYearObj ? selectedYearObj.id : null;
        data.calendar_group_id = selectedCalendarGroupObj
            ? selectedCalendarGroupObj.id
            : null;

        // console.log("Data before post:", data);

        post(route("HCalendar.store"));
    };

    const handleUpdate = () => {
        const selectedYearObj = year.find((y) => y.year === selectedYear);
        const selectedCalendarGroupObj = calendarGroups.find(
            (cg) => cg.id === parseInt(calendarGroup) // convert to number
        );

        const updatedData = {
            ...data,
            year_id: selectedYearObj?.id,
            calendar_group_id: selectedCalendarGroupObj?.id,
        };

        // console.log("Updated Data:", updatedData);

        if (updatedData.year_id && updatedData.calendar_group_id) {
            put(route("HCalendar.update"), updatedData);
        } else {
            console.warn("Missing year_id or calendar_group_id");
        }
    };

    return (
        <Layout>
            {message && (
                <div
                    className={`alert alert-${message.type} mt-2`}
                    role="alert"
                >
                    {message.text}
                </div>
            )}
            <Toaster message={flash?.success} type={flash?.type} />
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
                            name="year_id"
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
                        <div className="col-md-9">
                            <Select
                                className="w-75"
                                value={
                                    calendarGroupOptions.find(
                                        (opt) =>
                                            opt.value === data.calendar_group_id
                                    ) || null
                                }
                                onChange={(selectedOption) =>
                                    setData(
                                        "calendar_group_id",
                                        selectedOption
                                            ? selectedOption.value
                                            : ""
                                    )
                                }
                                options={calendarGroupOptions}
                                isClearable
                                placeholder="Select Calendar Group"
                            />
                            {errors?.calendar_group_id && (
                                <div className="text-danger small">
                                    {errors.calendar_group_id}
                                </div>
                            )}
                        </div>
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
                                <option disabled>Default</option>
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
                {/* {!importCalendar && ( */}
                <div className="row">
                    {months.map((month, index) => (
                        <div key={month} className="col-md-3 mb-4">
                            <div className="card bg-white rounded shadow overflow-hidden">
                                <div className="card-header bg-primary bg-opacity-10 p-3 border-bottom border-primary border-opacity-25">
                                    <h6 className="h6 fw-medium text-dark mb-0">
                                        {month}
                                    </h6>
                                </div>
                                <div className="card-body p-1">
                                    <table className="w-100 border-collapse">
                                        <thead>
                                            <tr>
                                                {weekDays.map((day, i) => (
                                                    <th
                                                        key={`${day}-${i}`}
                                                        className="text-center px-2 py-1 small text-muted border-bottom border-1 border-secondary-subtle"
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
                {/* )} */}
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
                        <div className="modal-content rounded-lg">
                            <div className="modal-header">
                                <h5
                                    className="modal-title font-semibold text-lg"
                                    id="addDaytypeLabel"
                                >
                                    Select Day Type
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    style={{
                                        color: "#6610f2",
                                        fontSize: "1.5rem",
                                        opacity: 0.75,
                                    }}
                                    onMouseOver={(e) =>
                                        (e.target.style.opacity = 1)
                                    }
                                    onMouseOut={(e) =>
                                        (e.target.style.opacity = 0.75)
                                    }
                                ></button>
                            </div>
                            <div
                                className="modal-body shadow-lg"
                                style={{
                                    maxHeight: "400px",
                                    overflowY: "auto",
                                }}
                            >
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search day types..."
                                        value={searchQuery}
                                        onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                        }
                                    />
                                </div>

                                <table
                                    className="table table-bordered table-hover dt-responsive w-100 text-center rounded overflow-hidden"
                                    id="example"
                                >
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="text-left text-sm px-4 py-2 text-gray-600">
                                                Name
                                            </th>
                                            <th className="text-center text-sm px-4 py-2 text-gray-600">
                                                Color
                                            </th>
                                            <th className="text-center text-sm px-4 py-2 text-gray-600">
                                                Apply
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dayType
                                            .filter((type) =>
                                                type.name
                                                    .toLowerCase()
                                                    .includes(
                                                        searchQuery.toLowerCase()
                                                    )
                                            )
                                            .map((type) => (
                                                <tr key={type.id}>
                                                    <td className="py-3 text-sm text-gray-500">
                                                        {type.name}
                                                    </td>
                                                    <td className="text-center py-3">
                                                        <div
                                                            style={{
                                                                backgroundColor:
                                                                    type.display_color,
                                                                height: 24,
                                                                width: 24,
                                                                display:
                                                                    "inline-block",
                                                                boxShadow:
                                                                    "0px 0px 5px rgba(0,0,0,0.2)",
                                                                borderRadius:
                                                                    "4px",
                                                            }}
                                                        ></div>
                                                    </td>
                                                    <td className="text-center py-3">
                                                        <button
                                                            type="button"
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
                                            ))}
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
                        <button
                            type="button"
                            className="btn btn-secondary me-2"
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                        {isEditing ? (
                            <button
                                type="button"
                                className="btn btn-info me-2"
                                onClick={handleUpdate}
                            >
                                Update
                            </button>
                        ) : (
                            <SubmitButton processing={processing} />
                        )}
                    </div>
                </div>
            </form>
        </Layout>
    );
};

export default LeaveCalendar;
