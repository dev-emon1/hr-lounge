import React from "react";

export default function LeaveType({ data, updateFormData, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData("leave_type", name, value);
    };

    return (
        <div>
                {/* Leave Name */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Leave Type  <span class="text-danger">*</span></label>
                    <input
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    />
                    {errors?.name && <div className="text-danger small">{errors.name}</div>}
                </div>

                {/* Description */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Leave Description</label>
                    <textarea
                        name="description"
                        value={data.description}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    />
                    {errors?.description && <div className="text-danger small">{errors.description}</div>}
                </div>

                {/* Leave Credit */}
                <div className="mb-3 d-flex align-items-center">
                <label className="form-label me-2 col-md-4">Leave Credit <span class="text-danger">*</span></label>
                    <select
                        name="leave_credit"
                        value={data.leave_credit}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    >
                        <option value="">Select Credit Type</option>
                        <option value="BOY">BOY</option>
                        <option value="EOY">EOY</option>
                        
                    </select>
                    {errors?.leave_credit && <div className="text-danger small">{errors.leave_credit}</div>}
                </div>

                {/* Calendar Type */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Calendar Type <span class="text-danger">*</span></label>
                    <select
                        name="calendar_type"
                        value={data.calendar_type}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    >
                        <option selected>Select Calendar Type</option>
                        <option value="CC">CC</option>
                        <option value="EC">EC</option>
                    </select>
                    {errors?.calendar_type && <div className="text-danger small">{errors.calendar_type}</div>}
                </div>

                {/* Leave Duration */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Leave Duration</label>
                    <div className="row">
                        <div className="col-md-6">
                            <input
                                type="number"
                                name="duration"
                                placeholder="Duration"
                                value={data.duration}
                                onChange={handleChange}
                                // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                                className="form-control"
                            />
                            {errors?.duration && <div className="text-danger small">{errors.duration}</div>}
                        </div>
                        <div className="col-md-6">
                            <select
                                name="duration_unit"
                                value={data.duration_unit}
                                onChange={handleChange}
                                // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                                className="form-control"
                            >
                                <option selected>Select Unit</option>
                                <option value="Days">Days</option>
                                <option value="Weeks">Weeks</option>
                                <option value="Months">Months</option>
                            </select>
                            {errors?.duration_unit && <div className="text-danger small">{errors.duration_unit}</div>}
                        </div>
                    </div>
                </div>

                {/* Calculation After */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Calculation After</label>
                    <input
                        type="number"
                        name="calculation_after"
                        placeholder="0"
                        value={data.calculation_after}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    />
                    {errors?.calculation_after && <div className="text-danger small">{errors.calculation_after}</div>}
                </div>

                {/* Calculation Basis */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Calculation Basis <span class="text-danger">*</span></label>
                    <select
                        name="calculation_basis"
                        value={data.calculation_basis}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    >
                        <option selected>Select calculation Basis</option>
                        <option value="DOJ">Date of Joining (DOJ)</option>
                        <option value="DOC">Date of Confirmation (DOC)</option>
                    </select>
                    {errors?.calculation_basis && <div className="text-danger small">{errors.calculation_basis}</div>}
                </div>

                {/* Leave For */}
                <div className="mb-3 d-flex align-items-center">
                        <label className="form-label me-2 col-md-4">Leave For <span class="text-danger">*</span></label>
                    <select
                        name="leave_for"
                        value={data.leave_for}
                        onChange={handleChange}
                        // onChange={(e) => updateFormData("leave_type", "name", e.target.value)}
                        className="form-control"
                    >
                        <option selected>Select Leave For</option>
                        <option value="all">All</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    {errors?.leave_for && <div className="text-danger small">{errors.leave_for}</div>}
                </div>
        </div>
    );
}
