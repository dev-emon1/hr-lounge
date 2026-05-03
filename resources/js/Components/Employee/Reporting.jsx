import { useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useRef, useState } from "react";

export default function Reporting({employees }) {
    const {auth,employee,users } = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    // console.log("direct_reporting",employee.direct_reporting)
    // console.log("indirect_reporting",employee.indirect_reporting)
    // console.log("supervisor_reporting",employee.supervisor_reporting)

    const { data, setData, post, processing, errors } = useForm({
        direct_reporting: employee.direct_reporting || [],
        indirect_reporting: employee.indirect_reporting || [],
        supervisor_reporting: employee.supervisor_reporting || [],
        _method: 'put',
    });

    const handleChange = (e) => {
        const key = e.target.name;
        const value = Array.from(e.target.selectedOptions, option => option.value);
        console.log(`Selected ${key}:`, value);
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', data);
        post(route("employee.update", employee.id));
    };
    useEffect(() => {
        // Initialize Select2
        const selectFields = [
            '#direct-reporting',
            '#indirect-reporting',
            '#supervisor-reporting'
        ];

        selectFields.forEach((selector) => {
            $(selector).select2({
                placeholder: "Choose anything",
                allowClear: true
            }).on('change', function () {
                handleChange($(this).attr('name'), $(this).val());
            });
        });

        // Cleanup function to destroy Select2 on unmount
        return () => {
            selectFields.forEach((selector) => {
                $(selector).select2('destroy');
            });
        };
    }, [isEditing]);

    // Function to map user IDs to names
    const getUserNames = (ids) => {
        if (ids) {
            return users.filter(user => ids.includes(user.id)).map(user => user.name).join(", ");
        }else{
            return "N/A"
        }
    };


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
                                <i className="fa-solid fa-rotate-left"></i>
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
                    )}
                    {!isEditing && (
                        employee.id!==auth.id &&(
                        <button
                            type="button"
                            className="btn btn-info btn-sm me-2"
                            onClick={toggleEditMode}
                        >
                            <i className="fa-solid fa-pen-to-square"></i>
                        </button>)
                    )}
                </div>
                {isEditing ? (
                    <div className="row">
                        <div className="mb-3 col-md-4">
                            <label>Direct Subordinates</label>
                            <select
                                className="form-select"
                                id="direct_reporting"
                                multiple
                                name="direct_reporting"
                                value={data.direct_reporting}
                                onChange={handleChange}
                            >
                                <option value="">Select Subordinates</option>
                                {users.filter(item => item.id !== 1 && item.id !== 2).map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3 col-md-4">
                            <label>Indirect Subordinates</label>
                            <select
                                className="form-select"
                                id="indirect_reporting"
                                multiple
                                name="indirect_reporting"
                                value={data.indirect_reporting}
                                onChange={handleChange}
                            >
                                <option value="">Select Subordinates</option>
                                {users.filter(item => item.id !== 1 && item.id !== 2).map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3 col-md-4">
                            <label>Direct/Indirect Supervisors</label>
                            <select
                                className="form-select"
                                id="supervisor_reporting"
                                multiple
                                name="supervisor_reporting"
                                value={data.supervisor_reporting}
                                onChange={handleChange}
                            >
                                <option value="">Select Supervisors</option>
                                {users.filter(item => item.id !== 1 && item.id !== 2).map((item) => (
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
                                <td>{getUserNames(employee.direct_reporting)}</td>
                                <td>{getUserNames(employee.indirect_reporting)}</td>
                                <td>{getUserNames(employee.supervisor_reporting)}</td>
                            </tr>
                        </table>
                    </>
                )}
            </form>
        </div>
    );
}
