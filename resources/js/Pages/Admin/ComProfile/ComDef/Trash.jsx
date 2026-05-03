import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Trash() {
    const { companydef, flash } = usePage().props; // permissions is now a paginator object
    // Extracting the items array from the paginator
    const Items = companydef.data || [];

    // Using useForm to handle API requests
    const { delete: deletedata, patch: restoredata } = useForm();

    const handleDelete = (id) => {
            deletedata(route("companydef.delete", { id: id }));
        
    };
    const handleRestore = (id) => {
            restoredata(route("companydef.restore", { id: id }));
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
    }, []);

    return (
        <CompanyProfile>
            <Head title="Company Defination Trash List"></Head>
            <div className="row">
                <h1 className="p-4 text-center h2">
                    {" "}
                    Company Defination Trash List
                </h1>
                <div className="mb-4 text-center" id="btnindex">
                    <Link
                        href={route("companydef.index")}
                        className="btn btn-info"
                    >
                        Index
                    </Link>
                </div>
                <div className="table-responsive">
                    <table
                        className="table table-hover dt-responsive w-100"
                        id="basic-datatable"
                    >
                        <thead>
                            <tr>
                                <th>SL NO.</th>
                                {/* <th>Code</th> */}
                                <th>Label Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        {/* <td>{data.code}</td> */}
                                        <td>{data.label_name}</td>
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
                                                className="btn btn-danger"
                                                onClick={() =>
                                                    handleDelete(data.id)
                                                }
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Pagination Links */}
                <div className="pagination justify-content-center mb-4">
                    {companydef.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url}
                            className={`page-link ${
                                link.active ? "active" : ""
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            </div>
        </CompanyProfile>
    );
}
