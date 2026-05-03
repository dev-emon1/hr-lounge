import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";

export default function Edit() {
    const { calendargroup = { dayTypes: [] }, day_types } = usePage().props;
    // console.log(calendargroup);
    console.log("Day Types:", calendargroup.dayTypes);


    const parsedWeekendDays =
        calendargroup.weekend_days &&
        typeof calendargroup.weekend_days === "string"
            ? JSON.parse(calendargroup.weekend_days).weekend_days
            : {};

    // Initialize the form with parsed data
    const { data, setData, processing, post } = useForm({
        name: calendargroup.name || "",
        description: calendargroup.description || "",
        company_calendar: calendargroup.company_calendar === 1 ? true : false,
        status: calendargroup.status === 1 ? true : false,
        weekend_days: Object.keys(parsedWeekendDays), // Extract weekend day names
        day_types: Object.keys(parsedWeekendDays).reduce((acc, day) => {
            acc[day] = parsedWeekendDays[day].day_type_id || "";
            return acc;
        }, {}),
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route("calendarGroups.store"));
    }

    function handleCheckboxChange(day) {
        setData({
            ...data,
            weekend_days: data.weekend_days.includes(day)
                ? data.weekend_days.filter((d) => d !== day) // Remove day
                : [...data.weekend_days, day], // Add day
            day_types: {
                ...data.day_types,
                [day]: data.weekend_days.includes(day)
                    ? ""
                    : data.day_types?.[day] || "", // Reset if unchecked
            },
        });
    }

    return (
        <Layout>
            <Head title="Add Calendar Group" />
            <div className="row w-75 m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Calendar Group Definition</h1>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                />
                            </div>
                            <div className="mb-3 col-md-6 align-items-center d-flex mt-3">
                                <input
                                    type="checkbox"
                                    name="company_calendar"
                                    checked={data.company_calendar}
                                    onChange={(e) =>
                                        setData(
                                            "company_calendar",
                                            e.target.checked
                                        )
                                    }
                                />
                                <label className="form-label m-2">
                                    Company Calendar
                                </label>
                            </div>
                            <div className="mb-3 col-md-6">
                                <label className="form-label">
                                    User Calendar Group description
                                </label>
                                <textarea
                                    name="description"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData("description", e.target.value)
                                    }
                                    className="form-control"
                                />
                            </div>
                            <div className="mb-3 col-md-6 align-items-center d-flex">
                                <input
                                    type="checkbox"
                                    name="status"
                                    checked={data.status}
                                    onChange={(e) =>
                                        setData("status", e.target.checked)
                                    }
                                />
                                <label className="form-label m-2">
                                    Active Status
                                </label>
                            </div>
                            <div className="col-md-12">
                                <label className="form-label">
                                    Weekend Days:
                                </label>
                                {[
                                    "Sunday",
                                    "Monday",
                                    "Tuesday",
                                    "Wednesday",
                                    "Thursday",
                                    "Friday",
                                    "Saturday",
                                ].map((day) => (
                                    <div
                                        key={day}
                                        className="d-flex align-items-center m-2"
                                    >
                                        <div className="col-md-3">
                                            <input
                                                type="checkbox"
                                                checked={data.weekend_days.includes(
                                                    day
                                                )}
                                                onChange={() =>
                                                    handleCheckboxChange(day)
                                                }
                                            />
                                            <span className="mx-2">{day}</span>
                                        </div>
                                        <div className="col-md-9">
                                            <select
                                                className="form-control ms-2"
                                                value={
                                                    data.day_types?.[day] || ""
                                                } // Ensure safe access
                                                onChange={(e) =>
                                                    setData("day_types", {
                                                        ...data.day_types,
                                                        [day]: e.target.value,
                                                    })
                                                }
                                                disabled={
                                                    !data.weekend_days.includes(
                                                        day
                                                    )
                                                } // Disable dropdown if unchecked
                                            >
                                                <option value="">
                                                    Select Type
                                                </option>
                                                {Array.isArray(
                                                    calendargroup.dayTypes
                                                ) &&
                                                    calendargroup.dayTypes.map(
                                                        (item) => (
                                                            <option
                                                                key={item.id}
                                                                value={item.id}
                                                            >
                                                                {item.name}
                                                            </option>
                                                        )
                                                    )}
                                            </select>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="m-3 text-center" id="btnindex">
                            <BackButton href={route("calendarGroups.index")} />
                            <SubmitButton processing={processing} />
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
