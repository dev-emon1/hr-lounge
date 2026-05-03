import React from "react";
import { Link } from "@inertiajs/react";

export default function CustomLink({ href, label, type = "default", onClick }) {
    const baseClass = "btn"; // Common styles
    const typeStyles = {
        default: "btn-primary",
        danger: "btn-danger",
        success: "btn-success",
    };

    return (
        <Link
            href={href}
            className={`${baseClass} ${typeStyles[type]}`}
            onClick={onClick}
        >
            {label}
        </Link>
    );
}
