import React from "react";

export default function Index({ leavePolicies, onSelectMLPolicy }) {
    // console.log("Maternity Leave Data:", leavePolicies);
    return (
        <>
            <div className="table-responsive">
                <div className="border border-warning bg-light mb-2">
                    <h6 className="h5 m-2">Maternity Leave Policy</h6>
                </div>
                <table
                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                    id="example"
                >
                    <thead>
                        <tr>
                            <th className="text-center">Policy Name</th>
                            <th className="text-center">Description</th>
                            <th className="text-center">No of Days</th>
                            <th className="text-center">Days before EDD</th>
                            <th className="text-center">Days after EDD</th>
                            <th className="text-center">Depend On</th>
                            <th className="text-center">Max Benefit</th>
                            <th className="text-center">
                                Calculation Basis On
                            </th>
                            <th className="text-center">
                                Day Gap Between Transaction
                            </th>
                            <th className="text-center">Calculation from</th>
                            <th className="text-center">Is Active</th>
                            <th className="text-center">Action</th>
                            {/* <th className="text-center">Approval Status</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {leavePolicies && leavePolicies.length > 0 ? (
                            leavePolicies.map((policy, idx) => (
                                <tr key={idx}>
                                    <td className="text-center">
                                        {policy.name}
                                    </td>
                                    <td className="text-center">
                                        {policy.description}
                                    </td>
                                    <td className="text-center">
                                        {policy.noDays}
                                    </td>
                                    <td className="text-center">
                                        {policy.beforeEDD}
                                    </td>
                                    <td className="text-center">
                                        {policy.afterEDD}
                                    </td>
                                    <td className="text-center">
                                        {policy.depend_on}
                                    </td>
                                    <td className="text-center">
                                        {policy.maxBenefit}
                                    </td>
                                    <td className="text-center">
                                        {policy.calculation_basis}
                                    </td>
                                    <td className="text-center">
                                        {policy.dayGap}
                                    </td>
                                    <td className="text-center">
                                        {policy.calculation_from}
                                    </td>
                                    <td className="text-center">
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            checked={true}
                                            disabled
                                        />
                                    </td>
                                    <td className="text-center">
                                        <button
                                            type="button"
                                            className="btn btn-sm"
                                            onClick={() =>
                                                onSelectMLPolicy(policy)
                                            }
                                        >
                                            <i className="fa-solid fa-pen-nib fs-4"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="12">
                                    No Maternity leave policy found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
