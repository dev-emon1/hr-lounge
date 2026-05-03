import Layout from "@/Layouts/Layout";
import { Head, useForm } from "@inertiajs/react";
import React from "react";
import AllEmployee from "./AllEmployee";
import BackButton from "@/Components/Button/BackButton";
import Select from "react-select";

export default function Create({ employees, company_hierarchies }) {
    const { data, setData, post, processing, errors } = useForm({
        year: "",
        display_name: "",
        active_for_all: false,
        selected_employees: false,
        employees: [],
        status: false,
    });

    // Generate previous 10 and next 10 years
    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from({ length: 21 }, (_, i) => {
        const year = currentYear - 10 + i;
        return { value: year, label: year.toString() };
    });

    const handleRadioChange = (option) => {
        setData({
            ...data,
            active_for_all: option === "all",
            selected_employees: option === "selected",
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("leaveYear.store"), { data });
    };

    const handleSelectedEmployees = (selectedEmployees) => {
        const employeeIds = selectedEmployees.map((emp) => emp.id);
        setData("employees", employeeIds);
    };

    return (
        <Layout>
            <Head title="Add Leave Year" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Leave Year Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Year</label>
                                <Select
                                    className="w-100"
                                    value={
                                        yearOptions.find(
                                            (opt) => opt.value === data.year
                                        ) || {
                                            value: currentYear,
                                            label: currentYear.toString(),
                                        }
                                    }
                                    onChange={(selected) =>
                                        setData(
                                            "year",
                                            selected
                                                ? selected.value
                                                : currentYear
                                        )
                                    }
                                    options={yearOptions}
                                    placeholder="Select Year"
                                />

                                {errors.year && (
                                    <div className="text-danger">
                                        {errors.year}
                                    </div>
                                )}
                            </div>

                            <div className="mb-3 col-md-12">
                                <label className="form-label">Name</label>
                                <textarea
                                    name="display_name"
                                    value={data.display_name}
                                    onChange={(e) =>
                                        setData("display_name", e.target.value)
                                    }
                                    className="form-control"
                                />
                                {errors.display_name && (
                                    <div className="text-danger">
                                        {errors.display_name}
                                    </div>
                                )}
                            </div>

                            <div className="col-md-12 d-flex">
                                <p className="form-label m-2">Active Status</p>
                                <input
                                    type="checkbox"
                                    name="status"
                                    checked={data.status}
                                    onChange={(e) =>
                                        setData("status", e.target.checked)
                                    }
                                />
                                {errors.status && (
                                    <div className="text-danger">
                                        {errors.status}
                                    </div>
                                )}
                            </div>

                            <div className="align-items-center d-flex m-2">
                                <div className="col-md-6">
                                    <input
                                        type="radio"
                                        name="active_for_all"
                                        checked={data.active_for_all}
                                        onChange={() =>
                                            handleRadioChange("all")
                                        }
                                    />
                                    <label className="form-label m-2">
                                        Active for All Employees
                                    </label>
                                    {errors.active_for_all && (
                                        <div className="text-danger">
                                            {errors.active_for_all}
                                        </div>
                                    )}
                                </div>
                                <div className="col-md-6">
                                    <input
                                        type="radio"
                                        name="selected_employees"
                                        checked={data.selected_employees}
                                        onChange={() =>
                                            handleRadioChange("selected")
                                        }
                                        data-bs-toggle="modal"
                                        data-bs-target="#addEmployee"
                                    />
                                        <span className="ms-2">
                                            <i className="fa-solid fa-magnifying-glass"></i>
                                        </span>
                                    <label className="form-label m-2">
                                        Selected Employees 
                                    </label>
                                    {errors.employee_selection && (
                                        <div className="text-danger">
                                            {errors.employee_selection}
                                        </div>
                                    )}
                                    <AllEmployee
                                        employees={employees}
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
                        <div className="m-3 text-center" id="btnindex">
                            <BackButton href={route("leaveYear.index")} />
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
