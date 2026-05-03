import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        shortName: "",
        fullName: "",
        type: "",
    });

    // console.log(data);
    

     // Handle input changes
     const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("dayTypes.store"));
    };

    return (
        <Layout>
            <Head title="Add Day Type" />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Day Type Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Leave Name */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Short Name</label>
                                <input
                                    type="text"
                                    name="shortName"
                                    value={data.shortName}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.shortName && (
                                    <div className="text-danger small">{errors.shortName}</div>
                                )}
                            </div>

                            {/* Description */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Display Name</label>
                                <textarea
                                    name="fullName"
                                    value={data.fullName}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.fullName && (
                                    <div className="text-danger small">{errors.fullName}</div>
                                )}
                            </div>

                            {/* Repeat When Exporting Checkbox */}
                            <div className="col-md-6 d-flex align-items-center">
                                <input
                                    type="checkbox"
                                    name="status"
                                    checked={data.status}
                                    onChange={handleChange}
                                    className="me-2"
                                />
                                <label className="form-label mt-2">Active</label>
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