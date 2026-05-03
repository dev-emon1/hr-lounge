import Layout from "@/Layouts/Layout";
import { Link, usePage } from "@inertiajs/react";
import React from "react";

export default function WorkStr({ children }) {
    const { permissions } = usePage().props;
    const isActive = (...routeNames) =>
        routeNames.some((routeName) => route().current(routeName));
    return (
        <Layout>
            <nav className="navbar navbar-expand-lg bg-light subnav">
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
                        {/* <span className="navbar-toggler-icon" /> */}
                        <i className="fa-solid fa-bars"></i>
                        {/* <i className="fa-solid fa-caret-down"></i> */}
                        {/* <i class="fa-solid fa-ellipsis-vertical"></i> */}
                        {/* <i class="fa-solid fa-ellipsis"></i> */}
                    </button>
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNavDropdown"
                    >
                        <ul className="navbar-nav">
                            {permissions.includes("Salary Grade-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "salarygrade.index",
                                            "salarygrade.create",
                                            "salarygrade.edit",
                                            "salarygrade.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        aria-current="page"
                                        href={route("salarygrade.index")}
                                    >
                                        Salary Grade/Structure
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Corporate Title-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "ctitle.index",
                                            "ctitle.create",
                                            "ctitle.edit",
                                            "ctitle.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("ctitle.index")}
                                    >
                                        Corporate Title
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Designation-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "designation.index",
                                            "designation.create",
                                            "designation.edit",
                                            "designation.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("designation.index")}
                                    >
                                        Designation
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Job Description-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "jobDescription.index",
                                            "jobDescription.create",
                                            "jobDescription.edit",
                                            "jobDescription.trash"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("jobDescription.index")}
                                    >
                                        Job Description
                                    </Link>
                                </li>
                            )}
                            {/* <li className={`nav-item ${isActive('companyHierarchy.index','companyHierarchy.create','companyHierarchy.edit') ? 'active-sublink' : ''}`}>
                                <Link
                                    className="nav-link"
                                    href={route("companyHierarchy.index")}
                                >
                                    Job Description Type
                                </Link>
                            </li> */}
                            {/* <li className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Dropdown link
                                </a>
                                <ul className="dropdown-menu">
                                    <li>
                                        <a className="dropdown-item" href="#">
                                            Action
                                        </a>
                                    </li>
                                    <li>
                                        <a className="dropdown-item" href="#">
                                            Another action
                                        </a>
                                    </li>
                                    <li>
                                        <a className="dropdown-item" href="#">
                                            Something else here
                                        </a>
                                    </li>
                                </ul>
                            </li> */}
                        </ul>
                    </div>
                </div>
            </nav>
            {children}
        </Layout>
    );
}
