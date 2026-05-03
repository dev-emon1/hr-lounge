import Layout from "@/Layouts/Layout";
import { Head, Link, useForm } from "@inertiajs/react";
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

    // const searchedShiftGroup = leavePolicy.filter((policy) =>
    //     policy.name.toLowerCase().includes(leavePolicyTerm.toLowerCase())
    // );

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("leaveDeduct.store"));
    };
    return (
        <Layout>
            <Head title="Leave Deduction Policy" />
            <div className="row w-100 m-auto">
                <div className="m-2" id="title">
                    <h1 className="h2">Leave Deduction Policy</h1>
                </div>
                <div className="row border p-2">
                    {/* leave policy */}
                    <div className="col-md-5">
                        <div className="border p-2">
                            <div className="border border-warning bg-light mb-2">
                            <h6 className="h5 m-2">Leave Policy Information</h6>
                            </div>
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label">
                                    Leave Policy Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search Leave Policy"
                                    className="form-control mb-2"
                                    // onChange={(e) =>
                                    //     leavePolicyTerm(e.target.value)
                                    // }
                                />
                            </div>
                            <div className="table-responsive">
                                <div class="border border-warning bg-light mb-2">
                                    <p
                                        className="m-2"
                                    >
                                        Leave Type Information
                                    </p>
                                </div>
                                <table className="table table-bordered table-hover dt-responsive w-100 text-center">
                                    <thead className="table-success">
                                        <tr>
                                            <th>Leave Type</th>
                                            <th>Reporting Head</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>CL</td>
                                            <td>0</td>
                                        </tr>
                                        <tr>
                                            <td>CL</td>
                                            <td>0</td>
                                        </tr>
                                        <tr>
                                            <td>CL</td>
                                            <td>0</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Leave Deduction policy table */}
                    <div className="col-md-7">
                        <div className="border p-2">
                            <div class="border border-warning bg-light mb-2">
                                <p
                                    className="a
                                m-2"
                                >
                                    Leave Deduction Policy Define
                                </p>
                            </div>

                            <table className="table table-bordered table-hover dt-responsive w-100 text-center">
                                <thead className="table-success">
                                    <tr>
                                        <th>Criteria</th>
                                        <th>Salary Head</th>
                                        <th>Amount</th>
                                        <th>Process Month Divission Factor</th>
                                        <th>Days</th>
                                        <th>Is Per Day</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Fixed</td>
                                        <td></td>
                                        <td></td>
                                        <td className="bold">Calender Days</td>
                                        <td>Days</td>
                                        <td>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                            />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Fixed</td>
                                        <td></td>
                                        <td></td>
                                        <td className="bold">Calender Days</td>
                                        <td>Days</td>
                                        <td>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
