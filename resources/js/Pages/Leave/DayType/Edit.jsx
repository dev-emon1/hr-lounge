import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit() {
    const { dayType = {} } = usePage().props; // Provide fallback to prevent errors
    // console.log(dayType);
    

    const { data, setData, put, processing, errors } = useForm({
        short_name: dayType.short_name || "",
        full_name: dayType.full_name || "",
        status: dayType.status || false,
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
        put(route("dayTypes.update", dayType.id)); // Ensure put() is extracted from useForm
    };

    return (
        <Layout>
            <Head title="Edit Day Type" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Day Type Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Short Name</label>
                                <input
                                    type="text"
                                    name="short_name"
                                    value={data.short_name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>

                            <div className="mb-3 col-md-12">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={data.full_name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>

                            <div className="col-md-6 d-flex">
                                <input
                                    type="checkbox"
                                    name="status"
                                    checked={data.status}
                                    onChange={handleChange}
                                />
                                <p className="form-label m-2">Is Active</p>
                            </div>
                        </div>
                        <div className="m-3 text-center" id="btnindex">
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
