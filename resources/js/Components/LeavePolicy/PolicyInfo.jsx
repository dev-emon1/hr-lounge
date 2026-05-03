import React from "react";
import AllPolicies from "./AllPolicies";

export default function PolicyInfo({
    leavePolicy,
    data,
    updateFormData,
    errors,
    setSelectedLeaveTypes, // <- new prop
}) {
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        updateFormData(
            "policy_info",
            name,
            type === "checkbox" ? checked : value
        );
    };
        
        const handleSelectedPolicy = (selectedPolicy) => {
            if (selectedPolicy.length > 0) {
                const selected = selectedPolicy[0];
                // console.log(selected);
                
                updateFormData("policy_info", "name", selected.name);
                
                // Pass selected policy's leave types to parent
                setSelectedLeaveTypes(selected.leave_type || []);
                // console.log(setSelectedLeaveTypes);
        }
    };
    return (
        <>
            {/* Leave Name */}
            <div className="mb-3 d-flex align-items-center">
                <label className="form-label me-2 col-md-4">
                    Leave Policy Name <span class="text-danger">*</span>
                </label>
                <input
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    className="form-control"
                />
                {errors?.name && (
                    <div className="text-danger small">{errors.name}</div>
                )}
                <span
                    className="m-2"
                    data-bs-toggle="modal"
                    data-bs-target="#addpolicy"
                >
                    <i class="fa-solid fa-list-ul"></i>
                </span>
                {/* <AllPolicies
                    leavePolicies={leavePolicy}
                /> */}
                <AllPolicies
                    leavePolicies={leavePolicy}
                    onSelectpolicy={(selected) => {
                        if (selected.length > 0) {
                            updateFormData(
                                "policy_info",
                                "name",
                                selected[0].name
                            ); // Example usage
                        }
                        handleSelectedPolicy(selected);
                    }}
                />
            </div>

            {/* Description */}
            <div className="mb-3 d-flex align-items-center">
                <label className="form-label me-2  col-md-4">
                    {" "}
                    Description
                </label>
                <textarea
                    name="description"
                    value={data.description}
                    onChange={handleChange}
                    className="form-control"
                />
                {errors?.description && (
                    <div className="text-danger small">
                        {errors.description}
                    </div>
                )}
            </div>

            <div className="mb-3 d-flex align-items-center">
                <input
                    className="ms-2"
                    type="checkbox"
                    name="is_active"
                    checked={data.is_active}
                    onChange={handleChange}
                />

                <p className="form-label m-2">Is_active</p>
                {errors?.is_active && (
                    <div className="text-danger small">{errors.is_active}</div>
                )}
            </div>
        </>
    );
}
