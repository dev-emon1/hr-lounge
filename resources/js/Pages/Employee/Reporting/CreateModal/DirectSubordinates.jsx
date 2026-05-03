import React, { useState } from "react";
import { useEffect } from "react";

export default function DirectSubordinates({
    Items,
    getFullName,
    name,
    tempSelected,
    handleCheckboxChange,
    handleModalSubmit1,
    directIds,
}) {
  useEffect(() => {
          // Initialize DataTable for second modal (example2)
          const $table = $("#example1");
          if ($table.length) {
              const table = $table.DataTable({
                  pageLength: 5,
                  lengthMenu: [
                      [5, 10, 20, -1],
                      [5, 10, 20, "All"],
                  ],
              });
              return () => table.destroy(true); // Cleanup on component unmount
          }
      }, []);
    return (
        <div
            className="modal fade"
            id="exampleModal1"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Select Direct Subordinates
                        </h5>
                    </div>
                    <div className="modal-body">
                        <div className="pt-2">
                            <table
                                className="table table-striped table-hover"
                                id="example1"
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
                                                        type="checkbox"
                                                        // checked={tempSelected.some((item) => item.id === data.id)}
                                                        checked={
                                                            tempSelected.some((item) => item.id === data.id) ||
                                                            (directIds && directIds.includes(data.id.toString()))
                                                          }
                                                        onChange={() =>
                                                            handleCheckboxChange(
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
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleModalSubmit1}
                        >
                            Select
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
