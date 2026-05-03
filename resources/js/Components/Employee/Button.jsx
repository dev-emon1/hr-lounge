import React, { useState } from "react";

export default function Button() {
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    return (
        <div id="employee">
            {isEditing && (
                <>
                    <button
                        type="button"
                        className="btn btn-warning btn-sm"
                        style={{
                            display: isEditing ? "inline-block" : "none",
                        }}
                        onClick={toggleEditMode}
                    >
                        <i class="fa-solid fa-rotate-left"></i>
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary btn-sm me-2"
                        style={{
                            display: isEditing ? "inline-block" : "none",
                        }}
                    >
                        <i className="fa-regular fa-circle-check"></i>
                    </button>
                </>
            )}{" "}
            {!isEditing && (
                <button
                    type="button"
                    className="btn btn-info btn-sm me-2"
                    onClick={toggleEditMode}
                >
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
            )}
        </div>
    );
}
