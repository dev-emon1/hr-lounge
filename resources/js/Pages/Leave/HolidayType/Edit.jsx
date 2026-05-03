import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit() {
    const { holidaytype = {} } = usePage().props; // Provide fallback to prevent errors

    const { data, setData, put, processing, errors } = useForm({
        name: holidaytype.name || "",
        description: holidaytype.description || "",
        type: holidaytype.type || "",
        leave_amount: holidaytype.leave_amount || "",
        display_color: holidaytype.display_color || "",
        exclude_in_leave: holidaytype.exclude_in_leave || false,
        repeat_when_export: holidaytype.repeat_when_export || false,
    });

    console.log(data);

    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("holidayType.update", holidaytype.id)); // Ensure put() is extracted from useForm
    };

    return (
        <Layout>
            <Head title="Edit Holiday Type" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Holiday Type Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Leave Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>

                            <div className="mb-3 col-md-12">
                                <label className="form-label">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={data.description}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>

                            <div className="mb-3 col-md-12">
                                <label className="form-label">Day Type</label>
                                <select
                                    name="type"
                                    className="form-control"
                                    value={data.type}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Type</option>
                                    <option value="Working Day">
                                        Working Day
                                    </option>
                                    <option value="Full Day Holiday">
                                        Full Day Holiday
                                    </option>
                                    <option value="Half Day Holiday">
                                        Half Day Holiday
                                    </option>
                                    <option value="Special Holiday">
                                        Special Holiday
                                    </option>
                                </select>
                            </div>

                            <div className="mb-3 col-md-6" hidden>
                                
                                <label
                                    htmlFor="leave_amount"
                                    className="form-label"
                                >
                                    Leave Amount
                                </label>
                                <input
                                    type="number"
                                    name="leave_amount"
                                    value={data.leave_amount}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>

                            <div className="mb-3 col-md-12">
                                <label className="form-label">
                                    Display Color
                                </label>
                                <input
                                    type="color"
                                    name="display_color"
                                    value={data.display_color}
                                    onChange={handleChange}
                                    className="form-control w-25"
                                />
                            </div>

                            <div className="col-md-6 d-flex">
                                <input
                                    type="checkbox"
                                    name="exclude_in_leave"
                                    checked={data.exclude_in_leave}
                                    onChange={handleChange}
                                />
                                <p className="form-label m-2">
                                    Exclude in Holiday as Leave
                                </p>
                            </div>

                            <div className="col-md-6 d-flex">
                                <input
                                    type="checkbox"
                                    name="repeat_when_export"
                                    checked={data.repeat_when_export}
                                    onChange={handleChange}
                                />
                                <p className="form-label m-2">
                                    Repeat when exporting
                                </p>
                            </div>
                        </div>
                        <div className="m-3 text-center" id="btnindex">
                            <Link
                                href={route("holidayType.index")}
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
