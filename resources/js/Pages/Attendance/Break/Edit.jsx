import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit() {
    const { shiftBreak,shifts } = usePage().props;
    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        cat_name: "",
        name: shiftBreak.name ||"",
        detail: shiftBreak.detail ||"",
        start_time: shiftBreak.start_time ||"",
        end_time: shiftBreak.end_time ||"",
        deduct_ot_emp: shiftBreak.deduct_ot_emp ||"",
        _method: 'put',
    });

     // Handle input changes
     const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        if (type === "checkbox") {
            setData(name, checked);
        } else {
            setData(name, value);
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('shift-break.update',{ shift_break: shiftBreak.id }));
    };

    return (
        <Layout>
            <Head title="Edit Shift Break"></Head>
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Edit Shift Break</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Break Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Start Time</label>
                                <input
                                    type="time"
                                    name="start_time"
                                    value={data.start_time}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">End Time</label>
                                <input
                                    type="time"
                                    name="end_time"
                                    value={data.end_time}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Detail</label>
                                <textarea
                                    name="detail"
                                    value={data.detail}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>
                            <div className="col-md-6 d-flex">
                                <input
                                    type="checkbox"
                                    name="deduct_ot_emp"
                                    value={data.deduct_ot_emp}
                                    onChange={handleChange}
                                />
                                <p className="form-label m-2">
                                    Deduct For OT
                                </p>
                            </div>
                        </div>
                        <div className="m-3 text-center" id="btnindex">
                            <Link
                                href={route("shift-break.index")}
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
