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
    const { user, costs, flash } = usePage().props;
    const Items = costs;

    // console.log(Items.company_definition_id)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("cost.destroy", { cost: id }));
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
            <Head title="Cost Center"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Cost Center</h1>
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             {permissions.includes("Cost Center-Create") && (
                               <AddButton href={route("cost.create")}></AddButton> )}
                                   {permissions.includes("Cost Center-Delete") && (
                             <TrashButton href={route("cost.trash")}></TrashButton> )}
                            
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
                                <th>Cost Center</th>
                                <th>Cost Description</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.cost_name}</td>
                                        <td width={"300px"}>
                                            {data.cost_description}
                                        </td>
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "Cost Center-Read"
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
                                      {permissions.includes("Cost Center-Edit") && (
                                   <EditButton href={route("cost.edit",{cost: data.id,})}/> )}
                                       {permissions.includes("Cost Center-Delete") && (
                                         <DeleteButton onConfirm={() =>handleDelete(data.id)}/>  )}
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
