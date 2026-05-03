import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";

export default function ContactDetails() {
    const {user,employee,countries,states,cities} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const SocialContact = employee?.social_contacts ? JSON.parse(employee.social_contacts) : {};


    // console.log('OfficeContact',preAddress)

    const { data, setData, post, processing, errors } = useForm({
        facebook: SocialContact.facebook || '',
        twitter: SocialContact.twitter || '',
        linkedin: SocialContact.linkedin || '',
        skype: SocialContact.skype || '',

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
                            <p className="bgpheading p-1 h5">Additional Data</p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5 form">
                                    <p>
                                        <label className="form-control">
                                            Facebook
                                        </label>
                                    </p>
                                    <p>
                                        <label className="form-control">
                                            Twitter
                                        </label>
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p>
                                        <input
                                            type="text"
                                            name="facebook"
                                            className="form-control"
                                            value={data.facebook}
                                            onChange={handleChange}
                                        />
                                    </p>
                                    <p>
                                        <input
                                            type="text"
                                            name="twitter"
                                            className="form-control"
                                            value={data.twitter}
                                            onChange={handleChange}
                                        />
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5 form">
                                    <p>
                                        <label className="form-control">
                                            LinkedIn
                                        </label>
                                    </p>
                                    <p>
                                        <label className="form-control">
                                            Skype ID
                                        </label>
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p>
                                        <input
                                            type="text"
                                            name="linkedin"
                                            className="form-control"
                                            value={data.linkedin}
                                            onChange={handleChange}
                                        />
                                    </p>
                                    <p>
                                        <input
                                            type="text"
                                            name="skype"
                                            className="form-control"
                                            value={data.skype}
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
                            <p className="bgpheading p-1 h5">Additional Data</p>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>Facebook</p>
                                    <p>Twitter</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{SocialContact.facebook? SocialContact.facebook: "N/A"}</p>
                                    <p><b className="px-2">:</b>{SocialContact.twitter? SocialContact.twitter: "N/A"}</p>
                                </div>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div className="col-md-5">
                                    <p>LinkedIn</p>
                                    <p>Skype ID</p>
                                </div>
                                <div className="col-md-6">
                                    <p><b className="px-2">:</b>{SocialContact.linkedin? SocialContact.linkedin: "N/A"}</p>
                                    <p><b className="px-2">:</b>{SocialContact.skype? SocialContact.skype: "N/A"}</p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}
