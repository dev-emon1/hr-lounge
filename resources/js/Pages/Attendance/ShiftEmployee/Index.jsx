import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Layout from "@/Layouts/Layout";

export default function Index() {
    const { user, shiftEmployees,employees, flash } = usePage().props;
    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deletedata(route("shift-employee.destroy", { shift_employee: id }));
        }
    };
    // console.log(shiftEmployees.shift_group_id);
    // const getEmployeeName = (employee_id) => {
    //     const employee = employees.find(emp => emp.employee_id === employee_id);
    //     return employee ? `${employee.first_name} ${employee.last_name}` : 'N/A';
    // };
    const getEmployeeName = (employee_id) => {
        const employee = employees[employee_id]; // Access employee by employee_id
        return employee ? `${employee.first_name} ${employee.last_name}` : 'N/A';
    };
    return (
        <Layout>
            <Head title="Shift Group Employee List"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Shift Group Employee List</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <Link
                                href={route("shift-employee.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("shift-employee.trash")}
                                className="btn btn-secondary"
                            >
                                <i className="fa-solid fa-recycle"></i>
                            </Link>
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
                                <th>Employee Name</th>
                                <th>Shift Group Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shiftEmployees.length > 0 ? (
                                shiftEmployees.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{getEmployeeName(data.employee_id)}</td>
                                        <td>{data.shift_group ? data.shift_group.name : 'N/A'}</td>
                                        <td id="btnindex">
                                          
                                            <Link
                                                href={route("shift-employee.edit", {
                                                    shift_employee: data.id,
                                                })}
                                                className="btn btn-info"
                                            >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(data.id)
                                                }
                                                className="btn btn-warning"
                                            >
                                                <i className="fa-solid fa-trash-can-arrow-up"></i>
                                            </button>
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
