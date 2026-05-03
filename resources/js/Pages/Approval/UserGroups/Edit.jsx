import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import SelectUser from "./SelectUser";

export default function Edit() {
    // Assuming you pass existing group and users from controller as props
    const { group, employees } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        group_name: group.group_name || "",
        users: group.users ? group.users.map((u) => u.user_id) : [],
    });

    const [showModal, setShowModal] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState(group.users || []);

    useEffect(() => {
        // Sync form users if selectedUsers changes (e.g., deleted or selected from modal)
        setData("users", selectedUsers.map((u) => u.user_id));
    }, [selectedUsers]);
    // console.log("Selected Users:", selectedUsers);
    

    const handleOpenModal = (e) => {
        e.preventDefault();
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };

    const handleUserSelect = (users) => {
        setSelectedUsers(users);
        setShowModal(false);
    };

    const handleUserDelete = (userId) => {
        const updatedUsers = selectedUsers.filter((user) => user.user_id !== userId);
        setSelectedUsers(updatedUsers);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("user_groups.update", group.id));
    };

    return (
        <Layout>
            <Head title={`Edit User Group: ${data.group_name}`} />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Edit User Group</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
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
                                    <div className="text-danger small">{errors.group_name}</div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6 px-4">
                                <label className="form-label">Select Users</label>
                                <button
                                    type="button"
                                    className="form-control btn btn-outline-primary"
                                    onClick={handleOpenModal}
                                >
                                    Select User
                                </button>
                            </div>
                            <div className="mb-3 col-md-11 mx-auto">
                                <table className="table table-striped table-hover border">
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
                                            selectedUsers.map((user) => (
                                                <tr key={user.id} className="text-center">
                                                    <td>{user.employee_id}</td>
                                                    <td>{user.name}</td>
                                                    <td>{user.designation_name}</td>
                                                    <td>
                                                        <button
                                                            type="button"
                                                            className="bg-transparent border-0 text-danger"
                                                            onClick={() => handleUserDelete(user.user_id)}
                                                        >
                                                            <i className="fa-solid fa-delete-left h4"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4">No Users selected.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="m-3 text-center">
                            <Link href={route("user_groups.index")} className="btn btn-danger mx-2">
                                Back
                            </Link>
                            <button type="submit" className="btn btn-success" disabled={processing}>
                                {processing ? "Updating..." : "Update"}
                            </button>
                        </div>
                    </form>
                </div>

                {showModal && (
                    <SelectUser
                        Items={employees}
                        onClose={handleCloseModal}
                        onSelect={handleUserSelect}
                        selectedUsers={selectedUsers}
                    />
                )}
            </div>
        </Layout>
    );
}
