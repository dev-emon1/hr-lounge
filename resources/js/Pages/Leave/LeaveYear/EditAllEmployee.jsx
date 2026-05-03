import React, { useState, useEffect } from "react";

export default function AllEmployee({
    employees,
    onSelectEmployees,
    company_hierarchies,
    selectedEmployees,
}) {
    const [selectAll, setSelectAll] = useState(false);
    const [localSelectedEmployees, setLocalSelectedEmployees] = useState(
        selectedEmployees || []
    );

    // Function to get full name
    const getFullName = (firstName, lastName) =>
        `${firstName || ""} ${lastName || ""}`.trim();

    const handleMove = () => {
        onSelectEmployees(localSelectedEmployees);
        // console.log(localSelectedEmployees);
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
            setLocalSelectedEmployees([]);
        } else {
            setLocalSelectedEmployees(employees.map((emp) => emp.id));
        }
        setSelectAll(!selectAll);
    };

    // Handle individual checkbox selection
    const handleSelectEmployee = (id) => {
        let updatedSelected = localSelectedEmployees.includes(id)
            ? localSelectedEmployees.filter((empId) => empId !== id)
            : [...localSelectedEmployees, id];

        // console.log(updatedSelected);
        setLocalSelectedEmployees(updatedSelected);

        setSelectAll(updatedSelected.length === employees.length);
    };

    useEffect(() => {
        setLocalSelectedEmployees(selectedEmployees || []);
    }, [selectedEmployees]);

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
                                    <th>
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
                                                    checked={localSelectedEmployees.includes(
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
