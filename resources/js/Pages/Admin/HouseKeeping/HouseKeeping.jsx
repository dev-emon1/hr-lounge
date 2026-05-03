import Layout from "@/Layouts/Layout";
import { Link, usePage } from "@inertiajs/react";
import React from "react";

export default function HouseKeeping({ children }) {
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
                        {/* <i className="fa-solid fa-ellipsis-vertical"></i> */}
                        {/* <i className="fa-solid fa-ellipsis"></i> */}
                    </button>
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNavDropdown"
                    >
                        <ul className="navbar-nav">
                            <li
                                className={`nav-item ${
                                    isActive(
                                        "blood.index",
                                        "blood.edit",
                                        "blood.trash"
                                    )
                                        ? "active-sublink"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="nav-link"
                                    aria-current="page"
                                    href={route("blood.index")}
                                >
                                    Blood Group
                                </Link>
                            </li>
                            <li
                                className={`nav-item ${
                                    isActive(
                                        "gender.index",
                                        "gender.create",
                                        "gender.edit"
                                    )
                                        ? "active-sublink"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="nav-link"
                                    href={route("gender.index")}
                                >
                                    Gender
                                </Link>
                            </li>
                            <li
                                className={`nav-item ${
                                    isActive("marital.index")
                                        ? "active-sublink"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="nav-link"
                                    href={route("marital.index")}
                                >
                                    Marital Status
                                </Link>
                            </li>
                            <li
                                className={`nav-item ${
                                    isActive("religion.index")
                                        ? "active-sublink"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="nav-link"
                                    href={route("religion.index")}
                                >
                                    Religion
                                </Link>
                            </li>
                            {permissions.includes("Salutation-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "salutation.index",
                                            "salutation.create",
                                            "salutation.edit"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("salutation.index")}
                                    >
                                        Salutation
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Relationships-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "relation.index",
                                            "relation.create",
                                            "relation.edit"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("relation.index")}
                                    >
                                        Relation
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Education Board-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "education.index",
                                            "education.create",
                                            "education.edit"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("education.index")}
                                    >
                                        Education Board
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Exam Name-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "exam.index",
                                            "exam.create",
                                            "exam.edit"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("exam.index")}
                                    >
                                        Exam Name
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Non Cash Benefit-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "nonCash.index",
                                            "nonCash.create",
                                            "nonCash.edit"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("nonCash.index")}
                                    >
                                        NonCash Benefit
                                    </Link>
                                </li>
                            )}
                            {permissions.includes("Attachment Type-Read") && (
                                <li
                                    className={`nav-item ${
                                        isActive(
                                            "attachment.index",
                                            "attachment.create",
                                            "attachment.edit"
                                        )
                                            ? "active-sublink"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="nav-link"
                                        href={route("attachment.index")}
                                    >
                                        Attachment
                                    </Link>
                                </li>
                            )}
                            {permissions.includes(
                                        "Employee Type-Read"
                                    ) && (
                                        <li
                                            className={`nav-item ${
                                                isActive(
                                                    "emtype.index",
                                                    "emtype.create",
                                                    "emtype.edit"
                                                )
                                                    ? "active-sublink"
                                                    : ""
                                            }`}
                                        >
                                            <Link
                                                className="nav-link"
                                                href={route("emtype.index")}
                                            >
                                                Employee Type
                                            </Link>
                                        </li>
                                    )}
                                    {permissions.includes(
                                        "Employee Category-Read"
                                    ) && (
                                        <li
                                            className={`nav-item ${
                                                isActive(
                                                    "emcategory.index",
                                                    "emcategory.create",
                                                    "emcategory.edit"
                                                )
                                                    ? "active-sublink"
                                                    : ""
                                            }`}
                                        >
                                            <Link
                                                className="nav-link"
                                                href={route("emcategory.index")}
                                            >
                                                Employee Category
                                            </Link>
                                        </li>
                                    )}

                            {/* <li className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Employee
                                </a>
                                <ul className="dropdown-menu border-light bg-light">
                                    {permissions.includes(
                                        "Employee Type-Read"
                                    ) && (
                                        <li
                                            className={`nav-item ${
                                                isActive(
                                                    "emtype.index",
                                                    "emtype.create",
                                                    "emtype.edit"
                                                )
                                                    ? "active-sublink"
                                                    : ""
                                            }`}
                                        >
                                            <Link
                                                className="nav-link"
                                                href={route("emtype.index")}
                                            >
                                                Employee Type
                                            </Link>
                                        </li>
                                    )}
                                    {permissions.includes(
                                        "Employee Category-Read"
                                    ) && (
                                        <li
                                            className={`nav-item ${
                                                isActive(
                                                    "emcategory.index",
                                                    "emcategory.create",
                                                    "emcategory.edit"
                                                )
                                                    ? "active-sublink"
                                                    : ""
                                            }`}
                                        >
                                            <Link
                                                className="nav-link"
                                                href={route("emcategory.index")}
                                            >
                                                Employee Category
                                            </Link>
                                        </li>
                                    )}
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
