import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";

export default function ContactDetails() {
    const {user,employee,countries,states,cities} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const OfficeContact = employee?.official_contacts ? JSON.parse(employee.official_contacts) : {};

    // console.log('OfficeContact',preAddress)

    const { data, setData, post, processing, errors } = useForm({
        generale_line: OfficeContact.generale_line || '',
        direct_line: OfficeContact.direct_line || '',
        ofice_email: OfficeContact.ofice_email || '',
        mobile: OfficeContact.mobile || '',

        _method: 'put',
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
                    <>
                        <div className="row" id="formSubmit">
                            <p className="bgpheading p-1 h5">Office Contact</p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5 form">
                                    <p>
                                        <label className="form-control">
                                            General Line
                                        </label>
                                    </p>
                                    <p>
                                        <label className="form-control">
                                            Direct Line/Extention
                                        </label>
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p>
                                        <input
                                            type="text"
                                            name="generale_line"
                                            className="form-control"
                                            value={data.generale_line}
                                            onChange={handleChange}
                                        />
                                    </p>
                                    <p>
                                        <input
                                            type="text"
                                            name="direct_line"
                                            className="form-control"
                                            value={data.direct_line}
                                            onChange={handleChange}
                                        />
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5 form">
                                    <p>
                                        <label className="form-control">
                                            Email
                                        </label>
                                    </p>
                                    <p>
                                        <label className="form-control">
                                            Mobile
                                        </label>
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p>
                                        <input
                                            type="email"
                                            name="ofice_email"
                                            className="form-control"
                                            value={data.ofice_email}
                                            onChange={handleChange}
                                        />
                                    </p>
                                    <p>
                                        <input
                                            type="text"
                                            name="mobile"
                                            className="form-control"
                                            value={data.mobile}
                                            onChange={handleChange}
                                        />
                                    </p>
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="row">
                            <p className="bgpheading p-1 h5">Office Contact</p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>General Line</p>
                                    <p>Direct Line/Extention</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{OfficeContact.generale_line? OfficeContact.generale_line: "N/A"}</p>
                                    <p><b className="px-2">:</b>{OfficeContact.direct_line? OfficeContact.direct_line: "N/A"}</p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Email</p>
                                    <p>Mobile</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{OfficeContact.ofice_email? OfficeContact.ofice_email: "N/A"}</p>
                                    <p><b className="px-2">:</b>{OfficeContact.mobile? OfficeContact.mobile: "N/A"}</p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}
