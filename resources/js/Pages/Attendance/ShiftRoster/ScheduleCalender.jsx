import React from "react";

export default function ScheduleCalender() {
    return (
        <div>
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
                                        {dateArray.map((dateStr, index) => (
                                            <th key={index}>{dateStr}</th>
                                        ))}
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
                                                        if (e.target.checked) {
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
                                            {dateArray.map((dateStr, index) => (
                                                <td
                                                    key={index}
                                                    value={data.off_days}
                                                    onClick={() =>
                                                        toggleOffDay(
                                                            shift.id,
                                                            dateStr
                                                        )
                                                    } // Click to mark/unmark as off-day
                                                    style={{
                                                        color:
                                                            offDays[shift.id]?.[
                                                                dateStr
                                                            ] ||
                                                            shift.shift_color,
                                                        cursor: isCursorSet
                                                            ? "pointer"
                                                            : "default", // Apply cursor style based on state
                                                    }}
                                                    className="fw-bold"
                                                >
                                                    {dateStr}
                                                </td>
                                            ))}
                                            <td>{shiftHours[shift.id] ?? 0}</td>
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
                                                {shift.shift_name ?? "N/A "}
                                            </td>
                                            <td>
                                                {shift.abbreviation ?? "N/A "}
                                            </td>
                                            <td>
                                                {shift.start_time ?? "N/A "}
                                            </td>
                                            <td>{shift.end_time ?? "N/A "}</td>
                                            <td>{shift.duration ?? "N/A "}</td>
                                        </tr>
                                    ))}

                                    <tr>
                                        <td className="d-flex gap-2">
                                            <i
                                                class="fa-solid fa-paintbrush fs-4 text-danger"
                                                onClick={() => {
                                                    selectColor(getSafeColor());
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
                            <i class="fa-solid fa-paintbrush fs-3 p-2 pe-3"></i>
                            {/* </div> */}
                            <p className="p-0">
                                Lorem, ipsum dolor sit amet consectetur
                                adipisicing elit. Velit quis corrupti quaerat
                                enim quisquam eius in nam ipsum eligendi totam
                                adipisci magnam libero vero vel, possimus,
                                excepturi reprehenderit iste explicabo!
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
    );
}
