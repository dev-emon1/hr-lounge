import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";

export default function Index() {
    const { user, attendances, flash, permissions } = usePage().props;
    const { delete: deletedata } = useForm();
    console.log(attendances);

    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("attendance.destroy", { attendance: id }));
        }
    };
    return (
        <Layout>
            <Head title="Attendance"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Attendance</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("Attendance-Create") && (
                                <Link
                                    href={route("attendance.create")}
                                    className="btn btn-primary"
                                >
                                    {/* <i className="fa-solid fa-square-plus"></i> */}
                                    Manual
                                </Link>
                                // <AddButton
                                // href={route("attendance.create")}
                                // ></AddButton>
                            )}
                            {/* {permissions.includes("Attendance-Delete") && (
                                <Link
                                    href={route("attendance.index")}
                                    className="btn btn-secondary"
                                >
                                    <i className="fa-solid fa-recycle"></i>
                                </Link>
                            )} */}
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    {/* Display Success Message */}
                    {flash.success && (
                        <div className="alert alert-success">
                            {flash.success}
                        </div>
                    )}
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Date</th>
                                <th>In time</th>
                                <th>Out time</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendances.length > 0 ? (
                                attendances.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.employee_id}</td>
                                        <td>
                                            {data.employee
                                                ? `${
                                                      data.employee
                                                          .first_name || ""
                                                  } ${
                                                      data.employee.last_name ||
                                                      ""
                                                  }`
                                                : "N/A"}
                                        </td>
                                        <td>{data.date}</td>
                                        <td>{data.in_time}</td>
                                        <td>{data.out_time}</td>
                                        <td id="btnindex">
                                            {permissions.includes(
                                                "Attendance-Edit"
                                            ) && (
                                                <Link
                                                    href={route(
                                                        "attendance.edit",
                                                        {
                                                            attendance: data.id,
                                                        }
                                                    )}
                                                    className="btn btn-info"
                                                >
                                                    <i className="fa-solid fa-pen-to-square"></i>
                                                </Link>
                                            )}
                                            {permissions.includes(
                                                "Attendance-Delete"
                                            ) && (
                                                <button
                                                    onClick={() =>
                                                        handleDelete(data.id)
                                                    }
                                                    className="btn btn-warning"
                                                >
                                                    <i className="fa-solid fa-trash-can-arrow-up"></i>
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
