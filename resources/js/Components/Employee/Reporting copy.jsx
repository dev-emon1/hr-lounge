import { useForm } from "@inertiajs/react";
import React, { useEffect, useRef, useState } from "react";

export default function Reporting({ user, employee, employees,users}) {
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const { data, setData, post, processing, errors } = useForm({
        direct_reporting: employee.direct_reporting || [],
        indirect_reporting: employee.indirect_reporting || [],
        supervisor_reporting: employee.supervisor_reporting || [],

        _method: 'put',
    });
    const handleChange = (e) => {
        const key = e.target.name;
        // const value = [...e.target.options]
        //     .filter(option => option.selected)
        //     .map(option => option.value);
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(data)
        post(route("employee.update", employee.id));
    };
    const directReportingRef = useRef(null);
    const indirectReportingRef = useRef(null);
    const supervisorReportingRef = useRef(null);
    useEffect(() => {
        if (isEditing) {
            // Initialize Select2 for each select field using refs
            $(directReportingRef.current).select2({
                theme: "bootstrap-5",
                width: "100%",
                placeholder: "Choose anything",
                closeOnSelect: false,
            });

            $(indirectReportingRef.current).select2({
                theme: "bootstrap-5",
                width: "100%",
                placeholder: "Choose anything",
                closeOnSelect: false,
            });

            $(supervisorReportingRef.current).select2({
                theme: "bootstrap-5",
                width: "100%",
                placeholder: "Choose anything",
                closeOnSelect: false,
            });
        }

        return () => {
            if (isEditing) {
                $(directReportingRef.current).select2("destroy");
                $(indirectReportingRef.current).select2("destroy");
                $(supervisorReportingRef.current).select2("destroy");
            }
        };
    }, [isEditing]);



    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div id="employee">
                    {isEditing && (
                        <>
                            <button
                                type="button"
                                className="btn btn-warning btn-sm"
                                style={{
                                    display: isEditing
                                        ? "inline-block"
                                        : "none",
                                }}
                                onClick={toggleEditMode}
                            >
                                <i class="fa-solid fa-rotate-left"></i>
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary btn-sm me-2"
                                style={{
                                    display: isEditing
                                        ? "inline-block"
                                        : "none",
                                }}
                            >
                                <i className="fa-regular fa-circle-check"></i>
                            </button>
                        </>
                    )}{" "}
                    {!isEditing && (
                        <button
                            type="button"
                            className="btn btn-info btn-sm me-2"
                            onClick={toggleEditMode}
                        >
                            <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                    )}
                </div>
                {isEditing ? (
                    <div className="row">
                        <div className="mb-3 col-md-4">
                            <label>Direct Subordinates</label>
                            <select
                                ref={directReportingRef}
                                className="form-select select2"
                                multiple
                                name="direct_reporting"
                                value={data.direct_reporting}
                                onChange={handleChange}
                            >
                                <option value="">Select Subordinates</option>
                                {users.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3 col-md-4">
                            <label>Indirect Subordinates</label>
                            <select
                                ref={indirectReportingRef}
                                className="form-select select2"
                                multiple
                                name="indirect_reporting"
                                value={data.indirect_reporting}
                                onChange={handleChange}
                            >
                                <option value="">Select Subordinates</option>
                                {users.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3 col-md-4">
                            <label>Direct/Indirect Supervisors</label>
                            <select
                                ref={supervisorReportingRef}
                                className="form-select select2"
                                multiple
                                name="supervisor_reporting"
                                value={data.supervisor_reporting}
                                onChange={handleChange}
                            >
                                <option value="">Select Supervisors</option>
                                {users.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                ) : (
                    <>
                    <table className="table">
                        <tr>
                            <th>Direct Subordinates</th>
                            <th>Indirect Subordinates</th>
                            <th>Direct/Indirect Supervisors</th>
                        </tr>
                        <tr>
                            <td>ABC</td>
                            <td>Dhaka</td>
                            <td>Manager</td>
                        </tr>
                    </table>
                    </>
                )}
            </form>
        </div>
    );
}
