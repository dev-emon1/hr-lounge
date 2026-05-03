import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
import React from "react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        type: "",
        leave_amount: "",
        display_color: "",
        exclude_in_leave: false,
        repeat_when_export: false,
    });

    // console.log(data);

    const typeOptions = [
        { value: "working_day", label: "Working Day" },
        { value: "full_day_holiday", label: "Full Day Holiday" },
        { value: "half_day_holiday", label: "Half Day Holiday" },
        { value: "special_holiday", label: "Special Holiday" },
    ];
    const selectStyles = {
        control: (base) => ({
            ...base,
            borderColor: "#ced4da",
            minHeight: "38px",
            boxShadow: "none",
            "&:hover": { borderColor: "#86b7fe" },
        }),
        valueContainer: (base) => ({
            ...base,
            padding: "0 8px",
        }),
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("holidayType.store"));
    };

    return (
        <Layout>
            <Head title="Add Holiday Type" />
            <div className="row w-75 m-auto">
                <div id="title">
                    <h1 className="h2">Holiday Type Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Leave Name */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Leave Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.name && (
                                    <div className="text-danger small">
                                        {errors.name}
                                    </div>
                                )}
                            </div>

                            {/* Description */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={data.description}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.description && (
                                    <div className="text-danger small">
                                        {errors.description}
                                    </div>
                                )}
                            </div>

                            {/* Day Type */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Day Type</label>
                                <Select
                                    className="w-100"
                                    styles={selectStyles}
                                    value={
                                        typeOptions.find(
                                            (opt) => opt.value === data.type
                                        ) || null
                                    }
                                    onChange={(selected) =>
                                        setData(
                                            "type",
                                            selected ? selected.value : ""
                                        )
                                    }
                                    options={typeOptions}
                                    placeholder="Select Type"
                                />

                                {errors.type && (
                                    <div className="text-danger small mt-1">
                                        {errors.type}
                                    </div>
                                )}
                            </div>

                            {/* Leave Amount */}
                            <div className="mb-3 col-md-6" hidden>
                                <label
                                    htmlFor="leave_amount"
                                    className="form-label"
                                >
                                    Leave Amount
                                </label>
                                <input
                                    type="number"
                                    name="leave_amount"
                                    value={data.leave_amount}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors.leave_amount && (
                                    <div className="text-danger small">
                                        {errors.leave_amount}
                                    </div>
                                )}
                            </div>

                            {/* Display Color */}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">
                                    Display Color
                                </label>
                                <input
                                    type="color"
                                    name="display_color"
                                    value={data.display_color}
                                    onChange={handleChange}
                                    className="form-control w-25"
                                />
                                {errors.display_color && (
                                    <div className="text-danger small">
                                        {errors.display_color}
                                    </div>
                                )}
                            </div>

                            {/* Exclude in Leave Checkbox */}
                            <div className="col-md-6 d-flex text-center">
                                <input
                                    type="checkbox"
                                    name="exclude_in_leave"
                                    checked={data.exclude_in_leave}
                                    onChange={handleChange}
                                    className="me-2"
                                />
                                <label className="form-label mt-2">
                                    Exclude in Holiday as Leave
                                </label>
                            </div>

                            {/* Repeat When Exporting Checkbox */}
                            <div className="col-md-6 d-flex align-items-center">
                                <input
                                    type="checkbox"
                                    name="repeat_when_export"
                                    checked={data.repeat_when_export}
                                    onChange={handleChange}
                                    className="me-2"
                                />
                                <label className="form-label mt-2">
                                    Repeat when exporting
                                </label>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="m-3 text-center">
                            <Link
                                href={route("holidayType.index")}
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
