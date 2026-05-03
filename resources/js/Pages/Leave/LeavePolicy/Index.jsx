import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import Status from "@/Components/Status";

export default function Index() {
    const { policies, user, flash, permissions } = usePage().props;
    const { delete: deletedata } = useForm();

    // console.log(policies);

    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("leavePolicy.destroy", { policy: id }));
        }
    };

    return (
        <Layout>
            {/* <Toaster message={flash.success} type={flash.type} /> */}
            <Toaster message={flash?.success} type={flash?.type} />

            <Head title="Leave Policy Information"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Leave Policy Information</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* {permissions.includes("leavePolicy-Create") && ( */}
                            <AddButton
                                href={route("leavePolicy.create")}
                            ></AddButton>
                            {/* )}
                            {permissions.includes("leavePolicy-Delete") && ( */}
                            <TrashButton
                                href={route("leavePolicy.trash")}
                            ></TrashButton>
                            {/* )} */}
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
                                <th>Leave Policy</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {policies && policies.length > 0 ? (
                                policies.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.description}</td>
                                        <td>
                                            {data.is_active ? (
                                                <button className="btn btn-success btn-sm mb-2">
                                                    Active
                                                </button>
                                            ) : (
                                                <button className="btn btn-danger btn-sm mb-2">
                                                    Inactive
                                                </button>
                                            )}

                                            {/* <Status
                                                userId={data.id}
                                                initialStatus={
                                                    data.is_active ? 1 : 0
                                                }
                                            ></Status> */}
                                        </td>
                                        <td className="text-center">
                                            {/* {permissions.includes("leavePolicy-Edit") && ( */}
                                            <EditButton href={route("leavePolicy.edit", data.id)} />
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
