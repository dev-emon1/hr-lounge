import React, { useState } from "react";

export default function SetEmployee({
    Items,
    getFullName,
    name,
    selectedEmployeeId,
    handleEmployeeSelect,
}) {
  // console.log("SetEmployee component rendered with Items:", Items);
  
    return (
        <div
            className="modal fade"
            id="exampleModal"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Select Employee
                        </h5>
                    </div>
                    <div className="modal-body">
                        <div className="pt-2">
                            <table
                                className="table table-striped table-hover"
                                id="example"
                            >
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Designation</th>
                                        <th>Select</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Items.length > 0 ? (
                                        Items.map((data) => (
                                            <tr key={data.id}>
                                                <td>{data.employee_id}</td>
                                                <td>
                                                    {getFullName(
                                                        data.first_name,
                                                        data.last_name
                                                    ) || name(data.user_id)}
                                                </td>
                                                <td>{data.designation_name}</td>
                                                <td className="text-center">
                                                    <input
                                                        type="radio"
                                                        name="employeeSelection"
                                                        value={data.employee_id}
                                                        checked={
                                                            selectedEmployeeId ===
                                                            data.id
                                                        }
                                                        onChange={() =>
                                                            handleEmployeeSelect(
                                                                data
                                                            )
                                                        }
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4">No Data found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                        {/* <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleEmployeeSelect(selectedEmployeeId)}
            >
              Select
            </button> */}
                    </div>
                </div>
            </div>
        </div>
    );
}
