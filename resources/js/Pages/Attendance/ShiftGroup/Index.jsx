import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import ShowButton from "@/Components/Button/ShowButton";
import Toaster from "@/Components/Toaster";

export default function Index() {
    const { user, shiftgroups, flash, permissions } = usePage().props;
    const { delete: deletedata } = useForm();

    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("shift-group.destroy", { shift_group: id }));
        }
    };
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Shift Group"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift Group </h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("Shift Group-Create") && (
                                <AddButton
                                    href={route("shift-group.create")}
                                ></AddButton>
                            )}
                            {permissions.includes("Shift Group-Delete") && (
                                <TrashButton
                                    href={route("shift-group.trash")}
                                ></TrashButton>
                            )}
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    {/* Display Success Message */}
                    {flash.success && (
                        <div className="alert alert-success">
                            {flash.success}
                        </div>
                    )}
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Shift Group Name</th>
                                <th>Detail</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shiftgroups.length > 0 ? (
                                shiftgroups.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.detail}</td>
                                        <td id="btnindex">
                                            {permissions.includes(
                                                "Shift Group-Read"
                                            ) && (
                                                <ShowButton
                                                    href={route(
                                                        "shift-group.show",
                                                        {
                                                            shift_group:
                                                                data.id,
                                                        }
                                                    )}
                                                />
                                            )}

                                            {permissions.includes(
                                                "Shift Group-Edit"
                                            ) && (
                                                <EditButton
                                                    href={route(
                                                        "shift-group.edit",
                                                        {
                                                            shift_group:
                                                                data.id,
                                                        }
                                                    )}
                                                />
                                            )}

                                            {permissions.includes(
                                                "Shift Group-Delete"
                                            ) && (
                                                <DeleteButton
                                                    onConfirm={() =>
                                                        handleDelete(data.id)
                                                    }
                                                />
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
