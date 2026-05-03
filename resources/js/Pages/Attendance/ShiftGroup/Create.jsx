import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function Create() {
    const { employees } = usePage().props;
    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        cat_name: "",
        name: "",
        detail: "",
        employee_id: "",
    });
    // console.log(employees);

    // const Items = employees;
    const Items = Array.isArray(employees) ? employees : [];
    const name = (id) => {
        const item = employees.find((em) => em.user_id === id);
        return item ? `${item.first_name} ${item.last_name}` : "N/A";
    };

    const [selectedEmployees1, setSelectedEmployees1] = useState([]);
    const [tempSelected, setTempSelected] = useState([]);

    // Handle checkbox/radio button change in modal
    const handleCheckboxChange = (employee) => {
        const isChecked = tempSelected.includes(employee);
        if (isChecked) {
            setTempSelected(tempSelected.filter((item) => item !== employee));
        } else {
            setTempSelected([...tempSelected, employee]);
        }
    };
    const handleModalSubmit1 = () => {
        const employeeIds = tempSelected.map(
            (employee) => employee.employee_id
        );
        setSelectedEmployees1(tempSelected); // Save selected employees
        setData("employee_id", employeeIds); // Update form data with selected employees' IDs
        setTempSelected([]); // Reset temporary selection
        document.getElementById("exampleModal1").click(); // Close modal programmatically
    };

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = key === "image" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("shift-group.store"));
    };

    useEffect(() => {
        const $table = $("#example1");
        if ($table.length && Items.length > 0) {
            const table = $table.DataTable({
                pageLength: 5,
                lengthMenu: [
                    [5, 10, 20, -1],
                    [5, 10, 20, "All"],
                ],
            });
            return () => table.destroy(true); // Cleanup DataTable on unmount
        }
    }, [Items]); // Run this effect whenever Items changes

    return (
        <Layout>
            <Head title="Add Shift Group"></Head>
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Add Shift Group</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <label className="form-label">Shift Group Name</label>
                        <div className="mb-3">
                            <input
                                type="text"
                                name="name"
                                value={data.name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="form-control"
                            />
                            {errors.name && (
                                <span className="text-danger">
                                    {errors.name}
                                </span>
                            )}
                        </div>
                        <label className="form-label">
                            Shift Group Details
                        </label>
                        <div className="mb-3">
                            <textarea
                                type="text"
                                name="detail"
                                value={data.detail}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div>
                        <div className="tab-pane active" id="tab1" hidden>
                            <div className="text-end">
                                <button
                                    className="btn btn-success"
                                    data-bs-toggle="modal"
                                    data-bs-target="#exampleModal1"
                                    type="button"
                                >
                                    Add Employee
                                </button>
                            </div>
                            <table
                                className="table table-bordered table-hover dt-responsive w-100 text-center"
                                id="example"
                            >
                                <thead>
                                    <tr>
                                        {/* <th id="si">SL NO.</th> */}
                                        <th>Employee ID</th>
                                        <th>Name</th>
                                        <th>Designation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedEmployees1 &&
                                    selectedEmployees1.length > 0 ? (
                                        selectedEmployees1.map(
                                            (data, index) => (
                                                <tr
                                                    key={data.id}
                                                    className="text-start"
                                                >
                                                    <td>
                                                        <input
                                                            type="text"
                                                            name={`employee_id[${index}]`}
                                                            value={
                                                                data.employee_id
                                                            }
                                                            disabled
                                                            className="border-0"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            name="user_id"
                                                            value={name(
                                                                data.user_id
                                                            )}
                                                            disabled
                                                            className="border-0"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            name="user_id"
                                                            value={
                                                                data.ctitle
                                                                    ?.name
                                                            }
                                                            disabled
                                                            className="border-0"
                                                        />
                                                    </td>
                                                </tr>
                                            )
                                        )
                                    ) : (
                                        <tr>
                                            <td colSpan="3">No data found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="m-3 text-center" id="btnindex">
                            <Link
                                href={route("shift-group.index")}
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

            {/* Modal */}
            <div
                className="modal fade"
                id="exampleModal1"
                tabIndex={-1}
                role="dialog"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog pt-5" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">
                                Employee Select
                            </h5>
                            <button
                                type="button"
                                className="close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                                <span aria-hidden="true">×</span>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="pt-2">
                                <table
                                    className="table table-striped table-hover"
                                    id="example1"
                                >
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Designation</th>
                                            <th>Select</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Items.length > 0 ? (
                                            Items.map((data, index) => (
                                                <tr key={data.id}>
                                                    <td>{data.employee_id}</td>
                                                    <td>
                                                        {name(data.user_id)}
                                                    </td>
                                                    <td>
                                                        {data.ctitle
                                                            ? data.ctitle.name
                                                            : "N/A"}
                                                    </td>
                                                    <td className="text-center">
                                                        <input
                                                            type="checkbox"
                                                            checked={tempSelected.includes(
                                                                data
                                                            )}
                                                            onChange={() =>
                                                                handleCheckboxChange(
                                                                    data
                                                                )
                                                            }
                                                        />
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4">
                                                    No Data found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleModalSubmit1}
                            >
                                Select
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
