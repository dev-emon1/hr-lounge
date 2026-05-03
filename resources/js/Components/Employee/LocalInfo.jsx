import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function LocalInfo() {
    const {employee,countries,states,cities} = usePage().props
    const [isEditing, setIsEditing] = useState(false);
    const toggleEditMode = () => {setIsEditing(!isEditing);};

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

    const buildAddress = (addressParts, zip) => {
        const hasAllParts = addressParts.every(Boolean);
        if (!hasAllParts) return 'N/A';

        const address = addressParts.join(', ');
        return zip ? `${address}-${zip}` : address;
    };

    const present = buildAddress([preAddress.pre_address, pre_city, pre_state, pre_country], preAddress.pre_zip);
    const permanent = buildAddress([perAddress.per_address, per_city, per_state, per_country], perAddress.per_zip);
    // console.log(employee)

    const { data, setData, post, processing, errors } = useForm({
        father_name: employee.father_name || '',
        mother_name: employee.mother_name || '',
        nick_name: employee.nick_name || '',
        spouse_name: employee.spouse_name || '',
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
                                <p><label className="form-control">Local Name</label></p>
                                <p><label className="form-control">Spouse Name</label></p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <input
                                        type="text"
                                        name="nick_name"
                                        className="form-control"
                                        value={data.nick_name}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <input
                                        type="text"
                                        name="spouse_name"
                                        className="form-control"
                                        value={data.spouse_name}
                                        onChange={handleChange}
                                    />
                                </p>

                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5 form">
                                <p><label className="form-control">Father Name</label></p>
                                <p><label className="form-control">Mother Name</label></p>
                            </div>
                            <div className="col-md-6">
                                <p>
                                    <input
                                        type="text"
                                        name="father_name"
                                        className="form-control"
                                        value={data.father_name}
                                        onChange={handleChange}
                                    />
                                </p>
                                <p>
                                    <input
                                        type="text"
                                        name="mother_name"
                                        className="form-control"
                                        value={data.mother_name}
                                        onChange={handleChange}
                                    />
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="row">
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p>Local Name</p>
                                <p>Father Name</p>
                                <p>Mother Name</p>
                            </div>
                            <div className="col-md-6">
                                <p><b className="px-2">:</b>{employee.nick_name? employee.nick_name: "N/A"}</p>
                                <p><b className="px-2">:</b>{employee.father_name? employee.father_name: "N/A"}</p>
                                <p><b className="px-2">:</b>{employee.mother_name? employee.mother_name: "N/A"}</p>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="col-md-5">
                                <p>Spouse Name</p>
                                <p>Present Address</p>
                                <p className={present.length > 50 ? "mt-4" : ""}>Permanent Address</p>
                            </div>
                            <div className="col-md-1">
                                <p><b className="px-2">:</b></p>
                                <p><b className="px-2">:</b></p>
                                <p><b className="px-2">:</b></p>
                            </div>
                            <div className="col-md-6">
                            <p>{employee.spouse_name ? employee.spouse_name : "N/A"}</p>
                            <p>{present}</p>
                            <p>{permanent}</p>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}
