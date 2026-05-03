import React, { useState } from "react";
import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import SubmitButton from "@/Components/Button/SubmitButton";
import BackButton from "@/Components/Button/BackButton";
import TimePicker from "../Attendance/TimePicker";
import HierarchyModal from "./HierarchyModal";
import ParameterModal from "./ParameterModal";

export default function Create() {
    const { shiftgroups, definitions, hierarchy, shiftbreaks } =
        usePage().props;
    // Form handling
    const { data, setData, post, processing, errors } = useForm({
        cat_name: "",
        shift_name: "",
        abbreviation: "",
        shift_group_id: "",
        hierarchy_id: "",
        duration: "",
        start_time: "",
        end_time: "",
        start_margin: "",
        end_margin: "",
        break_id: [],
        shift_nature: "",
        shift_time: "",
        off_shift: "",
        continue: "",
        deduction: "",
        applicable: "",
        min_pre: "",
        min_post: "",
        max_pre: "",
        max_post: "",
        deduct_time: "",
        late_margin: "",
        absent_time: "",
        is_late: "",
        is_half: "",
        status: false,
    });

    const handleChange = (e) => {
        // Check if it's a custom object from TimePicker or similar
        if (
            e &&
            typeof e === "object" &&
            "name" in e &&
            "value" in e &&
            e.type === "time"
        ) {
            setData(e.name, e.value);
            return;
        }

        const { name, type, value, checked, files } = e.target;

        if (type === "checkbox" && name === "break_id") {
            const id = parseInt(value);
            if (checked) {
                setData("break_id", [...data.break_id, id]);
            } else {
                setData(
                    "break_id",
                    data.break_id.filter((bid) => bid !== id)
                );
            }
        } else if (type === "checkbox") {
            setData(name, checked);
        } else if (type === "radio") {
            setData(name, value);
        } else if (type === "file") {
            setData(name, files[0]);
        } else {
            setData(name, value);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(data);

        post(route("shift.store"));
    };

    // Handle the last selected hierarchy ID from the Modal
    const handleLastSelectedId = (id) => {
        setData("hierarchy_id", id); // Update the form data with the last selected ID
    };

    return (
        <Layout>
            <Head title="Add Shift Information" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Add Shift Information</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Shift Name</label>
                                <input
                                    type="text"
                                    name="shift_name"
                                    value={data.shift_name}
                                    onChange={handleChange}
                                    placeholder="Shift name"
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    Abbreviation
                                </label>
                                <input
                                    type="text"
                                    name="abbreviation"
                                    value={data.abbreviation}
                                    onChange={handleChange}
                                    placeholder="abbreviation"
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    Shift Group
                                </label>
                                <select
                                    name="shift_group_id"
                                    className="form-control"
                                    value={data.shift_group_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Shift Group</option>
                                    {shiftgroups.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {data.shift_nature === "Flexible" && (
                                <div className="mb-3 col-md-6">
                                    <label className="form-label">
                                        Duration (Hours)
                                    </label>
                                    <input
                                        type="number"
                                        name="duration"
                                        value={data.duration}
                                        onChange={handleChange}
                                        className="form-control"
                                    />
                                </div>
                            )}
                            {data.shift_nature === "Fixed" && (
                                <>
                                    <div className="mb-3 col-md-6">
                                        <label className="form-label">
                                            Start Time
                                        </label>
                                        <div id="timepicker">
                                            <TimePicker
                                                type="time"
                                                name="start_time"
                                                value={data.start_time}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label className="form-label">
                                            End Time
                                        </label>
                                        <div id="timepicker">
                                            <TimePicker
                                                type="time"
                                                name="end_time"
                                                value={data.end_time}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    Start Margin
                                </label>
                                {/* <input
                                    type="time"
                                    name="start_margin"
                                    value={data.start_margin}
                                    onChange={handleChange}
                                    className="form-control"
                                /> */}
                                <div id="timepicker">
                                    <TimePicker
                                        name="start_margin"
                                        value={data.start_margin}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">End Margin</label>
                                <div id="timepicker">
                                    <TimePicker
                                        type="time"
                                        name="end_margin"
                                        value={data.end_margin}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="mb-3 col-md-6" hidden>
                                <label className="form-label">Start Date</label>
                                <input
                                    type="date"
                                    name="start_date"
                                    value={data.start_date}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-6" hidden>
                                <label className="form-label">End Date</label>
                                <input
                                    type="date"
                                    name="end_date"
                                    value={data.end_date}
                                    onChange={handleChange}
                                    className="form-control"
                                />
                            </div>

                            {/* Hierarchy Button to Open Modal */}
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    Hierarchy <br />
                                    <button
                                        type="button"
                                        className="btn btn-info"
                                        data-bs-toggle="modal"
                                        data-bs-target="#Hierarchy"
                                    >
                                        Set Hierarchy
                                    </button>
                                </label>
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    Shift Parameters <br />
                                    <button
                                        type="button"
                                        className="btn btn-info"
                                        data-bs-toggle="modal"
                                        data-bs-target="#ShiftParameters"
                                    >
                                        Shift Parameters
                                    </button>
                                </label>
                            </div>

                            <div className="col-md-6 mb-3 d-flex">
                                <input
                                    type="checkbox"
                                    name="status"
                                    value={data.status}
                                    onChange={handleChange}
                                />
                                <label className="form-label m-2">Active</label>
                            </div>
                        </div>
                        <div className="card-body">
                            <ul className="nav nav-tabs mb-2">
                                <li className="nav-item">
                                    <a
                                        href="#tab1"
                                        data-bs-toggle="tab"
                                        aria-expanded="false"
                                        className="nav-link active"
                                    >
                                        Behaviaour
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a
                                        href="#tab2"
                                        data-bs-toggle="tab"
                                        aria-expanded="false"
                                        className="nav-link"
                                    >
                                        Overtime
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a
                                        href="#tab3"
                                        data-bs-toggle="tab"
                                        aria-expanded="false"
                                        className="nav-link"
                                    >
                                        Absence
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a
                                        href="#tab4"
                                        data-bs-toggle="tab"
                                        aria-expanded="false"
                                        className="nav-link"
                                    >
                                        Breaks
                                    </a>
                                </li>
                            </ul>
                            <div className="tab-content">
                                <div className="tab-pane active" id="tab1">
                                    <div className="row mt-4">
                                        <div className="mb-3 col-md-3">
                                            <label className="form-label">
                                                Shift Nature
                                            </label>
                                            <div className="d-flex lh-1">
                                                <input
                                                    type="radio"
                                                    name="shift_nature"
                                                    value="Fixed"
                                                    checked={
                                                        data.shift_nature ===
                                                        "Fixed"
                                                    }
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2 ">
                                                    Fixed Time
                                                </p>
                                            </div>
                                            <div className="d-flex lh-1">
                                                <input
                                                    type="radio"
                                                    name="shift_nature"
                                                    value="Flexible"
                                                    checked={
                                                        data.shift_nature ===
                                                        "Flexible"
                                                    }
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2">
                                                    Flexible Time
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mb-3 col-md-3">
                                            <label className="form-label">
                                                Shift Times Defined
                                            </label>
                                            <div className="d-flex lh-1">
                                                <input
                                                    type="radio"
                                                    name="shift_time"
                                                    value="Time Based"
                                                    checked={
                                                        data.shift_time ===
                                                            "Time Based" ||
                                                        data.shift_nature ===
                                                            "Fixed" // Ensure it remains checked when Fixed
                                                    }
                                                    disabled={
                                                        data.shift_nature ===
                                                        "Flexible"
                                                    }
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2 ">
                                                    Time Based
                                                </p>
                                            </div>

                                            <div className="d-flex lh-1">
                                                <input
                                                    type="radio"
                                                    name="shift_time"
                                                    value="Hour Based"
                                                    checked={
                                                        data.shift_time ===
                                                            "Hour Based" ||
                                                        data.shift_nature ===
                                                            "Flexible"
                                                    }
                                                    disabled={
                                                        data.shift_nature ===
                                                        "Fixed"
                                                    }
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2">
                                                    Hour Based
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mb-3 col-md-3">
                                            <label className="form-label">
                                                Others
                                            </label>
                                            <div className="d-flex lh-1">
                                                <input
                                                    type="checkbox"
                                                    name="off_shift"
                                                    value={data.off_shift}
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2 ">
                                                    Off Shift
                                                </p>
                                            </div>
                                            <div className="d-flex lh-1">
                                                <input
                                                    type="checkbox"
                                                    name="continue"
                                                    value={data.continue}
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2">
                                                    Continue
                                                </p>
                                            </div>
                                            <div className="d-flex lh-1">
                                                <input
                                                    type="checkbox"
                                                    name="deduction"
                                                    value={data.deduction}
                                                    onChange={handleChange}
                                                />
                                                <p className="form-label m-2">
                                                    Deduction
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mb-3 col-md-3">
                                            <label className="form-label">
                                                Applicable Leave Days
                                            </label>
                                            <input
                                                type="number"
                                                name="applicable"
                                                value={data.applicable}
                                                onChange={handleChange}
                                                className="form-control"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane" id="tab2">
                                    <div className="row mt-4">
                                        <div className="col-md-8">
                                            <div className="row">
                                                <div className="mb-3 col-md-4">
                                                    <p className="form-label">
                                                        Minimum Work Hours
                                                    </p>
                                                </div>
                                                <div className="mb-3 col-md-4 d-flex">
                                                    <p className="form-label">
                                                        Pre
                                                    </p>
                                                    <div id="overtime">
                                                        <input
                                                            type="time"
                                                            name="min_pre"
                                                            value={data.min_pre}
                                                            onChange={
                                                                handleChange
                                                            }
                                                            className="form-control"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mb-3 col-md-4 d-flex">
                                                    <p className="form-label">
                                                        Post
                                                    </p>
                                                    <div id="overtime">
                                                        <input
                                                            type="time"
                                                            name="min_post"
                                                            value={
                                                                data.min_post
                                                            }
                                                            onChange={
                                                                handleChange
                                                            }
                                                            className="form-control"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="mb-3 col-md-4">
                                                    <p className="form-label">
                                                        Maximum Work Hours
                                                    </p>
                                                </div>
                                                <div className="mb-3 col-md-4 d-flex">
                                                    <p className="form-label">
                                                        Pre
                                                    </p>
                                                    <div id="overtime">
                                                        <input
                                                            type="time"
                                                            name="max_pre"
                                                            value={data.max_pre}
                                                            onChange={
                                                                handleChange
                                                            }
                                                            className="form-control"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mb-3 col-md-4 d-flex">
                                                    <p className="form-label">
                                                        Post
                                                    </p>
                                                    <div id="overtime">
                                                        <input
                                                            type="time"
                                                            name="max_post"
                                                            value={
                                                                data.max_post
                                                            }
                                                            onChange={
                                                                handleChange
                                                            }
                                                            className="form-control"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <p>Day Overtime</p>
                                            <div className="d-flex">
                                                <input
                                                    type="checkbox"
                                                    name="deduct_time"
                                                    value={data.deduct_time}
                                                    onChange={handleChange}
                                                />
                                                <p className="m-2">
                                                    Deduct Out Hours from OT
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane" id="tab3">
                                    <div className="row mt-4">
                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">
                                                Late Start Margin
                                            </label>
                                            <input
                                                type="time"
                                                name="late_margin"
                                                value={data.late_margin}
                                                onChange={handleChange}
                                                className="form-control"
                                            />
                                        </div>
                                        <div className="mb-3 col-md-6">
                                            <label className="form-label">
                                                Absent In Time
                                            </label>
                                            <input
                                                type="time"
                                                name="absent_time"
                                                value={data.absent_time}
                                                onChange={handleChange}
                                                className="form-control"
                                            />
                                        </div>
                                        <div className="col-md-6 d-flex">
                                            <input
                                                type="checkbox"
                                                name="is_late"
                                                value={data.is_late}
                                                onChange={handleChange}
                                            />
                                            <p className="form-label m-2">
                                                Allow Late Covering
                                            </p>
                                        </div>
                                        <div className="col-md-6 d-flex">
                                            <input
                                                type="checkbox"
                                                name="is_half"
                                                value={data.is_half}
                                                onChange={handleChange}
                                            />
                                            <p className="form-label m-2">
                                                Is Half-Day
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane" id="tab4">
                                    <div className="row mt-4">
                                        {shiftbreaks.map((breakItem) => (
                                            <div
                                                key={breakItem.id}
                                                className="mb-3 col-md-3"
                                            >
                                                <input
                                                    type="checkbox"
                                                    name="break_id"
                                                    value={breakItem.id}
                                                    onChange={handleChange}
                                                    checked={data.break_id.includes(
                                                        breakItem.id
                                                    )}
                                                />
                                                <label className="ms-2">
                                                    {breakItem.name}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="m-3 text-center" id="btnindex">
                            <BackButton href={route("shift.index")} />
                            <SubmitButton processing={processing} />
                        </div>
                    </form>
                </div>
            </div>

            {/* Modal for Hierarchy */}
            <HierarchyModal
                hierarchy={hierarchy}
                definitions={definitions}
                onSelect={handleLastSelectedId} // Pass handler to Modal
            />
            <ParameterModal />
        </Layout>
    );
}
