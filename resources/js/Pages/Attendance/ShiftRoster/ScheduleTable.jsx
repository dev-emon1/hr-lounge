import React from "react";

export default function ScheduleTable({ filteredShifts, data, setData, dateArray }) {
    return (
        <div className="calendar border rounded-3 shadow-sm p-3">
            <h3 className="mb-3">Schedule Calendar Set</h3>
            <div className="nrap">
                <table className="table table-bordered table-hover dt-responsive w-100">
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
                                        checked={data.shift_id.includes(shift.id)}
                                        onChange={(e) => {
                                            const selectedShifts = new Set(data.shift_id);
                                            if (e.target.checked) {
                                                selectedShifts.add(shift.id);
                                            } else {
                                                selectedShifts.delete(shift.id);
                                            }
                                            setData("shift_id", Array.from(selectedShifts));
                                        }}
                                    />
                                </td>
                                <td>{shift.shift_name}</td>
                                {dateArray.map((dateStr, index) => (
                                    <td key={index}>{dateStr}</td>
                                ))}
                                <td></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
