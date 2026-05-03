import React from "react";

export default function LeaveTypeIndex({ leavetype, onSelectLeaveType }) {
    // console.log(leavetype);
    // console.log("Rendering type", type.name, "Active:", type.policy_is_active);

    return (
        <div className="table-responsive">
            <table
                className="table table-bordered table-hover dt-responsive w-100 text-center"
                id="example"
            >
                <thead>
                    <tr>
                        <th className="gap-2">
                            <i class="fa-solid fa-pen-nib fs-4 mb-2"></i>
                        </th>
                        <th>Leave Type</th>
                        <th>Description</th>
                        <th>Leave Credit</th>
                        <th>Is-Fixed</th>
                    </tr>
                </thead>
                <tbody>
                    {leavetype && leavetype.length > 0 ? (
                        leavetype.map((type, idx) => (
                            <tr key={idx}>
                                <td>
                                    <button
                                        type="button" // <- This is the fix
                                        className="btn btn-sm"
                                        onClick={() => onSelectLeaveType(type)}
                                    >
                                        <i className="fa-solid fa-pen-nib fs-4"></i>
                                    </button>
                                </td>
                                <td>{type.name}</td>
                                <td>{type.description}</td>
                                <td>{type.leave_credit}</td>
                                <td className="text-center">
                                    <input
                                        type="checkbox"
                                        checked={type.status ?? false}
                                        disabled
                                    />
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">
                                No leave types found for this policy.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
