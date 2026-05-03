import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import HouseKeeping from "../HouseKeeping";

export default function Index() {
    const { permissions } = usePage().props;
    const { user, attachments, flash } = usePage().props;
    const Items = attachments;

    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("attachment.destroy", { attachment: id }));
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
        <HouseKeeping>
         <Toaster message={flash.success} type={flash.type} />
            <Head title="Attachment Type"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Attachment Type</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("Attachment Type-Create") && (
                              <AddButton href={route("attachment.create")}></AddButton> )}
                            {permissions.includes("Attachment Type-Delete") && (
                               <TrashButton href={route("attachment.trash")}></TrashButton> )}
                            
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
                                <th>Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td id="btnindex">
                                            {/* <Link
                                                // href={route(
                                                //     "categories.show",
                                                //     { category: data.id }
                                                // )}
                                                className="btn btn-light"
                                            >
                                                <i className="fa-solid fa-eye"></i>
                                            </Link> */}
                                {permissions.includes("Attachment Type-Edit") && (
                                <EditButton href={route("attachment.edit",{attachment: data.id,})}/>    )}
                                  {permissions.includes("Attachment Type-Delete") && (
                                 <DeleteButton onConfirm={() =>handleDelete(data.id)}/>  )}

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
        </HouseKeeping>
    );
}
