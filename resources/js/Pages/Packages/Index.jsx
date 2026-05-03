import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { packages, permissions,flash = {} } = usePage().props;
    const Items = packages;
    const { delete: deletedata } = useForm();

    const handleDelete = (id) => {
            deletedata(route("package.destroy", { package: id }));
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
             <Toaster message={flash.success} type={flash.type} />
            <Head title="All Package" ></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">All Package</h1>
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                             {permissions.includes("Package-Create") && (
                               <AddButton href={route("package.create")}></AddButton> )}
                              {permissions.includes("Package-Delete") && (
                               <TrashButton href={route("package.trash")}></TrashButton> )}
                        </div>
                    </div>
                </div>

                <div className="table-responsive p-2">
                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Details</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.package_name}</td>
                                        <td>{data.package_price}</td>
                                        <td>{data.package_details}</td>
                                        <td id="btnindex">
                                     {permissions.includes("Package-Edit") && (
                                        <EditButton href={route("package.edit",{package: data.id,})}/>  )}
                                        {permissions.includes("Package-Delete") && (
                                          <DeleteButton onConfirm={() =>handleDelete(data.id)}/>  )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No packages found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
