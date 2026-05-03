import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Trash(catId) {
    const { locations, flash } = usePage().props; // permissions is now a paginator object
    // Extracting the items array from the paginator
    const Items = locations.data || [];

    // Using useForm to handle API requests
    const { delete: deletedata, patch: restoredata } = useForm();

    const handleDelete = (id) => {
        if (
            window.confirm("Do you want to delete this permission permanently?")
        ) {
            deletedata(route("location.delete", { id: id }));
        }
    };
    const handleRestore = (id) => {
        if (window.confirm("Do you want to restore this permission?")) {
            restoredata(route("location.restore", { id: id }));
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
        <CompanyProfile>
            <Head title="Company Branches Trash List"></Head>
            <div className="row">
                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Company Branches Trash List</h1>
                    <Help catId={catId} />
                </div>
                <div className="mb-4 text-center" id="btnindex">
                    <Link
                        href={route("location.index")}
                        className="btn btn-info"
                    >
                        Index
                    </Link>
                </div>
                <div className="table-responsive">
                {/* Display Success Message */}
                {flash.success && (
                    <div className="alert alert-danger">{flash.success}</div>
                )}
                    <table className="table table-hover dt-responsive w-100" id="basic-datatable">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Branch Name</th>
                                <th>Address</th>
                                <th>Logo</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.location_name}</td>
                                        <td>{data.address}</td>
                                        <td>
                                            {data.logo ? (
                                                <img
                                                    src={`/images/company/${data.logo}`}
                                                    alt={data.logo}
                                                    style={{
                                                        maxWidth: "50px",
                                                        maxHeight: "50px",
                                                    }}
                                                />
                                            ) : (
                                                <img
                                                    src="https://dummyimage.com/300x200/000/fff.jpg&text=image"
                                                    alt="Image"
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
                                                className="btn btn-danger"
                                                onClick={() =>
                                                    handleDelete(data.id)
                                                }
                                            >
                                                Delete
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
                    {locations.links.map((link, index) => (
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
