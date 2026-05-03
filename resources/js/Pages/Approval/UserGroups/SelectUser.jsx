import React from "react";
import { useState } from "react";
import { useEffect } from "react";

export default function SelectUser({ Items, onClose,onSelect,selectedUsers = []  }) {
    const [selectedIds, setSelectedIds] = useState([]);
// console.log(selectedUsers);

    useEffect(() => {
        const defaultIds = selectedUsers.map((user) => user.employee_id);
        setSelectedIds(defaultIds);
    }, [selectedUsers]);
    
    // console.log("SelectUser component rendered with Items:", Items);
    useEffect(() => {
        const $table = $("#example");

        if ($table.length && Items.length > 0) {
            let table;

            try {
                table = $table.DataTable();
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }

            return () => {
                if (table && $.fn.dataTable.isDataTable($table)) {
                    table.destroy(true); // safely destroy if initialized
                }
            };
        }
    }, [Items]);
     const handleCheckboxChange = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const handleSelectClick = () => {
        const selectedItems = Items.filter((item) =>
            selectedIds.includes(item.employee_id)
        );
        onSelect(selectedItems);
        onClose();
    };
    return (
        <div
            className="modal d-block"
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
                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                        ></button>
                    </div>
                    <div className="modal-body">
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
                                            <td>{data.name}</td>
                                            <td>{data.designation_name}</td>
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    name="employeeSelection"
                                                    value={data.employee_id}
                                                    checked={selectedIds.includes(data.employee_id)}
                                                    onChange={() => handleCheckboxChange(data.employee_id)}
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
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={onClose}
                        >
                            Close
                        </button>
                        <button
                            type="button"
                            className="btn btn-success"
                            onClick={handleSelectClick}
                        >
                            Select
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
