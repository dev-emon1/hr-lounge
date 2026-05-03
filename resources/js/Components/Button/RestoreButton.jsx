import React from "react";
import Swal from "sweetalert2";

export default function RestoreButton({ onRestore, tooltip = "Restore" }) {
    const handleRestore = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to restore this item?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, restore it!",
        }).then((result) => {
            if (result.isConfirmed) {
                onRestore(); // Trigger restore logic
                Swal.fire("Restored!", "The item has been restored.", "success");
            }
        });
    };

    return (
        <button
            className="btn btn-info mx-1"
            onClick={handleRestore}
            title={tooltip}
        >
            <i className="fa-solid fa-rotate-left"></i>
        </button>
    );
}
