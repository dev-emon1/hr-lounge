import React from "react";
import Swal from "sweetalert2";

export default function DeleteButton({ onConfirm, tooltip = "Delete" }) {
    const handleDelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                onConfirm(); // Trigger the delete logic passed as a prop
                Swal.fire("Deleted!", "The item has been deleted.", "success");
            }
        });
    }; 

    return (
        <button
            onClick={handleDelete}
            className="btn btn-warning"
            title={tooltip}
        >
            <i className="fa-solid fa-trash-can-arrow-up"></i>
        </button>
    );
}
