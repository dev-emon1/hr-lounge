import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function Education({educations,exams}) {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    const datas = employee?.edutactional_details ? JSON.parse(employee.edutactional_details) : {};
    const educationName = (id) => {
        const item = educations.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const examName = (id) => {
        const item = exams.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    qualification: '',
                    passing_year: '',
                    major: '',
                    board: '',
                    institute: '',
                    result: '',
                    duration: '',
                    edu_remarks: '',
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
                qualification: '',
                passing_year: '',
                major: '',
                board: '',
                institute: '',
                result: '',
                duration: '',
                edu_remarks: '',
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
            edutactional_details: fields,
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
                                <label>Qualification</label>
                                <input
                                    type="text"
                                    name="qualification"
                                    className="form-control"
                                    placeholder="qualification"
                                    value={field.qualification}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Passing Year</label>
                                <input
                                    type="date"
                                    name="passing_year"
                                    className="form-control"
                                    placeholder="passing_year"
                                    value={field.passing_year}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Major</label>
                                <input
                                    type="text"
                                    name="major"
                                    className="form-control"
                                    placeholder="major"
                                    value={field.major}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Board</label>
                                <select
                                    name="board"
                                    className="form-control"
                                    value={field.board}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Board</option>
                                    {educations.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Institute</label>
                                <input
                                    type="text"
                                    name="institute"
                                    className="form-control"
                                    placeholder="institute"
                                    value={field.institute}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Result</label>
                                <input
                                    type="text"
                                    name="result"
                                    className="form-control"
                                    placeholder="result"
                                    value={field.result}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Duration</label>
                                <input
                                    type="text"
                                    name="duration"
                                    className="form-control"
                                    placeholder="duration"
                                    value={field.duration}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Remarks</label>
                                <input
                                    type="text"
                                    name="edu_remarks"
                                    className="form-control"
                                    placeholder="edu_remarks"
                                    value={field.edu_remarks}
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
                                    <th>Qualification</th>
                                    <th>Passing Year</th>
                                    <th>Major</th>
                                    <th>Board</th>
                                    <th>Institute</th>
                                    <th>Result</th>
                                    <th>Duration</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                datas.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.qualification}</td>
                                        <td>{item.passing_year}</td>
                                        <td>{item.major}</td>
                                        <td>{educationName(item.board)}</td>
                                        <td>{item.institute}</td>
                                        <td>{item.result}</td>
                                        <td>{item.duration}</td>
                                        <td>{item.edu_remarks}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">No data available</td>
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
