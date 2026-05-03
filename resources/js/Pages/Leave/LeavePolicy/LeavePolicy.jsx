import Allocation from "@/Components/LeavePolicy/Allocation";
import Avail from "@/Components/LeavePolicy/Avail";
import CarryForword from "@/Components/LeavePolicy/CarryForword";
import LeaveType from "@/Components/LeavePolicy/LeaveType";
import LeaveTypeIndex from "@/Components/LeavePolicy/LeaveTypeIndex";
import PolicyInfo from "@/Components/LeavePolicy/PolicyInfo";
import flattenErrors from "@/Components/utils/flattenErrors";
import Layout from "@/Layouts/Layout";
import Toaster from "@/Components/Toaster";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import { useState } from "react";

export default function Create() {
    const { flash, leavePolicy = [], dayTypes } = usePage().props;

    const [selectedLeaveTypes, setSelectedLeaveTypes] = React.useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedLeaveType, setSelectedLeaveType] = useState(null); // your initial empty structure

    const { data, setData, post, put, processing, errors } = useForm({
        policy_info: {
            name: "",
            description: "",
            is_active: false,
        },
        leave_type: {
            name: "",
            description: "",
            leave_credit: "",
            calendar_type: "",
            duration: "",
            duration_unit: "",
            calculation_after: "",
            calculation_basis: "",
            leave_for: "",
        },
        allocation: {
            based_on_doj: false,
            leave_status: "",
            leave_days: "",
            dayType_id: [],
            for_every_days: "",
            depends_on_service_length: false,
        },
        avail: {
            consecutive_limit_on_service_length: false,
            consecutive_limit: false,
            limit_leave_days: "",
            days_gap_between: false,
            days_gap_limit: "",
            allow_without_approval: false,
            allow_advance_leave: false,
            include_weekend: false,
            include_holiday: false,
            allow_preceding_weekend: false,
            allow_preceding_holiday: false,
            allow_succeeding_weekend: false,
            allow_succeeding_holiday: false,
            hours_aodl: "",
        },
        carry_forword: {
            carry_forward_service_length: false,
            carry_forward: false,
            carry_forward_limit: "",
            max_carry_forward_limit: "",
        },
    });

    const handleEditClick = (leaveType) => {
        setSelectedLeaveType(leaveType); // prefill form
        // console.log("selectedLeaveType", selectedLeaveType);
        const policy = leavePolicy.find(
            (item) => item.id === parseInt(leaveType.leave_policy_id)
        );

        setIsEditMode(true); // now in edit mode
        setData((prev) => ({
            ...prev,
            policy_info: {
                id: policy.id || "",
                name: policy?.name || "",
                description: policy?.description || "",
                is_active: policy?.is_active || false,
            },
            leave_type: {
                id: leaveType.id || "",
                leave_policy_id: leaveType.leave_policy_id || "",
                name: leaveType.name || "",
                description: leaveType.description || "",
                leave_credit: leaveType.leave_credit || "",
                calendar_type: leaveType.calendar_type || "",
                duration: leaveType.duration || "",
                duration_unit: leaveType.duration_unit || "",
                calculation_after: leaveType.calculation_after || "",
                calculation_basis: leaveType.calculation_basis || "",
                leave_for: leaveType.leave_for || "",
            },
            allocation: {
                based_on_doj: leaveType.based_on_doj || false,
                leave_status: leaveType.leave_status || "",
                dayType_id: leaveType?.day_type_id || [],
                leave_days: leaveType.leave_days || "",
                for_every_days: leaveType.for_every_days || "",
                depends_on_service_length:
                    leaveType.depends_on_service_length || false,
            },
            avail: {
                consecutive_limit_on_service_length:
                    leaveType.consecutive_limit_on_service_length || false,
                consecutive_limit: leaveType.consecutive_limit || false,
                limit_leave_days: leaveType.limit_leave_days || "",
                days_gap_between: leaveType.days_gap_between || false,
                days_gap_limit: leaveType.days_gap_limit || "",
                allow_without_approval:
                    leaveType.allow_without_approval || false,
                allow_advance_leave: leaveType.allow_advance_leave || false,
                include_weekend: leaveType.include_weekend || false,
                include_holiday: leaveType.include_holiday || false,
                allow_preceding_weekend:
                    leaveType.allow_preceding_weekend || false,
                allow_preceding_holiday:
                    leaveType.allow_preceding_holiday || false,
                allow_succeeding_weekend:
                    leaveType.allow_succeeding_weekend || false,
                allow_succeeding_holiday:
                    leaveType.allow_succeeding_holiday || false,
                hours_aodl: leaveType.hours_aodl || "",
            },
            carry_forword: {
                carry_forward_service_length:
                    leaveType.carry_forward_service_length || false,
                carry_forward: leaveType.carry_forward || false,
                carry_forward_limit: leaveType.carry_forward_limit || "",
                max_carry_forward_limit:
                    leaveType.max_carry_forward_limit || "",
            },
        }));
        // console.log("Updated Data", selectedLeaveType);
    };

    const nestedErrors = flattenErrors(errors);

    const updateFormData = (section, field, value) => {
        setData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const policy = leavePolicy.find(
            (item) => item.id === parseInt(data.leave_type.leave_policy_id)
        );
        const enrichedLeaveType = {
            ...data.leave_type,
            policy_is_active: policy?.is_active || false,
        };

        if (selectedLeaveType) {
            const updatedList = selectedLeaveTypes.map((lt) =>
                lt.id === selectedLeaveType.id
                    ? { ...selectedLeaveType, ...enrichedLeaveType }
                    : lt
            );
            setSelectedLeaveTypes(updatedList);
            setSelectedLeaveType(null);
        } else {
            setSelectedLeaveTypes([...selectedLeaveTypes, enrichedLeaveType]);
        }

        // Post or put as needed
        if (!isEditMode) {
            post(route("leavePolicy.store"));
        } else {
            // console.log("Updating leave type", selectedLeaveTypes.id);

            put(
                route("leavePolicy.update", {
                    leavePolicy: data.policy_info.id, // Pass correct LeavePolicy ID
                    leaveType: data.leave_type.id, // Pass correct LeaveType ID
                }),
                {
                    onSuccess: () => {
                        setSelectedLeaveType(null);
                        setIsEditMode(false);
                    },
                }
            );
            console.log("Updated Type Data", data);
            
        }
    };

    return (
        <Layout title={`${isEditMode ? "Edit" : "Create"} Leave Policy`}>
            {/* <Toaster message={flash.success} type={flash.type} /> */}
            <Toaster message={flash?.success} type={flash?.type} />
            <Head title={`${isEditMode ? "Edit" : "Add"} Leave Policy`} />
            <div className="w-100 m-auto">
                <h1 className="h2 ms-2">Leave Policy</h1>
                <form onSubmit={handleSubmit} className="p-2">
                    <div className="row">
                        <div className="form_submission d-flex p-2">
                            {/* Policy Info */}
                            <fieldset className="border col-md-4 p-3 me-2">
                                <legend className="h4 border p-2 bg-light">
                                    Leave Policy Information
                                </legend>
                                <PolicyInfo
                                    leavePolicy={leavePolicy}
                                    data={data.policy_info}
                                    updateFormData={updateFormData}
                                    errors={nestedErrors.policy_info || {}}
                                    setSelectedLeaveTypes={
                                        setSelectedLeaveTypes
                                    }
                                />
                            </fieldset>
                            {/* Leave Type */}
                            <fieldset className="border col-md-4 p-3 me-2">
                                <legend className="h4 border bg-light p-2">
                                    Leave Information
                                </legend>
                                <LeaveType
                                    data={data.leave_type}
                                    updateFormData={updateFormData}
                                    errors={nestedErrors.leave_type || {}}
                                />
                            </fieldset>
                            {/* Leave Type Index */}
                            <fieldset className="border col-md-4 p-3 me-2">
                                <legend className="h4 border p-2 bg-light">
                                    Leave Type Information
                                </legend>
                                <LeaveTypeIndex
                                    leavetype={selectedLeaveTypes}
                                    onSelectLeaveType={handleEditClick}
                                />
                            </fieldset>
                        </div>
                        <div className="form_submission d-flex">
                            {/* Allocation */}
                            <fieldset className="border col-md-4 p-3 me-2">
                                <legend className="h4 border bg-light p-2">
                                    Allocation Policy
                                </legend>
                                <Allocation
                                    data={data.allocation}
                                    dayTypes={dayTypes}
                                    // data={data.leave_type || data.allocation}
                                    updateFormData={updateFormData}
                                    errors={nestedErrors.allocation || {}}
                                />
                            </fieldset>
                            {/* Avail */}
                            <fieldset className="border col-md-5 p-3 me-2">
                                <legend className="h4 border bg-light p-2">
                                    Leave Avail Policy
                                </legend>
                                <Avail
                                    data={data.avail}
                                    // data={data.leave_type || data.avail}
                                    updateFormData={updateFormData}
                                    errors={nestedErrors.avail || {}}
                                />
                            </fieldset>
                            {/* Carry Forward */}
                            <fieldset className="border col-md-3 p-3 me-2">
                                <legend className="h4 border bg-light p-2">
                                    Leave Carry Forward Policy
                                </legend>
                                <CarryForword
                                    data={data.carry_forword}
                                    // data={data.leave_type || data.carry_forword}
                                    updateFormData={updateFormData}
                                    errors={nestedErrors.carry_forword || {}}
                                />
                            </fieldset>
                        </div>
                    </div>
                    <div className="m-3 text-center">
                        {/* <Link
                            href={'#'}
                            className="btn btn-danger border rounded-3 mx-2 shadow-lg"
                        >
                            Back
                        </Link> */}
                        <button
                            type="submit"
                            className="btn btn-success border rounded-3 shadow-lg"
                            disabled={processing}
                        >
                            {processing
                                ? isEditMode
                                    ? "Updating..."
                                    : "Adding..."
                                : isEditMode
                                ? "Update"
                                : "Add"}
                        </button>
                    </div>
                </form>
            </div>
        </Layout>
    );
}
