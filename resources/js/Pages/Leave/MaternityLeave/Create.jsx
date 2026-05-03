import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Index from "./Index";
import { useState } from "react";
import Toaster from "@/Components/Toaster";
import { useEffect } from "react";

export default function Create() {
    const { flash, leavePolicies } = usePage().props;
    // console.log("Leave Policies:", leavePolicies);
    
    const { data, setData, post, put, processing, errors } = useForm({
        name: "",
        description: "",
        noDays: "",
        beforeEDD: "",
        afterEDD: "",
        maxBenefit: "",
        dayGap: "",
        depend_on: "",
        calculation_basis: "",
        calculation_from: "",
        is_active: true,
    });
    
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedLeaveType, setSelectedLeaveType] = useState(null);
    const handleEditClick = (leave) => {
        setSelectedLeaveType(leave); // prefill form
        // console.log("Updated Data", leave); // use this instead

        // console.log("Updated Data", selectedLeaveType);

        setIsEditMode(true);
        setData({
            // id: leave.id || null,
            name: leave.name || "",
            description: leave.description || "",
            noDays: leave.noDays || "",
            beforeEDD: leave.beforeEDD || "",
            afterEDD: leave.afterEDD || "",
            maxBenefit: leave.maxBenefit || "",
            dayGap: leave.dayGap || "",
            depend_on: leave.depend_on || "",
            calculation_basis: leave.calculation_basis || "",
            calculation_from: leave.calculation_from || "",
            is_active: leave.is_active ?? true,
        });
        // console.log("Updated Data", selectedLeaveType);
    };
    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setData(name, type === "checkbox" ? checked : value);
    };
    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // post(route("maternity.store"));
        // console.log('MLiDs', selectedLeaveType.id);
        
        if (isEditMode && selectedLeaveType) {
            put(route("maternity.update", selectedLeaveType.id), data);
        } else {
            post(route("maternity.store"), data);
        }        
    };
    return (
        <Layout title={`${isEditMode ? "Edit" : "Create"} Maternity Leave Policy`}>
            {/* <Toaster message={flash.success} type={flash.type} /> */}
            <Toaster message={flash?.success} type={flash?.type} />
            <Head title={`${isEditMode ? "Edit" : "Add"} Maternity Leave Policy`} />
            <div className="row w-100 m-auto">
                <div className="m-2" id="title">
                    <h1 className="h2">Maternity Leave Policy</h1>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="border border-warning bg-light m-2">
                        <h6 className="h5 m-2">
                            Maternity Leave Policy Creation
                        </h6>
                    </div>
                    <div className="row border m-2 p-2">
                        <div className="col-md-6">
                            {/* Policy Name */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Policy Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.name && (
                                    <div className="text-danger small">
                                        {errors.name}
                                    </div>
                                )}
                            </div>

                            {/* Policy Description */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Policy Description
                                </label>
                                <textarea
                                    name="description"
                                    value={data.description}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.description && (
                                    <div className="text-danger small">
                                        {errors.description}
                                    </div>
                                )}
                            </div>
                            {/* No of Days */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    No of Days
                                </label>
                                <input
                                    type="text"
                                    name="noDays"
                                    value={data.noDays}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.noDays && (
                                    <div className="text-danger small">
                                        {errors.noDays}
                                    </div>
                                )}
                            </div>
                            {/* Days before EDD */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Days before EDD
                                </label>
                                <input
                                    type="number"
                                    name="beforeEDD"
                                    value={data.beforeEDD}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.beforeEDD && (
                                    <div className="text-danger small">
                                        {errors.beforeEDD}
                                    </div>
                                )}
                            </div>
                            {/* Days after EDD */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Days after EDD
                                </label>
                                <input
                                    type="number"
                                    name="afterEDD"
                                    value={data.afterEDD}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.afterEDD && (
                                    <div className="text-danger small">
                                        {errors.afterEDD}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-md-6">
                            {/* Max Benefit */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Max Benefit
                                </label>
                                <input
                                    type="number"
                                    name="maxBenefit"
                                    placeholder="Max value"
                                    value={data.maxBenefit}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.maxBenefit && (
                                    <div className="text-danger small">
                                        {errors.maxBenefit}
                                    </div>
                                )}
                            </div>

                            {/* Day Gap Between Transaction */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Day Gap Between Transaction
                                </label>
                                <input
                                    type="number"
                                    name="dayGap"
                                    placeholder="0"
                                    value={data.dayGap}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.dayGap && (
                                    <div className="text-danger small">
                                        {errors.dayGap}
                                    </div>
                                )}
                            </div>
                            {/* Depend On */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Depend On
                                </label>
                                <select
                                    name="depend_on"
                                    value={data.depend_on}
                                    onChange={handleChange}
                                    className="form-control"
                                >
                                    <option value="">Nothing Selected</option>
                                    <option value="DOJ">
                                        Date of Joining (DOJ)
                                    </option>
                                    <option value="DOC">
                                        Date of Confirmation (DOC)
                                    </option>
                                </select>
                                {errors?.depend_on && (
                                    <div className="text-danger small">
                                        {errors.depend_on}
                                    </div>
                                )}
                            </div>

                            {/* Calculation Based On */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Calculation Based On
                                </label>
                                <select
                                    name="calculation_basis"
                                    value={data.calculation_basis}
                                    onChange={handleChange}
                                    className="form-control"
                                >
                                    <option value="monthly">Monthly</option>
                                    <option value="quarterly">Quarterly</option>
                                    <option value="half_yearly">
                                        Half Yearly
                                    </option>
                                    <option value="yearly">Yearly</option>
                                </select>
                                {errors?.calculation_basis && (
                                    <div className="text-danger small">
                                        {errors.calculation_basis}
                                    </div>
                                )}
                            </div>

                            {/* Calculation For */}
                            <div className="mb-3 d-flex align-items-center">
                                <label className="form-label me-2 col-md-4">
                                    Calculation From
                                </label>
                                <input
                                    type="number"
                                    name="calculation_from"
                                    placeholder="0"
                                    value={data.calculation_from}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                                {errors?.calculation_from && (
                                    <div className="text-danger small">
                                        {errors.calculation_from}
                                    </div>
                                )}
                            </div>

                            {/* Status */}
                            <div className="mb-3 d-flex align-items-center">
                                <input
                                    className="ms-2"
                                    type="checkbox"
                                    name="is_active"
                                    checked={data.is_active}
                                    onChange={handleChange}
                                />

                                <p className="form-label m-2">Is_active</p>
                                {errors?.is_active && (
                                    <div className="text-danger small">
                                        {errors.is_active}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="m-3 text-center">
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
                    </div>
                </form>
                <Index
                    leavePolicies={leavePolicies}
                    onSelectMLPolicy={handleEditClick}
                />
            </div>
        </Layout>
    );
}
