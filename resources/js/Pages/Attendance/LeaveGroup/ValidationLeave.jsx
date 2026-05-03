import React, { useState } from "react";
import { Head, useForm, usePage, router } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import Select from "react-select";
import Toaster from "@/Components/Toaster";

export default function ValidationLeave() {
    const { flash, groups } = usePage().props;
    const { data, setData, post, put, reset, processing, errors } = useForm({
        // id: null,
        name: "",
        description: "",
        starting_month: "January",
        validate_with: "attendance",
    });

    const [editMode, setEditMode] = useState(false);

    const monthOptions = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ].map((m) => ({ value: m, label: m }));

    const validateOptions = [
        { value: "attendance", label: "Attendance" },
        { value: "holiday_calender", label: "Holiday Calendar" },
    ];

    const handleSave = (e) => {
        e.preventDefault();
        if (editMode && data.id) {
            put(route("leave-groups.update", data.id));
        } else {
            post(route("storeweekend"));
        }
        setEditMode(false);
        reset();
    };

    const handleEdit = (group) => {
        setEditMode(true);
        setData({
            id: group.id,
            name: group.name,
            description: group.description,
            starting_month: group.starting_month,
            validate_with: group.validate_with,
        });
    };

    const handleDelete = (id) => {
        if (confirm("Are you sure to delete this group?")) {
            router.delete(route("leave-groups.destroy", id));
        }
    };

    return (
        <Layout>
            <Toaster message={flash?.success} type={flash?.type} />
            <Head title="Leave Group Definition" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Leave Group Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSave} className="space-y-4">
                        <div className="row">
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label col-md-3">
                                    Leave Group Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <p className="text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label col-md-3">
                                    Description
                                </label>
                                <textarea
                                    className="form-control"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                />
                            </div>

                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label col-md-3">
                                    Starting Month
                                </label>
                                <Select
                                    className="w-100"
                                    value={
                                        monthOptions.find(
                                            (opt) =>
                                                opt.value ===
                                                data.starting_month
                                        ) || null
                                    }
                                    onChange={(selected) =>
                                        setData(
                                            "starting_month",
                                            selected ? selected.value : ""
                                        )
                                    }
                                    options={monthOptions}
                                    placeholder="Select Starting Month"
                                />
                            </div>

                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label col-md-3">
                                    Validate Leave With
                                </label>
                                <Select
                                    className="w-100"
                                    value={
                                        validateOptions.find(
                                            (opt) =>
                                                opt.value === data.validate_with
                                        ) || null
                                    }
                                    onChange={(selected) =>
                                        setData(
                                            "validate_with",
                                            selected ? selected.value : ""
                                        )
                                    }
                                    options={validateOptions}
                                    placeholder="Select Validation Type"
                                />
                                {errors.validate_with && (
                                    <p className="text-danger">
                                        {errors.validate_with}
                                    </p>
                                )}

                                {errors.validate_with && (
                                    <p className="text-red-500">
                                        {errors.validate_with}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-2 mt-4 text-center">
                            <button
                                type="submit"
                                className="btn btn-success border rounded-3 shadow-lg me-2"
                                disabled={processing}
                            >
                                {processing
                                    ? editMode
                                        ? "Updating..."
                                        : "Saving..."
                                    : editMode
                                    ? "Update"
                                    : "Save"}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    reset();
                                    setEditMode(false);
                                }}
                                className="btn btn-dark border rounded-3 shadow-lg"
                            >
                                Reset
                            </button>
                        </div>
                    </form>

                    <h3 className="mt-6 text-lg font-bold">
                        Existing Leave Groups
                    </h3>
                    <ul className="mt-2 space-y-2">
                        {groups.map((group) => (
                            <li
                                key={group.id}
                                className="flex justify-between items-center border p-2 rounded"
                            >
                                <div>
                                    <p className="font-semibold">
                                        {group.name}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {group.starting_month} |{" "}
                                        {group.validate_with}
                                    </p>
                                </div>
                                <div className="flex gap-2 text-center">
                                    <button
                                        onClick={() => handleEdit(group)}
                                        className="btn btn-secondary border rounded-3 shadow-lg me-2"
                                    >
                                        Edit
                                    </button>
                                    {/* <EditButton
                                        onClick={() => handleEdit(group)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                                    /> */}
                                    <button
                                        onClick={() => handleDelete(group.id)}
                                        className="btn btn-danger border rounded-3 shadow-lg"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Layout>
    );
}
