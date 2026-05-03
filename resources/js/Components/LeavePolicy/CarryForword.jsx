import React from "react";

export default function CarryForward({ data, updateFormData, errors }) {
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        updateFormData(
            "carry_forword", // Correct section name
            name,
            type === "checkbox" ? checked : value
        );
        // console.log(data.carry_forward);  // This should now log correctly
    };

    return (
        <>
                {/* Carry Forward Based on Service Length */}
                <div className="mb-3 d-flex align-items-center">
                    <input
                        type="checkbox"
                        name="carry_forward_service_length"
                        checked={data.carry_forward_service_length}
                        onChange={handleChange}
                        className="me-2"
                    />
                    <label className="form-label m-0">
                        Carry Forward Depends on Service Length
                    </label>
                    {errors?.carry_forward_service_length && (
                        <div className="text-danger small">
                            {errors.carry_forward_service_length}
                        </div>
                    )}
                </div>

                {/* Carry Forward Toggle */}
                <div className="mb-3 d-flex align-items-center">
                    <input
                        type="checkbox"
                        name="carry_forward"
                        checked={data.carry_forward}
                        onChange={handleChange}
                        className="me-2"
                    />
                    <label className="form-label m-0">Allow Carry Forward</label>
                    {errors?.carry_forward && (
                        <div className="text-danger small">
                            {errors.carry_forward}
                        </div>
                    )}
                </div>

                {/* Carry Forward Limit Days */}
                <div className="mb-3 d-flex align-items-center">
                    <label className="form-label me-2">Carry Forward Limit Days:</label>
                    <input
                        type="number"
                        name="carry_forward_limit"
                        value={data.carry_forward_limit}
                        onChange={handleChange}
                        className="form-control"
                        disabled={!data.carry_forward} // Disabled if carry forward is not allowed
                    />
                    {errors?.carry_forward_limit && (
                        <div className="text-danger small">
                            {errors.carry_forward_limit}
                        </div>
                    )}
                </div>

                {/* Max Carry Forward Limit Days */}
                <div className="mb-3 d-flex align-items-center">
                    <label className="form-label me-2">Max Carry Forward Limit Days:</label>
                    <input
                        type="number"
                        name="max_carry_forward_limit"
                        value={data.max_carry_forward_limit}
                        onChange={handleChange}
                        className="form-control"
                        disabled={!data.carry_forward} // Disabled if carry forward is not allowed
                    />
                    {errors?.max_carry_forward_limit && (
                        <div className="text-danger small">
                            {errors.max_carry_forward_limit}
                        </div>
                    )}
                </div>
        </>
    );
}
