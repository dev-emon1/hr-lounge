import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import ListButton from "@/Components/Button/ListButton";

import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { user, subLocation, flash, permissions } = usePage().props;
    const Items = subLocation;

    // console.log(Items.company_definition_id)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("subLocation.destroy", { subLocation: id }));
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
             <Toaster message={flash.success} type={flash.type} />
            <Head title="Sub Branches"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Company Sub Location</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             {permissions.includes("Sub Location-Create") && (
                                <AddButton href={route("subLocation.create")}></AddButton> )}
                               {permissions.includes("Sub Location-Delete") && (
                             <TrashButton href={route("subLocation.trash")}></TrashButton> )}
                            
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
                                <th id="si">SL NO.</th>
                                <th>Sub Location Name</th>
                                <th>Location</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.location.location_name}</td>
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "Sub Location-Read"
                                            ) && (
                                                <Link
                                                    // href={route(
                                                    //     "categories.show",
                                                    //     { category: data.id }
                                                    // )}
                                                    className="btn btn-light"
                                                >
                                                    <i className="fa-solid fa-eye"></i>
                                                </Link>
                                            )} */}
                                       {/* {permissions.includes("Sub Location-Read") && (
                                      <ListButton href={route("subLocation.show",{subLocation: data.id,})}/> )} */}

                                             {permissions.includes("Sub Location-Edit") && (
                                         <EditButton href={route("subLocation.edit",{subLocation: data.id,})}/> )}
                                         {permissions.includes("Sub Location-Delete") && (
                                        <DeleteButton onConfirm={() =>handleDelete(data.id)}/>     )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </CompanyProfile>
    );
}
