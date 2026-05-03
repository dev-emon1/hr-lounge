import React from "react";
import SubmitButton from "@/Components/Button/SubmitButton";

export default function ShiftFilterForm({ data, setData, dateRange, handleDateChange, handleSubmit, processing, ShiftGroups }) {
    return (
        <form onSubmit={handleSubmit} className="row m-auto">
            <div className="mb-3 col-md-3">
                <label className="form-label">Roster Group:</label>
                <select
                    name="shiftGroup_id"
                    className="form-control"
                    value={data.shiftGroup_id}
                    onChange={(e) => setData("shiftGroup_id", e.target.value)}
                >
                    <option value="">Select Shift Group</option>
                    {ShiftGroups.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="mb-3 col-md-3">
                <label className="form-label">From:</label>
                <input
                    type="date"
                    name="from"
                    className="form-control"
                    value={dateRange.from}
                    onChange={(e) => handleDateChange("from", e.target.value)}
                />
            </div>
            <div className="mb-3 col-md-3">
                <label className="form-label">To:</label>
                <input
                    type="date"
                    name="to"
                    className="form-control"
                    value={dateRange.to}
                    onChange={(e) => handleDateChange("to", e.target.value)}
                />
            </div>
            <div className="col-md-1 align-self-center text-center">
                <SubmitButton processing={processing}>Filter</SubmitButton>
            </div>
        </form>
    );
}
