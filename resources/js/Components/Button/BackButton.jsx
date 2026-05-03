import React from "react";
import CustomLink from "./CustomLink";
import { Link } from "@inertiajs/react";

// export default function BackButton({ href }) {
//     return <CustomLink href={href} label="Back" type="danger" />;
// }

export default function BackButton({ href, tooltip = "Back" }) {
    return (
        <Link href={href} className="btn btn-danger" title={tooltip}>
            Back
        </Link>
    );
}
