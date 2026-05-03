import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";

export default function Index() {
    const { calendarGroups, flash } = usePage().props;
    // console.log(calendarGroups);

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("calendarGroups.destroy", { calendarGroup: id }));
        }
    };
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Calendar Group Definition"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Calendar Group Definition</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* {permissions.includes("calendarGroups-Create") && ( */}
                            <AddButton
                                href={route("calendarGroups.create")}
                            ></AddButton>
                            {/* )}
                            {permissions.includes("calendarGroups-Delete") && ( */}
                            <TrashButton
                                href={route("calendarGroups.trash")}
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
                                <th>Name</th>
                                <th>Description</th>
                                <th hidden>Weekend Days</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {calendarGroups.length > 0 ? (
                                calendarGroups.map((group) => (
                                    <tr key={group.id}>
                                        <td>{group.name}</td>
                                        <td>{group.description}</td>
                                        {/* <td>{group.weekend_days.join(", ")}</td> */}
                                        <td hidden>
                                            {group.weekend_days
                                                ? Object.keys(
                                                      JSON.parse(
                                                          group.weekend_days
                                                      )?.weekend_days || {}
                                                  ).join(", ")
                                                : ""}
                                        </td>
                                        <td id="btnindex">
                                            {/* {permissions.includes(
                                                "calendarGroups-Edit"
                                            ) && ( */}
                                            <EditButton
                                                href={route(
                                                    "calendarGroups.edit",
                                                    {
                                                        calendarGroup: group.id,
                                                    }
                                                )}
                                            />
                                            {/* )}
                                            {permissions.includes(
                                                "calendarGroups-Delete"
                                            ) && ( */}
                                            <DeleteButton
                                                onConfirm={() =>
                                                    handleDelete(group.id)
                                                }
                                            />
                                            {/* )} */}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
