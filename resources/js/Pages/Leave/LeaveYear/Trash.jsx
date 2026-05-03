import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
// import PermanentDeleteButton from "@/Components/Button/PermanentDeleteButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Trash() {
    const { leaveYear, permissions, flash } = usePage().props;
    const Items = leaveYear;

    // Using useForm to handle API requests
    const { delete: deletedata, patch: restoredata } = useForm();

    // const handleDelete = (id) => {
    //     deletedata(route("category.delete", { id: id }));
    // };
    const handleRestore = (id) => {
        restoredata(route("leave.restore", { id: id }));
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
        <Layout>
            <Head title="Category Trash List"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Category Trash List</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* {permissions.includes("leaveYear-Create") && ( */}
                            <AddButton
                                href={route("leaveYear.create")}
                            ></AddButton>
                            {/* )} */}
                            {/* {permissions.includes("leaveYear-Read") && ( */}
                            <ListButton
                                href={route("leaveYear.index")}
                            ></ListButton>
                            {/* )} */}
                        </div>
                    </div>
                </div>
                <div className="table-responsive p-2">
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
                            {leaveYear.length > 0 ? (
                                leaveYear.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.year}</td>
                                        <td>{data.display_name}</td>
                                        <td id="btnindex">
                                            <RestoreButton
                                                onRestore={() =>
                                                    handleRestore(data.id)
                                                }
                                            />
                                            {/* <PermanentDeleteButton onDelete={() =>handleDelete(data.id)}/> */}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
