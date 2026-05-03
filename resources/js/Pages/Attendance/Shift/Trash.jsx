import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";

export default function Index() {
    const { user, shifts, flash } = usePage().props;
    const { delete: deletedata, patch: restoredata } = useForm();
    const handleDelete = (id) => {
        if (window.confirm("Do you want to delete this item permanently?")) {
            deletedata(route("shift.delete", { id: id }));
        }
    };
    const handleRestore = (id) => {
        if (window.confirm("Do you want to restore this item?")) {
            restoredata(route("shift.restore", { id: id }));
        }
    };
    return (
        <Layout>
            <Head title="Shift Trash"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift Trash</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <Link
                                href={route("shift.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("shift.index")}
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
                                <th>Shift Name</th>
                                <th>Abbreviation</th>
                                <th>In Time</th>
                                <th>Out Time</th>
                                <th>Earliest Arrival</th>
                                <th>Letest Depature</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shifts.length > 0 ? (
                                shifts.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.shift_name}</td>
                                        <td>{data.abbreviation}</td>
                                        <td>{data.start_time}</td>
                                        <td>{data.end_time}</td>
                                        <td>{data.start_margin}</td>
                                        <td>{data.end_margin}</td>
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
