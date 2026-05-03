import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function WorkExperince() {
    const {employee,employee_id} = usePage().props
    const [isEditing, setIsEditing] = useState(false);

    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    const datas = employee?.work_experiences ? JSON.parse(employee.work_experiences) : {};
    // const attachmentName = (id) => {
    //     const attachment = work_experiences.find(item => item.id === parseInt(id));
    //     return attachment ? attachment.name : 'Unknown Type';
    // };
    const [fields, setFields] = useState(
        datas.length > 0
            ? datas
            : [
                  {
                    company_name: "",
                    company_address: "",
                    designation: "",
                    from_date: "",
                    to_date: "",
                    department: "",
                    salary: "",
                    reason: "",
                  },
              ]
    );


    const handleChange = (e, index) => {
        const key = e.target.name;
        const value =
            e.target.type === "file" ? e.target.files[0] : e.target.value;
        const updatedFields = [...fields];
        updatedFields[index][key] = value;
        setFields(updatedFields);
    };

    const handleAddField = () => {
        setFields([
            ...fields,
            {
                company_name: "",
                company_address: "",
                designation: "",
                from_date: "",
                to_date: "",
                department: "",
                salary: "",
                reason: "",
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
            work_experiences: fields,
            _method: "put",
        });
    };
    useEffect(() => {
        const $table = $('#example');
        if ($table.length) {
            try {
                console.log('Initializing DataTable...');
                const table = $table.DataTable();
                console.log('DataTable initialized successfully.');
                return () => {
                    table.destroy(true);
                    console.log('DataTable destroyed.');
                };
            } catch (error) {
                console.error('Error initializing DataTable:', error);
            }
        }
    }, []);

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
                                <label>Company Name</label>
                                <input
                                    type="text"
                                    name="company_name"
                                    className="form-control"
                                    placeholder="company_name"
                                    value={field.company_name}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Address</label>
                                <input
                                    type="text"
                                    name="company_address"
                                    className="form-control"
                                    placeholder="company_address"
                                    value={field.company_address}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Designation</label>
                                <input
                                    type="text"
                                    name="designation"
                                    className="form-control"
                                    placeholder="designation"
                                    value={field.designation}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>From Date</label>
                                <input
                                    type="date"
                                    name="from_date"
                                    className="form-control"
                                    placeholder="from_date"
                                    value={field.from_date}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>To Date</label>
                                <input
                                    type="date"
                                    name="to_date"
                                    className="form-control"
                                    placeholder="to_date"
                                    value={field.to_date}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Department</label>
                                <input
                                    type="text"
                                    name="department"
                                    className="form-control"
                                    placeholder="department"
                                    value={field.department}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Salary</label>
                                <input
                                    type="text"
                                    name="salary"
                                    className="form-control"
                                    placeholder="salary"
                                    value={field.salary}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div className="mb-3" id="field">
                                <label>Reason for Leave</label>
                                <input
                                    type="text"
                                    name="reason"
                                    className="form-control"
                                    placeholder="reason"
                                    value={field.reason}
                                    onChange={(e) => handleChange(e, index)}
                                />
                            </div>
                            <div
                                className="mb-3 d-flex"
                                id="dynamic_button"
                            >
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
                                    <th>Company Name</th>
                                    <th>Address</th>
                                    <th>Designation</th>
                                    <th>From Date</th>
                                    <th>To Date</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Reason for Leaving</th>
                                </tr>
                            </thead>
                            <tbody>
                            {datas.length > 0 ? (
                                    datas.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.company_name}</td>
                                            <td>{item.company_address}</td>
                                            <td>{item.designation}</td>
                                            <td>{item.from_date}</td>
                                            <td>{item.to_date}</td>
                                            <td>{item.department}</td>
                                            <td>{item.salary}</td>
                                            <td>{item.reason}</td>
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
