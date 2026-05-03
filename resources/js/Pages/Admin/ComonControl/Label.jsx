import CustomLink from "@/Components/Button/CustomLink";
import Layout from "@/Layouts/Layout";
import { Link } from "@inertiajs/react";
import React from "react";

export default function Common({ children }) {
    const isActive = (...routeNames) => routeNames.some(routeName => route().current(routeName));
    return (
        <Layout>
            <nav className="navbar navbar-expand-lg bg-light">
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
                            <li className={`nav-item ${isActive('label.index') ? 'active-sublink' : ''}`}>
                            <CustomLink href={route("label.index")} />
                            
                                {/* <Link
                                    className="nav-link"
                                    aria-current="page"
                                    href={route("label.index")}
                                >
                                    Label Configaration
                                </Link> */}
                            </li>
                            <li className={`nav-item ${isActive('dynamic.index') ? 'active-sublink' : ''}`}>
                             <CustomLink href={route("dynamic.index")} />
                                {/* <Link
                                    className="nav-link"
                                    href={route("dynamic.index")}
                                >
                                    Theme Option
                                </Link> */}
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
            {children}
        </Layout>
    );
}
