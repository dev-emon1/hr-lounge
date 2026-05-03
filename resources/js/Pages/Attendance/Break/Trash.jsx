import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";

export default function Trash() {
    const { user, shiftBreaks, flash } = usePage().props;
    const { delete: deletedata, patch: restoredata } = useForm();
    const handleDelete = (id) => {
        if (window.confirm("Do you want to delete data permanently?")) {
            deletedata(route("shift-break.delete", { id: id }));
        }
    };
    const handleRestore = (id) => {
        if (window.confirm("Do you want to restore data?")) {
            restoredata(route("shift-break.restore", { id: id }));
        }
    };
    return (
        <Layout>
            <Head title="Shift Break Trash"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift Break Trash</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <Link
                                href={route("shift-break.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("shift-break.index")}
                                className="btn btn-secondary"
                            >
                                <i className="fa-solid fa-list-ol"></i>
                            </Link>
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
                                <th>Shift Break Name</th>
                                <th>Detail</th>
                                <th>Start Time</th>
                                <th>End Time</th>
                                <th>Under Shift</th>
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
                                        <td>{data.end_time}</td>
                                        <td>
                                            {data.deduct_ot_emp === 1
                                                ? "Yes"
                                                : "No"}
                                        </td>
                                        <td id="btnindex">
                                            <button
                                                className="btn btn-info mx-1"
                                                onClick={() =>
                                                    handleRestore(data.id)
                                                }
                                            >
                                                <i className="fa-solid fa-rotate-left"></i>
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(data.id)
                                                }
                                                className="btn btn-warning"
                                            >
                                                <i className="fa-solid fa-trash-can-arrow-up"></i>
                                            </button>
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
