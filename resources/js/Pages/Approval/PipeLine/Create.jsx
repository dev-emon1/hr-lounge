import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { Select } from "@mui/material";
import React from "react";
import { useState } from "react";
import { useMemo } from "react";

export default function Create() {
    const { userGroups } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        group_name: "",
        users: "",
    });
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };
    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("pipelines.store"));
    };

    return (
        <Layout>
            <Head title="Add Pipeline" />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Create Approval Pipeline</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row p-4">
                            {/* Leave Name */}
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Pipeline Name</label>
                                <input
                                    type="text"
                                    name="pipeline_name"
                                    value={data.pipeline_name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.pipeline_name && (
                                    <div className="text-danger small">
                                        {errors.pipeline_name}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Remarks</label>
                                <input
                                    type="text"
                                    name="remarks"
                                    value={data.remarks}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.remarks && (
                                    <div className="text-danger small">
                                        {errors.remarks}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Approver</label>
                                <input
                                    type="text"
                                    name="approver"
                                    value={data.approver}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.approver && (
                                    <div className="text-danger small">
                                        {errors.approver}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    Sequence Order
                                </label>
                                <button
                                    type="button"
                                    className="form-control btn btn-outline-primary"
                                >
                                    Sequence Order
                                </button>
                            </div>
                            <div className="mb-3 col-md-12 mx-auto">
                                <table className="table table-striped table-hover border">
                                    <thead>
                                        <tr className="text-center">
                                            <th>Approver</th>
                                            <th>Sequence Order</th>
                                            <th>Status Title</th>
                                            <th>User Group</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {/* {selectedUsers.length > 0 ? (
                                            selectedUsers.map((data) => (
                                                <tr key={data.id} className="text-center">
                                                    <td>{data.employee_id}</td>
                                                    <td>{data.name}</td>
                                                    <td>
                                                        {data.designation_name}
                                                    </td>
                                                    <td>
                                                        <button
                                                            type="button"
                                                            className="bg-transparent border-0 text-danger"
                                                            onClick={() => handleUserDelete(data.user_id)}
                                                        >
                                                            <i class="fa-solid fa-delete-left h4"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4">
                                                    No Data found.
                                                </td>
                                            </tr>
                                        )} */}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="m-3 text-center">
                            <Link
                                href={route("dayTypes.index")}
                                className="btn btn-danger mx-2"
                            >
                                Back
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={processing}
                            >
                                {processing ? "Submitting..." : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
