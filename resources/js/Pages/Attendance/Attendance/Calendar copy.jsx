import React, { useState } from "react";

const DynamicCalendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    // Helper functions
    const getMonthDays = (year, month) => {
        return new Date(year, month + 1, 0).getDate(); // Last day of the month
    };

    const getStartDay = (year, month) => {
        return new Date(year, month, 1).getDay(); // Day of the week (0-6)
    };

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

    // Get the current month and year
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getMonthDays(year, month);
    const startDay = getStartDay(year, month);

    // Generate calendar days
    const calendarDays = [];
    for (let i = 0; i < startDay; i++) {
        calendarDays.push(null); // Empty days for alignment
    }
    for (let i = 1; i <= daysInMonth; i++) {
        calendarDays.push(i);
    }

    return (
        <div className="mt-5">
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
                >
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                        (day) => (
                            <div key={day} style={{ fontWeight: "bold",color: day === "Fri" || day === "Sat" ? "red" : "black", }}>
                                {day}
                            </div>
                        )
                    )}
                    {calendarDays.map((day, index) => {
                        const weekDay = index % 7; // Calculate day of the week
                        // console.log(weekDay);
                        
                        const isRedDay = weekDay === 5 || weekDay === 6; // Sunday (0) and Friday (5)
                        // console.log(isRedDay);
                        return (
                            <div
                                key={index}
                                style={{
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    background: day ? "#f9f9f9" : "transparent",
                                    color: isRedDay ? "red" : "black",
                                }}
                            >
                                {day}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default DynamicCalendar;
