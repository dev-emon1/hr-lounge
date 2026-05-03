import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import Status from "./Status";

export default function Index() {
    const { user, dayTypes, flash, permissions } = usePage().props;

    // console.log(dayTypes);
    return (
        <Layout>
            {/* <Toaster message={flash.success} type={flash.type} /> */}
            <Toaster message={flash?.success} type={flash?.type} />

            <Head title="Day Type Definition"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Day Type Definition</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* {permissions.includes("dayType-Create") && ( */}
                            <AddButton
                                href={route("dayTypes.create")}
                            ></AddButton>
                            {/* )}
                             {permissions.includes("dayType-Delete") && ( */}
                            <TrashButton
                                href={route("dayTypes.trash")}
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
                                <th>Short Name</th>
                                <th>Display Name</th>
                                <th>Status</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dayTypes && dayTypes.length > 0 ? (
                                dayTypes.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.short_name}</td>
                                        <td>{data.full_name}</td>
                                        {/* <td>
                                            {data.status == 1 ? (
                                                <span className="badge bg-success">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="badge bg-danger">
                                                    Inactive
                                                </span>
                                            )}
                                        </td> */}
                                            <td>
                                                <Status iDs={data.id} initialStatus={data.status}></Status>
                                            </td>
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "dayType-Edit"
                                            ) && ( */}
                                            <EditButton
                                                href={route("dayTypes.edit", {
                                                    dayType: data.id,
                                                })}
                                            />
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
