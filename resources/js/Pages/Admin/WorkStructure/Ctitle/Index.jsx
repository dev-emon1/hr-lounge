import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import WorkStr from "../WorkStr";

export default function Index() {
    const { permissions } = usePage().props;
    const { user, ctitles, flash } = usePage().props;
    const Items = ctitles;

    // console.log(Items)

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("ctitle.destroy", { ctitle: id }));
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
        <WorkStr>
             <Toaster message={flash.success} type={flash.type} />
            <Head title="Corporate Title"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Corporate Title</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             {permissions.includes("Corporate Title-Create") && (
                               <AddButton href={route("ctitle.create")}></AddButton> )}
                              {permissions.includes("Corporate Title-Delete") && (
                                <TrashButton href={route("ctitle.trash")}></TrashButton> )}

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
                                <th>Salary Grade</th>
                                <th>Top In Hierarchy</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.salarygrade.name}</td>
                                        <td>{data.is_top ? "Yes" : "No"}</td>
                                        <td id="btnindex">
                                             {permissions.includes("Corporate Title-Edit") && (
                                                <EditButton href={route("ctitle.edit",{ctitle: data.id,})}/>   )}
                                                 {permissions.includes("Corporate Title-Delete") && (
                                               <DeleteButton onConfirm={() =>handleDelete(data.id)}/>   )}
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
        </WorkStr>
    );
}
