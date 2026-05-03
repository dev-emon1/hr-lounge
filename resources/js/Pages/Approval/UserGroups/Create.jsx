import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { Select } from "@mui/material";
import React from "react";
import SelectUser from "./SelectUser";
import { useState } from "react";
import { useMemo } from "react";

export default function Create() {
    const { employees } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        group_name: "",
        users: "",
    });
    const [showModal, setShowModal] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState([]);

    const handleOpenModal = (e) => {
        e.preventDefault();
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };
    const handleUserSelect = (users) => {
        setSelectedUsers(users);
        setData("users", users.map((u) => u.user_id));
        // console.log("Selected Users:", users); // you can use this as needed
    };
    const handleUserDelete = (userId) => {
        const updatedUsers = selectedUsers.filter((user) => user.user_id !== userId);
        setSelectedUsers(updatedUsers);
        setData("users", updatedUsers.map((u) => u.user_id)); // update form data also
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("user_groups.store"));
    };

    return (
        <Layout>
            <Head title="Add User Group" />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Create User Group</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Leave Name */}
                            <div className="mb-3 col-md-6 px-4">
                                <label className="form-label">Group Name</label>
                                <input
                                    type="text"
                                    name="group_name"
                                    value={data.group_name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.group_name && (
                                    <div className="text-danger small">
                                        {errors.group_name}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6 px-4">
                                <label className="form-label">
                                    Select Users
                                </label>
                                <button
                                    type="button"
                                    className="form-control btn btn-outline-primary"
                                    onClick={handleOpenModal}
                                >
                                    Select User
                                </button>
                            </div>
                            <div className="mb-3 col-md-11 mx-auto">
                                <table
                                    className="table table-striped table-hover border"
                                >
                                    <thead>
                                        <tr className="text-center">
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Designation</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedUsers.length > 0 ? (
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
                                        )}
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
            {/* Modal */}
            {showModal && (
                <SelectUser
                    // onClose={() => setShowModal(false)}
                    Items={employees}
                    onClose={handleCloseModal}
                    onSelect={handleUserSelect}
                    selectedUsers={selectedUsers}
                />
            )}
        </Layout>
    );
}
