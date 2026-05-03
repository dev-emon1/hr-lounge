import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { permissions } = usePage().props;
    const { user, locations, flash } = usePage().props;
    const Items = locations;

    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("location.destroy", { location: id }));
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
            <Head title="Company Branches"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Company Location</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                              {permissions.includes("Location-Create") && (
                                 <AddButton href={route("location.create")}></AddButton> )}
                               {permissions.includes("Location-Delete") && (
                                 <TrashButton href={route("location.trash")}></TrashButton> )}
                            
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
                                <th>Location Name</th>
                                <th>Address</th>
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
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "Location-Read"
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
                                             {permissions.includes("Location-Edit") && (
                                               <EditButton href={route("location.edit",{location: data.id,})}/>)}
                                              {permissions.includes("Location-Delete") && (
                                             <DeleteButton onConfirm={() =>handleDelete(data.id)}/>  )}

                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </CompanyProfile>
    );
}
