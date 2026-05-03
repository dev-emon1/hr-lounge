import React from "react";

export default function Avail({ data, updateFormData, errors }) {
    // const handleChange = (e) => {
    //     const { name, type, value, checked } = e.target;
    //     updateFormData("avail", name, type === "checkbox" ? checked : value);
    // };

    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        let finalValue = value;
        if (type === "checkbox") {
            finalValue = checked;
        } else if (type === "number") {
            finalValue = value === "" ? "" : parseInt(value, 10);
        }
        updateFormData("avail", name, finalValue);
    };
    

    return (
        <>
            {/* Leave Avail Policy Section */}
                
                {/* Consecutive Limit Depends on Service Length */}
                <div className="mb-3 d-flex align-items-center">
                    <input
                        type="checkbox"
                        name="consecutive_limit_on_service_length"
                        checked={data.consecutive_limit_on_service_length}
                        onChange={handleChange}
                        className="me-2"
                    />
                    <label className="form-label m-0">
                        Consecutive Limit Depends on Service Length
                    </label>
                    {errors?.consecutive_limit_on_service_length && (
                        <div className="text-danger small">{errors.consecutive_limit_on_service_length}</div>
                    )}
                </div>

                {/* Consecutive Limit */}
                <div className="d-flex">
                    <div className="mb-3 d-flex align-items-center col-md-6">
                        <input
                            type="checkbox"
                            name="consecutive_limit"
                            checked={data.consecutive_limit}
                            onChange={handleChange}
                            className="me-2"
                        />
                        <label className="form-label m-0">Consecutive Limit</label>
                        {errors?.consecutive_limit && (
                            <div className="text-danger small">{errors.consecutive_limit}</div>
                        )}
                    </div>

                    <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2">Limit Leave Days:</label>
                        <input
                            type="number"
                            name="limit_leave_days"
                            value={data.limit_leave_days}
                            onChange={handleChange}
                            className="form-control"
                            disabled={!data.consecutive_limit} 
                        />
                        {errors?.limit_leave_days && (
                            <div className="text-danger small">{errors.limit_leave_days}</div>
                        )}
                    </div>
                </div>

                {/* Days Gap Between Consecutive Leaves */}
                <div className="d-flex">
                    <div className="mb-3 d-flex align-items-center">
                        <input
                            type="checkbox"
                            name="days_gap_between"
                            checked={data.days_gap_between}
                            onChange={handleChange}
                            className="me-2"
                        />
                        <label className="form-label m-0">Days Gap in Between Consecutive</label>
                        {errors?.days_gap_between && (
                            <div className="text-danger small">{errors.days_gap_between}</div>
                        )}
                    </div>

                    <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2">Limit Days:</label>
                        <input
                            type="number"
                            name="days_gap_limit"
                            value={data.days_gap_limit}
                            onChange={handleChange}
                            className="form-control"
                            disabled={!data.days_gap_between} 
                        />
                        {errors?.days_gap_limit && (
                            <div className="text-danger small">{errors.days_gap_limit}</div>
                        )}
                    </div>
                </div>

                {/* Other Leave Avail Options */}
                {[
                    { name: "allow_without_approval", label: "Allow Leave Without Previous Leave Approval" },
                    { name: "allow_advance_leave", label: "Allow Advance Leave If Leave Balance is Zero" },
                    { name: "include_weekend", label: "Include Weekend" },
                    { name: "include_holiday", label: "Include Holiday" },
                    { name: "allow_preceding_weekend", label: "Allow Preceding Weekend" },
                    { name: "allow_preceding_holiday", label: "Allow Preceding Holiday" },
                    { name: "allow_succeeding_weekend", label: "Allow Succeeding Weekend" },
                    { name: "allow_succeeding_holiday", label: "Allow Succeeding Holiday" }
                ].map((item) => (
                    <div key={item.name} className="mb-3 d-flex align-items-center">
                        <input
                            type="checkbox"
                            name={item.name}
                            checked={data[item.name]}
                            onChange={handleChange}
                            className="me-2"
                        />
                        <label className="form-label m-0">{item.label}</label>
                        {errors?.[item.name] && (
                            <div className="text-danger small">{errors[item.name]}</div>
                        )}
                    </div>
                ))}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2">Every</label>
                        <input
                            type="number"
                            name="hours_aodl"
                            value={data.hours_aodl}
                            onChange={handleChange}
                            className="form-control me-2"
                        />
                        <label>Hours of hourly leave will be adjusted as one day leave Every</label>
                        {errors?.hours_aodl && (
                            <div className="text-danger small">{errors.hours_aodl}</div>
                        )}
                    </div>
                {/*Every  Hours of hourly leave will be adjusted as one day leave Every */}
        </>
    );
}
