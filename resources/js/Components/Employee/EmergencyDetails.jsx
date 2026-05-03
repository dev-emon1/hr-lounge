import { Inertia } from "@inertiajs/inertia";
import React, { useEffect, useState } from "react";
import { Head, useForm, usePage } from "@inertiajs/react";

export default function EmergencyDetails({genders,relations}) {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const datas = employee?.emergency_details ? JSON.parse(employee.emergency_details) : {};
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
                    emergency_name: '',
                    emergency_relation: '',
                    emergency_bitrh_day: '',
                    emergency_gender: '',
                    emergency_phone: '',
                    emergency_email: '',
                    emergency_address: '',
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
                emergency_name: '',
                emergency_relation: '',
                emergency_bitrh_day: '',
                emergency_gender: '',
                emergency_phone: '',
                emergency_email: '',
                emergency_address: '',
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
            emergency_details: fields,
            _method: 'put'
        });
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
            <p className="bgpheading p-1 h5">Emergency Details</p>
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
                                    name="emergency_name"
                                    className="form-control"
                                    placeholder="name"
                                    value={field.emergency_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Relationship</label>
                                <select
                                    name="emergency_relation"
                                    className="form-control"
                                    value={field.emergency_relation}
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
                                    name="emergency_bitrh_day"
                                    className="form-control"
                                    placeholder="Date of Birth"
                                    value={field.emergency_bitrh_day}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Gender</label>
                                <select
                                    name="emergency_gender"
                                    className="form-control"
                                    value={field.emergency_gender}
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
                                    name="emergency_phone"
                                    className="form-control"
                                    placeholder="Phone"
                                    value={field.emergency_phone}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Email</label>
                                <input
                                    type="text"
                                    name="emergency_email"
                                    className="form-control"
                                    placeholder="Email"
                                    value={field.emergency_email}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Address</label>
                                <input
                                    name="emergency_address"
                                    className="form-control"
                                    placeholder="Address"
                                    value={field.emergency_address}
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
                                        <td>{item.emergency_name}</td>
                                        <td>{relationName(item.emergency_relation)}</td>
                                        <td>{item.emergency_bitrh_day}</td>
                                        <td>{genderName(item.emergency_gender)}</td>
                                        <td>{item.emergency_phone}</td>
                                        <td>{item.emergency_email}</td>
                                        <td>{item.emergency_address}</td>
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
