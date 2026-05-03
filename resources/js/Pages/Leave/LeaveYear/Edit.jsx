import React from "react";
import { useForm, usePage, Head, Link } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import AllEmployee from "./EditAllEmployee";

export default function Edit() {
    const {
        leaveYear,
        employees,
        selectedEmployees,
        company_hierarchies,
        flash,
    } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        year: leaveYear.year,
        display_name: leaveYear.display_name || "",
        active_for_all: leaveYear.active_for_all,
        selected_employees: selectedEmployees || [],
        status: leaveYear.status === 1 ? true : false, // Ensure it's boolean
        employees: selectedEmployees || [], // Initialize with selected employees
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    const handleRadioChange = (option) => {
        setData({
            ...data,
            active_for_all: option === "all",
            selected_employees: option === "selected" ? data.employees : [],
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Ensure selected_employees is correctly included in the form data
        const formData = {
            ...data,
            selected_employees: data.selected_employees || [],
        };

        console.log(formData); // Log the data to verify that the employee IDs are correctly populated

        // Send the PUT request with the correct form data
        put(route("leaveYear.update", leaveYear.id), formData);
    };

    const handleSelectedEmployees = (selectedEmployees) => {
        // console.log('selected',selectedEmployees); // Log the selectedEmployees array
        const employeeIds = selectedEmployees; // Ensure employee IDs are extracted
        // console.log(employeeIds); // Log to verify the employee IDs
        setData({
            ...data,
            selected_employees: employeeIds, // Set the employee IDs
            employees: employeeIds, // Optionally, you can also update the employees state
        });
    };

    return (
        <Layout>
            <Head title="Edit Leave Year" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Leave Year Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Year Input */}
                            <div className="mb-3">
                                <label className="form-label">Year</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={data.year}
                                    onChange={(e) =>
                                        setData("year", e.target.value)
                                    }
                                />
                                {errors.year && (
                                    <div className="text-danger">
                                        {errors.year}
                                    </div>
                                )}
                            </div>

                            {/* Display Name */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Display Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.display_name}
                                    onChange={(e) =>
                                        setData("display_name", e.target.value)
                                    }
                                />
                            </div>
                            <div className="col-md-12 d-flex">
                                <p className="form-label m-2">Active Status</p>
                                <input
                                    type="checkbox"
                                    name="status"
                                    checked={data.status === true} // Ensure it’s boolean
                                    onChange={(e) =>
                                        setData(
                                            "status",
                                            e.target.checked ? true : false
                                        )
                                    }
                                />
                            </div>
                            <div className="d-flex m-2">
                                <div className="col-md-6">
                                    <input
                                        type="radio"
                                        checked={data.active_for_all}
                                        onChange={() =>
                                            handleRadioChange("all")
                                        }
                                    />
                                    <label className="ms-2">
                                        Active for All
                                    </label>
                                </div>
                                <div className="col-md-6">
                                    <input
                                        type="radio"
                                        checked={!data.active_for_all}
                                        onChange={() =>
                                            handleRadioChange("selected")
                                        }
                                        data-bs-toggle="modal"
                                        data-bs-target="#addEmployee"
                                    />
                                    <label className="form-label m-2">
                                        Selected Employees
                                    </label>
                                    <AllEmployee
                                        employees={employees}
                                        selectedEmployees={selectedEmployees}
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
                            <Link
                                href={route("leaveYear.index")}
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
