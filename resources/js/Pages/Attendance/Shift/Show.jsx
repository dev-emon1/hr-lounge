import React from "react";
import Layout from "@/Layouts/Layout";
import { Head, usePage } from "@inertiajs/react";
export default function Show() {
    const { shift,definitions } = usePage().props;
    // Parsing overtime details
    const overtime = shift.overtime_details || {};
    const behaviour = shift.behaviour_details || {};
    const absence = shift.absence_details || {};
    const breaks = shift.breaks || [];
    // console.log("Breaks:", shift.breaks);

    // Function to convert time to AM/PM format
    const formatToAMPM = (timeStr) => {
        if (!timeStr) return "N/A";
        const [hours, minutes] = timeStr.split(":");
        const formattedTime = new Date();
        formattedTime.setHours(parseInt(hours));
        formattedTime.setMinutes(parseInt(minutes));
        return formattedTime.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    };
    const hierarchy = JSON.parse(shift.hierarchy_id || "{}");
    // const currentTime = new Date().toLocaleTimeString();
    // console.log(definitions);
    // console.log(hierarchy);

    const calculateDuration = (start, end) => {
        if (!start || !end) return "N/A";
        const [startH, startM] = start.split(":").map(Number);
        const [endH, endM] = end.split(":").map(Number);
        let diff = endH * 60 + endM - (startH * 60 + startM);
        if (diff < 0) diff += 24 * 60; // Handle past midnight

        const hours = Math.floor(diff / 60);
        const minutes = diff % 60;

        return `${hours}h ${minutes}m`;
    };

    return (
        <Layout>
            <Head title="Shift Information"></Head>
            <div>
                <h1 className="text-center">Shift Information</h1>
                <div className="row m-4">
                    <div className="col-md-6 d-flex gap-5">
                        <div className="fw-bold">
                            <p>Shift Name</p>
                            <p>Abbreviation</p>
                            <p>Shift Group</p>
                            <p className="fw-bold text-center fs-4 p-1 bg-light">Hierarchy Label</p>
                            {hierarchy.map((item) => {
                                // Find the corresponding definition based on company_definition_id
                                const definition = definitions.find(def => def.id === item.company_definition_id);
                                return (
                                    <div key={item.id}>
                                        <p>
                                            <strong>{definition ? definition.label_name : "Unknown"}</strong>
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                        <div>
                            <p>{shift.shift_name}</p>
                            <p>{shift.abbreviation}</p>
                            <p>{shift.shift_group?.name || "N/A"}</p>
                            <p className="fw-bold text-center fs-4 p-1 bg-light">Hierarchy Name</p>
                            {hierarchy.map((item, index) => (
                                <p key={index}>
                                    {item.name}
                                </p>
                            ))}
                        </div>
                    </div>
                    {behaviour.shift_nature === "Fixed" ? (
                        <div className="col-md-6 d-flex gap-5">
                            <div className="fw-bold">
                                <p>In Time</p>
                                <p>Out Time</p>
                                <p>Earliest Arrival</p>
                                <p>Latest Depature</p>
                                <p>Working Hour</p>
                            </div>
                            <div>
                                <p>{shift.formatted_in_time}</p>
                                <p>{shift.formatted_out_time}</p>
                                <p>{shift.formatted_in_margin}</p>
                                <p>{shift.formatted_out_margin}</p>
                                <p>{shift.working_hours}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="col-md-6 d-flex gap-5">
                            <div className="fw-bold">
                                <p>Earliest Arrival</p>
                                <p>Latest Depature</p>
                                <p>Working Hour</p>
                            </div>
                            <div>
                                <p>{shift.formatted_in_margin}</p>
                                <p>{shift.formatted_out_margin}</p>
                                <p>{shift.duration} Hours</p>
                            </div>
                        </div>
                    )}
                </div>
                <div className="row m-4">
                    <div className="col-md-4 gap-5">
                        <p className="fw-bold text-center fs-3 bg-light">
                            Behaviour
                        </p>
                        <div className="d-flex gap-5">
                            <div className="fw-bold">
                                <p>Shift Nature</p>
                                <p>Shift Time Defined</p>
                                <p>Applicable Leave Days</p>
                                <p>Off Shift</p>
                                <p>Continue</p>
                                <p>Deduction</p>
                            </div>
                            <div>
                                <p>{behaviour.shift_nature}</p>
                                <p>{behaviour.shift_time}</p>
                                <p>{behaviour.applicable}</p>
                                <p>{behaviour.off_shift ? "Yes" : "No"}</p>
                                <p>{behaviour.continue ? "Yes" : "No"}</p>
                                <p>{behaviour.deduction ? "Yes" : "No"}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 gap-5">
                        <p className="fw-bold text-center fs-3 bg-light">
                            Overtime
                        </p>
                        <div className="d-flex gap-5">
                            <div className="fw-bold">
                                <p>Minimum Pre</p>
                                <p>Minimum Post</p>
                                <p>Maximum Pre</p>
                                <p>Maximum Post</p>
                                <p>Deduct out hours from OT</p>
                            </div>
                            <div>
                                <p>{formatToAMPM(overtime.min_pre)}</p>
                                <p>{formatToAMPM(overtime.min_post)}</p>
                                <p>{formatToAMPM(overtime.max_pre)}</p>
                                <p>{formatToAMPM(overtime.max_post)}</p>
                                <p>
                                    {overtime.deduct_time !== null
                                        ? overtime.deduct_time
                                        : "No"}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 gap-5">
                        <p className="fw-bold text-center fs-3 bg-light">
                            Absence
                        </p>
                        <div className="d-flex gap-5">
                            <div className="fw-bold">
                                <p>Late Margin</p>
                                <p>Allow Late Margin</p>
                                <p>Absent In Time</p>
                                {/* <p>Current In Time</p> */}
                                <p>Half Day</p>
                            </div>
                            <div>
                                <p>{formatToAMPM(absence.late_margin)}</p>
                                <p>{absence.is_late ? "Yes" : "No"}</p>
                                <p>{absence.absent_time ?? "Not Define"}</p>
                                {/* <p>{Current}</p> */}
                                {/* <p>{absence.absent_time ? "Yes" : "No"}</p> */}
                                <p>{absence.is_half ? "Yes" : "No"}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="table-responsive">
                    <p className="fw-bold text-center fs-3 bg-light">Breaks</p>
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Break Name</th>
                                <th>Detail</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Duration</th>
                                {/* <th id="ac">Action</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {breaks && breaks.length > 0 ? (
                                breaks.map((breakItem, index) => (
                                    <tr key={breakItem.id}>
                                        <td>{index + 1}</td>
                                        <td>{breakItem.name}</td>
                                        <td>{breakItem.detail}</td>
                                        <td>
                                            {formatToAMPM(breakItem.start_time)}
                                        </td>
                                        <td>
                                            {formatToAMPM(breakItem.end_time)}
                                        </td>
                                        <td>
                                            {calculateDuration(
                                                breakItem.start_time,
                                                breakItem.end_time
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No breaks available</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
