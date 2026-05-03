import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import React, { useState } from "react";

export default function ParameterModal() {

    const handleSubmit = () => {};
    
    return (
        <div
            className="modal fade"
            id="ShiftParameters"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                        Shift Parameters
                        </h5>
                    </div>
                    <div className="modal-body">
                        <table className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example">
                            <thead>
                                <tr>
                                    <th>Parameter Name</th>
                                    <th>Parameter Type</th>
                                    <th>Parameter Value</th>
                                    <th id="ac">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Parameter Name</td>
                                    <td>Parameter Type</td>
                                    <td>Parameter Value</td>
                                    <th id="btnindex">
                                      <EditButton/>
                                      <DeleteButton/>  
                                    </th>
                                </tr>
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
                            data-bs-dismiss="modal"
                            // disabled={isSubmitDisabled} // Disable the submit button until all selections are made
                            onClick={handleSubmit} // Call handleSubmit to pass the full hierarchy with names
                        >
                            Select
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
