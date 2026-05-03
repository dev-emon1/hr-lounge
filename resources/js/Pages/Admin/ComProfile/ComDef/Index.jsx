import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import Toaster from "@/Components/Toaster";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { permissions } = usePage().props;
    const { user, cdefs, flash } = usePage().props;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("companydef.destroy", { companydef: id }));
    };

    useEffect(() => {
        const $table = $("#example");
        if ($table.length && cdefs.length > 0) {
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
              <Toaster message={flash.success} type={flash.type} />
            <Head title="Company Defination"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Company Defination</h1>
                    <Help/>
                    {cdefs.length < 8 &&(
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <Link
                                href={route("companydef.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("companydef.trash")}
                                className="btn btn-secondary"
                            >
                               <i className="fa-solid fa-recycle"></i>
                            </Link>
                        </div>
                    </div>
                    )}
                </div>
                <div className="table-responsive">
                    <table
                        className="table table-bordered table-hover dt-responsive text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">Label</th>
                                <th>Label Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cdefs.length > 0 ? (
                                cdefs.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.label_name}</td>
                                        <td id="btnindex">
                                        {permissions.includes("Company Definition-Edit") && (
                                        <EditButton href={route("companydef.edit",{companydef: data.id,})}/>  )}

                                            {/* {index >= 3 ? ( // Make items editable only if index is 3 or more
                                                <Link
                                                    href={route(
                                                        "companydef.edit",
                                                        {
                                                            companydef: data.id,
                                                        }
                                                    )}
                                                    className="btn btn-info"
                                                >
                                                    <i className="fa-solid fa-pen-to-square"></i>
                                                </Link>
                                            ) : (
                                                <span className="text-muted">
                                                    Not Editable
                                                </span> // Show a message or placeholder
                                            )} */}

                                             {permissions.includes("Company Definition-Delete") && (
                                                <DeleteButton onConfirm={() =>handleDelete(data.id)}/>
                                            )}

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
            </div>
        </CompanyProfile>
    );
}
