import React from "react";
import { Link } from "@inertiajs/react";

export default function EditButton({ href, tooltip = "Edit" }) {
    return (
        <Link href={href} className="btn btn-info" title={tooltip}>
            <i className="fa-solid fa-pen-to-square"></i>
        </Link>
    );
}
