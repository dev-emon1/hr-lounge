import React from "react";
import { useEffect } from "react";
import { useState } from "react";

export default function Allocation({ data, dayTypes, updateFormData, errors }) {
    // console.log("Allocation Data:", data);

    const [selectedDayType, setselectedDayType] = useState(
        Array.isArray(data?.dayType_id) ? data.dayType_id : []
    );

    const handleSelectDayType = (id) => {
        let updatedSelected = selectedDayType.includes(id)
            ? selectedDayType.filter((Ids) => Ids !== id)
            : [...selectedDayType, id];

        setselectedDayType(updatedSelected);
    };

    useEffect(() => {
        updateFormData("allocation", "dayType_id", selectedDayType);
        if (Array.isArray(data?.dayType_id)) {
            setselectedDayType(data.dayType_id);
        }
    }, [data?.dayType_id]);

    // useEffect(() => {
    // }, [selectedDayType]);

    // useEffect(() => {
    //     if (Array.isArray(data?.dayType_id)) {
    //         setselectedDayType(data.dayType_id);
    //     }
    // }, [data.dayType_id]);

    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        updateFormData(
            "allocation",
            name,
            type === "checkbox" ? checked : value
        );
    };

    // const handleMove = () => {
    //     const selectedDayTypeData = dayTypes.filter((Ids) =>
    //         selectedDayType.includes(Ids.id)
    //     );
    //     onSelectDayType(selectedDayTypeData);
    // };

    return (
        <>
            {/* Allocation Policy Section */}
            {/* First Year Leave Based on DOJ/DOC */}
            <div className="mb-3 d-flex align-items-center">
                <input
                    type="checkbox"
                    name="based_on_doj"
                    checked={!!data.based_on_doj}
                    onChange={handleChange}
                    // onChange={(e) => updateFormData("leave_type", "based_on_doj", e.target.value)}
                    className="me-2"
                />
                <label className="form-label m-0">
                    First Year Leave Based on DOJ/DOC
                </label>
                {errors?.based_on_doj && (
                    <div className="text-danger small">
                        {errors.based_on_doj}
                    </div>
                )}
            </div>
            {/* Leave Status (Radio Buttons) */}
            <div className="mb-3">
                <label className="form-label">Leave Status:</label>
                <div className="d-flex">
                    {/* Fixed Leave */}
                    <div className="form-check me-4">
                        <input
                            type="radio"
                            name="leave_status"
                            value="fixed"
                            checked={data.leave_status === "fixed"}
                            onChange={handleChange}
                            // onChange={(e) => updateFormData("leave_type", "leave_status", e.target.value)}
                            className="form-check-input"
                        />
                        <label className="form-check-label">Fixed</label>
                    </div>

                    {/* Base on Working Days */}
                    {/* When checked this button then on down option not show show a other option for related this option */}
                    <div className="form-check">
                        <input
                            type="radio"
                            name="leave_status"
                            value="base_on_working_days"
                            checked={
                                data.leave_status === "base_on_working_days"
                            }
                            onChange={handleChange}
                            // onChange={(e) => updateFormData("leave_type", "leave_status", e.target.value)}
                            className="form-check-input"
                        />
                        <label className="form-check-label">
                            Base On Working Days
                        </label>
                    </div>
                </div>
                {errors?.leave_status && (
                    <div className="text-danger small">
                        {errors.leave_status}
                    </div>
                )}
                {/* {leaveStatus === "fixed" && ( */}
                {data.leave_status === "fixed" && (
                    <div
                        style={{
                            marginTop: "20px",
                        }}
                    >
                        {/* Leave Days Input */}
                        <div className="mb-3 d-flex align-items-center">
                            <label className="form-label me-2">
                                Leave Days:
                            </label>
                            <input
                                type="number"
                                name="leave_days"
                                value={data.leave_days}
                                onChange={handleChange}
                                // onChange={(e) => updateFormData("leave_type", "leave_status", e.target.value)}
                                className="form-control"
                                style={{ width: "100px" }}
                                disabled={!!data.depends_on_service_length}
                            />
                            {errors?.leave_days && (
                                <div className="text-danger small">
                                    {errors.leave_days}
                                </div>
                            )}
                        </div>

                        {/* Leave Days Depend on Service Length */}
                        <div className="mb-3 d-flex align-items-center">
                            <input
                                type="checkbox"
                                name="depends_on_service_length"
                                checked={!!data.depends_on_service_length}
                                onChange={handleChange}
                                className="me-2"
                            />
                            <label className="form-label m-0">
                                Leave Days Depend on Service Length
                            </label>
                            {errors?.depends_on_service_length && (
                                <div className="text-danger small">
                                    {errors.depends_on_service_length}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* {leaveStatus === "base_on_working_days" && ( */}
                {data.leave_status === "base_on_working_days" && (
                    <div
                        style={{
                            marginTop: "20px",
                        }}
                    >
                        <p>
                            <strong>
                                Please define day status, otherwise system will
                                calculate all day status on the basis of
                                calendar:
                            </strong>
                        </p>

                        <table className="table table-bordered shadow border-warning bg-light">
                            <thead className="bg-info">
                                <tr>
                                    <th colSpan="3"> Day Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dayTypes && dayTypes.length > 0 ? (
                                    dayTypes.map((type, idx) => (
                                        <tr key={idx}>
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    name="dayType_id"
                                                    // value={type.day_type_id ?? []}
                                                    checked={selectedDayType.includes(
                                                        type.id ??
                                                            type.day_type_id
                                                    )}
                                                    onChange={() =>
                                                        handleSelectDayType(
                                                            type.id
                                                        )
                                                    }
                                                />
                                            </td>
                                            <td>{type.short_name}</td>
                                            <td>{type.full_name}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5">
                                            No leave types found for this
                                            policy.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        <div style={{ marginTop: "10px" }}>
                            <label className="form-label me-2">
                                Leave Days:
                            </label>
                            <input
                                type="number"
                                style={{ width: "50px", margin: "0 5px" }}
                                name="leave_days"
                                value={data.leave_days}
                                onChange={handleChange}
                            />
                            {errors?.leave_days && (
                                <div className="text-danger small">
                                    {errors.leave_days}
                                </div>
                            )}
                            <label className="form-label me-2">For Every</label>
                            <input
                                type="number"
                                style={{ width: "50px", margin: "0 5px" }}
                                name="for_every_days"
                                value={data.for_every_days || "18"}
                                onChange={handleChange}
                            />
                            <strong>Days</strong>
                        </div>

                        <div className="mb-3 d-flex align-items-center mt-3">
                            <input
                                type="checkbox"
                                name="depends_on_service_length"
                                checked={!!data.depends_on_service_length}
                                onChange={handleChange}
                                className="me-2"
                            />
                            <label className="form-label m-0">
                                Leave Days Depend on Service Length
                            </label>
                            {errors?.depends_on_service_length && (
                                <div className="text-danger small">
                                    {errors.depends_on_service_length}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
