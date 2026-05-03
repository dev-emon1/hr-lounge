import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import HouseKeeping from "../HouseKeeping";
import HTMLReactParser from "html-react-parser";

export default function Index() {
    const { permissions } = usePage().props;
    const { user, noncashes, flash } = usePage().props;
    const Items = noncashes;
    // console.log(catId)
    // const Items = cdefs;
    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("nonCash.destroy", { nonCash: id }));
        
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
            <Head title="Non Cash Benefit"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Non Cash Benefit</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                        {permissions.includes("Non Cash Benefit-Create") && (
                            <AddButton href={route("nonCash.create")}></AddButton> )}
                              {permissions.includes("Non Cash Benefit-Delete") && (
                              <TrashButton href={route("nonCash.trash")}></TrashButton> )}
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
                                <th>Description</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td id="htmldes">
                                            {HTMLReactParser(data.description)}
                                        </td>
                                        <td id="btnindex">
                                    {permissions.includes("Non Cash Benefit-Edit") && (
                                     <EditButton href={route("nonCash.edit",{nonCash: data.id,})}/>   )}
                                     {permissions.includes("Non Cash Benefit-Delete") && (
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
