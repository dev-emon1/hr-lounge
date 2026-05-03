import React from "react";
import Swal from "sweetalert2";

export default function PermanentDeleteButton({ onDelete, tooltip = "Delete Permanently" }) {
    const handleDelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it permanently!",
        }).then((result) => {
            if (result.isConfirmed) {
                onDelete(); // Trigger delete logic
                Swal.fire("Deleted!", "The item has been permanently deleted.", "success");
            }
        });
    };

    return (
        <button
            className="btn btn-warning"
            onClick={handleDelete}
            title={tooltip}
        >
            <i className="fa-solid fa-trash"></i>
        </button>
    );
}
