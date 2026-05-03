import React from "react";

export default function DownloadButton({ employee }) {
    const handleDownload = () => {
        const url = route("employee.download-pdf", { id: employee });
        window.open(url, "_blank");
    };

    return (
        <button
            className="btn btn-info"
            onClick={handleDownload}
        >
            <i className="fa-solid fa-print"></i>
        </button>
    );
}
