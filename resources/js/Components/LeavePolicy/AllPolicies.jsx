import React, { useState, useMemo } from "react";
import { useEffect } from "react";

export default function AllPolicies({ leavePolicies, onSelectpolicy }) {
    // console.log(leavePolicies);

    const [selectedpolicy, setSelectedpolicy] = useState(null); // Single ID

    const handleSelectpolicy = (id) => {
        setSelectedpolicy(id);
    };
    // const [selectAll, setSelectAll] = useState(false);

    // const handleMove = () => {
    //     const selectedpolicyData = leavePolicies.filter((policy) =>
    //         selectedpolicy(policy.id)
    //     );
    //     onSelectpolicy(selectedpolicyData);
    //     const modal = document.getElementById("addpolicy");
    //     if (modal) {
    //         modal.classList.remove("show");
    //         modal.style.display = "none";
    //         document.body.classList.remove("modal-open");
    //     }
    // };

    const handleMove = () => {
        const selectedpolicyData = leavePolicies.find(policy => policy.id === selectedpolicy);
        if (selectedpolicyData) {
            onSelectpolicy([selectedpolicyData]);
        }
    
        const modal = document.getElementById("addpolicy");
        if (modal) {
            modal.classList.remove("show");
            modal.style.display = "none";
            document.body.classList.remove("modal-open");
        }
    };

    // Handle individual checkbox selection
    // const handleSelectpolicy = (id) => {
    //     let updatedSelected = selectedpolicy.includes(id)
    //         ? selectedpolicy.filter((policyId) => policyId !== id)
    //         : [...selectedpolicy, id];

    //     setSelectedpolicy(updatedSelected);
    // };

    useEffect(() => {
        const $table = $("#example");
        if ($table.length && leavePolicies.length > 0) {
            if (!$.fn.DataTable.isDataTable($table)) {
                $table.DataTable();
            }
        }
        return () => {
            if ($.fn.DataTable && $.fn.DataTable.isDataTable($table)) {
                $table.DataTable().destroy();
            }
        };
    }, [leavePolicies]);

    return (
        <div
            className="modal fade"
            id="addpolicy"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Select Policy Name
                        </h5>
                    </div>
                    <div className="modal-body">
                        <table
                            className="table table-bordered table-hover dt-responsive w-100 text-center"
                            id="example"
                        >
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Name</th>
                                    <th>Description</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {leavePolicies.length > 0 ? (
                                    leavePolicies.map((data) => (
                                        <tr key={data.id}>
                                            <td>{data.id}</td>
                                            <td>{data.name}</td>
                                            <td>{data.description}</td>

                                            <td className="text-center">
                                                <input
                                                    type="radio"
                                                    checked={
                                                        selectedpolicy ===
                                                        data.id
                                                    }
                                                    onChange={() =>
                                                        handleSelectpolicy(
                                                            data.id
                                                        )
                                                    }
                                                    className="form-check-input"
                                                />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8">No Data found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-danger"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                        <button
                            type="button"
                            className="btn btn-success"
                            onClick={handleMove}
                            data-bs-dismiss="modal"
                        >
                            ADD
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
