import { Head, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";

export default function ContactDetails() {
    const {employee,countries,states,cities} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };

    const preAddress = employee?.present_address ? JSON.parse(employee.present_address) : {};
    const perAddress = employee?.permanent_address ? JSON.parse(employee.permanent_address) : {};
    const OfficeContact = employee?.official_contacts ? JSON.parse(employee.official_contacts) : {};
    const SocialContact = employee?.social_contacts ? JSON.parse(employee.social_contacts) : {};

    //Present Address
    const pre_country = countries.find(item => item.id === parseInt(preAddress.country_id))?.name || "N/A";
    const pre_state = states.find(item => item.id === parseInt(preAddress.state_id))?.name || "N/A";
    const pre_city = cities.find(item => item.id === parseInt(preAddress.city_id))?.name || "N/A";

    // Permanent Address
    const per_country = countries.find(item => item.id === parseInt(perAddress.country_id))?.name || "N/A";
    const per_state = states.find(item => item.id === parseInt(perAddress.state_id))?.name || "N/A";
    const per_city = cities.find(item => item.id === parseInt(perAddress.city_id))?.name || "N/A";

    // console.log('OfficeContact',preAddress)

    const { data, setData, post, processing, errors } = useForm({
        pre_country_id: preAddress.country_id || '',
        pre_state_id: preAddress.state_id || '',
        pre_city_id: preAddress.city_id || '',
        pre_zip: preAddress.pre_zip || '',
        pre_address: preAddress.pre_address || '',

        per_country_id: perAddress.country_id || '',
        per_state_id: perAddress.state_id || '',
        per_city_id: perAddress.city_id || '',
        per_zip: perAddress.per_zip || '',
        per_address: perAddress.per_address || '',


        generale_line: OfficeContact.generale_line || '',
        direct_line: OfficeContact.direct_line || '',
        ofice_email: OfficeContact.ofice_email || '',
        mobile: OfficeContact.mobile || '',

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
                            <div className="col-md-6 ">
                                <p className="addheading p-1 h5">Present Address</p>
                                <div className="d-flex">
                                    <div className="col-md-5 form">
                                        <p><label className="form-control">Country</label></p>
                                        <p><label className="form-control">State</label></p>
                                        <p><label className="form-control">City</label></p>
                                        <p><label className="form-control">Zip Code</label></p>
                                        <p><label className="form-control">Address</label></p>
                                    </div>
                                    <div className="col-md-6">
                                        <p>
                                            <select
                                                name="pre_country_id"
                                                className="form-control"
                                                value={data.pre_country_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select Country
                                                </option>
                                                {countries.map((item) => (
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
                                            {" "}
                                            <select
                                                name="pre_state_id"
                                                className="form-control"
                                                value={data.pre_state_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select State
                                                </option>
                                                {states
                                                    .filter(
                                                        (item) =>
                                                            item.country_id ===
                                                            parseInt(
                                                                data.pre_country_id
                                                            )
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
                                            {" "}
                                            <select
                                                name="pre_city_id"
                                                className="form-control"
                                                value={data.pre_city_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select City
                                                </option>
                                                {cities
                                                    .filter(
                                                        (item) =>
                                                            item.state_id ===
                                                            parseInt(
                                                                data.pre_state_id
                                                            )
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
                                            <input
                                                type="text"
                                                name="pre_zip"
                                                className="form-control"
                                                value={data.pre_zip}
                                                onChange={handleChange}
                                            />
                                        </p>
                                        <p>
                                            <textarea
                                                name="pre_address"
                                                rows={1}
                                                className="form-control"
                                                value={data.pre_address}
                                                onChange={handleChange}
                                            />
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 ">
                                <p className="addheading p-1 h5">Permanent Address</p>
                                <div className="d-flex">
                                    <div className="col-md-5 form">
                                        <p><label className="form-control">Country</label></p>
                                        <p><label className="form-control">State</label></p>
                                        <p><label className="form-control">City</label></p>
                                        <p><label className="form-control">Zip Code</label></p>
                                        <p><label className="form-control">Address</label></p>
                                    </div>
                                    <div className="col-md-6">
                                        <p>
                                            <select
                                                name="per_country_id"
                                                className="form-control"
                                                value={data.per_country_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select Country
                                                </option>
                                                {countries.map((item) => (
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
                                            {" "}
                                            <select
                                                name="per_state_id"
                                                className="form-control"
                                                value={data.per_state_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select State
                                                </option>
                                                {states
                                                    .filter(
                                                        (item) =>
                                                            item.country_id ===
                                                            parseInt(
                                                                data.per_country_id
                                                            )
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
                                                name="per_city_id"
                                                className="form-control"
                                                value={data.per_city_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select City
                                                </option>
                                                {cities
                                                    .filter(
                                                        (item) =>
                                                            item.state_id ===
                                                            parseInt(
                                                                data.per_state_id
                                                            )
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
                                            <input
                                                type="text"
                                                name="per_zip"
                                                className="form-control"
                                                value={data.per_zip}
                                                onChange={handleChange}
                                            />
                                        </p>
                                        <p>
                                            <textarea
                                                name="per_address"
                                                rows={1}
                                                className="form-control"
                                                value={data.per_address}
                                                onChange={handleChange}
                                            />
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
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

                            <div className="col-md-6">
                                <p className="addheading p-1 h5">Present Address</p>
                                <div className="d-flex">
                                    <div className="col-md-5">
                                        <p>Country</p>
                                        <p>State</p>
                                        <p>City</p>
                                        <p>Zip Code</p>
                                    </div>
                                    <div className="col-md-6">
                                        <p><b className="px-2">:</b>{pre_country? pre_country: "N/A"}</p>
                                        <p><b className="px-2">:</b>{pre_state? pre_state: "N/A"}</p>
                                        <p><b className="px-2">:</b>{pre_city? pre_city: "N/A"}</p>
                                        <p><b className="px-2">:</b>{preAddress.pre_zip? preAddress.pre_zip: "N/A"}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <p className="addheading p-1 h5">Permanent Address</p>
                                <div className="d-flex">
                                    <div className="col-md-5">
                                        <p>Country</p>
                                        <p>State</p>
                                        <p>City</p>
                                        <p>Zip Code</p>
                                    </div>
                                    <div className="col-md-6">
                                        <p><b className="px-2">:</b>{per_country? per_country: "N/A"}</p>
                                        <p><b className="px-2">:</b>{per_state? per_state: "N/A"}</p>
                                        <p><b className="px-2">:</b>{per_city? per_city: "N/A"}</p>
                                        <p><b className="px-2">:</b>{perAddress.per_zip? perAddress.per_zip: "N/A"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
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
