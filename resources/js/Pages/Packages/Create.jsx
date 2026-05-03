import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import TinymceEditor from "@/Components/Editor/TinymceEditor";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";

export default function Create() {
    const { errors, permissions, keywords } = usePage().props;
    const { data, setData, post, processing } = useForm({
        package_name: "",
        package_price: "",
        package_details: "",
        permissions: [], // 👈 Add this
    });

    const [selectAll, setSelectAll] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        post("/package");
    };

    const handleChange = (e) => {
        const value = e.target.value;
        const checked = e.target.checked;

        if (value === "all") {
            setSelectAll(checked);
            if (checked) {
                setData(
                    "permissions",
                    filteredPermissions.map((p) => p.name)
                );
            } else {
                setData("permissions", []);
            }
        } else {
            if (checked) {
                setData("permissions", [...data.permissions, value]);
            } else {
                setData(
                    "permissions",
                    data.permissions.filter(
                        (permission) => permission !== value
                    )
                );
            }
        }
    };
    const filteredPermissions = permissions.filter((permission) =>
        keywords.some((keyword) =>
            permission.name.toLowerCase().includes(keyword)
        )
    );

    // Group filtered permissions by their 'group' field
    const groupedPermissions = filteredPermissions.reduce((acc, permission) => {
        const group = permission.group || "Uncategorized"; // Default to 'Uncategorized' if no group exists
        if (!acc[group]) {
            acc[group] = [];
        }
        acc[group].push(permission);
        return acc;
    }, {});

    const handleGroupChange = (e, group) => {
        const checked = e.target.checked;

        if (checked) {
            setData("permissions", [
                ...data.permissions,
                ...groupedPermissions[group].map(
                    (permission) => permission.name
                ),
            ]);
        } else {
            setData(
                "permissions",
                data.permissions.filter(
                    (permission) =>
                        !groupedPermissions[group].some(
                            (p) => p.name === permission
                        )
                )
            );
        }
    };

    const handleIndividualPermissionChange = (e) => {
        const permission = e.target.value;
        const checked = e.target.checked;

        if (checked) {
            setData("permissions", [...data.permissions, permission]);
        } else {
            setData(
                "permissions",
                data.permissions.filter((p) => p !== permission)
            );
        }
    };

    const isGroupSelected = (group) => {
        const groupPermissions = groupedPermissions[group];
        return groupPermissions.every((permission) =>
            data.permissions.includes(permission.name)
        );
    };

    useEffect(() => {
        const allSelected =
            filteredPermissions.length === data.permissions.length;
        setSelectAll(allSelected);
    }, [data.permissions, filteredPermissions.length]);
    return (
        <Layout>
            <Head title="Add Package"></Head>
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Add Package</h1>
                </div>

                {Object.keys(errors).length > 0 && (
                    <div className="alert alert-danger">
                        <strong>Whoops!</strong> There were some problems with
                        your input.
                        <br />
                        <br />
                        <ul>
                            {Object.values(errors).map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    </div>
                )}
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit} encType="multipart/form-data">
                        <div className="row justify-content-center">
                            <div className="form-group pb-2">
                                <label className="my-2">Package Name:</label>
                                <input
                                    type="text"
                                    name="package_name"
                                    value={data.package_name}
                                    onChange={(e) =>
                                        setData("package_name", e.target.value)
                                    }
                                    className="form-control"
                                    placeholder="Name"
                                />
                                {errors.package_name && (
                                    <span className="text-danger">
                                        {errors.package_name}
                                    </span>
                                )}
                            </div>
                            <div className="form-group pb-2">
                                <label className="my-2">Package Price:</label>
                                <input
                                    type="text"
                                    name="package_price"
                                    value={data.package_price}
                                    onChange={(e) =>
                                        setData("package_price", e.target.value)
                                    }
                                    className="form-control"
                                    placeholder="Amount"
                                />
                                {errors.package_price && (
                                    <span className="text-danger">
                                        {errors.package_price}
                                    </span>
                                )}
                            </div>
                            <div className="form-group pb-2">
                                <label className="my-2">Package Details:</label>
                                <textarea
                                    className="form-control"
                                    id="package_details"
                                    name="package_details"
                                    value={data.package_details}
                                    onChange={(e) =>
                                        setData(
                                            "package_details",
                                            e.target.value
                                        )
                                    }
                                />
                                {errors.package_details && (
                                    <span className="text-danger">
                                        {errors.package_details}
                                    </span>
                                )}
                            </div>
                            <div className="m-2">
                                <div className="row">
                                    <div className="fs-3">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            value="all"
                                            checked={selectAll}
                                            onChange={handleChange}
                                        />
                                        <label className="form-check-label mx-1">
                                            Select All Permission
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="row">
                                    {Object.keys(groupedPermissions).map(
                                        (group) => (
                                            <div
                                                key={group}
                                                className="col-md-4"
                                            >
                                                <div className="bg-light p-2 fs-4">
                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        value={group}
                                                        checked={isGroupSelected(
                                                            group
                                                        )}
                                                        onChange={(e) =>
                                                            handleGroupChange(
                                                                e,
                                                                group
                                                            )
                                                        }
                                                    />
                                                    <label className="form-check-label mx-1">
                                                        {group}
                                                    </label>
                                                </div>
                                                <div className="row mx-2 p-3">
                                                    {groupedPermissions[
                                                        group
                                                    ].map((permission) => {
                                                        // Extract only the part after the last '-' in the name
                                                        const permissionDisplayName =
                                                            permission.name
                                                                .split("-")
                                                                .pop();
                                                        return (
                                                            <div
                                                                key={
                                                                    permission.id
                                                                }
                                                                className=""
                                                            >
                                                                <input
                                                                    type="checkbox"
                                                                    id={`permission-${permission.id}`}
                                                                    className="form-check-input"
                                                                    value={
                                                                        permission.name
                                                                    }
                                                                    onChange={
                                                                        handleIndividualPermissionChange
                                                                    }
                                                                    checked={data.permissions.includes(
                                                                        permission.name
                                                                    )}
                                                                />
                                                                <label
                                                                    htmlFor={`permission-${permission.id}`}
                                                                    className="form-check-label mx-1"
                                                                >
                                                                    {
                                                                        permissionDisplayName
                                                                    }
                                                                </label>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            <div
                                className="col-xs-12 mt-3 mb-3 text-center"
                                id="btnindex"
                            >
                                <BackButton href={route("package.index")} />
                                <SubmitButton processing={processing} />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
