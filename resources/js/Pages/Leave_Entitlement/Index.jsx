import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";

export default function Index() {
    const { flash, permissions } = usePage().props;
    // console.log(leaveYears);
    
    // const { delete: deletedata } = useForm();
    // const handleDelete = (id) => {
    //     if (window.confirm("Do you want to Delete?")) {
    //         deletedata(route("leaveYear.destroy", { leaveYear: id }));
    //     }
    // };
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Leave Entitlements"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Leave Entitlements</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* {permissions.includes("leaveYear-Create") && ( */}
                                {/* <AddButton
                                    href={route("leaveYear.create")}
                                ></AddButton> */}
                            {/* )}
                            {permissions.includes("leaveYear-Delete") && ( */}
                                {/* <TrashButton
                                    href={route("leaveYear.trash")}
                                ></TrashButton> */}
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
                                <th>Year</th>
                                <th>Display Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Hello</td>
                                <td>Hello</td>
                                <td>Hello</td>
                                <td>Hello</td>
                            </tr>
                            {/* {leaveYears.length > 0 ? (
                                leaveYears.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                         <td>{data.year}</td>
                                        <td>{data.display_name}</td>
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "leaveYear-Edit"
                                            ) && ( */}
                                                {/* <EditButton
                                                    href={route(
                                                        "leaveYear.edit",
                                                        {
                                                            leaveYear:
                                                                data.id,
                                                        }
                                                    )}
                                                /> */}
                                            {/* )}
                                            {permissions.includes(
                                                "leaveYear-Delete"
                                            ) && ( */}
                                                {/* <DeleteButton
                                                    onConfirm={() =>
                                                        handleDelete(data.id)
                                                    }
                                                /> */}
                                            {/* )} */}
                                        {/* </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">No data found.</td>
                                </tr> */}
                            {/* )} */}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
