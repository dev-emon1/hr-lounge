import React from "react";

export default function UpdateButton({ processing, onClick, label = "Update" }) {
    return (
        <button
            type="submit"
            className="btn btn-success"
            disabled={processing}
            onClick={onClick}
        >
            {processing ? (
                <>
                    <span
                        className="spinner-border spinner-border-sm mx-1"
                        role="status"
                        aria-hidden="true"
                    ></span>
                    Updating...
                </>
            ) : (
                label
            )}
        </button>
    );
}
