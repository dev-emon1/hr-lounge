import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { user, employees, flash } = usePage().props;
    const Items = employees;
    const catId = Items.length > 0 ? Items[0].childcat_id : null;

    const { delete: deletedata, patch: restoredata } = useForm();

    const handleDelete = (id) => {
        if (
            window.confirm("Do you want to delete this permanently?")
        ) {
            deletedata(route("employee.delete", { id: id }));
        }
    };
    const handleRestore = (id) => {
        if (window.confirm("Do you want to restore this?")) {
            restoredata(route("employee.restore", { id: id }));
        }
    };
    useEffect(() => {
        const $table = $('#example');
        if ($table.length && Items.length > 0) { 
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error('Error initializing DataTable:', error);
            }
        }
    }, []);
    return (
        <Layout>
            <Head title="Employee Information Trash List"></Head>
            <div className="row">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Employee Information Trash List</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                            <Link
                                href={route("users.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("employee.index")}
                                className="btn btn-secondary"
                            >
                                <i className="fa-solid fa-list-ol"></i>
                            </Link>
                        </div>
                    </div>
                </div>
                {/* Display Success Message */}
                {flash.success && (
                    <div className="alert alert-success">{flash.success}</div>
                )}

                <div className="table-responsive">
                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Image</th>
                                <th>Signature</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.first_name}</td>
                                        <td>{data.last_name}</td>
                                        <td className="text-center">
                                            {data.image && (
                                                <img
                                                    src={`/images/employee/${data.image}`}
                                                    alt={data.image}
                                                    style={{
                                                        maxWidth: "50px",
                                                        maxHeight: "50px",
                                                    }}
                                                />
                                            )}
                                        </td>
                                        <td className="text-center">
                                            {data.signature && (
                                                <img
                                                    src={`/images/signature/${data.signature}`}
                                                    alt={data.signature}
                                                    style={{
                                                        maxWidth: "50px",
                                                        maxHeight: "50px",
                                                    }}
                                                />
                                            )}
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
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
