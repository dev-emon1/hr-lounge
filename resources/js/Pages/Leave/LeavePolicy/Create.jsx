import Layout from "@/Layouts/Layout";
import { Head, Link, useForm } from "@inertiajs/react";
import React from "react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        is_active: false,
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
        post(route("leavePolicy.store"));
    };

    return (
        <Layout>
            <Head title="Add Leave Policy" />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Leave Policy Information</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Leave Name */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Leave Policy</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.name && (
                                    <div className="text-danger small">
                                        {errors.name}
                                    </div>
                                )}
                            </div>

                            {/* Description */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">
                                Policy Description
                                </label>
                                <textarea
                                    name="description"
                                    value={data.description}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.description && (
                                    <div className="text-danger small">
                                        {errors.description}
                                    </div>
                                )}
                            </div>

                            <div className="col-md-12 d-flex">
                                <input
                                className="ms-2"
                                    type="checkbox"
                                    name="is_active"
                                    checked={data.is_active}
                                    onChange={(e) =>
                                        setData("is_active", e.target.checked)
                                    }
                                />
                                <p className="form-label m-2">Is_active</p>
                                {errors.is_active && (
                                    <div className="text-danger">
                                        {errors.is_active}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="m-3 text-center">
                            {/* <Link
                                href={route("leavePolicy.index")}
                                className="btn btn-danger mx-2"
                            >
                                Back
                            </Link> */}
                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={processing}
                            >
                                {processing ? "Adding..." : "Add"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
