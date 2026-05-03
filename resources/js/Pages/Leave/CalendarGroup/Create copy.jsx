import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";

export default function Create() {
    const { dayTypes } = usePage().props;
    console.log(dayTypes);

    const { data, setData, processing, post } = useForm({
        name: "",
        description: "",
        company_calendar: false,
        status: false,
        weekend_days: [],
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route("calendarGroups.store"));
    }

    function handleCheckboxChange(day) {
        setData(
            "weekend_days",
            data.weekend_days.includes(day)
                ? data.weekend_days.filter((d) => d !== day)
                : [...data.weekend_days, day]
        );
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
                                    Weekend Days:{" "}
                                </label>
                                {/* {[
                                        "Sunday",
                                        "Monday",
                                        "Tuesday",
                                        "Wednesday",
                                        "Thursday",
                                        "Friday",
                                        "Saturday",
                                    ].map((day) => (
                                        <label key={day} className="m-2 d-flex">
                                            <input
                                                type="checkbox"
                                                checked={data.weekend_days.includes(
                                                    day
                                                )}
                                                onChange={() =>
                                                    handleCheckboxChange(day)
                                                }
                                            />
                                            {day}
                                        </label>
                                    ))} */}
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

                                        {/* Add dropdown for working day/weekend selection */}
                                        <select
                                            className="form-control ms-2"
                                            value={data[day] || "Working Day"}
                                            onChange={(e) =>
                                                setData(day, e.target.value)
                                            }
                                        >
                                            {dayTypes.map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.name}
                                                </option>
                                            ))}
                                            {/* <option value="Working Day">
                                                Working Day
                                            </option>
                                            <option value="Weekend">
                                                Weekend
                                            </option> */}
                                        </select>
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
