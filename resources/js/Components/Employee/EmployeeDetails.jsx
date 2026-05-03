import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function EmployeeDetails({salarygrades,designations,locations,subLocations,costs,emtypes,emcategories}) {
    const {user,employee,employee_id,ctitles,currencies} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    // const emDetail = JSON.parse(employee.employee_details);
    // const emDetail = employee?.employee_details ? JSON.parse(employee.employee_details) : {};
    const emDetail = employee?.employee_details 
    ? (typeof employee.employee_details === "string" 
        ? JSON.parse(employee.employee_details) 
        : employee.employee_details)
    : {};


    const salary = salarygrades.find(item => item.id === parseInt(emDetail.salary_id))?.name || "N/A";
    const minsalary = salarygrades.find(item => item.id === parseInt(emDetail.salary_id))?.min || "N/A";
    const midsalary = salarygrades.find(item => item.id === parseInt(emDetail.salary_id))?.mid || "N/A";
    const maxsalary = salarygrades.find(item => item.id === parseInt(emDetail.salary_id))?.max || "N/A";

    // Convert currencyId to a number to ensure proper comparison
    const currencyId = parseInt(salarygrades.find(item => item.id === parseInt(emDetail.salary_id))?.currency_id) || null;
    // Find the currency object from the currencies array
    const currencyName = currencies.find(item => item.id === currencyId)?.symbol || "";


    // Display the currency name
    // console.log("Currency Name:", currencyName);


    const salarygrade = `${minsalary}-${maxsalary}`

    const ctitle = ctitles.find(item => item.id === parseInt(emDetail.ctitle_id))?.name || "N/A";
    const designation = designations.find(item => item.id === parseInt(emDetail.designation_id))?.name || "N/A";
    const location = locations.find(item => item.id === parseInt(emDetail.clocation_id))?.location_name || "N/A";
    const subLocation = subLocations.find(item => item.id === parseInt(emDetail.subloc_id))?.name || "N/A";
    const cost = costs.find(item => item.id === parseInt(emDetail.cost_id))?.cost_name || "N/A";
    const emtype = emtypes.find(item => item.id === parseInt(emDetail.emtype_id))?.name || "N/A";
    const emcategory = emcategories.find(item => item.id === parseInt(emDetail.emcategory_id))?.name || "N/A";

    const status = employee.status == 1? "Active" : "Inactive"
    const color = status === "Active" ? "green" : "red";


    // console.log(minsalary)

    const { data, setData, post, processing, errors } = useForm({
        cat_id: employee.cat_id || '',
        sub_cat_id: employee.sub_cat_id || '',
        employee_id: employee.employee_id || '',
        company_id: employee.company_id || '',

        salary_id: emDetail.salary_id || '',
        ctitle_id: emDetail.ctitle_id || '',
        designation_id: emDetail.designation_id || '',
        clocation_id: emDetail.clocation_id || '',
        subloc_id: emDetail.subloc_id || '',
        cost_id: emDetail.cost_id || '',
        emtype_id: emDetail.emtype_id || '',
        emcategory_id: emDetail.emcategory_id || '',
        date_of_join: emDetail.date_of_join || '',
        secondary_id: emDetail.secondary_id || '',

        _method: 'put',
    });
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("employee.update", employee.id));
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
                    <div className="row" id="formSubmit">
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p>
                                    <label className="form-control">
                                        Salary Grade
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Corporate Title
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Designation
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Location
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Sub Location
                                    </label>
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <select
                                        name="salary_id"
                                        className="form-control"
                                        value={data.salary_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Salary Grate
                                        </option>
                                        {salarygrades.map((item) => (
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
                                        name="ctitle_id"
                                        className="form-control"
                                        value={data.ctitle_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Corporate Title
                                        </option>
                                        {ctitles.map((item) => (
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
                                        name="designation_id"
                                        className="form-control"
                                        value={data.designation_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Desgination
                                        </option>
                                        {designations.map((item) => (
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
                                        name="clocation_id"
                                        className="form-control"
                                        value={data.clocation_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Location
                                        </option>
                                        {locations.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.location_name}
                                            </option>
                                        ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="subloc_id"
                                        className="form-control"
                                        value={data.subloc_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Sub Location
                                        </option>
                                        {subLocations
                                            .filter(
                                                (item) =>
                                                    item.location_id ===
                                                    parseInt(data.clocation_id)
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
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p>
                                    <label className="form-control">
                                        Cost Center
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Employee Type
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Employee Category
                                    </label>
                                </p>
                                <p><label className="form-control">Date of Join</label></p>
                                <p><label className="form-control">Secondary ID</label></p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <select
                                        name="cost_id"
                                        className="form-control"
                                        value={data.cost_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Cost Center
                                        </option>
                                        {costs.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.cost_name}
                                            </option>
                                        ))}
                                    </select>
                                </p>
                                <p>
                                    <select
                                        name="emtype_id"
                                        className="form-control"
                                        value={data.emtype_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Employee Type
                                        </option>
                                        {emtypes.map((item) => (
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
                                        name="emcategory_id"
                                        className="form-control"
                                        value={data.emcategory_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Employee Type
                                        </option>
                                        {emcategories.map((item) => (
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
                                    <input
                                        type="date"
                                        name="date_of_join"
                                        className="form-control"
                                        value={data.date_of_join}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <input
                                        type="text"
                                        name="secondary_id"
                                        className="form-control"
                                        value={data.secondary_id}
                                        onChange={handleChange}
                                    />
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="row">
                            <p className="bgpheading p-1 h5">
                                Employee Information
                            </p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Salary Grade</p>
                                    <p>Corporate Title</p>
                                    <p>Designation</p>
                                    <p>Location</p>
                                    <p>Sub Location</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{salary}</p>
                                    <p><b className="px-2">:</b>{ctitle}</p>
                                    <p><b className="px-2">:</b>{designation}</p>
                                    <p><b className="px-2">:</b>{location}</p>
                                    <p><b className="px-2">:</b>{subLocation}</p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Cost Center</p>
                                    <p>Date Joined</p>
                                    <p>Date Joined/Group</p>
                                    <p>Secondary ID</p>
                                    <p>Salary</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{cost}</p>
                                    <p><b className="px-2">:</b>{emDetail.date_of_join}</p>
                                    <p><b className="px-2">:</b>N/A</p>
                                    <p><b className="px-2">:</b>{emDetail.secondary_id}</p>
                                    <p><b className="px-2">:</b>{currencyName}.&nbsp;&nbsp;{salarygrade ? salarygrade : 'N/A'}</p>

                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <p className="bgpheading p-1 h5">
                                Employee Details
                            </p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Employee Type</p>
                                    <p>Employment Category</p>
                                    <p>Employee Group</p>
                                    <p>Employee Status</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{emtype}</p>
                                    <p><b className="px-2">:</b>{emcategory}</p>
                                    <p><b className="px-2">:</b>N/A</p>
                                    <p style={{ color }} className="fw-bolder"><b className="px-2">:</b>{status}</p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Punch Card No</p>
                                    <p>Shift Type</p>
                                    <p>Shift Name</p>
                                    <p>Effective Date</p>

                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{employee.spouse_name? employee.spouse_name: "N/A"}</p>
                                    <p><b className="px-2">:</b>N/A</p>
                                    <p><b className="px-2">:</b>N/A</p>
                                    <p><b className="px-2">:</b>N/A</p>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <p className="bgpheading p-1 h5">
                                Confirmation Details
                            </p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Probation</p>
                                    <p>Confirmed</p>
                                    <p>Date of Confirmation</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b></p>
                                    <p><b className="px-2">:</b></p>
                                    <p><b className="px-2">:</b></p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Date Confirmed</p>
                                    <p>Contract to Permanent</p>
                                    <p>Contract to Permanent Date</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b></p>
                                    <p><b className="px-2">:</b></p>
                                    <p><b className="px-2">:</b></p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}
