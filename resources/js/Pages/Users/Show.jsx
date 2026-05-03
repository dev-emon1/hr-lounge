import Layout from "@/Layouts/Layout";
import { usePage } from "@inertiajs/react";
import React from "react";

export default function Show() {
    const { user } = usePage().props;

    return (
        <Layout>
            <div className="bg-light min-vh-100 py-5">
                <div className="container">
                    <div
                        className="card shadow-lg border-0 rounded-4 mx-auto"
                        style={{ maxWidth: "1000px" }}
                    >
                        <div className="row g-0">
                            {/* Left Column: Client Information */}
                            <div className="col-md-6 p-4 border-end">
                                <h2 className="h3 fw-bold mb-4">
                                    Client Information
                                </h2>
                                <ul className="list-unstyled">
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Name:
                                        </strong>
                                        <span>{user.name}</span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Email:
                                        </strong>
                                        <span>{user.email}</span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Business Name:
                                        </strong>
                                        <span>
                                            {user.client?.business_name ??
                                                "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Client Address:
                                        </strong>
                                        <span>
                                            {user.client?.client_address ??
                                                "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Client Mobile:
                                        </strong>
                                        <span>
                                            {user.client?.client_mobile ??
                                                "N/A"}
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* Right Column: Package Information */}
                            <div className="col-md-6 p-4">
                                <h2 className="h3 fw-bold mb-4">
                                    Package Information
                                </h2>
                                <ul className="list-unstyled">
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Package Name:
                                        </strong>
                                        <span>
                                            {user.client?.package
                                                ?.package_name ?? "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Package Price:
                                        </strong>
                                        <span>
                                            {user.client?.package?.package_price
                                                ? `${parseFloat(
                                                      user.client.package
                                                          .package_price
                                                  ).toLocaleString()} BDT`
                                                : "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Package Details:
                                        </strong>
                                        <span>
                                            {user.client?.package
                                                ?.package_details ?? "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Package Duration:
                                        </strong>
                                        <span>
                                            {user.client?.purchase_date &&
                                            user.client?.expire_date
                                                ? (() => {
                                                      const start = new Date(
                                                          user.client.purchase_date
                                                      );
                                                      const end = new Date(
                                                          user.client.expire_date
                                                      );
                                                      const diffMonths =
                                                          (end.getFullYear() -
                                                              start.getFullYear()) *
                                                              12 +
                                                          (end.getMonth() -
                                                              start.getMonth());
                                                      return diffMonths > 0
                                                          ? `${diffMonths} months`
                                                          : "N/A";
                                                  })()
                                                : "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex">
                                        <strong className="me-2 w-50">
                                            Expire Date:
                                        </strong>
                                        <span>
                                            {user.client?.expire_date
                                                ? new Date(
                                                      user.client.expire_date
                                                  ).toLocaleDateString()
                                                : "N/A"}
                                        </span>
                                    </li>
                                    <li className="mb-3 d-flex align-items-center">
                                        <strong className="me-2 w-50">
                                            Package Status:
                                        </strong>
                                        {user.client?.package?.status ? (
                                            <span className="badge bg-success">
                                                Active
                                            </span>
                                        ) : (
                                            <span className="badge bg-danger">
                                                Inactive
                                            </span>
                                        )}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
