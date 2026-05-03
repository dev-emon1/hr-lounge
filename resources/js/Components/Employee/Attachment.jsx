import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function Attachment({attachments}) {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    // const datas = employee.attachments ? JSON.parse(employee.attachments) : {};
    const datas = employee && employee.attachments ? JSON.parse(employee.attachments) : [];
    const attachmentName = (id) => {
        const attachment = attachments.find(item => item.id === parseInt(id));
        return attachment ? attachment.name : 'Unknown Type';
    };


    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                      attachment_name: '',
                      attachment_type: '',
                      visible_to: '',
                      document_no: '',
                      submit_date: '',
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
                attachment_name: '',
                attachment_type: '',
                visible_to: '',
                document_no: '',
                submit_date: '',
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
            attachments: fields,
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
                        <div className="row" id="additional_field">
                            <div className="mb-3" id="field">
                                <label>Attachment Type</label>
                                <select
                                    name="attachment_type"
                                    className="form-control"
                                    value={field.attachment_type}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Attachment Type</option>
                                    {attachments.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="attachment_name"
                                    className="form-control"
                                    placeholder="attachment_name"
                                    value={field.attachment_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Visible To</label>
                                <input
                                    type="text"
                                    name="visible_to"
                                    className="form-control"
                                    placeholder="visible_to"
                                    value={field.visible_to}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Document No</label>
                                <input
                                    type="text"
                                    name="document_no"
                                    className="form-control"
                                    placeholder="document_no"
                                    value={field.document_no}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Submitted date</label>
                                <input
                                    type="date"
                                    name="submit_date"
                                    className="form-control"
                                    placeholder="submit_date"
                                    value={field.submit_date}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3 col-md-2 p-2 d-flex" id="dynamic_button">
                                {index !== 0 && (
                                    <button
                                        type="button"
                                        className="btn btn-danger me-2"
                                        onClick={() => handleRemoveField(index)}
                                    >
                                        <i class="fa-solid fa-minus"></i>
                                    </button>
                                )}
                                {index === fields.length - 1 &&(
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
                                    <th>Attachment Type</th>
                                    <th>Visible To</th>
                                    <th>Document No</th>
                                    <th>Submitted date</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                    datas.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.attachment_name}</td>
                                            <td>{attachmentName(item.attachment_type)}</td>
                                            <td>{item.visible_to}</td>
                                            <td>{item.document_no}</td>
                                            <td>{item.submit_date}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5">No data available</td>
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
