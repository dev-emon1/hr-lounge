import React from "react";
import { Link } from "@inertiajs/react";

export default function ListButton({ href, tooltip = "Read" }) {
    return (
        <Link href={href} className="btn btn-secondary" title={tooltip}>
            <i className="fa-solid fa-list-ol"></i>
        </Link>
    );
}
