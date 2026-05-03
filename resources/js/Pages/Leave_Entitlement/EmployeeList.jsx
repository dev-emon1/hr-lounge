import React, { useState, useMemo } from "react";
import { useEffect } from "react";

export default function AllEmployee({
    employees,
    onSelectEmployees,
    company_hierarchies,
}) {
    // console.log(employees);

    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    // Function to get full name
    const getFullName = (firstName, lastName) =>
        `${firstName || ""} ${lastName || ""}`.trim();

    const handleMove = () => {
        const selectedEmployeesData = employees.filter((emp) =>
            selectedEmployees.includes(emp.id)
        );
        onSelectEmployees(selectedEmployeesData);
        const modal = document.getElementById("addEmployee");
        if (modal) {
            modal.classList.remove("show");
            modal.style.display = "none";
            document.body.classList.remove("modal-open");
        }
    };

    const getHierarchyName = (id) => {
        const item = company_hierarchies.find(
            (item) => String(item.id) === String(id)
        );
        return item ? item.hierarchy_name : "N/A";
    };

    // Handle select all checkbox
    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedEmployees([]);
        } else {
            setSelectedEmployees(employees.map((emp) => emp.id));
        }
        setSelectAll(!selectAll);
    };

    // Handle individual checkbox selection
    const handleSelectEmployee = (id) => {
        let updatedSelected = selectedEmployees.includes(id)
            ? selectedEmployees.filter((empId) => empId !== id)
            : [...selectedEmployees, id];

        setSelectedEmployees(updatedSelected);
        setSelectAll(updatedSelected.length === employees.length);
    };

    useEffect(() => {
        const $table = $("#example");
        if ($table.length && employees.length > 0) {
            if (!$.fn.DataTable.isDataTable($table)) {
                $table.DataTable();
            }
        }
        return () => {
            if ($.fn.DataTable && $.fn.DataTable.isDataTable($table)) {
                $table.DataTable().destroy();
            }
        };
    }, [employees]);

    return (
        <div
            className="modal fade"
            id="addEmployee"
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
                                    <th id="ac">
                                        <label className="pe-2">All</label>
                                        <input
                                            type="checkbox"
                                            checked={selectAll}
                                            onChange={handleSelectAll}
                                        />
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.length > 0 ? (
                                    employees.map((data) => (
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
                                            <td className="text-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedEmployees.includes(
                                                        data.id
                                                    )}
                                                    onChange={() =>
                                                        handleSelectEmployee(
                                                            data.id
                                                        )
                                                    }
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
