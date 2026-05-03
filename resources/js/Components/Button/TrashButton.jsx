import React from "react";
import { Link } from "@inertiajs/react";

export default function TrashButton({ href, tooltip = "Recycle" }) {
    return (
        <Link href={href} className="btn btn-secondary" title={tooltip}>
             <i className="fa-solid fa-recycle"></i>
        </Link>
    );
}