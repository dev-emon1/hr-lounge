import Layout from "@/Layouts/Layout";
import { Link, usePage } from "@inertiajs/react";
import React from "react";

export default function CompanyProfile({ children }) {
    const { permissions } = usePage().props;
    const isActive = (...routeNames) =>
        routeNames.some((routeName) => route().current(routeName));
    // console.log(permissions);

    return (
        <Layout>
            <nav className="navbar navbar-expand-lg bg-light subnav mb-2">
                <div className="container-fluid">
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNavDropdown"
                        aria-controls="navbarNavDropdown"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <i className="fa-solid fa-bars"></i>
                    </button>
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNavDropdown"
                    >
                        <ul className="navbar-nav">
                            {permissions.includes(
                                "Company Definition-Read"
                            ) && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "companydef.index",
                                            "companydef.edit",
                                            "companydef.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        aria-current="page"
                                        href={route("companydef.index")}
                                    >
                                        Company Definition
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Company Hierarchy-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "companyHierarchy.index",
                                            "companyHierarchy.create",
                                            "companyHierarchy.edit",
                                            "companyHierarchy.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("companyHierarchy.index")}
                                    >
                                        Company Hierarchy
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Location-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "location.index",
                                            "location.create",
                                            "location.edit",
                                            "location.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("location.index")}
                                    >
                                        Location
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Sub Location-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "subLocation.index",
                                            "subLocation.create",
                                            "subLocation.edit",
                                            "subLocation.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("subLocation.index")}
                                    >
                                        Sub Location
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Cost Center-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "cost.index",
                                            "cost.create",
                                            "cost.edit",
                                            "cost.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("cost.index")}
                                    >
                                        Cost Center
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
            {children}
        </Layout>
    );
}
