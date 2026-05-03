import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";

export default function Index() {
    const { user, shiftBreaks, flash, permissions } = usePage().props;
    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("shift-break.destroy", { shift_break: id }));
        }
    };
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Shift Break"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift Break</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("Break-Create") && (
                                <AddButton
                                    href={route("shift-break.create")}
                                ></AddButton>
                            )}
                            {permissions.includes("Break-Delete") && (
                                <TrashButton
                                    href={route("shift-break.trash")}
                                ></TrashButton>
                            )}
                        </div>
                    </div>
                </div> 

                <div className="table-responsive">
                    {/* Display Success Message */}
                    {/* {flash.success && (
                        <div className="alert alert-success">
                            {flash.success}
                        </div>
                    )} */}
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Shift Break Name</th>
                                <th>Detail</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Deduct OT for Employee</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shiftBreaks.length > 0 ? (
                                shiftBreaks.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.detail}</td>
                                        <td>{data.start_time}</td>
                                        <td>{data.end_time}</td>
                                        <td>
                                            {data.deduct_ot_emp === 1
                                                ? "Yes"
                                                : "No"}
                                        </td>
                                        <td id="btnindex">
                                            {permissions.includes(
                                                "Break-Edit"
                                            ) && (
                                                <EditButton
                                                    href={route(
                                                        "shift-break.edit",
                                                        {
                                                            shift_break:
                                                                data.id,
                                                        }
                                                    )}
                                                />
                                            )}
                                            {permissions.includes(
                                                "Break-Delete"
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
                                    <td colSpan="8">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
