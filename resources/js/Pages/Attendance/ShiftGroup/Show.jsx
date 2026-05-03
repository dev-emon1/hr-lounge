import React from "react";
import Layout from "@/Layouts/Layout";
import { Head, usePage } from "@inertiajs/react";

export default function Show() {
    const { shift_group, shift_employees } = usePage().props;
    console.log(shift_employees);

    return (
        <Layout>
            <Head title="Shift Group Details"></Head>
            <h1 className="text-center">Shift Group Details</h1>
            {/* <div className="mt-4 d-flex row w-50 mx-auto">
                <div className="fw-bold col-md-3">
                    <p>Shift Group Name : </p>
                    <p>Shift Group Detail : </p>
                </div>
                <div className="col-md-9">
                    <p>{shift_group.name}</p>
                    <p>{shift_group.detail}</p>
                </div>
            </div> */}
            <table
                className="table table-hover dt-responsive w-75 mx-auto"
                id="showShift"
            >
                <tr>
                    <th>Shift Group Name : </th>
                    <td>{shift_group.name}</td>
                </tr>
                <tr>
                    <th className="align-top">Shift Group Name : </th>
                    <td>{shift_group.detail}</td>
                </tr>
            </table>

            <div className="row p-4">
                <table
                    className="table table-bordered table-hover dt-responsive w-100 text-center"
                    id="example"
                >
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Designation</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shift_employees.length > 0 ? (
                            shift_employees.map((data, index) => (
                                <tr key={data.id}>
                                    {/* <td>{index + 1}</td> */}
                                    <td>{data.employee_id}</td>
                                    <td>
                                        {data.employee
                                            ? `${
                                                  data.employee.first_name || ""
                                              } ${
                                                  data.employee.last_name || ""
                                              }`
                                            : "N/A"}
                                    </td>
                                    <td>
                                        {data.employee
                                            ? `${
                                                  data.employee.first_name || ""
                                              } ${
                                                  data.employee.last_name || ""
                                              }`
                                            : "N/A"}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3">No data found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}
