import { Inertia } from "@inertiajs/inertia";
import React, { useEffect, useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";

export default function DependDetails({genders,relations}) {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const datas = employee?.dependent_details ? JSON.parse(employee.dependent_details) : {};
    const genderName = (id) => {
        const item = genders.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const relationName = (id) => {
        const item = relations.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    depend_name: '',
                    depend_relation: '',
                    depend_bitrh_day: '',
                    depend_gender: '',
                    depend_phone: '',
                    depend_email: '',
                    depend_address: '',
                  },
              ]
    );
    // console.log(employees)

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
                depend_name: '',
                depend_relation: '',
                depend_bitrh_day: '',
                depend_gender: '',
                depend_phone: '',
                depend_email: '',
                depend_address: '',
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
            dependent_details: fields,
            _method: 'put'
        });
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <p className="bgpheading p-1 h5">Dependent Details</p>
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
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="depend_name"
                                    className="form-control"
                                    placeholder="name"
                                    value={field.depend_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Relationship</label>
                                <select
                                    name="depend_relation"
                                    className="form-control"
                                    value={field.depend_relation}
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
                                    name="depend_bitrh_day"
                                    className="form-control"
                                    placeholder="Date of Birth"
                                    value={field.depend_bitrh_day}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Gender</label>
                                <select
                                    name="depend_gender"
                                    className="form-control"
                                    value={field.depend_gender}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Gender</option>
                                    {genders.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Phone</label>
                                <input
                                    type="text"
                                    name="depend_phone"
                                    className="form-control"
                                    placeholder="Phone"
                                    value={field.depend_phone}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Email</label>
                                <input
                                    type="text"
                                    name="depend_email"
                                    className="form-control"
                                    placeholder="Email"
                                    value={field.depend_email}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Address</label>
                                <input
                                    name="depend_address"
                                    className="form-control"
                                    placeholder="Address"
                                    value={field.depend_address}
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
                                    <th>Name</th>
                                    <th>Relationship</th>
                                    <th>Date of Birth</th>
                                    <th>Gender</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Address</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                datas.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.depend_name}</td>
                                        <td>{relationName(item.depend_relation)}</td>
                                        <td>{item.depend_bitrh_day}</td>
                                        <td>{genderName(item.depend_gender)}</td>
                                        <td>{item.depend_phone}</td>
                                        <td>{item.depend_email}</td>
                                        <td>{item.depend_address}</td>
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
