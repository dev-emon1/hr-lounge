import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function OfficeItem() {
    const {employee,employee_id} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const datas = employee?.office_items ? JSON.parse(employee.office_items) : {};
    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    office_item_name: '',
                    office_date_issue: '',
                    office_returnable_date: '',
                    quantity: '',
                    model: '',
                    condition: '',
                    serial_number: '',
                    remarks: '',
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
                office_item_name: '',
                office_date_issue: '',
                office_returnable_date: '',
                quantity: '',
                model: '',
                condition: '',
                serial_number: '',
                remarks: '',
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
            office_items: fields,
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
                        <div className="row" key={index}>
                            <div className="mb-3" id="field">
                                <label>Item Name</label>
                                <input
                                    type="text"
                                    name="office_item_name"
                                    className="form-control"
                                    placeholder="office_item_name"
                                    value={fields.office_item_name}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Date of Issue</label>
                                <input
                                    type="date"
                                    name="office_date_issue"
                                    className="form-control"
                                    placeholder="office_date_issue"
                                    value={fields.office_date_issue}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Item Returnable</label>
                                <input
                                    type="date"
                                    name="office_returnable_date"
                                    className="form-control"
                                    placeholder="office_returnable_date"
                                    value={fields.office_returnable_date}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Quantity</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    className="form-control"
                                    placeholder="quantity"
                                    value={fields.quantity}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Model</label>
                                <input
                                    type="text"
                                    name="model"
                                    className="form-control"
                                    placeholder="model"
                                    value={fields.model}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Condition</label>
                                <input
                                    type="text"
                                    name="condition"
                                    className="form-control"
                                    placeholder="condition"
                                    value={fields.condition}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Serial Number</label>
                                <input
                                    type="text"
                                    name="serial_number"
                                    className="form-control"
                                    placeholder="serial_number"
                                    value={fields.serial_number}
                                   onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Remarks</label>
                                <input
                                    type="text"
                                    name="remarks"
                                    className="form-control"
                                    placeholder="remarks"
                                    value={fields.remarks}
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
                                    <th>Item Name</th>
                                    <th>Date of Issue</th>
                                    <th>Returnable Date</th>
                                    <th>Quantity</th>
                                    <th>Model</th>
                                    <th>Condition</th>
                                    <th>Serial Number</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                    datas.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.office_item_name}</td>
                                            <td>{item.office_date_issue}</td>
                                            <td>{item.office_returnable_date}</td>
                                            <td>{item.quantity}</td>
                                            <td>{item.model}</td>
                                            <td>{item.condition}</td>
                                            <td>{item.serial_number}</td>
                                            <td>{item.remarks}</td>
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
