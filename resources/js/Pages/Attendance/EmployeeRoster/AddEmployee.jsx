import React, { useState, useMemo } from "react";
import { useEffect } from "react";

export default function AddEmployee({ employees, onSelectEmployees, shiftId }) {
    // console.log(shiftId);
    // employees = Array.isArray(employees) ? employees : [];
    // console.log("Employees in AddEmployee:", employees);
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    // Function to get full name
    const getFullName = useMemo(
        () => (firstName, lastName) => {
            return `${firstName || ""} ${lastName || ""}`.trim();
        },
        []
    );
    const handleMove = () => {
        // if (!shiftId) {
        //     alert("Please select a shift before adding employees.");
        //     return;
        // }
        const selectedEmployeesData = employees.filter((emp) =>
            selectedEmployees.includes(emp?.id)
        );
        // console.log("Selected Employees Data: ", selectedEmployeesData);
        onSelectEmployees(selectedEmployeesData);
    };

    const handleSelectEmployee = (id) => {
        setSelectedEmployees((prevSelected) => {
            let updatedSelected;

            if (prevSelected.includes(id)) {
                updatedSelected = prevSelected.filter((empId) => empId !== id);
            } else {
                updatedSelected = [...prevSelected, id];
            }

            // Update the 'selectAll' checkbox state based on selection
            setSelectAll(updatedSelected.length === employees.length);

            return updatedSelected;
        });
    };

    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedEmployees([]);
            // console.log("Unselecting all employees", selectedEmployees);
        } else {
            const allIds = employees.map((emp) => emp.id);
            setSelectedEmployees(allIds);
            // console.log("Selecting all employees", allIds);
        }
        setSelectAll(!selectAll);
    };

    useEffect(() => {
        const $table = $("#example");
        if ($table.length && employees.length > 0) {
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, []);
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
                                    employees.map((data) =>
                                        data && data.id !== undefined ? (
                                            <tr key={data.id}>
                                                <td>{data.employee_id}</td>
                                                <td>
                                                    {getFullName(
                                                        data.first_name,
                                                        data.last_name
                                                    )}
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
                                        ) : null
                                    )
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
                            // disabled={!shiftId}
                        >
                            ADD
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
