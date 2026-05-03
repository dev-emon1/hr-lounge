import React from "react";

export default function ShiftDetailsTable({ filteredShifts }) {
    return (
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
                            <i className="fa-solid fa-paintbrush fs-4"></i>
                        </td>
                        <td className="fw-bold">{shift.shift_name ?? "N/A "}</td>
                        <td>{shift.abbreviation ?? "N/A "}</td>
                        <td>{shift.start_time ?? "N/A "}</td>
                        <td>{shift.end_time ?? "N/A "}</td>
                        <td>{shift.duration ?? "N/A "}</td>
                    </tr>
                ))}
                <tr>
                    <td>
                        <input type="color" id="working-color" />
                        <i className="fa-solid fa-paintbrush fs-4"></i>
                    </td>
                    <td colSpan={5} className="text-center fw-bold">
                        Off Day
                    </td>
                </tr>
            </tbody>
        </table>
    );
}
