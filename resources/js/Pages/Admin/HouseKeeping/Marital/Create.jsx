import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create(catId) {
    const { user, countries, states, cities, timezones, allusers } =
        usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        childcat_id: "3",
        location_name: "",
        abbreviation: "",
        telephone: "",
        fax: "",
        email: "",
        url: "",
        address: "",
        head: "",
        title_of_head: "",
        administrator: "",
        country_id: "",
        state_id: "",
        city_id: "",
        time_zone_id: "",
        logo: null,
        status: "",

    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);

        if (value === "country_id") {
            setData("state_id", "");
            setData("city_id", "");
        }
        if (value === "state_id") {
            setData("city_id", "");
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("location.store"));
    };

    return (
        <CompanyProfile>
            <Head title="Add Branch"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Add Branch</h1>
                    <Help catId={catId} />
                </div>
                    <form onSubmit={handleSubmit}>
                    <input type="hidden" name="childcat_id" value="3"/>
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label>Bracnch Name</label>
                                <input
                                    type="text"
                                    name="location_name"
                                    className="form-control"
                                    placeholder="location_name"
                                    value={data.location_name}
                                    onChange={handleChange}
                                />
                                {errors.location_name && (
                                    <div className="text-danger">
                                        {errors.location_name}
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
                            <div className="mb-3 col-md-6">
                                <label>Head</label>
                                <select
                                    name="head"
                                    className="form-control"
                                    onChange={handleChange}
                                >
                                    <option value="">Select Head</option>
                                    {allusers.map((item) => (
                                        <option key={item.id} value={item.id}>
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
                            <div className="mb-3 col-md-6">
                                <label>Title Of Head</label>
                                <input
                                    type="text"
                                    name="title_of_head"
                                    className="form-control"
                                    placeholder="title_of_head"
                                    value={data.title_of_head}
                                    onChange={handleChange}
                                />
                                {errors.title_of_head && (
                                    <div className="text-danger">
                                        {errors.title_of_head}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Administrator</label>
                                <input
                                    type="text"
                                    name="administrator"
                                    className="form-control"
                                    placeholder="administrator"
                                    value={data.administrator}
                                    onChange={handleChange}
                                />
                                {errors.administrator && (
                                    <div className="text-danger">
                                        {errors.administrator}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Country</label>
                                <select
                                    name="country_id"
                                    className="form-control"
                                    value={data.country_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Country</option>
                                    {countries.map((item) => (
                                        <option key={item.id} value={item.id}>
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
                                    name="state_id"
                                    className="form-control"
                                    value={data.state_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select State</option>
                                    {states
                                        .filter(
                                            (state) =>
                                                state.country_id ===
                                                parseInt(data.country_id)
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
                                {errors.state_id && (
                                    <div className="text-danger">
                                        {errors.state_id}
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
                                    <option value="">Select City</option>
                                    {cities
                                        .filter(
                                            (city) =>
                                                city.state_id ===
                                                parseInt(data.state_id)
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
                            <div className="mb-3 col-md-6">
                                <label>Time Zone</label>
                                <select
                                    name="time_zone_id"
                                    className="form-control"
                                    value={data.time_zone_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Time Zene</option>
                                    { timezones
                                        .filter(
                                            (time) =>
                                                time.country_id ===
                                                parseInt(data.country_id)
                                        )
                                        .map((time) => (
                                            <option
                                                key={time.id}
                                                value={time.id}
                                            >
                                                {time.name}
                                            </option>
                                        ))}
                                </select>
                                {errors.time_zone_id && (
                                    <div className="text-danger">
                                        {errors.time_zone_id}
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

                            <div className="m-3 text-center" id="btnindex">
                                  <BackButton href={route("location.index")} />
                                     <SubmitButton processing={processing} /> 
                                {/* <Link
                                    href={route("location.index")}
                                    className="btn btn-danger mx-2"
                                >
                                    Back
                                </Link>
                                <button
                                    type="submit"
                                    className="btn btn-success"
                                    disabled={processing}
                                >
                                    {processing ? "Submitting..." : "Submit"}
                                </button> */}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </CompanyProfile>
    );
}
