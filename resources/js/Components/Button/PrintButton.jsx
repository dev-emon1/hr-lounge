import React from "react";


export default function PrintButton({ employeeId }) {
  // console.log(employeeId);
  
    const handlePrint = () => {
        // Open a new tab for the print page
        window.open(route("employee.print", { id: employeeId }), "_blank");
    };

    return (
        <button
            className="btn btn-secondary mx-2"
            onClick={handlePrint}
        >
            <i className="fa-solid fa-print"></i> Print
        </button>
    );
}
