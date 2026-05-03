import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function BankDetails() {
    const {auth,employee,currencies} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    const datas = employee?.bank_details ? JSON.parse(employee.bank_details) : {};
    const currency = (id) => {
        const item = currencies.find(item => item.id === parseInt(id));
        return item ? item.name : 'Unknown Type';
    };

    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    bank_name: '',
                    branch_name: '',
                    account_number: '',
                    account_type: '',
                    currency: '',
                    account_start: '',
                    account_end: '',
                    active: '',
                    bank_order: '',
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
                bank_name: '',
                branch_name: '',
                account_number: '',
                account_type: '',
                currency: '',
                account_start: '',
                account_end: '',
                active: '',
                bank_order: '',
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
            bank_details: fields,
            _method: 'put'
        });
    };

    // console.log(employee.id)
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
                     fields.map((field, index) => (
                        <div className="row">
                            <div className="mb-3" id="field">
                                <label>Bank Name</label>
                                <input
                                    type="text"
                                    name="bank_name"
                                    className="form-control"
                                    placeholder="bank_name"
                                    value={fields.bank_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Branch Name</label>
                                <input
                                    type="text"
                                    name="branch_name"
                                    className="form-control"
                                    placeholder="branch_name"
                                    value={fields.branch_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Account NO.</label>
                                <input
                                    type="text"
                                    name="account_number"
                                    className="form-control"
                                    placeholder="account_number"
                                    value={fields.account_number}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Account Type</label>
                                <input
                                    type="text"
                                    name="account_type"
                                    className="form-control"
                                    placeholder="account_type"
                                    value={fields.account_type}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Currency</label>
                                <select
                                    name="currency"
                                    className="form-control"
                                    value={fields.currency}
                                    onChange={(e) => handleChange(e, index)}
                                >
                                    <option value="">Select Currency</option>
                                    {currencies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-3" id="field">
                                <label>Start Date</label>
                                <input
                                    type="date"
                                    name="account_start"
                                    className="form-control"
                                    placeholder="account_start"
                                    value={fields.account_start}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>End Date</label>
                                <input
                                    type="date"
                                    name="account_end"
                                    className="form-control"
                                    placeholder="account_end"
                                    value={fields.account_end}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Order</label>
                                <input
                                    type="text"
                                    name="bank_order"
                                    className="form-control"
                                    placeholder="bank_order"
                                    value={fields.bank_order}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Active</label>
                                <input
                                    type="text"
                                    name="active"
                                    className="form-control"
                                    placeholder="active"
                                    value={fields.active}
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
                                    <th>Bank Name</th>
                                    <th>Branch Name</th>
                                    <th>Account Number</th>
                                    <th>Account Type</th>
                                    <th>Currency</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Active</th>
                                    <th>Order</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                datas.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.bank_name}</td>
                                        <td>{item.branch_name}</td>
                                        <td>{item.account_number}</td>
                                        <td>{item.account_type}</td>
                                        <td>{currency(item.currency)}</td>
                                        <td>{item.account_start}</td>
                                        <td>{item.account_end}</td>
                                        <td>{item.active}</td>
                                        <td>{item.bank_order}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="9">No data available</td>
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
