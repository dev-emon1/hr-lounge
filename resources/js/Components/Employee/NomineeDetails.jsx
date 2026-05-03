import { Inertia } from "@inertiajs/inertia";
import React, { useEffect, useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";

export default function NomineeDetails({genders,relations}) {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    // console.log(employees)
    const datas = employee?.nominee_details ? JSON.parse(employee.nominee_details) : {};
    const relationName = (id) => {
        const item = relations.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    statury_item: '',
                    nominee_name: '',
                    nominee_relation: '',
                    nominee_birth: '',
                    nominee_percent: '',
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
                statury_item: '',
                nominee_name: '',
                nominee_relation: '',
                nominee_birth: '',
                nominee_percent: '',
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
            nominee_details: fields,
            _method: 'put'
        });
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
            <p className="bgpheading p-1 h5">Nominee Details</p>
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
                        <div className="row px-2 mt-2">
                            <div className="mb-3" id="field">
                                <label>Statury Item</label>
                                <input
                                    type="text"
                                    name="statury_item"
                                    className="form-control"
                                    placeholder="statury_item"
                                    value={field.statury_item}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Nominee Name</label>
                                <input
                                    type="text"
                                    name="nominee_name"
                                    className="form-control"
                                    placeholder="nominee_name"
                                    value={field.nominee_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Relationship</label>
                                <select
                                    name="nominee_relation"
                                    className="form-control"
                                    value={field.nominee_relation}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Relationship</option>
                                    {relations.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Date of Birth</label>
                                <input
                                    type="date"
                                    name="nominee_birth"
                                    className="form-control"
                                    placeholder="nominee_birth"
                                    value={field.nominee_birth}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Percentage</label>
                                <input
                                    type="tex"
                                    name="nominee_percent"
                                    className="form-control"
                                    placeholder="nominee_percent"
                                    value={field.nominee_percent}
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
                                    <th>Statury Item</th>
                                    <th>Nominee Name</th>
                                    <th>Relationship</th>
                                    <th>Date of Birth</th>
                                    <th>Percentage</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                datas.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.statury_item}</td>
                                        <td>{item.nominee_name}</td>
                                        <td>{relationName(item.nominee_relation)}</td>
                                        <td>{item.nominee_birth}</td>
                                        <td>{item.nominee_percent}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No data available</td>
                                </tr>
                            )}
                            {/* <tr>
                                <td>PF</td>
                            </tr>
                            <tr>
                                <td>GF</td>
                            </tr>
                            <tr>
                                <td>Insurance</td>
                            </tr>
                            <tr>
                                <td>WPPF</td>
                            </tr> */}
                            </tbody>
                        </table>
                    </div>
                )}
            </form>
        </div>
    );
}
