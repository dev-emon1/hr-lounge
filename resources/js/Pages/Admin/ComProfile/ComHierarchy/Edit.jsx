import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit() {
    const {
        user,
        countries,
        states,
        cities,
        allusers,
        cdefs,
        cdeh,
        hierarchys,
    } = usePage().props;
    // console.log(cdeh);
    const hier = hierarchys;

    // Initialize the form state using useForm
    const { data, setData, put, processing, errors } = useForm({
        company_definition_id: cdeh.company_definition_id || "",
        hierarchy_name: cdeh.hierarchy_name || "",
        parent_label: cdeh.parent_label || "",
        upper_label: cdeh.upper_label || "",
        abbreviation: cdeh.abbreviation || "",
        telephone: cdeh.telephone || "",
        fax: cdeh.fax || "",
        email: cdeh.email || "",
        url: cdeh.url || "",
        address: cdeh.address || "",
        head: cdeh.head || "",
        title_of_head: cdeh.title_of_head || "",
        administrator: cdeh.administrator || "",
        additional_roles: cdeh.additional_roles || "",
        country_id: cdeh.country_id || "",
        location_id: cdeh.location_id || "",
        city_id: cdeh.city_id || "",
        logo: null,
        header_img: null,
        footer_img: null,
        status: cdeh.status || "",
        _method: "put",
    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value =
            e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);

        // Reset dependent fields based on the name of the input
        setData((prevData) => {
            const newData = { ...prevData, [key]: value };

            if (key === "parent_label") {
                newData.upper_label = ""; // Reset upper_label when parent_label changes
            }
            if (key === "company_definition_id") {
                newData.parent_label = ""; // Reset parent_label when company_definition_id changes
                newData.upper_label = ""; // Reset upper_label
                newData.top_level = ""; // Reset top_level
                newData.top2 = "";
                newData.top3 = ""; 
                newData.top4 = ""; 
                newData.top5 = "";
            }

            // Reset dependent fields based on the selection of country, state, or location
            if (key === "company_definition_id" && value === "country_id") {
                newData.location_id = ""; // Reset location_id
                newData.city_id = ""; // Reset city_id
            }
            if (key === "location_id") {
                newData.city_id = ""; // Reset city_id when location changes
            }

            return newData;
        });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("companyHierarchy.update", cdeh.id));
    };
    const labelName = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 1);
        return definition ? definition.label_name : "";
    };
    const labelName2 = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 2);
        return definition ? definition.label_name : "";
    };
    const labelName3 = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 3);
        return definition ? definition.label_name : "";
    };
    const labelName4 = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 4);
        return definition ? definition.label_name : "";
    };
    const labelName5 = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 5);
        return definition ? definition.label_name : "";
    };
     const labelName6 = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 6);
        return definition ? definition.label_name : "";
    };
    const labelName7 = (id) => {
        const definition = cdefs.find((item) => item.id === parseInt(id) - 7);
        return definition ? definition.label_name : "";
    };

    return (
        <CompanyProfile>
            <Head title="Edit Company Hierarchy"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">
                    <div className="d-flex align-items-center" id="title">
                        <h1 className="h2">Edit Company Hierarchy</h1>
                        <Help/>
                    </div>
                    <div className="form_submission p-2">
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="mb-3 col-md-6">
                                    <label>Hierarchy Label</label>
                                    <select
                                        name="company_definition_id"
                                        className="form-control"
                                        value={data.company_definition_id}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select Hierarchy Label
                                        </option>
                                        {cdefs.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.label_name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.company_definition_id && (
                                        <div className="text-danger">
                                            {errors.company_definition_id}
                                        </div>
                                    )}
                                </div>
                                {/* For Set Group*/}
                                {data.company_definition_id == "2" && (
                                    <>
                                        <div className="mb-3 col-md-6">
                                            <label>
                                                Set{" "}
                                                {labelName(
                                                    data.company_definition_id
                                                )}
                                            </label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select{" "}
                                                    {labelName(
                                                        data.company_definition_id
                                                    )}
                                                </option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id ==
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
                                            {errors.upper_label && (
                                                <div className="text-danger">
                                                    {errors.upper_label}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                                {data.company_definition_id == "3" && (
                                    <>
                                        <div className="mb-3 col-md-6">
                                            <label>
                                                Set{" "}
                                                {labelName2(
                                                    data.company_definition_id
                                                )}
                                            </label>
                                            <select
                                                name="parent_label"
                                                className="form-control"
                                                value={data.parent_label || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select{" "}
                                                    {labelName2(
                                                        data.company_definition_id
                                                    )}
                                                </option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id ==
                                                            1
                                                    )
                                                    .map((item) => (
                                                        <option
                                                            key={item.id}
                                                            value={item.id}
                                                        >
                                                            {
                                                                item.hierarchy_name
                                                            }
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.parent_label && (
                                                <div className="text-danger">
                                                    {errors.parent_label}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-6">
                                            <label>
                                                Set{" "}
                                                {labelName(
                                                    data.company_definition_id
                                                )}
                                            </label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.parent_label} // Depend on parent_label instead
                                            >
                                                <option value="">
                                                    Select{" "}
                                                    {labelName(
                                                        data.company_definition_id
                                                    )}
                                                </option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id ==
                                                                2 &&
                                                            item.upper_label ==
                                                                parseInt(
                                                                    data.parent_label
                                                                )
                                                    )
                                                    .map((item) => (
                                                        <option
                                                            key={item.id}
                                                            value={item.id}
                                                        >
                                                            {
                                                                item.hierarchy_name
                                                            }
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.upper_label && (
                                                <div className="text-danger">
                                                    {errors.upper_label}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                                {data.company_definition_id == "4" && (
                                    <>
                                        {/* First Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName3(data.company_definition_id)}</label>
                                            <select
                                                name="top_level"
                                                className="form-control"
                                                value={data.top_level || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select {labelName3(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter((item) => item.company_definition_id == 1)
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>

                                        {/* Second Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName2(data.company_definition_id)}</label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.top_level} // Disable until parent_label is selected
                                            >
                                                <option value="">Select {labelName2(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 2 &&
                                                            item.upper_label == parseInt(data.top_level)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.upper_label && <div className="text-danger">{errors.upper_label}</div>}
                                        </div>

                                        {/* Third Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName(data.company_definition_id)}</label>
                                            <select
                                                name="parent_label"
                                                className="form-control"
                                                value={data.parent_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.upper_label} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 3 &&
                                                            item.upper_label == parseInt(data.upper_label)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </>
                                )}
                                {data.company_definition_id == "5" && (
                                    <>
                                        {/* First Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName4(data.company_definition_id)}</label>
                                            <select
                                                name="top_level"
                                                className="form-control"
                                                value={data.top_level || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select {labelName4(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter((item) => item.company_definition_id == 1)
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Second Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName3(data.company_definition_id)}</label>
                                            <select
                                                name="top2"
                                                className="form-control"
                                                value={data.top2 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top_level} // Disable until parent_label is selected
                                            >
                                                <option value="">Select {labelName3(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 2 &&
                                                            item.upper_label == parseInt(data.top_level)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.upper_label && <div className="text-danger">{errors.upper_label}</div>}
                                        </div>
                                        {/* Third Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName2(data.company_definition_id)}</label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.top2} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName2(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 3 &&
                                                            item.upper_label == parseInt(data.top2)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fourth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName(data.company_definition_id)}</label>
                                            <select
                                                name="parent_label"
                                                className="form-control"
                                                value={data.parent_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.upper_label} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 4 &&
                                                            item.parent_label == parseInt(data.upper_label)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </>
                                )}
                                {data.company_definition_id == "6" && (
                                    <>
                                        {/* First Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName5(data.company_definition_id)}</label>
                                            <select
                                                name="top_level"
                                                className="form-control"
                                                value={data.top_level || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select {labelName5(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter((item) => item.company_definition_id == 1)
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Second Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName4(data.company_definition_id)}</label>
                                            <select
                                                name="top2"
                                                className="form-control"
                                                value={data.top2 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top_level} // Disable until parent_label is selected
                                            >
                                                <option value="">Select {labelName4(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 2 &&
                                                            item.upper_label == parseInt(data.top_level)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.upper_label && <div className="text-danger">{errors.upper_label}</div>}
                                        </div>
                                        {/* Third Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName3(data.company_definition_id)}</label>
                                            <select
                                                name="top3"
                                                className="form-control"
                                                value={data.top3 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top2} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName3(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 3 &&
                                                            item.upper_label == parseInt(data.top2)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fourth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName2(data.company_definition_id)}</label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.top3} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName2(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 4 &&
                                                            item.parent_label == parseInt(data.top3)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fifth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName(data.company_definition_id)}</label>
                                            <select
                                                name="parent_label"
                                                className="form-control"
                                                value={data.parent_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.upper_label} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 5 &&
                                                            item.parent_label == parseInt(data.upper_label)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </>
                                )}
                                {data.company_definition_id == "7" && (
                                    <>
                                        {/* First Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName6(data.company_definition_id)}</label>
                                            <select
                                                name="top_level"
                                                className="form-control"
                                                value={data.top_level || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select {labelName6(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter((item) => item.company_definition_id == 1)
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Second Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName5(data.company_definition_id)}</label>
                                            <select
                                                name="top2"
                                                className="form-control"
                                                value={data.top2 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top_level} // Disable until parent_label is selected
                                            >
                                                <option value="">Select {labelName5(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 2 &&
                                                            item.upper_label == parseInt(data.top_level)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.upper_label && <div className="text-danger">{errors.upper_label}</div>}
                                        </div>
                                        {/* Third Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName4(data.company_definition_id)}</label>
                                            <select
                                                name="top3"
                                                className="form-control"
                                                value={data.top3 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top2} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName4(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 3 &&
                                                            item.upper_label == parseInt(data.top2)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fourth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName3(data.company_definition_id)}</label>
                                            <select
                                                name="top4"
                                                className="form-control"
                                                value={data.top4 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top3} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName3(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 4 &&
                                                            item.parent_label == parseInt(data.top3)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fifth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName2(data.company_definition_id)}</label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.top4} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName2(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 5 &&
                                                            item.parent_label == parseInt(data.top4)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Sixth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName(data.company_definition_id)}</label>
                                            <select
                                                name="parent_label"
                                                className="form-control"
                                                value={data.parent_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.upper_label} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 6 &&
                                                            item.parent_label == parseInt(data.upper_label)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </>
                                )}
                                {data.company_definition_id == "8" && (
                                    <>
                                        {/* First Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName7(data.company_definition_id)}</label>
                                            <select
                                                name="top_level"
                                                className="form-control"
                                                value={data.top_level || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select {labelName7(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter((item) => item.company_definition_id == 1)
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Second Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName7(data.company_definition_id)}</label>
                                            <select
                                                name="top2"
                                                className="form-control"
                                                value={data.top2 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top_level} // Disable until parent_label is selected
                                            >
                                                <option value="">Select {labelName7(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 2 &&
                                                            item.upper_label == parseInt(data.top_level)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.upper_label && <div className="text-danger">{errors.upper_label}</div>}
                                        </div>
                                        {/* Third Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName5(data.company_definition_id)}</label>
                                            <select
                                                name="top3"
                                                className="form-control"
                                                value={data.top3 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top2} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName5(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 3 &&
                                                            item.upper_label == parseInt(data.top2)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fourth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName4(data.company_definition_id)}</label>
                                            <select
                                                name="top4"
                                                className="form-control"
                                                value={data.top4 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top3} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName4(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 4 &&
                                                            item.parent_label == parseInt(data.top3)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Fifth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName3(data.company_definition_id)}</label>
                                            <select
                                                name="top5"
                                                className="form-control"
                                                value={data.top5 || ""}
                                                onChange={handleChange}
                                                disabled={!data.top4} // Disable until top5 is selected
                                            >
                                                <option value="">Select {labelName3(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 5 &&
                                                            item.parent_label == parseInt(data.top4)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Sixth Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName2(data.company_definition_id)}</label>
                                            <select
                                                name="upper_label"
                                                className="form-control"
                                                value={data.upper_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.top5} // Disable until top5 is selected
                                            >
                                                <option value="">Select {labelName2(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 6 &&
                                                            item.parent_label == parseInt(data.top5)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        {/* Seventh Dropdown */}
                                        <div className="mb-3 col-md-6">
                                            <label>Set {labelName(data.company_definition_id)}</label>
                                            <select
                                                name="parent_label"
                                                className="form-control"
                                                value={data.parent_label || ""}
                                                onChange={handleChange}
                                                disabled={!data.upper_label} // Disable until upper_label is selected
                                            >
                                                <option value="">Select {labelName(data.company_definition_id)}</option>
                                                {hierarchys
                                                    .filter(
                                                        (item) =>
                                                            item.company_definition_id == 7 &&
                                                            item.parent_label == parseInt(data.upper_label)
                                                    )
                                                    .map((item) => (
                                                        <option key={item.id} value={item.id}>
                                                            {item.hierarchy_name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    </>
                                )}
                                <div className="mb-3 col-md-6">
                                    <label>Hierarchy Name</label>
                                    <input
                                        type="text"
                                        name="hierarchy_name"
                                        className="form-control"
                                        placeholder="hierarchy_name"
                                        value={data.hierarchy_name}
                                        onChange={handleChange}
                                    />
                                    {errors.hierarchy_name && (
                                        <div className="text-danger">
                                            {errors.hierarchy_name}
                                        </div>
                                    )}
                                </div>
                                <div className="mb-3 col-md-6">
                                            <label>Abbreviation</label>
                                            <input
                                                type="text"
                                                name="abbreviation"
                                                className="form-control"
                                                placeholder="abbreviation"
                                                value={data.abbreviation}
                                                onChange={handleChange}
                                            />
                                            {errors.abbreviation && (
                                                <div className="text-danger">
                                                    {errors.abbreviation}
                                                </div>
                                            )}
                                        </div>
                                <div className="mb-3 col-md-6">
                                    <label>Telephone</label>
                                    <input
                                        type="text"
                                        name="telephone"
                                        className="form-control"
                                        placeholder="telephone"
                                        value={data.telephone}
                                        onChange={handleChange}
                                    />
                                    {errors.telephone && (
                                        <div className="text-danger">
                                            {errors.telephone}
                                        </div>
                                    )}
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label>Fax</label>
                                    <input
                                        type="text"
                                        name="fax"
                                        className="form-control"
                                        placeholder="fax"
                                        value={data.fax}
                                        onChange={handleChange}
                                    />
                                    {errors.fax && (
                                        <div className="text-danger">
                                            {errors.fax}
                                        </div>
                                    )}
                                </div>
                                <div className="mb-3 col-md-6">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="email"
                                        value={data.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && (
                                        <div className="text-danger">
                                            {errors.email}
                                        </div>
                                    )}
                                </div>
                                {data.company_definition_id == '2' && (
                                    <div className="mb-3 col-md-6">
                                    <label>URL</label>
                                    <input
                                        type="text"
                                        name="url"
                                        className="form-control"
                                        placeholder="url"
                                        value={data.url}
                                        onChange={handleChange}
                                    />
                                    {errors.url && (
                                        <div className="text-danger">
                                            {errors.url}
                                        </div>
                                    )}
                                </div>
                                )}
                                <div className="mb-3 col-md-6">
                                    <label>Head</label>
                                    <select
                                        name="head"
                                        className="form-control"
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Head</option>
                                        {allusers.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.head && (
                                        <div className="text-danger">
                                            {errors.head}
                                        </div>
                                    )}
                                </div>
                                {(data.company_definition_id == 1 ||
                                    data.company_definition_id == 2) && (
                                    <>
                                        <div className="mb-3 col-md-6">
                                            <label>Country</label>
                                            <select
                                                name="country_id"
                                                className="form-control"
                                                value={data.country_id}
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
                                            {errors.country_id && (
                                                <div className="text-danger">
                                                    {errors.country_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-6">
                                            <label>State</label>
                                            <select
                                                name="location_id"
                                                className="form-control"
                                                value={data.location_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select State
                                                </option>
                                                {states
                                                    .filter(
                                                        (state) =>
                                                            state.country_id ===
                                                            parseInt(
                                                                data.country_id
                                                            )
                                                    )
                                                    .map((state) => (
                                                        <option
                                                            key={state.id}
                                                            value={state.id}
                                                        >
                                                            {state.name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.location_id && (
                                                <div className="text-danger">
                                                    {errors.location_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-6">
                                            <label>City</label>
                                            <select
                                                name="city_id"
                                                className="form-control"
                                                value={data.city_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select City
                                                </option>
                                                {cities
                                                    .filter(
                                                        (city) =>
                                                            city.state_id ===
                                                            parseInt(
                                                                data.location_id
                                                            )
                                                    )
                                                    .map((city) => (
                                                        <option
                                                            key={city.id}
                                                            value={city.id}
                                                        >
                                                            {city.name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.city_id && (
                                                <div className="text-danger">
                                                    {errors.city_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-12">
                                            <label>Address</label>
                                            <textarea
                                                type="text"
                                                name="address"
                                                className="form-control"
                                                placeholder="address"
                                                value={data.address}
                                                onChange={handleChange}
                                            />
                                            {errors.address && (
                                                <div className="text-danger">
                                                    {errors.address}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-12">
                                            <label>Logo</label>
                                            <input
                                                type="file"
                                                name="logo"
                                                className="form-control"
                                                onChange={handleChange}
                                            />
                                            {errors.logo && (
                                                <div className="text-danger">
                                                    {errors.logo}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-12">
                                            <label>Header Image</label>
                                            <input
                                                type="file"
                                                name="header_img"
                                                className="form-control"
                                                onChange={handleChange}
                                            />
                                            {errors.header_img && (
                                                <div className="text-danger">
                                                    {errors.header_img}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3 col-md-12">
                                            <label>Footer Image</label>
                                            <input
                                                type="file"
                                                name="footer_img"
                                                className="form-control"
                                                onChange={handleChange}
                                            />
                                            {errors.footer_img && (
                                                <div className="text-danger">
                                                    {errors.footer_img}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                                <div className="m-3 text-center" id="btnindex">
                                    <BackButton
                                        href={route("companyHierarchy.index")}
                                    />
                                    <UpdateButton processing={processing} />
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </CompanyProfile>
    );
}
