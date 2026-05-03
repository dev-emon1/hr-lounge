import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Allocation from "@/Components/LeavePolicy/Allocation";
import Avail from "@/Components/LeavePolicy/Avail";
import CarryForword from "@/Components/LeavePolicy/CarryForword";
import LeaveType from "@/Components/LeavePolicy/LeaveType";
import LeaveTypeIndex from "@/Components/LeavePolicy/LeaveTypeIndex";
import PolicyInfo from "@/Components/LeavePolicy/PolicyInfo";
import flattenErrors from "@/Components/utils/flattenErrors";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create() {
    const { leavePolicy, leaveType } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        policy_info: {
            name: "",
            description: "", // optional
            is_active: false,
        },
        leave_type: {
            name: "",
            description: "", // optional
            leave_credit: "",
            calendar_type: "",
            duration: "", // optional
            duration_unit: "", // optional
            calculation_after: "", // optional
            calculation_basis: "",
            leave_for: "",
        },
        allocation: {
            based_on_doj: false,
            leave_status: "",
            leave_days: "",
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
            hours_aodl: "", // houras_aodl means hours as one day leave
        },
        carry_forword: {
            // Fixed Key Name
            carry_forward_service_length: false,
            carry_forward: false,
            carry_forward_limit: "",
            max_carry_forward_limit: "",
        },
    });
    // console.log(leaveType);
    // console.log(leavePolicy);

    const nestedErrors = flattenErrors(errors);
    // console.log("Flattened Errors:", nestedErrors);

    // Function to update form data from child components
    const updateFormData = (section, field, value) => {
        setData((prevData) => ({
            ...prevData,
            [section]: {
                ...prevData[section],
                [field]: value,
            },
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("leavePolicy.store"), data); // Ensure form data is sent
    };

    return (
        <Layout title="Create Leave Policy">
            <Head title="Add Leave Policy" />
            <div className="w-100 m-auto">
                <div id="title">
                    <h1 className="h2 ms-2">Leave Policy</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Leave Policy */}
                            <div className="form_submission d-flex p-2">
                                <fieldset className="border col-md-4 p-3 me-2">
                                    <legend className="h-20 w-100 h4 border p-2 bg-light">
                                        Leave Policy Information
                                    </legend>
                                    <div className="p-2">
                                        <PolicyInfo
                                            leavePolicy={leavePolicy}
                                            data={data.policy_info}
                                            updateFormData={updateFormData}
                                            errors={nestedErrors.policy_info || {}}
                                            // errors={{
                                            //     name: errors[
                                            //         "policy_info.name"
                                            //     ],
                                            //     description:
                                            //         errors[
                                            //             "policy_info.description"
                                            //         ],
                                            //     is_active:
                                            //         errors[
                                            //             "policy_info.is_active"
                                            //         ],
                                            // }}
                                        />
                                    </div>
                                </fieldset>
                                <fieldset className="border col-md-4 p-3 me-2">
                                    <legend className="h-20 w-100 h4 border bg-light p-2">
                                        Leave Information
                                    </legend>
                                    <div className="p-2">
                                        <LeaveType
                                            data={data.leave_type}
                                            updateFormData={updateFormData}
                                            errors={nestedErrors.leave_type || {}}
                                        />
                                    </div>
                                </fieldset>
                                <fieldset className="border col-md-4 p-3 me-2">
                                    <legend className="h-20 w-100 h4 border p-2 bg-light">
                                        Leave Type Information
                                    </legend>
                                    <div className="p-2">
                                        <LeaveTypeIndex
                                            leavetype={leaveType}
                                            data={data.leave_type_index}
                                            updateFormData={updateFormData}
                                            errors={
                                                nestedErrors.leave_type_index || {}
                                            }
                                        />
                                    </div>
                                </fieldset>
                            </div>
                            <div className="form_submission d-flex">
                                <fieldset className="border col-md-4 p-3 me-2">
                                    <legend className="w-100 h4 border bg-light p-2">
                                        Allocation Policy
                                    </legend>
                                    <div className="p-2">
                                        <Allocation
                                            data={data.allocation}
                                            updateFormData={updateFormData}
                                            errors={nestedErrors.allocation || {}}
                                        />
                                    </div>
                                </fieldset>
                                <fieldset className="border col-md-5 p-3 me-2">
                                    <legend className="w-100 h4 border bg-light p-2">
                                        Leave Avail Policy
                                    </legend>
                                    <div className="p-2">
                                        <Avail
                                            data={data.avail}
                                            updateFormData={updateFormData}
                                            errors={nestedErrors.avail || {}}
                                        />
                                    </div>
                                </fieldset>
                                <fieldset className="border col-md-3 p-3 me-2">
                                    <legend className="w-100 h4 border bg-light p-2">
                                        Leave Carry Forward Policy
                                    </legend>
                                    <div className="p-2">
                                        <CarryForword
                                            data={data.carry_forword} // Updated reference
                                            updateFormData={updateFormData}
                                            errors={nestedErrors.carry_forword || {}}
                                        />
                                    </div>
                                </fieldset>
                            </div>
                        </div>
                        {/* Buttons */}
                        <div className="m-3 text-center">
                            <Link
                                href={route("leavePolicy.index")}
                                className="btn btn-danger border rounded-3 mx-2 shadow-lg"
                            >
                                Back
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-success border rounded-3 shadow-lg"
                                disabled={processing}
                            >
                                {processing ? "Adding..." : "Add"}
                            </button>
                            {/* <BackButton href={route("leavePolicy.index")} />
                            <SubmitButton processing={processing} /> */}
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
