import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";

export default function Index() {
    const { user, holidayTypes, flash, permissions } = usePage().props;
    const { delete: deletedata } = useForm();

    // console.log(dayTypes);

    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("dayType.destroy", { holidayTypes: id }));

        }
    };
    return (
        <Layout>
            {/* <Toaster message={flash.success} type={flash.type} /> */}
            <Toaster message={flash?.success} type={flash?.type} />

            <Head title="Holiday Type Definition"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Holiday Type Definition</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* {permissions.includes("holidayType-Create") && ( */}
                            <AddButton
                                href={route("holidayType.create")}
                            ></AddButton>
                            {/* )}
                             {permissions.includes("holidayType-Delete") && ( */}
                            <TrashButton
                                href={route("holidayType.trash")}
                            ></TrashButton>
                            {/* )} */}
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
                                <th id="si">SI NO.</th>
                                <th>Leave Name</th>
                                <th>Display Description</th>
                                <th>Display Color</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {holidayTypes && holidayTypes.length > 0 ? (
                                holidayTypes.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.description}</td>
                                        <td>
                                        <div
                                                style={{
                                                    backgroundColor: data.display_color,
                                                    height: 20,
                                                    width: 90,
                                                    display: "inline-block",
                                                    boxShadow: "0px 0px 5px rgba(0,0,0,0.5)"
                                                }}
                                            >
                                            </div>
                                        </td>
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "dayType-Edit"
                                            ) && ( */}
                                            <EditButton
                                                href={route("holidayType.edit", {
                                                    holidayType: data.id,
                                                })}
                                            />
                                            {/* )}
                                            {permissions.includes(
                                                "dayType-Delete"
                                            ) && ( */}
                                            <DeleteButton
                                                onConfirm={() =>
                                                    handleDelete(data.id)
                                                }
                                            />
                                            {/* )} */}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    {/* <td colSpan="8">No data found.</td> */}
                                    <td colSpan="5">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
