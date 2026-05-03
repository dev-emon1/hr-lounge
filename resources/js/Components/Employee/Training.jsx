import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function Training() {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    const datas = employee?.traning_details ? JSON.parse(employee.traning_details) : {};

    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    course_title: '',
                    course_description: '',
                    course_start_date: '',
                    course_end_date: '',
                  },
              ]
    );

    const handleChange = (e, index) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        const updatedFields = [...fields];
        updatedFields[index][key] = value;
        setFields(updatedFields);
    };

    const handleAddField = () => {
        setFields([
            ...fields,
            {
                course_title: '',
                course_description: '',
                course_start_date: '',
                course_end_date: '',
            },
        ]);
    };
    // Not remove default fields
    const handleRemoveField = (index) => {
        if (index !== 0) {
            const updatedFields = fields.filter((field, i) => i !== index);
            setFields(updatedFields);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        Inertia.put(route("employee.update", employee.id), {
            traning_details: fields,
            _method: 'put'
        });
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
                    fields.map((field, index) => (
                        <div className="row">
                            <div className="mb-3" id="field">
                                <label>Course Title</label>
                                <input
                                    type="text"
                                    name="course_title"
                                    className="form-control"
                                    placeholder="course_title"
                                    value={field.course_title}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Description</label>
                                <input
                                    type="text"
                                    name="course_description"
                                    className="form-control"
                                    placeholder="course_description"
                                    value={field.course_description}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Start Date</label>
                                <input
                                    type="date"
                                    name="course_start_date"
                                    className="form-control"
                                    placeholder="course_start_date"
                                    value={field.course_start_date}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>End Date</label>
                                <input
                                    type="date"
                                    name="course_end_date"
                                    className="form-control"
                                    placeholder="course_end_date"
                                    value={field.course_end_date}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3 d-flex" id="dynamic_button">
                                {index !== 0 && (
                                    <button
                                        type="button"
                                        className="btn btn-danger me-2"
                                        onClick={() => handleRemoveField(index)}
                                    >
                                        <i class="fa-solid fa-minus"></i>
                                    </button>
                                )}
                                {index === fields.length - 1 && (
                                    <button
                                        type="button"
                                        className="btn btn-success"
                                        onClick={handleAddField}
                                    >
                                        <i class="fa-solid fa-plus"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="table-responsive">
                        <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                            <thead>
                                <tr>
                                    <th>Course Title</th>
                                    <th>Course Description</th>
                                    <th>Course Start Date</th>
                                    <th>Course End Date</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                datas.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.course_title}</td>
                                        <td>{item.course_description}</td>
                                        <td>{item.course_start_date}</td>
                                        <td>{item.course_end_date}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No data available</td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                )}
            </form>
        </div>
    );
}
