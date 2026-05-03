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
    const { user, salarygrades, flash, permissions } = usePage().props;
    const Items = salarygrades;
    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("salarygrade.destroy", { salarygrade: id }));
        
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
            <Head title="Salary Grade"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Salary Grade</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             {permissions.includes("Salary Grade-Create") && (
                             <AddButton href={route("salarygrade.create")}></AddButton> )}
                                {permissions.includes("Salary Grade-Delete") && (
                               <TrashButton href={route("salarygrade.trash")}></TrashButton> )}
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
                                <th>Currency</th>
                                <th>Symbol</th>
                                <th>Minimum</th>
                                <th>Midium</th>
                                <th>Maximum</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.currency.name}</td>
                                        <td>{data.currency.symbol_native}</td>
                                        <td>{data.min}</td>
                                        <td>{data.mid}</td>
                                        <td>{data.max}</td>
                                        <td id="btnindex">
                                             {permissions.includes("Salary Grade-Edit") && (
                                               <EditButton href={route("salarygrade.edit",{salarygrade: data.id,})}/>   )}
                                              {permissions.includes("Salary Grade-Delete") && (
                                               <DeleteButton onConfirm={() =>handleDelete(data.id)}/>   )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </WorkStr>
    );
}
