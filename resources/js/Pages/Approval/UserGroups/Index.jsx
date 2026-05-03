import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";

export default function Index() {
    const { user, userGroups, flash, permissions } = usePage().props;

    return (
        <Layout>
            <Toaster message={flash?.success} type={flash?.type} />

            <Head title="User Group"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">User Group</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <AddButton
                                href={route("user_groups.create")}
                            ></AddButton>
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Group Name</th>
                                <th>Users Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userGroups && userGroups.length > 0 ? (
                                userGroups.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.group_name}</td>
                                        {/* <td>{data.users.map((user) => user.name).join(", ")}</td> */}
                                        <td>
                                            <ul className="list-unstyled mb-0">
                                                {data.users.map((user,i) => (
                                                    <li key={user.id} className="text-start">
                                                        {i+1}. {user.name}
                                                    </li>
                                                ))}
                                            </ul>
                                        </td>
                                        <td id="btnindex">
                                            <EditButton
                                                href={route("user_groups.edit", {
                                                    user_group: data.id,
                                                })}
                                            />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    {/* <td colSpan="8">No data found.</td> */}
                                    <td colSpan="5">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
