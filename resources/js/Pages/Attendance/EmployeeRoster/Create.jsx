import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import Layout from "@/Layouts/Layout";
import "./../EmployeeRoster/Modal.css"; // Add a CSS file for modal styles

export default function Create() {
    const { user, company_hierarchy, Company_def, flash } = usePage().props;
    //     const { delete: deletedata } = useForm();
    // console.log(shifts);

    const { data, setData, post, processing, errors } = useForm({

    }); // Initialize form data

    const [isOpen, setIsOpen] = useState(false); // State to control modal visibility

    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;

        if (type === "checkbox") {
            setData(name, checked); // Handle checkbox
        } else {
            setData(name, value); // Handle other input types
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("shift.store")); // Submit form via Inertia
        setIsOpen(false); // Close modal after submission
    };
    return (
        <Layout>
            <Head title="Shift"></Head>
            {/* Button to open modal */}
            <button
                className="btn btn-primary"
                onClick={() => setIsOpen(true)}
            >
                Select Hierarchy level
            </button>

            {/* Modal */}
            {isOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Select Hierarchy level</h2>
                            <button
                                className="close-button"
                                onClick={() => setIsOpen(false)}
                            >
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">
                                        Group
                                    </label>
                                    <select
                                        name="shift_group_id"
                                        className="form-control"
                                    >
                                        <option value="">
                                            Select Group
                                        </option>
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">
                                        Company
                                    </label>
                                    <select
                                        name="shift_group_id"
                                        className="form-control"
                                    >
                                        <option value="">
                                            Select Company
                                        </option>
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">
                                        Section
                                    </label>
                                    <select
                                        name="shift_group_id"
                                        className="form-control"
                                    >
                                        <option value="">
                                            Select Section
                                        </option>
                                    </select>
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">
                                        Work Station
                                    </label>
                                    <select
                                        name="shift_group_id"
                                        className="form-control"
                                    >
                                        <option value="">
                                            Select Work Station
                                        </option>
                                    </select>
                                </div>
                                
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="submit"
                                    className="btn btn-success"
                                    // disabled={processing}
                                >
                                    Save
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}
