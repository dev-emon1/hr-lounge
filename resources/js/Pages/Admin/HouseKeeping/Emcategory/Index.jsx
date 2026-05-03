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
    const { user, emcategories, flash } = usePage().props;
    const Items = emcategories;

    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("emcategory.destroy", { emcategory: id }));
    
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
            <Head title="Employee Category"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Employee Category</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             {permissions.includes("Employee Category-Create") && (
                                 <AddButton href={route("emcategory.create")}></AddButton> )}
                                   {permissions.includes("Employee Category-Delete") && (
                                   <TrashButton href={route("emcategory.trash")}></TrashButton> )}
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
                                <th>Employee Type</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>
                                            {data.emtype
                                                ? data.emtype.name
                                                : "N/A"}
                                        </td>
                                        <td id="btnindex">
                                            {permissions.includes("Employee Category-Edit") && (
                                             <EditButton href={route("emcategory.edit",{emcategory: data.id,})}/>   )}
                                               {permissions.includes("Employee Category-Delete") && (
                                             <DeleteButton onConfirm={() =>handleDelete(data.id)}/>   )}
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
        </HouseKeeping>
    );
}
