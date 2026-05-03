import React from "react";

export default function SubmitButton({ processing, onClick, label = "Submit" }) {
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
                    Submitting...
                </>
            ) : (
                label
            )}
        </button>
    );
}
