import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Workstation({ employees, companies, definitions }) {
    const { users, employee, employee_id, shifts } = usePage().props;
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    // const WorkStation = JSON.parse(employee.workstation_details);
    // const WorkStation = employee?.workstation_details ? JSON.parse(employee.workstation_details) : {};
    const WorkStation =
        typeof employee?.workstation_details === "string"
            ? JSON.parse(employee.workstation_details)
            : employee?.workstation_details || {};

    console.log("Company Defination:", definitions);
    // console.log("Hierarcy Level:", companies);

    
    const { data, setData, post, processing, errors } = useForm({
        group_id: WorkStation.group_id || "",
        company_id: WorkStation.company_id || "",
        workstation_id: WorkStation.workstation_id || "",
        department_id: WorkStation.department_id || "",
        subdepartment_id: WorkStation.subdepartment_id || "",
        team_id: WorkStation.team_id || "",
        director_id: WorkStation.director_id || "",
        shift_id: WorkStation.shift_id || "",

        _method: "put",
    });
    const handleChange = (e) => {
        const key = e.target.name;
        const value =
            e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("employee.update", employee.id));
    };
    // console.log(companies);
    const group = companies
        .filter((item) => item.id === parseInt(WorkStation.group_id))
        .map((item) => item.hierarchy_name);

    const company = companies
        .filter((item) => item.id === parseInt(WorkStation.company_id))
        .map((item) => item.hierarchy_name);

    const workstation = companies
        .filter((item) => item.id === parseInt(WorkStation.workstation_id))
        .map((item) => item.hierarchy_name);

    const department = companies
        .filter((item) => item.id === parseInt(WorkStation.department_id))
        .map((item) => item.hierarchy_name);

    const subdepartment = companies
        .filter((item) => item.id === parseInt(WorkStation.subdepartment_id))
        .map((item) => item.hierarchy_name);

    const team = companies
        .filter((item) => item.id === parseInt(WorkStation.team_id))
        .map((item) => item.hierarchy_name);

    const director = users
        .filter((item) => item.id === parseInt(WorkStation.director_id))
        .map((item) => item.name);
    const shift = shifts
        .filter((item) => item.id === parseInt(WorkStation.shift_id))
        .map((item) => item.shift_name);
    const definition = definitions.map((item) => item.label_name);

    // Helper to find hierarchy name based on the ID
    //  const getHierarchyName = (id, definitionId) => {
    //     const item = companies.find((item) => item.id === parseInt(id) && item.company_definition_id === definitionId);
    //     return item ? item.hierarchy_name : 'N/A';
    // };

    // console.log(definition)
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
                    <div className="row" id="formSubmit">
                        {definitions.map((item, index) => (
                            <div className="col-md-6 d-flex" key={index}>
                                <div className="col-md-5 form">
                                    <p>
                                        <label className="form-control">
                                            {item.label_name}
                                        </label>
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p>
                                        <select
                                            name={`${item.label_name
                                                .toLowerCase()
                                                .replace(" ", "_")}_id`}
                                            className="form-control"
                                            value={
                                                data[
                                                    `${item.label_name
                                                        .toLowerCase()
                                                        .replace(" ", "_")}_id`
                                                ] || ""
                                            }
                                            onChange={handleChange}
                                        >
                                            <option value="">
                                                Select {item.label_name}
                                            </option>
                                            {companies
                                                .filter(
                                                    (company) =>
                                                        company.company_definition_id ===
                                                        item.id
                                                )
                                                .map((company) => (
                                                    <option
                                                        key={company.id}
                                                        value={company.id}
                                                    >
                                                        {company.hierarchy_name}
                                                    </option>
                                                ))}
                                        </select>
                                    </p>
                                </div>
                            </div>
                        ))}
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p>
                                    <label className="form-control">
                                        Direct Supervisor
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Shift
                                    </label>
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <select
                                        name="director_id"
                                        className="form-control"
                                        value={data.director_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Supervisor
                                        </option>
                                        {users
                                            .filter(
                                                (item) =>
                                                    item.id !== 1 &&
                                                    item.id !== 2
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="shift_id"
                                        className="form-control"
                                        value={data.shift_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Shift</option>
                                        {shifts.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.shift_name}
                                            </option>
                                        ))}
                                    </select>
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="row">
                        {definitions.map((item, index) => {
    // build dynamic field key
    const fieldKey = `${item.label_name
        .toLowerCase()
        .replace(" ", "_")}_id`;

    // get value from WorkStation (string or null)
    const fieldValue = WorkStation[fieldKey]
        ? parseInt(WorkStation[fieldKey])
        : null;

    // find matching company name
    const companyName =
        fieldValue &&
        companies.find(
            (company) =>
                company.id === fieldValue &&
                company.company_definition_id === item.id
        )?.hierarchy_name;
// console.log(item);
// console.log(companyName);
    return (
        <div className="col-md-6 d-flex" key={index}>
            <div className="col-md-5">
                <p>{item.label_name}</p>
            </div>
            <div className="col-md-6">
                <p>
                    <b className="px-2">:</b>
                    {companyName || "N/A"}
                </p>
            </div>
        </div>
    );
})}


                        {/* Extra static fields (Supervisor, Shift) */}
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p>Direct Supervisor</p>
                                <p>Shift</p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <b className="px-2">:</b>
                                    {director || "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {shift || "N/A"}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
