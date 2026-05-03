import React from "react";
import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";

export default function shiftPolicy() {
    // Get employees from Inertia props
    const { employees } = usePage().props;

    // Form state management
    const { data, setData, post, processing, errors } = useForm({
        shiftName: "",
        employee_id: [], // For multi-selection
        // in_time: new Date(),
        out_time: "" /*new Date()*/,
        date: "" /*new Date()*/,
    });

    // Prepare options for Select
    const employeeOptions = employees.map((employee) => ({
        value: employee.id,
        label: `${employee.first_name} ${employee.last_name} (${employee.employee_id})`,
    }));

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("attendance.store"));
    };

    return (
        <Layout>
            <Head title="Manual Attendance"></Head>
            <div
                className="row w-75 m-auto"
            >
                <div className="align-items-center" id="title">
                    <h1 className="text-center mb-3">Add Shift Policy</h1>

                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Shift Name</label>
                                <input
                                    type="text" // Time-only input
                                    name="shiftName"
                                    className="form-control"
                                    value={data.shiftName}
                                    onChange={(e) =>
                                        setData("shiftName", e.target.value)
                                    }
                                />
                                {errors.shiftName && (
                                    <div className="text-danger">
                                        {errors.shiftName}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Short Name</label>
                                <input
                                    type="text" // Time-only input
                                    name="shortName"
                                    className="form-control"
                                    value={data.shortName}
                                    onChange={(e) =>
                                        setData("shortName", e.target.value)
                                    }
                                />
                                {errors.shortName && (
                                    <div className="text-danger">
                                        {errors.shortName}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3" hidden>
                                <label className="form-label">Employees</label>
                                <Select
                                    isMulti
                                    options={employeeOptions}
                                    onChange={(selected) =>
                                        setData(
                                            "employee_id",
                                            selected.map((s) => s.value)
                                        )
                                    }
                                    placeholder="Select Employees"
                                    className="form-control"
                                />
                                {errors.employee_id && (
                                    <div className="text-danger">
                                        {errors.employee_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Crose Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={data.date}
                                    onChange={(e) =>
                                        setData("date", e.target.value)
                                    }
                                />
                                {errors.date && (
                                    <div className="text-danger">
                                        {errors.date}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Shift Start</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Shift End</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.out_time}
                                    onChange={(e) =>
                                        setData("out_time", e.target.value)
                                    }
                                />
                                {errors.out_time && (
                                    <div className="text-danger">
                                        {errors.out_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Shift Closing</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.out_time}
                                    onChange={(e) =>
                                        setData("out_time", e.target.value)
                                    }
                                />
                                {errors.out_time && (
                                    <div className="text-danger">
                                        {errors.out_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Grace Minutes</label>
                                <input
                                    type="text" // Time-only input
                                    name="shortName"
                                    className="form-control"
                                    value={data.shortName}
                                    onChange={(e) =>
                                        setData("shortName", e.target.value)
                                    }
                                />
                                {errors.shortName && (
                                    <div className="text-danger">
                                        {errors.shortName}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Exit Buffer Minutes</label>
                                <input
                                    type="text" // Time-only input
                                    name="shortName"
                                    className="form-control"
                                    value={data.shortName}
                                    onChange={(e) =>
                                        setData("shortName", e.target.value)
                                    }
                                />
                                {errors.shortName && (
                                    <div className="text-danger">
                                        {errors.shortName}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Lounch Time Start</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Lounch Time End</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Early Out Start</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Early Restriction Start</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Shift Type</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="fixed">Fixed</option>
                                    <option value="separate">Separate</option>
                                    <option value="absent">Absent</option>
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Tiffin Break Start</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Tiffin Break End</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Dinner Break Start</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Dinner Break End</label>
                                <input
                                    type="time" // Time-only input
                                    className="form-control"
                                    value={data.in_time}
                                    onChange={(e) =>
                                        setData("in_time", e.target.value)
                                    }
                                />
                                {errors.in_time && (
                                    <div className="text-danger">
                                        {errors.in_time}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">In Time Buffer</label>
                                <input
                                    type="text" // Time-only input
                                    name="shortName"
                                    className="form-control"
                                    value={data.shortName}
                                    onChange={(e) =>
                                        setData("shortName", e.target.value)
                                    }
                                />
                                {errors.shortName && (
                                    <div className="text-danger">
                                        {errors.shortName}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">In Access Control</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="yes">Yes</option>
                                    <option value="no" selected>No</option>
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Allow of Before Shift Start</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="yes">Yes</option>
                                    <option value="no" selected>No</option>
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Deduct Tiffin Time</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="yes">Yes</option>
                                    <option value="no" selected>No</option>
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Deduct Dinner Time</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="yes">Yes</option>
                                    <option value="no" selected>No</option>
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Bonus Dinner Time</label>
                                <input
                                    type="text" // Time-only input
                                    name="shortName"
                                    className="form-control"
                                    placeholder="Minutes"
                                    value={data.shortName}
                                    onChange={(e) =>
                                        setData("shortName", e.target.value)
                                    }
                                />
                                {errors.shortName && (
                                    <div className="text-danger">
                                        {errors.shortName}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Night Allowance Applicable</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="yes">Yes</option>
                                    <option value="no" selected>No</option>
                                </select>
                            </div>
                            <div className="mb-3 col-md-3">
                                <label className="form-label">Status</label>
                                <select
                                    name="isNextDay"
                                    className="form-control"
                                    value={data.status}
                                    // onChange={handleChange}
                                >
                                    {/* {companies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.hierarchy_name}
                                        </option>
                                    ))} */}
                                    <option value="">------ Select ------</option>
                                    <option value="1" selected>Active</option>
                                    <option value="0">Inactive</option>
                                    <option value="2">Cencle</option>
                                </select>
                            </div>
                            
                        </div>
                        <div className="text-center">
                            <button
                                type="submit"
                                className="btn btn-primary w-50"
                                disabled={processing}
                            >
                                Create
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
