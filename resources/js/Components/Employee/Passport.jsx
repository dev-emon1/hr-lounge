import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function Passport({attachments}) {
    const {employee,countries} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const datas = employee?.passport_others ? JSON.parse(employee.passport_others) : {};
    const attachmentName = (id) => {
        const item = attachments.find(item => item.id === parseInt(id));
        return item ? item.name : 'Unknown Type';
    };
    const origin = (id) => {
        const item = countries.find(item => item.id === parseInt(id));
        return item ? item.name : 'Unknown Type';
    };
    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    article_category: '',
                    passport_issue: '',
                    passport_expire: '',
                    passport_dno: '',
                    country_of_origin: '',
                    place_of_issue: '',
                    comments: '',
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
                article_category: '',
                passport_issue: '',
                passport_expire: '',
                passport_dno: '',
                country_of_origin: '',
                place_of_issue: '',
                comments: '',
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
            passport_others: fields,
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
                                <label>Article Category</label>
                                <select
                                    name="article_category"
                                    className="form-control"
                                    value={fields.article_category}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Board</option>
                                    {countries.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Date of Issue</label>
                                <input
                                    type="date"
                                    name="passport_issue"
                                    className="form-control"
                                    placeholder="passport_issue"
                                    value={fields.passport_issue}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Date of Expire</label>
                                <input
                                    type="date"
                                    name="passport_expire"
                                    className="form-control"
                                    placeholder="passport_expire"
                                    value={fields.passport_expire}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Document No</label>
                                <input
                                    type="text"
                                    name="passport_dno"
                                    className="form-control"
                                    placeholder="passport_dno"
                                    value={fields.passport_dno}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Country of Origin</label>
                                <select
                                    name="country_of_origin"
                                    className="form-control"
                                    value={fields.country_of_origin}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Origin</option>
                                    {countries.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Place of Issue</label>
                                <input
                                    type="text"
                                    name="place_of_issue"
                                    className="form-control"
                                    placeholder="place_of_issue"
                                    value={fields.place_of_issue}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Comments</label>
                                <input
                                    type="text"
                                    name="comments"
                                    className="form-control"
                                    placeholder="comments"
                                    value={fields.comments}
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
                                    <th>Article Category</th>
                                    <th>Date of Issue</th>
                                    <th>Date of Expire</th>
                                    <th>Document No</th>
                                    <th>Country of Origin</th>
                                    <th>Place of Issue</th>
                                    <th>Comments</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                    datas.map((item, index) => (
                                        <tr key={index}>
                                            <td>{attachmentName(item.article_category)}</td>
                                            <td>{item.passport_issue}</td>
                                            <td>{item.passport_expire}</td>
                                            <td>{item.passport_dno}</td>
                                            <td>{origin(item.country_of_origin)}</td>
                                            <td>{item.place_of_issue}</td>
                                            <td>{item.comments}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7">No data available</td>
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
