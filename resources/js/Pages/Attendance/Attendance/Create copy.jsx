import React from "react";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import TimePicker from "./TimePicker";
import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";

export default function Create() {
    // Get employees from Inertia props
    const { shifts } = usePage().props;
    const [showPeriod, setShowPeriod] = useState(false);
    const [selectAll, setSelectAll] = useState(false);
    const [selectedItems, setSelectedItems] = useState([]);

    // console.log(shifts);
    // ✅ Handle Select All
    const handleSelectAll = () => {
        setSelectAll(!selectAll);
        setSelectedItems(!selectAll ? shifts.map((item) => item.id) : []);
    };

    // ✅ Handle Individual Selection
    const handleSelectItem = (id) => {
        setSelectedItems((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    // ✅ Handle Time Change
    const handleTimeChange = (name, id, value) => {
        setData((prevData) => ({
            ...prevData,
            [name]: {
                ...prevData[name],
                [id]: value, // Store time per shift ID
            },
        }));
    };
    // Form item management
    const { data, setData, post, processing, errors } = useForm({
        shift_id: {},
        date: {},
        in_time: {},
        out_time: {},
        reason: {},
        status: {},
    });

    // Handle input changes
    const handleChange = (e, shiftId) => {
        const { name, value, type } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: {
                ...prevData[name],
                [shiftId]: type === "checkbox" ? e.target.checked : value,
            },
        }));
    };
    

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("attendance.store"));
    };

    return (
        <Layout>
            <Head title="Manual Attendance"></Head>
            <div className="row m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Manual Attendance</h1>
                </div>
                <div className="row form_submission p-2">
                    <div className="col-md-3">
                        <div className="card">
                            <div className="card-header text-start">
                                <strong>Search By Criteria</strong>
                            </div>
                            <div className="card-body m-auto">
                                <div className="d-flex gap-2">
                                    <div className="d-flex gap-1">
                                        <input
                                            type="radio"
                                            name="day"
                                            onChange={() =>
                                                setShowPeriod(false)
                                            }
                                        />
                                        <label>Last 7 Days</label>
                                    </div>
                                    <div className="d-flex gap-1">
                                        <input
                                            type="radio"
                                            name="day"
                                            onChange={() =>
                                                setShowPeriod(false)
                                            }
                                        />
                                        <label>Last 30 Days</label>
                                    </div>
                                    <div className="d-flex gap-1">
                                        <input
                                            type="radio"
                                            name="day"
                                            onChange={() => setShowPeriod(true)}
                                        />
                                        <label>By Period</label>
                                    </div>
                                </div>
                                {showPeriod && (
                                    <div className="mt-4 w-75 m-auto">
                                        <div className="d-flex justify-content-between">
                                            <label>From</label>
                                            <input
                                                type="date"
                                                className="form-control w-50"
                                            />
                                        </div>
                                        <div className="d-flex justify-content-between mt-2">
                                            <label>To</label>
                                            <input
                                                type="date"
                                                className="form-control w-50"
                                            />
                                        </div>
                                    </div>
                                )}
                            
                            </div>
                            <div className="card-header text-center">
                                <button
                                    type="button"
                                    className="btn btn-danger me-2"
                                >
                                    Search
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-success"
                                >
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-9">
                        <form onSubmit={handleSubmit}>
                            <div className="card">
                                <div className="card-body">
                                    <div className="d-flex gap-2 bg-light p-2">
                                        <button type="button"className="btn btn-secondary">View All</button>
                                        <button type="button"className="btn btn-secondary">Regular</button>
                                        <button type="button"className="btn btn-secondary">Pending</button>
                                    </div>
                                    <table className="table table-bordered table-hover dt-responsive w-100 text-center">
                                        <thead>
                                            <tr>
                                                <th>
                                                    <input
                                                        type="checkbox"
                                                        checked={selectAll}
                                                        onChange={
                                                            handleSelectAll
                                                        }
                                                    />
                                                </th>
                                                <th>Date</th>
                                                <th>Shift</th>
                                                <th>In Date</th>
                                                <th>In Time</th>
                                                <th>Out Date</th>
                                                <th>Out Time</th>
                                                <th>Reason</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {shifts.map((item) => (
                                                <tr key={item.id}>
                                                    <td>
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedItems.includes(item.id)}
                                                            onChange={() =>handleSelectItem(item.id)}
                                                        />
                                                    </td>
                                                    <td>05/02/2025</td>
                                                    <td>{item.shift_name}</td>
                                                    <td>05/02/2025</td>
                                                    <td>
                                                        <TimePicker
                                                            name="in_time"
                                                            value={data.in_time[item.id] || null}
                                                            onChange={(value) => handleTimeChange("in_time", item.id, value)}
                                                        />
                                                    </td>
                                                    <td>05/02/2025</td>
                                                    <td>
                                                        <TimePicker
                                                            name="out_time"
                                                            value={data.out_time[item.id] || null}
                                                            onChange={(value) => handleTimeChange("out_time", item.id, value)}
                                                        />
                                                    </td>
                                                    <td>
                                                        <textarea
                                                            name="reason"
                                                            className="form-control"
                                                            value={data.reason[item.id] || ""}
                                                            onChange={(e) => handleChange(e, item.id)}
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="checkbox"
                                                            name="status"
                                                            checked={data.status[item.id] || false}
                                                            onChange={(e) => handleChange(e, item.id)}
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="m-3 text-center" id="btnindex">
                                    <BackButton
                                        href={route("attendance.index")}
                                    />
                                    <SubmitButton processing={processing} />
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
