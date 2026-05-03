import AddButton from "@/Components/Button/AddButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const {
        employees,
        reportings,
        flash = {},
        permissions,
    } = usePage().props;
    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        deletedata(route("reporting.destroy", { reporting: id }));
    };
    const getEmployeeNamesByIds = (ids) => {
        const employeeIds = ids.split(','); // Split by comma to get an array of IDs
        return employeeIds
            .map(id => {
                const employee = employees.find(emp => emp.id === parseInt(id)); // Find employee by ID
                return employee ? `${employee.first_name} ${employee.last_name}` : "N/A"; // Return full name or "N/A"
            })
            .join(', '); // Join names with a comma
    };

    // console.log(reportings)

    useEffect(() => {
        const $table = $("#example");
        if ($table.length) {
            try {
                // console.log("Initializing DataTable...");
                const table = $table.DataTable();
                // console.log("DataTable initialized successfully.");
                return () => {
                    table.destroy(true);
                    // console.log("DataTable destroyed.");
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, []);
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Reportings"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Reportings</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("Reporting Hierarchy-Create") &&
                                <AddButton href={route("reporting.create")}></AddButton>
                            }
                            {/* {permissions.includes("Reporting Hierarchy-Delete") && 
                            <TrashButton href={route("reporting.trash")}></TrashButton>
                            } */}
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
                                <th>Employee ID</th>
                                <th>Employee Name</th>
                                <th>Direct</th>
                                <th>Indirect</th>
                                <th>Supervisor</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportings.length > 0 ? (
                                reportings.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.employee ? data.employee.employee_id : "N/A"}</td>
                                        <td>{data.employee ? `${data.employee.first_name} ${data.employee.last_name}` : "N/A"}</td>
                                        <td>{data.direct_subordinates_id? getEmployeeNamesByIds(data.direct_subordinates_id): "N/A"}</td>
                                        <td>{data.indirect_subordinates_id? getEmployeeNamesByIds(data.indirect_subordinates_id): "N/A"}</td>
                                        <td>{data.supervisor_id? getEmployeeNamesByIds(data.supervisor_id): "N/A"}</td>
                                        <td id="btnindex">
                                            {permissions.includes("Reporting Hierarchy-Edit") && <EditButton href={route("reporting.edit",{reporting: data.id,})}/>}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                        
                    </table>
                </div>
            </div>
        </Layout>
    );
}
