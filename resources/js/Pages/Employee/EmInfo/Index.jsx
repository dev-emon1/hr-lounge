
import AddButton from "@/Components/Button/AddButton";
import DownloadButton from "@/Components/Button/DownloadButton";
import EditButton from "@/Components/Button/EditButton";
import PrintButton from "@/Components/Button/PrintButton";
import ShowButton from "@/Components/Button/ShowButton";
import TrashButton from "@/Components/Button/TrashButton";
import EmployeeFilter from "@/Components/Employee/EmployeeFilter";
import EmployeeStatus from "@/Components/Employee/EmployeeStatus";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useMemo, useState } from "react";
import { useRef } from "react";

export default function Index() {
    const { permissions } = usePage().props;
    const {
        users,
        employees,
        company_hierarchies,
        company_definitions,
        flash,
    } = usePage().props;
    const catId = employees.length > 0 ? employees[0].sub_cat_id : null;
    console.log(employees);
    
    const [Items, setFilteredEmployees] = useState(employees);
    const [filter, setFilter] = useState("all");
    const handleFilterChange = (filterType) => {
        setFilter(filterType);

        switch (filterType) {
            case "active":
                setFilteredEmployees(
                    employees.filter((emp) => emp.status === 1)
                );
                break;
            case "inactive":
                setFilteredEmployees(
                    employees.filter((emp) => emp.status === 0)
                );
                break;
            default:
                setFilteredEmployees(employees);
                break;
        }
    };


    const name = (id) => {
        const item = users.find((user) => user.id === id);
        return item ? item.name : "N/A";
    };
    const getFullName = useMemo(
        () => (firstName, lastName) => {
            return `${firstName || ""} ${lastName || ""}`.trim();
        },
        []
    );
    const getHierarchyName = (id) => {
        const item = company_hierarchies.find(
            (item) => String(item.id) === String(id)
        );
        return item ? item.hierarchy_name : "N/A";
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
            <Toaster message={flash.success} type={flash.type} />
            <Head title="Employee List"></Head>
            <div className="row">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Employee List</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("Employee-Create") && (
                                <AddButton href={route("users.create")}></AddButton>
                            )}
                            {/* {permissions.includes("Employee-Delete") && (
                                <TrashButton href={route("employee.trash")}></TrashButton>
                            )} */}
                        </div>
                    </div>
                </div>
                <div className="table-responsive">
                    <EmployeeFilter
                        filter={filter}
                        onFilterChange={handleFilterChange}
                    />
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Date of Join</th>
                                <th>Group</th>
                                <th>Company</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{data.employee_id}</td>
                                        <td>
                                            {getFullName(
                                                data.first_name,
                                                data.last_name
                                            ) || name(data.user_id)}
                                        </td>
                                        <td>{data.date_of_join}</td>
                                        <td>
                                            {data.workstation_details
                                                ? getHierarchyName(
                                                      JSON.parse(
                                                          data.workstation_details
                                                      ).group_id
                                                  )
                                                : "N/A"}
                                        </td>
                                        <td>
                                            {data.workstation_details
                                                ? getHierarchyName(
                                                      JSON.parse(
                                                          data.workstation_details
                                                      ).company_id
                                                  )
                                                : "N/A"}
                                        </td>
                                        <td>
                                            {data.workstation_details
                                                ? getHierarchyName(
                                                      JSON.parse(
                                                          data.workstation_details
                                                      ).department_id
                                                  )
                                                : "N/A"}
                                        </td>
                                        <td><EmployeeStatus employeeId={data.id} initialStatus={data.status}></EmployeeStatus></td>
                                        <td id="btnindex">
                                            {permissions.includes("Employee-Edit") && <EditButton href={route("employee.edit",{employee: data.id,})}/>} 
                                            {permissions.includes("Employee-Read") && <ShowButton href={route("employee.show",{employee: data.id,})}/>} 
                                            <DownloadButton employee={data.id} />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
