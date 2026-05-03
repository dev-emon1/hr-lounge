<import { Head, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";
import { useState } from "react";

export default function Workstation({ employees, companies, definitions }) {
    const { users, employee, employee_id, shifts } = usePage().props;
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    // const WorkStation = JSON.parse(employee.workstation_details);
    // const WorkStation = employee?.workstation_details ? JSON.parse(employee.workstation_details) : {};
    const WorkStation = (() => {
        try {
            if (
                typeof employee?.workstation_details === "string" &&
                employee.workstation_details.trim() !== ""
            ) {
                return JSON.parse(employee.workstation_details);
            }
            return employee?.workstation_details || {};
        } catch {
            return {};
        }
    })();

    // console.log("Company Defination:", definitions);
    // console.log("Hierarcy Level:", companies);

    // Build dynamic initial form data from definitions
    const initialFormData = definitions.reduce(
        (acc, item) => {
            // console.log(item);

            const key = `${item.label_name
                .toLowerCase()
                .replace(/\s+/g, "_")}_id`;
            acc[key] = WorkStation[key] || "";
            return acc;
        },
        {
            supervisor_id: WorkStation.supervisor_id || "",
            shift_id: WorkStation.shift_id || "",
            _method: "put",
        }
    );

    const { data, setData, post, processing, errors } =
        useForm(initialFormData);
    useEffect(() => {
        setData(initialFormData);
    }, [employee, definitions]);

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

    const director = users
        .filter((item) => item.id === parseInt(WorkStation.supervisor_id))
        .map((item) => item.name);
    const shift = shifts
        .filter((item) => item.id === parseInt(WorkStation.shift_id))
        .map((item) => item.shift_name);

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
                                <i className="fa-solid fa-rotate-left"></i>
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
                        {definitions.map((item, index) => {
                            const currentDefId = item.id;
                            const prevDef =
                                index > 0 ? definitions[index - 1] : null;
                            const prevKey = prevDef
                                ? `${prevDef.label_name
                                      .toLowerCase()
                                      .replace(/\s+/g, "_")}_id`
                                : null;
                            const currentKey = `${item.label_name
                                .toLowerCase()
                                .replace(/\s+/g, "_")}_id`;

                            // Get parent/upper reference from the previous level’s selection
                            const parentId = prevKey ? data[prevKey] : null;

                            // Filter company list based on parent/upper_label
                            const filteredCompanies = companies.filter(
                                (company) => {
                                    if (
                                        parseInt(
                                            company.company_definition_id
                                        ) !== parseInt(currentDefId)
                                    ) {
                                        return false;
                                    }

                                    // First level: show all that have no parent
                                    if (!parentId) {
                                        return (
                                            index === 0 ||
                                            company.parent_label == null ||
                                            company.parent_label == 0 ||
                                            company.upper_label == null ||
                                            company.upper_label == 0
                                        );
                                    }

                                    // console.log({
                                    //     currentDefId,
                                    //     parentId,
                                    //     companyId: company.id,
                                    //     parent_label: company.parent_label,
                                    //     upper_label: company.upper_label,
                                    // });
                                    // Lower levels: match parent or upper label
                                    return (
                                        parseInt(company.parent_label) ===
                                            parseInt(parentId) ||
                                        parseInt(company.upper_label) ===
                                            parseInt(parentId)
                                    );
                                }
                            );

                            // Disable select if no parent is selected for lower level
                            const isDisabled = index > 0 && !parentId;

                            return (
                                <div
                                    className="col-md-6 d-flex"
                                    key={currentDefId}
                                >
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
                                                name={currentKey}
                                                className="form-control"
                                                value={data[currentKey] || ""}
                                                onChange={(e) => {
                                                    const value =
                                                        e.target.value;

                                                    setData((prev) => {
                                                        const updated = {
                                                            ...prev,
                                                            [currentKey]: value,
                                                        };

                                                        // reset all lower levels when parent changes
                                                        definitions
                                                            .slice(index + 1)
                                                            .forEach((def) => {
                                                                const key = `${def.label_name
                                                                    .toLowerCase()
                                                                    .replace(
                                                                        /\s+/g,
                                                                        "_"
                                                                    )}_id`;
                                                                updated[key] =
                                                                    "";
                                                            });

                                                        return updated;
                                                    });
                                                }}
                                                disabled={
                                                    isDisabled ||
                                                    filteredCompanies.length ===
                                                        0
                                                }
                                            >
                                                <option value="">
                                                    Select {item.label_name}
                                                </option>
                                                {filteredCompanies.map(
                                                    (company) => (
                                                        <option
                                                            key={company.id}
                                                            value={company.id}
                                                        >
                                                            {
                                                                company.hierarchy_name
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Supervisor + Shift Section */}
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
                                        name="supervisor_id"
                                        className="form-control"
                                        value={data.supervisor_id}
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
                                .replace(/\s+/g, "_")}_id`;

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
                                        company.company_definition_id ===
                                            item.id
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
>