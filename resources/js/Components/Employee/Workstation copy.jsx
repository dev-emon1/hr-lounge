import { Head, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import { useState } from "react";

export default function Workstation({ employees, companies }) {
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

    // console.log(WorkStation)
    const { data, setData, post, processing, errors } = useForm({
        employee_id: employee.employee_id || "",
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
    const employeename = employees.map((item) =>
        item.first_name && item.last_name
            ? item.first_name + " " + item.last_name
            : "null null"
    );

    // Helper to find hierarchy name based on the ID
    //  const getHierarchyName = (id, definitionId) => {
    //     const item = companies.find((item) => item.id === parseInt(id) && item.company_definition_id === definitionId);
    //     return item ? item.hierarchy_name : 'N/A';
    // };

    // Check if all names in employeename are 'null null'
    const allNamesAreNull = employeename.every((name) => name === "null null");

    // console.log(employeename)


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
                    {!isEditing && employee_id && (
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
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p>
                                    <label className="form-control">
                                        Group
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Company
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Workstation
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Department
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Employee ID
                                    </label>
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <select
                                        name="group_id"
                                        className="form-control"
                                        value={data.group_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Group</option>
                                        {companies
                                            .filter(
                                                (item) =>
                                                    item.company_definition_id ===
                                                    1
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="company_id"
                                        className="form-control"
                                        value={data.company_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Company</option>
                                        {companies
                                            .filter(
                                                (item) =>
                                                    item.company_definition_id ===
                                                    2
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="workstation_id"
                                        className="form-control"
                                        value={data.workstation_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Company</option>
                                        {companies
                                            .filter(
                                                (item) =>
                                                    item.company_definition_id ===
                                                    3
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="department_id"
                                        className="form-control"
                                        value={data.department_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Department
                                        </option>
                                        {companies
                                            .filter(
                                                (item) =>
                                                    item.company_definition_id ===
                                                    4
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
                                <p>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="employee_id"
                                        value={data.employee_id}
                                        onChange={handleChange}
                                    />
                                    {/* <input
                                        type="text"
                                        className="form-control"
                                        name="employee_id"
                                        value={data.employee_id}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            setData("employee_id", value); // Allow manual edits
                                        }}
                                    /> */}
                                </p>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p>
                                    <label className="form-control">
                                        Sub Department
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">Team</label>
                                </p>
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
                                        name="subdepartment_id"
                                        className="form-control"
                                        value={data.subdepartment_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Department
                                        </option>
                                        {companies
                                            .filter(
                                                (item) =>
                                                    item.company_definition_id ===
                                                    5
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="team_id"
                                        className="form-control"
                                        value={data.team_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Team</option>
                                        {companies
                                            .filter(
                                                (item) =>
                                                    item.company_definition_id ===
                                                    6
                                            )
                                            .map((item) => (
                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                    </select>
                                </p>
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
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p>Group</p>
                                <p>Company</p>
                                <p>Workstation</p>
                                <p>Department</p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <b className="px-2">:</b>
                                    {group ? group : "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {company ? company : "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {workstation ? workstation : "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {department ? department : "N/A"}
                                </p>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p>Sub Department</p>
                                <p>Team</p>
                                <p>Direct Supervisor</p>
                                <p>Shift</p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <b className="px-2">:</b>
                                    {subdepartment ? subdepartment : "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {team ? team : "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {director ? director : "N/A"}
                                </p>
                                <p>
                                    <b className="px-2">:</b>
                                    {shift ? shift : "N/A"}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
