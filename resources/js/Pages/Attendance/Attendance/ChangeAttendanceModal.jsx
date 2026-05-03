import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import React, { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import TimePicker from "./TimePicker";

export default function ChangeAttendanceModal({ showModal, onClose }) {
    const modalRef = useRef(null);

    useEffect(() => {
        if (modalRef.current) {
            const modalInstance = new bootstrap.Modal(modalRef.current);
            showModal ? modalInstance.show() : modalInstance.hide();
        }
    }, [showModal]);
    const handleSubmit = () => {};

    return (
        <div
            ref={modalRef}
            className="modal fade"
            id="ChangeAttendance"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered modal-xl" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Are You Sure To Update Attendance?
                        </h5>
                    </div>
                    <div className="modal-body">
                        <table
                            className="table table-bordered table-hover dt-responsive w-100 text-center"
                            id="example"
                        >
                            <thead>
                                <tr>
                                    <th>SL</th>
                                    <th>Employee Name</th>
                                    <th>Employee ID</th>
                                    <th>From Date</th>
                                    <th>
                                        In Time
                                        <span id="changecheck">
                                            <input type="checkbox"/>
                                            <label>Apply All?</label>
                                        </span>
                                    </th>
                                    <th>To Date</th>
                                    <th>
                                        Out Time
                                        <span id="changecheck">
                                            <input type="checkbox"/>
                                            <label>Apply All?</label>
                                        </span>
                                    </th>
                                    <th>
                                        Reason
                                        <span id="changecheck">
                                            <input type="checkbox"/>
                                            <label>Apply All?</label>
                                        </span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td>Employee_name</td>
                                    <td>sd64645645</td>
                                    <td>
                                        <input type="date" className="form-control"/>
                                    </td>
                                    <td>
                                        <TimePicker/>
                                    </td>
                                    <td>
                                        <input type="date" className="form-control"/>
                                    </td>
                                    <td>
                                        <TimePicker/>
                                    </td>
                                    <td>
                                        <textarea name="" className="form-control"></textarea>
                                    </td>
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
