import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import PermanentDeleteButton from "@/Components/Button/PermanentDeleteButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Trash() {
    const { user, users,permissions, flash = {} } = usePage().props;
    const Items = users;

    // Using useForm to handle API requests
    const { delete: deletedata, patch: restoredata } = useForm();
    const handleDelete = (id) => {
        deletedata(route("users.delete", { id: id }));
    };
    const handleRestore = (id) => {
        restoredata(route("users.restore", { id: id }));
    };
    useEffect(() => {
        const $table = $("#example");
        if ($table.length && Items.length > 0) {
            // Ensure the table has rows
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, [Items]);

    return (
        <Layout>
            <Head title="User Trash List"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    {user.type === 0 ? (
                        <h1 className="h2">All Client Trash List</h1>
                    ) : (
                        <h1 className="h2">
                            {user.name}'s Employees Trash List
                        </h1>
                    )}
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes('User-Create') && (
                            <AddButton href={route("users.create")}></AddButton>
                            )}
                            {permissions.includes("User-Read") && (
                                <ListButton
                                    href={route("users.index")}
                                ></ListButton>
                            )}
                        </div>
                    </div>
                </div>

                <div className="table-responsive p-2">
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Name</th>
                                <th>Role</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>
                                            {data.roles?.length > 0
                                                ? data.roles.map((role, index) => (
                                                    <span key={role.id}>
                                                        {role.name}
                                                        {index < data.roles.length - 1 ? ", " : ""}
                                                    </span>
                                                ))
                                                : "No roles assigned"}
                                        </td>
                                        <td id="btnindex">
                                            <RestoreButton
                                                onRestore={() =>
                                                    handleRestore(data.id)
                                                }
                                            />
                                            {/* <PermanentDeleteButton
                                                onDelete={() =>
                                                    handleDelete(data.id)
                                                }
                                            /> */}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No user found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
