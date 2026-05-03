import React from "react";
import { Link } from "@inertiajs/react";

export default function AddButton({ href, tooltip = "Create" }) {
    return (
        <Link href={href} className="btn btn-primary" title={tooltip}>
            <i className="fa-solid fa-square-plus"></i>
        </Link>
    );
}