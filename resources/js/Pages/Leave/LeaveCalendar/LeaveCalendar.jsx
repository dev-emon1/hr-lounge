import React, { useState, useEffect } from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout"; // Assuming your Layout component path
import "./LeaveCalendar.css"; // Assuming you have a CSS file for styles
import SubmitButton from "@/Components/Button/SubmitButton";
import Toaster from "@/Components/Toaster";
import Select from "react-select";
import { useMemo } from "react";

const LeaveCalendar = () => {
    // Replace usePage().props with mock data
    const {
        flash,
        year,
        calendarGroups,
        dayType,
        holidayCalendarGroups,
        holidayCalendars,
    } = usePage().props;
    // console.log(calendarGroups);

    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [calendarGroup, setCalendarGroup] = useState("Default");
    const [importCalendar, setImportCalendar] = useState(false);

    // Replace useForm with mockUseForm
    const { data, setData, post, put, processing, errors } = useForm({
        year_id: "",
        calendar_group_id: "",
        selectedDays: [],
    });
    // console.log("initial calender Data:", data);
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

    const weekDays = [
        { short: "Su", full: "Sunday" },
        { short: "Mo", full: "Monday" },
        { short: "Tu", full: "Tuesday" },
        { short: "We", full: "Wednesday" },
        { short: "Th", full: "Thursday" },
        { short: "Fr", full: "Friday" },
        { short: "Sa", full: "Saturday" },
    ];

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
        // console.log(dateKey);

        setTempSelectedDates((prev) => {
            // console.log(prev);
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
        // console.log(typeId);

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

    const renderMonthDays = (month) => {
        const days = [];
        const daysInMonth = getMonthDays(month, selectedYear);
        const firstDay = getFirstDayOfMonth(month, selectedYear); // Sunday = 0

        // Fill empty cells at start of the first week
        for (let i = 0; i < firstDay; i++) {
            days.push(<td key={`empty-${month}-${i}`}></td>);
        }

        // Fill actual days
        for (let day = 1; day <= daysInMonth; day++) {
            // Use the same dateKey format as handleDayClick
            const dateKey = `${selectedYear}-${String(month + 1).padStart(
                2,
                "0"
            )}-${String(day).padStart(2, "0")}`;

            const assigned = data?.selectedDays?.find(
                (d) => d.date === dateKey
            );
            const typeData = dayType.find(
                (dt) => dt.id === assigned?.day_type_id
            );
            const isTempSelected = tempSelectedDates.includes(dateKey);
            const permanentBgColor = typeData?.display_color;
            const displayColor = isTempSelected
                ? "#FFF8DC"
                : permanentBgColor || "";
            const textColor = displayColor
                ? parseInt(displayColor.replace("#", ""), 16) > 0xffffff / 2
                    ? "#000"
                    : "#fff"
                : "#000";

            days.push(
                <td
                    key={dateKey}
                    onClick={() => handleDayClick(month + 1, day)}
                    title={typeData?.name || ""}
                    className="text-center align-middle"
                    style={{
                        backgroundColor: displayColor,
                        color: textColor,
                        border: "1px solid #dee2e6",
                        borderRadius: "0.375rem",
                        cursor: "pointer",
                    }}
                >
                    <span className="small">{day}</span>
                </td>
            );
            // console.log(days.push());
        }

        // Split into 7-column rows
        const rows = [];
        for (let i = 0; i < days.length; i += 7) {
            const row = days.slice(i, i + 7);
            while (row.length < 7)
                row.push(<td key={`filler-${i}-${row.length}`} />);
            rows.push(<tr key={`row-${month}-${i}`}>{row}</tr>);
        }

        return rows;
    };

    useEffect(() => {
        if (!data.calendar_group_id) return;

        const selectedGroup = calendarGroups.find(
            (g) => g.id === data.calendar_group_id
        );
        if (!selectedGroup || !selectedGroup.weekend_days) return;

        let weekendConfig = {};
        try {
            weekendConfig = JSON.parse(selectedGroup.weekend_days).weekend_days;
        } catch (err) {
            console.error("Invalid weekend_days JSON:", err);
            return;
        }

        const newSelectedDays = [];
        const weekdayNames = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
        ];

        for (let month = 0; month < 12; month++) {
            const daysInMonth = new Date(selectedYear, month + 1, 0).getDate();

            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(selectedYear, month, day);
                const weekdayName = weekdayNames[date.getDay()];

                if (weekendConfig[weekdayName]) {
                    const typeId = weekendConfig[weekdayName].day_type_id;
                    const typeData = dayType.find((dt) => dt.id === typeId);
                    const color = typeData?.display_color || "#e0e0e0";

                    newSelectedDays.push({
                        date: date.toISOString().split("T")[0],
                        day_type_id: typeId,
                        color: color,
                    });
                }
            }
        }

        setData((prev) => ({
            ...prev,
            selectedDays: newSelectedDays,
        }));

        // console.log("✅ Weekend days applied accurately:", newSelectedDays);
    }, [data.calendar_group_id, selectedYear]);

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
                    // console.log("Imported Date:", type?.display_color);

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
        const selectedCalendarGroupObj = calendarGroups.find(
            (cg) => cg.id === data.calendar_group_id
        );

        // ✅ Use setData instead of direct mutation
        setData({
            year_id: selectedYearObj ? selectedYearObj.id : null,
            calendar_group_id: selectedCalendarGroupObj
                ? selectedCalendarGroupObj.id
                : null,
        });

        console.log("Data before post:", data);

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

    // Find the selected year object
    const selectedImportYearObj = year.find((y) => y.year === selectedYear);

    // Optimize filtering with useMemo
    const importCalendarGroups = useMemo(() => {
        if (!selectedImportYearObj) return [];
        const usedGroupIds = [
            ...new Set(
                holidayCalendarGroups
                    .filter(
                        (hc) => hc.leave_year_id === selectedImportYearObj.id
                    )
                    .map((hc) => hc.calendar_group_id)
            ),
        ];
        return calendarGroups.filter((group) =>
            usedGroupIds.includes(group.id)
        );
    }, [selectedImportYearObj, holidayCalendarGroups, calendarGroups]);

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
                            onChange={(e) => {
                                const selectedValue = parseInt(e.target.value);

                                setSelectedYear(selectedValue);

                                const selectedYearObj = year.find(
                                    (y) => y.year === selectedValue
                                );

                                setData(
                                    "year_id",
                                    selectedYearObj ? selectedYearObj.id : ""
                                );
                            }}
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
                                name="calendar_group_id"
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
                                value={calendarGroup}
                                onChange={(e) =>
                                    setCalendarGroup(e.target.value)
                                }
                            >
                                <option disabled>Default</option>
                                {importCalendarGroups.map((item) => (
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
                                                        key={day.full}
                                                        className="text-center"
                                                    >
                                                        <span title={day.full}>
                                                            {day.short}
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
                                    onClick={() => {
                                        const addDaytypeModalElement =
                                            document.getElementById(
                                                "addDaytype"
                                            );
                                        if (addDaytypeModalElement) {
                                            const modalInstance =
                                                window.bootstrap.Modal.getInstance(
                                                    addDaytypeModalElement
                                                ) ||
                                                new window.bootstrap.Modal(
                                                    addDaytypeModalElement
                                                );
                                            modalInstance.hide();
                                        }
                                    }}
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
