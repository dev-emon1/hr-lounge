import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function ShortInfo({ designations }) {
    const { user, employee, users,auth } = usePage().props;
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    const user_id = auth.user.id==employee.user_id
    // console.log(user_id);
    
    // const fullName = `${employee.first_name} ${employee.last_name}`;
    const fullName = `${employee.first_name || ""} ${
        employee.last_name || ""
    }`.trim();
    // const emDetail = employee?.employee_details ? JSON.parse(employee.employee_details) : {};
    const emDetail = employee?.employee_details
        ? typeof employee.employee_details === "string"
            ? JSON.parse(employee.employee_details)
            : employee.employee_details
        : {};

    const designation =
        designations.find(
            (item) => item.id === parseInt(emDetail.designation_id)
        )?.name || "N/A";

    const name = (id) => {
        const item = users.find((user) => user.id === id);
        return item ? item.name : "N/A";
    };

    const dateString = emDetail?.date_of_join || ""; // Check if date_of_join exists or fallback to an empty string
    const [year, month, day] = dateString
        ? dateString.split("-")
        : ["N/A", "N/A", "N/A"];

    const { data, setData, post, processing, errors } = useForm({
        employee_id: employee.employee_id || "",
        image: null,
        _method: "put",
    });
    const [previewImage, setPreviewImage] = useState(null);
    const handleChange = (e) => {
        const key = e.target.name;
        const value =
            e.target.type === "file" ? e.target.files[0] : e.target.value;
        if (key === "image" && e.target.files[0]) {
            // Create a preview URL for the selected image
            const imagePreviewUrl = URL.createObjectURL(e.target.files[0]);
            setPreviewImage(imagePreviewUrl);
        }
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("employee.update", employee.id));
    };
    return (
        <div className="row mb-2" id="first_row">
            <div className="col-sm-7 col-md first_column">
                <form onSubmit={handleSubmit}>
                    <div className="pt-4 d-none d-md-flex justify-content-evenly">
                        <div id="shortimage">
                            {previewImage ? (
                                <img
                                    src={previewImage}
                                    alt={employee.image}
                                    className="rounded-circle border border-success"
                                />
                            ) : (
                                <img
                                    src={
                                        employee.image
                                            ? `/images/employee/profile/${employee.image}`
                                            : "/assets/images/profile.jpg"
                                    }
                                    alt="image"
                                    className="rounded-circle border border-success"
                                />
                            )}
                            {!user_id && isEditing &&
                            <div id="editimage">
                                <i className="fa-solid fa-camera">
                                    <input
                                        type="file"
                                        name="image"
                                        onChange={handleChange}
                                    />
                                </i>
                            </div>
                            }
                        </div>
                        <div className="d-flex pt-1">
                            <div className="me-5">
                                <p>
                                    <b>Name</b>
                                </p>
                                <p>Designation: </p>
                                <p>Employee ID: </p>
                            </div>
                            <div className="me-5">
                                <p>
                                    <b>{fullName || name(employee.user_id)}</b>
                                </p>
                                <p>{designation}</p>
                                {isEditing ? (
                                    <div className="d-flex item-center">
                                        <p>
                                            <input
                                                type="text"
                                                name="employee_id"
                                                value={data.employee_id}
                                                onChange={handleChange}
                                                // className="border-0 bg-transparent"
                                            />
                                        </p>
                                        <div className="ms-2">
                                            <button
                                                type="button"
                                                className="btn btn-warning btn-sm me-1"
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
                                                className="btn btn-success btn-sm me-2"
                                                style={{
                                                    display: isEditing
                                                        ? "inline-block"
                                                        : "none",
                                                }}
                                            >
                                                <i className="fa-regular fa-circle-check"></i>
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="d-flex item-center">
                                        {/* <p>{employee.employee_id}</p> */}
                                        <p>
                                            <input
                                                value={data.employee_id}
                                                className="border-0 bg-transparent"
                                                disabled
                                            />
                                        </p>
                                        {!user_id &&
                                        <div className="ms-2">
                                            <button
                                                type="button"
                                                className="btn btn-info btn-sm"
                                                onClick={toggleEditMode}
                                            >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                            </button>
                                        </div>
}
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* <div className="text-end mb-2">
                            <button
                                type="submit"
                                className="btn btn-success rounded-5"
                            >
                                {processing ? "Saving..." : "Save"}
                            </button>
                        </div> */}
                    </div>
                    <div id="mobileversion" className="d-block d-md-none">
                        <div id="mshortimage" className="mshortimage">
                            {previewImage ? (
                                <img
                                    src={previewImage}
                                    alt={employee.image}
                                    className="rounded-circle border border-success"
                                />
                            ) : (
                                <img
                                    src={
                                        employee.image
                                            ? `/images/employee/profile/${employee.image}`
                                            : "/assets/images/profile.jpg"
                                    }
                                    alt="image"
                                    className="rounded-circle border border-success"
                                />
                            )}
                            <div id="meditimage">
                                <i className="fa-solid fa-camera">
                                    <input
                                        type="file"
                                        name="image"
                                        onChange={handleChange}
                                    />
                                </i>
                            </div>
                        </div>
                        <div className="d-flex" id="mcontent">
                            <div className="mx-3">
                                <p>
                                    <b>Name</b>
                                </p>
                                <p>Designation: </p>
                                <p>Employee ID: </p>
                            </div>
                            <div className="mx-3">
                                <p>
                                    <b>{fullName || name(employee.user_id)}</b>
                                </p>
                                <p>{designation}</p>
                                <p>
                                    <input
                                        type="text"
                                        name="employee_id"
                                        value={data.employee_id}
                                        onChange={handleChange}
                                        className="border-0 bg-transparent"
                                    />
                                </p>
                            </div>
                        </div>
                        <div className="text-end mb-2">
                            <button
                                type="submit"
                                className="btn btn-success rounded-5"
                            >
                                {processing ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                    {/* <div className="text-end mb-2">
                        <button
                            type="submit"
                            className="btn btn-success rounded-5"
                        >
                            {processing ? "Saving..." : "Save"}
                        </button>
                    </div> */}
                </form>
            </div>
            <div className="col-sm-5 col-xl-5 last_column">
                <p className="p-3 text-center">
                    <strong>Employee Service</strong>
                </p>
                <div className="px-3">
                    <table className="table table-striped">
                        <tbody>
                            <tr>
                                <th></th>
                                <th>Year</th>
                                <th>Month</th>
                                <th>Date</th>
                            </tr>
                        </tbody>
                        <tr>
                            <td>Date Joined</td>
                            <td>{year}</td>
                            <td>{month}</td>
                            <td>{day}</td>
                        </tr>
                        <tr>
                            <td>Date Join to Group</td>
                            <td>{year}</td>
                            <td>{month}</td>
                            <td>{day}</td>
                        </tr>
                    </table>
                </div>
            </div>
        </div>
    );
}
