import React, { useState } from "react";
import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import Toaster from "@/Components/Toaster";
import Select from "react-select";
import { useEffect } from "react";

export default function LeaveApplication() {
    const { flash, LeaveEntitlement, employees, leaveTypes, LeaveAplication } =
        usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        leavePolicyId: "",
        leaveType: "",
        fromDate: "",
        toDate: "",
        attachment: null,
        reasonForLeave: "",
        coveringEmployee: "",
    });

    const getFullName = (firstName, lastName) =>
        `${firstName || ""} ${lastName || ""}`.trim();

    // Generate employee options for the select input
    const employeeOptions = employees.map((emp) => ({
        value: emp.id,
        label: getFullName(emp.first_name, emp.last_name),
    }));

    const selectedEmployeeOption = employeeOptions.find(
        (option) => option.value === data.coveringEmployee
    );

    const selectedEmployeeIds = data.coveringEmployee;

    const filteredPolicy = LeaveEntitlement.filter((item) =>
        item.employees.some((emp) => emp.id === data.coveringEmployee)
    );

    const leaveTypeOptions = leaveTypes.filter(
        (item) => item.leave_policy_id === Number(data.leavePolicyId)
    );

    // console.log("leaveTypes", leaveTypeOptions);

    useEffect(() => {
        if (filteredPolicy.length === 1) {
            setData("leavePolicyId", filteredPolicy[0].leave_policy.id);
        } else {
            setData("leavePolicyId", ""); // clear if none or multiple
        }
    }, [data.coveringEmployee]);
    // console.log("policy Option:", leavePolicies);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("leaveApplication.store"));
    };

    const handleFileChange = (e) => {
        setData("attachment", e.target.files[0]);
    };

    return (
        <Layout title="Leave Application">
            <Toaster message={flash?.success} type={flash?.type} />
            {Object.values(errors).length > 0 && (
                <div className="alert alert-danger">
                    <ul className="mb-0">
                        {Object.values(errors).map((err, index) => (
                            <li key={index}>{err}</li>
                        ))}
                    </ul>
                </div>
            )}
            <Head title="Leave Application" />

            <div className="row w-100 m-auto">
                <h4 className="mb-4">Leave Application</h4>

                <div className="row">
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-body">
                                <form onSubmit={handleSubmit}>
                                    {/* Covering Employee */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Covering Employee
                                        </label>
                                        <Select
                                            className="form-control"
                                            value={
                                                selectedEmployeeOption || null
                                            }
                                            onChange={(selectedOption) =>
                                                setData(
                                                    "coveringEmployee",
                                                    selectedOption?.value || ""
                                                )
                                            }
                                            options={employeeOptions}
                                            isClearable
                                            placeholder="Search Employee"
                                        />
                                        {errors.coveringEmployee && (
                                            <div className="text-danger mt-1">
                                                {errors.coveringEmployee}
                                            </div>
                                        )}
                                    </div>

                                    {/* Leave Policy */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Leave Policy
                                        </label>
                                        {filteredPolicy.length > 0 ? (
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    filteredPolicy[0]
                                                        .leave_policy.name
                                                }
                                                disabled
                                            />
                                        ) : (
                                            <input
                                                type="text"
                                                className="form-control"
                                                value="No policy available for this employee"
                                                disabled
                                            />
                                        )}
                                    </div>

                                    {/* Leave Type (Searchable Dropdown) */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Leave Type
                                        </label>
                                        <Select
                                            className="form-control"
                                            value={
                                                leaveTypeOptions
                                                    .map((type) => ({
                                                        value: type.id,
                                                        label: type.name,
                                                    }))
                                                    .find(
                                                        (option) =>
                                                            option.value ===
                                                            Number(
                                                                data.leaveType
                                                            )
                                                    ) || null
                                            }
                                            onChange={(selectedOption) =>
                                                setData(
                                                    "leaveType",
                                                    selectedOption
                                                        ? selectedOption.value
                                                        : ""
                                                )
                                            }
                                            options={leaveTypeOptions.map(
                                                (type) => ({
                                                    value: type.id,
                                                    label: type.name,
                                                })
                                            )}
                                            isClearable
                                            placeholder="Select Leave Type"
                                        />
                                        {errors.leaveType && (
                                            <div className="text-danger mt-1">
                                                {errors.leaveType}
                                            </div>
                                        )}
                                    </div>

                                    {/* Date Range */}
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                From Date
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={data.fromDate}
                                                onChange={(e) =>
                                                    setData(
                                                        "fromDate",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.fromDate && (
                                                <div className="text-danger mt-1">
                                                    {errors.fromDate}
                                                </div>
                                            )}
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">
                                                To Date
                                            </label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={data.toDate}
                                                onChange={(e) =>
                                                    setData(
                                                        "toDate",
                                                        e.target.value
                                                    )
                                                }
                                            />
                                            {errors.toDate && (
                                                <div className="text-danger mt-1">
                                                    {errors.toDate}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* File Attachment */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Attachment
                                        </label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            onChange={handleFileChange}
                                        />
                                    </div>

                                    {/* Comments */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Reason for Leave
                                        </label>
                                        <textarea
                                            className="form-control"
                                            rows="3"
                                            value={data.reasonForLeave}
                                            onChange={(e) =>
                                                setData(
                                                    "reasonForLeave",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="text-center mt-4">
                                        <button
                                            type="reset"
                                            className="btn btn-secondary me-2"
                                            onClick={() =>
                                                setData({
                                                    leavePolicyId: "",
                                                    leaveType: "",
                                                    fromDate: "",
                                                    toDate: "",
                                                    attachment: null,
                                                    reasonForLeave: "",
                                                    coveringEmployee: "",
                                                })
                                            }
                                        >
                                            Reset
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-success"
                                            disabled={processing}
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Right column: Leave Balance */}
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">Leave Balance</h5>
                                <div className="table-responsive">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>Leave Type</th>
                                                <th>Prorated</th>
                                                <th>Entitlement</th>
                                                <th>Balance</th>
                                                <th>Utilized</th>
                                                <th>Pending Approval</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {leaveTypeOptions &&
                                            leaveTypeOptions.length > 0 ? (
                                                leaveTypeOptions.map(
                                                    (type, idx) => {
                                                        let totalUsableDays = 0;

                                                        if (
                                                            type.for_every_days >
                                                            0
                                                        ) {
                                                            totalUsableDays =
                                                                Math.floor(
                                                                    (365 /
                                                                        type.for_every_days) *
                                                                        (type.leave_days ??
                                                                            0)
                                                                );
                                                        } else {
                                                            totalUsableDays =
                                                                type.leave_days ??
                                                                0;
                                                        }

                                                        const approvedApplications =
                                                            LeaveAplication.filter(
                                                                (application) =>
                                                                    application.leave_type_id ===
                                                                        type.id &&
                                                                    application.status ===
                                                                        "approved"
                                                            );

                                                        const totalUsedDays =
                                                            approvedApplications.reduce(
                                                                (
                                                                    acc,
                                                                    application
                                                                ) => {
                                                                    const start =
                                                                        new Date(
                                                                            application.start_date
                                                                        );
                                                                    const end =
                                                                        new Date(
                                                                            application.end_date
                                                                        );
                                                                    const days =
                                                                        Math.ceil(
                                                                            (end -
                                                                                start) /
                                                                                (1000 *
                                                                                    60 *
                                                                                    60 *
                                                                                    24)
                                                                        ) + 1;
                                                                    return (
                                                                        acc +
                                                                        days
                                                                    );
                                                                },
                                                                0
                                                            );

                                                        const pendingApplications =
                                                            LeaveAplication.filter(
                                                                (application) =>
                                                                    application.leave_type_id ===
                                                                        type.id &&
                                                                    application.status ===
                                                                        "pending"
                                                            );

                                                        const approvalPendingCount =
                                                            pendingApplications.reduce(
                                                                (
                                                                    acc,
                                                                    application
                                                                ) => {
                                                                    const start =
                                                                        new Date(
                                                                            application.start_date
                                                                        );
                                                                    const end =
                                                                        new Date(
                                                                            application.end_date
                                                                        );
                                                                    const days =
                                                                        Math.ceil(
                                                                            (end -
                                                                                start) /
                                                                                (1000 *
                                                                                    60 *
                                                                                    60 *
                                                                                    24)
                                                                        ) + 1;
                                                                    return (
                                                                        acc +
                                                                        days
                                                                    );
                                                                },
                                                                0
                                                            );

                                                        return (
                                                            <tr key={idx}>
                                                                <td>
                                                                    {type.name}
                                                                </td>
                                                                <td className="text-center">
                                                                    {type.prorated
                                                                        ? "Yes"
                                                                        : "No"}
                                                                </td>
                                                                <td className="text-center">
                                                                    {
                                                                        type.leave_credit
                                                                    }
                                                                </td>
                                                                <td className="text-center">
                                                                    {totalUsableDays -
                                                                        totalUsedDays}
                                                                </td>
                                                                <td className="text-center">
                                                                    {
                                                                        totalUsedDays
                                                                    }
                                                                </td>
                                                                <td className="text-center">
                                                                    {
                                                                        approvalPendingCount
                                                                    }
                                                                </td>
                                                            </tr>
                                                        );
                                                    }
                                                )
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan="6"
                                                        className="text-center"
                                                    >
                                                        No leave types found for
                                                        this policy.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
