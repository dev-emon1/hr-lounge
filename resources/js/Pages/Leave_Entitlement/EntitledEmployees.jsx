import React from "react";
import { useEffect } from "react";
export default function EntitledEmployees({
    entitledEmployees,
    company_hierarchies,
}) {
    // Function to get full name
    const getFullName = (firstName, lastName) =>
        `${firstName || ""} ${lastName || ""}`.trim();

    const getHierarchyName = (id) => {
        const item = company_hierarchies.find(
            (item) => String(item.id) === String(id)
        );
        return item ? item.hierarchy_name : "N/A";
    };
    
    // console.log(company_hierarchies);

    useEffect(() => {
        const modal = document.getElementById("entitledEmployee");

        const handleShown = () => {
            const $table = $("#example");

            if ($table.length && entitledEmployees.length > 0) {
                if (!$.fn.DataTable.isDataTable($table)) {
                    $table.DataTable();
                }
            }
        };

        const handleHidden = () => {
            const $table = $("#example");
            if ($table.length && $.fn.DataTable.isDataTable($table)) {
                $table.DataTable().destroy();
            }
        };

        modal?.addEventListener("shown.bs.modal", handleShown);
        modal?.addEventListener("hidden.bs.modal", handleHidden);

        return () => {
            modal?.removeEventListener("shown.bs.modal", handleShown);
            modal?.removeEventListener("hidden.bs.modal", handleHidden);
        };
    }, [entitledEmployees]);

    return (
        <div
            className="modal fade"
            id="entitledEmployee"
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
                        <table
                            className="table table-bordered table-hover dt-responsive w-100 text-center"
                            id="example"
                        >
                            <thead>
                                <tr>
                                    <th>Employee ID</th>
                                    <th>Name</th>
                                    <th>Department</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entitledEmployees.length > 0 ? (
                                    entitledEmployees.map((data) => (
                                        <tr key={data.id}>
                                            <td>{data.employee_id}</td>
                                            <td>
                                                {getFullName(
                                                    data.first_name,
                                                    data.last_name
                                                )}
                                            </td>
                                            <td>
                                                {data.workstation_details
                                                    ? getHierarchyName(
                                                          JSON.parse(
                                                              data.workstation_details
                                                          ).department_id
                                                      )
                                                    : "N/A"}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3">No Data found.</td>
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
                    </div>
                </div>
            </div>
        </div>
    );
}
