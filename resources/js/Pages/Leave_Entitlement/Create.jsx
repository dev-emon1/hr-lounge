import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import EmployeeList from "./EmployeeList"; // Assuming you have an EmployeeList component
import EntitledEmployees from "./EntitledEmployees";

export default function Create() {
    const { year, CGroup, leavePolicy,entitledEmployees , employee, company_hierarchies } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        leave_year_id: "",
        calendar_group_id: "",
        leave_policy_id: "",
        employees: [],
        eligibility_criteria: false,
    });

    // console.log(employee);

    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };
    const handleSelectedEmployees = (selectedEmployees) => {
        // console.log(selectedEmployees);

        const employeeIds = selectedEmployees.map((emp) => emp.id); // Extract only employee IDs
        // console.log(employeeIds);

        setData("employees", employeeIds);
        // console.log(employeeIds); // Check if only IDs are being stored
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("leaveEntitlement.store")); // adjust route name accordingly
    };

    return (
        <Layout>
            <Head title="Employee leave entitlement" />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Employee Leave Entitlements</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Leave Year */}
                            <div className="mb-3 d-flex align-items-center col-md-6">
                                <label className="form-label me-2 col-md-3">
                                    Leave Year
                                </label>
                                <select
                                    name="leave_year_id"
                                    className="form-control"
                                    value={data.leave_year_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Type</option>
                                    {year.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.year}
                                        </option>
                                    ))}
                                </select>
                                {errors.leave_year_id && (
                                    <div className="text-danger small">
                                        {errors.leave_year_id}
                                    </div>
                                )}
                            </div>
                            {/* Leave Calendar Group */}
                            <div className="mb-3 d-flex align-items-center col-md-6">
                                <label className="form-label me-2 col-md-3">
                                    Leave Calendar Group
                                </label>
                                <select
                                    name="calendar_group_id"
                                    className="form-control"
                                    value={data.calendar_group_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Type</option>
                                    {CGroup.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.calendar_group_id && (
                                    <div className="text-danger small">
                                        {errors.calendar_group_id}
                                    </div>
                                )}
                            </div>

                            {/* Leave Policy */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">
                                    Leave Policy
                                </label>
                                <select
                                    name="leave_policy_id"
                                    className="form-control"
                                    value={data.leave_policy_id}
                                    onChange={handleChange}
                                >
                                    <option value="">
                                        Select Leave Policy
                                    </option>
                                    {leavePolicy.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.leave_policy_id && (
                                    <div className="text-danger small">
                                        {errors.leave_policy_id}
                                    </div>
                                )}
                            </div>

                            {/* Eligibility_criteria Checkbox */}
                            <div className="col-md-6 d-flex text-center">
                                <input
                                    type="checkbox"
                                    name="eligibility_criteria"
                                    checked={data.eligibility_criteria}
                                    onChange={handleChange}
                                    className="me-2"
                                />
                                <label className="form-label mt-2">
                                    Is Eligible?
                                </label>
                            </div>
                            {/* Entitlement Criteria */}
                            <div className="my-3">
                                <label className="form-label fw-normal">
                                    Entitlement Criteria
                                </label>
                                <div className="d-flex gap-2">
                                    <button
                                        type="button"
                                        className="btn btn-success rounded"
                                        data-bs-toggle="modal"
                                        data-bs-target="#entitledEmployee"
                                        onClick={() =>
                                            console.log(
                                                "Show Entitled Employees clicked"
                                            )
                                        }
                                    >
                                        Show Entitled Employees
                                    </button>
                                    <EntitledEmployees 
                                    entitledEmployees={entitledEmployees}
                                    company_hierarchies={company_hierarchies}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-success rounded"
                                        data-bs-toggle="modal"
                                        data-bs-target="#addEmployee"
                                    >
                                        Get Employees to Entitle
                                    </button>
                                    <EmployeeList
                                        employees={employee}
                                        company_hierarchies={
                                            company_hierarchies
                                        }
                                        onSelectEmployees={
                                            handleSelectedEmployees
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="m-3 text-center">
                            <Link
                                href={route("dayTypes.index")}
                                className="btn btn-danger mx-2"
                            >
                                Back
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={processing}
                            >
                                {processing ? "Submitting..." : "Submit"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
