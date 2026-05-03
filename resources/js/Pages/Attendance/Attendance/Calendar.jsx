import React, { useState } from "react";
import axios from "axios";
import { useForm } from "@inertiajs/react";

const DynamicCalendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDays, setSelectedDays] = useState({});
    const [selectedColor, setSelectedColor] = useState("#00ff40"); // Default to working days color
    const [isDragging, setIsDragging] = useState(false);

    // Helper functions
    const getMonthDays = (year, month) =>
        new Date(year, month + 1, 0).getDate();
    const getStartDay = (year, month) => new Date(year, month, 1).getDay();

    const handlePreviousMonth = () => {
        const prevMonth = new Date(
            currentDate.setMonth(currentDate.getMonth() - 1)
        );
        setCurrentDate(new Date(prevMonth));
    };

    const handleNextMonth = () => {
        const nextMonth = new Date(
            currentDate.setMonth(currentDate.getMonth() + 1)
        );
        setCurrentDate(new Date(nextMonth));
    };

    const handleDayClick = (day) => {
        if (!day) return;

        const fullDate = `${currentDate.getFullYear()}-${
            currentDate.getMonth() + 1
        }-${day}`;

        setSelectedDays((prev) => ({
            ...prev,
            [fullDate]: selectedColor,
        }));
    };

    const handleDayDragStart = () => {
        setIsDragging(true);
    };

    const handleDayDragEnd = () => {
        setIsDragging(false);
    };

    const handleDayMouseEnter = (day) => {
        if (!isDragging || !day) return;

        const fullDate = `${currentDate.getFullYear()}-${
            currentDate.getMonth() + 1
        }-${day}`;

        setSelectedDays((prev) => ({
            ...prev,
            [fullDate]: selectedColor,
        }));
    };

    const { data, setData, post, processing, errors } = useForm({
        selected_days: [],
    });
    const handleSubmit = (e) => {
        e.preventDefault();

        const selectedDaysArray = Object.entries(selectedDays).map(
            ([date, color]) => ({
                date: date,
                color: color,
            })
        );

        setData({
            selected_days: selectedDaysArray,
        });

        post(route("calendar.save"));
    };

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getMonthDays(year, month);
    const startDay = getStartDay(year, month);

    const calendarDays = [];
    for (let i = 0; i < startDay; i++) {
        calendarDays.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        calendarDays.push(i);
    }

    return (
        <div className="mt-5">
            <form onSubmit={handleSubmit}>
                <div
                    style={{
                        maxWidth: "400px",
                        margin: "auto",
                        textAlign: "center",
                    }}
                >
                    <div>
                        <button onClick={handlePreviousMonth}>&lt;</button>
                        <span style={{ margin: "0 15px" }}>
                            {currentDate.toLocaleString("default", {
                                month: "long",
                            })}{" "}
                            {year}
                        </span>
                        <button onClick={handleNextMonth}>&gt;</button>
                    </div>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(7, 1fr)",
                            gap: "5px",
                            marginTop: "10px",
                        }}
                        onMouseDown={handleDayDragStart}
                        onMouseUp={handleDayDragEnd}
                    >
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                            (day) => (
                                <div key={day} style={{ fontWeight: "bold" }}>
                                    {day}
                                </div>
                            )
                        )}
                        {calendarDays.map((day, index) => {
                            const fullDate = `${currentDate.getFullYear()}-${
                                currentDate.getMonth() + 1
                            }-${day}`;
                            const color = selectedDays[fullDate];

                            return (
                                <div
                                    key={index}
                                    onClick={() => handleDayClick(day)}
                                    onMouseEnter={() =>
                                        handleDayMouseEnter(day)
                                    }
                                    style={{
                                        padding: "10px",
                                        border: "1px solid #ddd",
                                        background: color || "#f9f9f9",
                                        cursor: day ? "pointer" : "default",
                                    }}
                                >
                                    {day}
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="mt-4 text-center">
                    <label htmlFor="working-color" className="me-2">
                        Select Color:
                    </label>
                    <input
                        type="color"
                        id="working-color"
                        value={selectedColor}
                        onChange={(e) => setSelectedColor(e.target.value)}
                    />
                </div>
                <div className="mt-4 text-center">
                    <button type="submit" className="btn btn-success">
                        Save
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DynamicCalendar;
