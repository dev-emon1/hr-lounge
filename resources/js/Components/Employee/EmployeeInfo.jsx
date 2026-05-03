import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function EmployeeInfo({salutations,religions,genders,bloods,maritals,nationalities}) {
    const {employee} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const fullName = employee ? `${employee.first_name || ''} ${employee.last_name || ''}`.trim() : '';
    const Items = employee?.employee_informations ? JSON.parse(employee.employee_informations) : {};

    const { data, setData, post, processing, errors } = useForm({
        first_name: employee?.first_name || '',
        last_name: employee?.last_name || '',
        salutation_id: Items?.salutation_id || '',
        gender_id: Items?.gender_id || '',
        blood_id: Items?.blood_id || '',
        religion_id: Items?.religion_id || '',
        nid_number: Items?.nid_number || '',
        tin_no: Items?.tin_no || '',
        nationality_id: Items?.nationality_id || '',
        marital_id: Items?.marital_id || '',
        date_of_birth: Items?.date_of_birth || '',
        age: Items?.age || '',
        signature: null,

        _method: 'put',
    });
    const [preview, setPreview] = useState(null);
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        
        setData(key, value);
    
        // Handle File Preview for Image Uploads
        if (e.target.type === "file" && e.target.files.length > 0) {
            const file = e.target.files[0];
            const reader = new FileReader();
    
            reader.onload = () => setPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("employee.update", employee.id));
    };

    
    // Get names based on IDs
    const salutationName = salutations?.find(item => item.id == Items?.salutation_id)?.name || "N/A";
    const religionName = religions?.find(item => item.id == Items?.religion_id)?.name || "N/A";
    const genderName = genders?.find(item => item.id == Items?.gender_id)?.name || "N/A";
    const age = Items.age || "N/A";
    const date_of_birth = Items.date_of_birth || "N/A";
    const nid_number = Items.nid_number || "N/A";
    const nationality = nationalities?.find(item => item.id == Items?.nationality_id)?.name || "N/A";
    const tin_no = Items.tin_no || "N/A";
    const marital = maritals?.find(item => item.id == Items?.marital_id)?.name || "N/A";
    const bloodGroup = bloods?.find(item => item.id == Items?.blood_id)?.name || "N/A";
    // console.log(bloodGroup);
    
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
                                <p><label className="form-control">Salutation</label></p>
                                <p><label className="form-control">First Name</label></p>
                                <p><label className="form-control">Last Name</label></p>
                                <p><label className="form-control">Religion</label></p>
                                <p><label className="form-control">Gender</label></p>
                                <p><label className="form-control">Date of Birth</label></p>
                                <p><label className="form-control">Signature</label></p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <select
                                        name="salutation_id"
                                        className="form-control"
                                        value={data.salutation_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Salutation
                                        </option>
                                        {salutations.map((item) => (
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
                                        type="text"
                                        name="first_name"
                                        className="form-control"
                                        value={data.first_name}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <input
                                        type="text"
                                        name="last_name"
                                        className="form-control"
                                        value={data.last_name}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <select
                                        name="religion_id"
                                        className="form-control"
                                        value={data.religion_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Religion
                                        </option>
                                        {religions.map((item) => (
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
                                        name="gender_id"
                                        className="form-control"
                                        value={data.gender_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Gender</option>
                                        {genders.map((item) => (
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
                                        name="date_of_birth"
                                        className="form-control"
                                        value={data.date_of_birth}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <input
                                        type="file"
                                        name="signature"
                                        className="form-control"
                                        onChange={handleChange}
                                    />
                                </p>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p>
                                    <label className="form-control">
                                        NID Number
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        TIN Certificate
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Nationality
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Blood Group
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Marital Status
                                    </label>
                                </p>
                                <p>
                                    <label className="form-control">
                                        Age
                                    </label>
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <input
                                        type="text"
                                        name="nid_number"
                                        className="form-control"
                                        value={data.nid_number}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <input
                                        type="text"
                                        name="tin_no"
                                        className="form-control"
                                        value={data.tin_no}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <select
                                        name="nationality_id"
                                        className="form-control"
                                        value={data.nationality_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Nationality
                                        </option>
                                        {nationalities.map((item) => (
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
                                        name="blood_id"
                                        className="form-control"
                                        value={data.blood_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Blood Group
                                        </option>
                                        {bloods.map((item) => (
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
                                        name="marital_id"
                                        className="form-control"
                                        value={data.marital_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Marital Status
                                        </option>
                                        {maritals.map((item) => (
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
                                        type="number"
                                        name="age"
                                        className="form-control"
                                        value={data.age}
                                        onChange={handleChange}
                                    />
                                </p>
                                {/* <p> */}
                                {preview && (
                                    <p className="mt-2">
                                        {/* <p><b>Preview:</b></p> */}
                                        <img
                                            src={preview}
                                            alt="Signature Preview"
                                            className="img-thumbnail"
                                            style={{ maxWidth: "200px", height: "50px" }}
                                        />
                                    </p>
                                )}
                                {/* </p> */}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="row">
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p><label>Salutation</label></p>
                                <p><label>Full Name</label></p>
                                <p><label>Religion</label></p>
                                <p><label>Gender</label></p>
                                <p><label>Age</label></p>
                                <p><label>Date of Birth</label></p>
                            </div>
                            <div className="col-md-6">
                                <p><b className="px-2">:</b>{salutationName}</p>
                                <p><b className="px-2">:</b>{fullName?fullName:'N/A'}</p>
                                <p><b className="px-2">:</b>{religionName}</p>
                                <p><b className="px-2">:</b>{genderName}</p>
                                <p><b className="px-2">:</b>{age}</p>
                                <p><b className="px-2">:</b>{date_of_birth}</p>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p><label>NID Number</label></p>
                                <p><label>Nationality</label></p>
                                <p><label>TIN Certificate</label></p>
                                <p><label>Blood Group</label></p>
                                <p><label>Marital Status</label></p>
                                <p><label>Signature</label></p>
                            </div>
                            <div className="col-md-6">
                                <p><b className="px-2">:</b>{nid_number}</p>
                                <p><b className="px-2">:</b>{nationality}</p>
                                <p><b className="px-2">:</b>{tin_no}</p>
                                <p><b className="px-2">:</b>{bloodGroup}</p>
                                <p><b className="px-2">:</b>{marital}</p>
                                <p id="signature"><b className="px-2">:</b><img src={employee.signature? `/images/employee/signature/${employee.signature}`: "N/A"} alt="signature"/></p>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
