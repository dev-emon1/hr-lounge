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
    const { user, relations, flash, permissions } = usePage().props;
    const Items = relations;

    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("relation.destroy", { relation: id }));
    };
    useEffect(() => {
        const $table = $("#example");
        if ($table.length && Items.length > 0) {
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
            <Head title="Relation"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Relation</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                              {permissions.includes("Relationships-Create") && (
                                  <AddButton href={route("relation.create")}></AddButton> )}
                                 {permissions.includes("Relationships-Delete") && (
                                  <TrashButton href={route("relation.trash")}></TrashButton> )}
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
                                        {permissions.includes("Relationships-Edit") && (
                                          <EditButton href={route("relation.edit",{relation: data.id,})}/>   )}
                                           {permissions.includes("Relationships-Delete") && (
                                            <DeleteButton onConfirm={() =>handleDelete(data.id)}/>   )}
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
