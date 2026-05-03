import React from "react";
import { Link } from "@inertiajs/react";

export default function ShowButton({ href, tooltip = "Show" }) {
    return (
        <Link href={href} className="btn btn-info" title={tooltip}>
            <i className="fa-solid fa-eye"></i>
        </Link>
    );
}
