// EmployeeDetails.js
import React from "react";
import { useEffect } from "react";

const EmployeeDetails = ({ selectedEmployee,handleChange,name,getFullName }) => {
    useEffect(() => {
        // Initialize DataTable for example modal
        const $table = $("#example");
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
    // console.log("EmployeeDetails component rendered with selectedEmployee:", selectedEmployee);
    
    return (
        <div className="d-flex">
            <table className="d-flex table border dt-responsive w-100 text-center justify-content-around fs-6">
                <tr className="pe-2 me">
                    <td className="pe-4 fw-bold">Employee No :</td>
                    <td className="pe-2">
                        <input
                            type="text"
                            // value={selectedEmployee? selectedEmployee.employee_id: ''}
                            value={selectedEmployee ? selectedEmployee.employee_id : ''}
                            disabled
                            className="border-0 bg-transparent"
                        />
                        <input
                            type="hidden"
                            name="employee_id"
                            value={selectedEmployee ? selectedEmployee.id : ""}
                            onChange={handleChange}
                        />
                    </td>
                </tr>
                <tr className="pe-2">
                    <td className="pe-4 fw-bold">Employee Name :</td>
                    <td className="pe-2">
                        <input
                            type="text"
                            value={selectedEmployee ? name(selectedEmployee.user_id) :''}
                            disabled
                            className="border-0 bg-transparent"
                        />
                    </td>
                </tr>
                {/* {!employeeDetails && ( */}
                <tr className="p-2">
                    <td className="pe-2">
                        <button
                            className="p-0 border-0"
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal"
                            type="button"
                        >
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </button>
                    </td>
                </tr>
            </table>
        </div>
    );
};

export default EmployeeDetails;
