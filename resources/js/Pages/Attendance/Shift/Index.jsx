import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";
import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import ShowButton from "@/Components/Button/ShowButton";
import EditButton from "@/Components/Button/EditButton";
import DeleteButton from "@/Components/Button/DeleteButton";

export default function Index() {
    const { user, shifts, flash, permissions } = usePage().props;
    const { delete: deletedata } = useForm();
    // console.log(shifts);

    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("shift.destroy", { shift: id }));
        }
    };
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Shift Information"></Head>
            <div className="row m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift Information</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes(
                                "Shift Information-Create"
                            ) && (
                                <AddButton
                                    href={route("shift.create")}
                                ></AddButton>
                            )}
                            {permissions.includes(
                                "Shift Information-Delete"
                            ) && (
                                <TrashButton
                                    href={route("shift.trash")}
                                ></TrashButton>
                            )}
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    {/* Display Success Message */}
                    {/* {flash.success && (
                        <div className="alert alert-success">
                            {flash.success}
                        </div>
                    )} */}
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Shift Name</th>
                                <th>Abbreviation</th>
                                <th>Duration(Hours)</th>
                                <th>In Time</th>
                                <th>Out Time</th>
                                <th>Earliest Arrival</th>
                                <th>Letest Depature</th>
                                <th>Breaks</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shifts.length > 0 ? (
                                shifts.map((data, index) => {
                                    // Prepare the breaks display
                                    const breakNames =
                                        Array.isArray(data.breaks) &&
                                        data.breaks.length > 0
                                            ? data.breaks
                                                  .map(
                                                      (breakItem) =>
                                                          breakItem.name
                                                  )
                                                  .join(", ")
                                            : "No breaks";
                                    return (
                                        <tr key={data.id}>
                                            <td>{index + 1}</td>
                                            <td>{data.shift_name}</td>
                                            <td>{data.abbreviation}</td>
                                            <td>{data.duration ?? "N/A "}</td>
                                            <td>{data.start_time ?? "N/A"}</td>
                                            <td>{data.end_time ?? "N/A"}</td>
                                            <td>{data.start_margin}</td>
                                            <td>{data.end_margin}</td>

                                            {/* For Breaks */}
                                            <td>{breakNames}</td>

                                            <td id="btnindex">
                                                {permissions.includes(
                                                    "Shift Information-Read"
                                                ) && (
                                                    <ShowButton
                                                        href={route(
                                                            "shift.show",
                                                            {
                                                                shift: data.id,
                                                            }
                                                        )}
                                                    />
                                                )}
                                                {permissions.includes(
                                                    "Shift Information-Edit"
                                                ) && (
                                                    <EditButton
                                                        href={route(
                                                            "shift.edit",
                                                            {
                                                                shift: data.id,
                                                            }
                                                        )}
                                                    />
                                                )}
                                                {permissions.includes(
                                                    "Shift Information-Delete"
                                                ) && (
                                                    <DeleteButton
                                                        onConfirm={() =>
                                                            handleDelete(
                                                                data.id
                                                            )
                                                        }
                                                    />
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="10">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
