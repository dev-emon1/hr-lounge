import Layout from "@/Layouts/Layout";
import { Link } from "@inertiajs/react";
import React from "react";

export default function GeoCode({ children }) {
    const isActive = (...routeNames) => routeNames.some(routeName => route().current(routeName));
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
                        <i className="fa-solid fa-bars"></i>
                    </button>
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNavDropdown"
                    >
                        <ul className="navbar-nav">
                            <li className={`nav-item ${isActive('country') ? 'active-sublink' : ''}`}>
                                <Link
                                    className="nav-link"
                                    aria-current="page"
                                    href={route("country")}
                                >
                                    Country
                                </Link>
                            </li>
                            <li className={`nav-item ${isActive('state') ? 'active-sublink' : ''}`}>
                                <Link
                                    className="nav-link"
                                    aria-current="page"
                                    href={route("state")}
                                >
                                    State
                                </Link>
                            </li>
                            {/* <li className={`nav-item ${isActive('city') ? 'active-sublink' : ''}`}>
                                <Link
                                    className="nav-link"
                                    aria-current="page"
                                    href={route("city")}
                                >
                                    City
                                </Link>
                            </li> */}

                        </ul>
                    </div>
                </div>
            </nav>
            {children}
        </Layout>
    );
}
