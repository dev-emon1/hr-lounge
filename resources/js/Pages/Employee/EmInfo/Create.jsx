import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create(catId) {
    const { user, salutations,companies,religions, genders,attachments,bloods,maritals,nationalities,countries,states,cities,educations,exams,departments,emtypes,relations,emcategories,salarygrades,ctitles,designations,location,subLocation} = usePage().props;
    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        cat_id: '',
        sub_cat_id: '11',
        employee_id: '',
        company_id: '',

        first_name: '',
        last_name: '',
        salutation_id: '',
        gender_id: '',
        blood_id: '',
        religion_id: '',
        nationality_id: '',
        marital_status: '',
        date_of_birth: '',
        age: '',
        father_name: '',
        mother_name: '',
        nick_name: '',
        spouse_name: '',

        pre_country_id: '',
        pre_state_id: '',
        pre_city_id: '',
        pre_address: '',

        per_country_id: '',
        per_state_id: '',
        per_city_id: '',
        per_address: '',


        nid_number: '',
        tin_no: '',
        birth_reg_no: '',
        passport: '',
        image: null,
        signature: null,

        phone_code: '',
        contact: '',
        contact2: '',
        email: '',

        contact_name: '',
        relation_id: '',
        phone: '',
        em_email: '',
        address: '',
    });
    // console.log('item',ctitles)
    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("employee.store"));
    };

    return (
        <Layout>
            <Head title="Add Employee "></Head>
            <div className="row">
                <div className="col-md-11 m-auto">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Add Employee Information</h1>
                    <Help catId={catId} />
                </div>
                <form onSubmit={handleSubmit}>
                <input type="hidden" name="sub_cat_id" value="11"/>
                    <div id="basicwizard">
                        <ul className="nav nav-pills nav-justified form-wizard-header mb-4">
                            <li className="nav-item">
                                <a href="#tab1" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2 active">
                                <span className="d-sm-inline">Personal Details</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#tab2" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2">
                                <span className="d-sm-inline">Address</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#tab3" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2">
                                <span className="d-sm-inline">Attachment</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#tab4" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2">
                                <span className="d-sm-inline">Contact  Details</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#tab5" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2">
                                <span className="d-sm-inline">Education</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#tab6" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2">
                                <span className="d-sm-inline">Employee Info</span>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="#tab7" data-bs-toggle="tab" data-toggle="tab" className="nav-link rounded-0 py-2">
                                <span className="d-sm-inline">Other  Details</span>
                                </a>
                            </li>
                        </ul>
                        <div className="tab-content b-0 mb-0">
                            <div className="tab-pane active" id="tab1">
                                <div className="row">
                                    <input type="hidden" name="cat_id" value={3}/>
                                    <div className="mb-3 col-md-6">
                                        <label>First Name</label>
                                        <input
                                            type="text"
                                            name="first_name"
                                            className="form-control"
                                            placeholder="first_name"
                                            value={data.first_name}
                                            onChange={handleChange}
                                        />
                                        {errors.first_name && (
                                            <div className="text-danger">
                                                {errors.first_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Last Name</label>
                                        <input
                                            type="text"
                                            name="last_name"
                                            className="form-control"
                                            placeholder="last_name"
                                            value={data.last_name}
                                            onChange={handleChange}
                                        />
                                        {errors.last_name && (
                                            <div className="text-danger">
                                                {errors.last_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Salutation</label>
                                        <select
                                            name="salutation_id"
                                            className="form-control"
                                            value={data.salutation_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Salutation</option>
                                            {salutations.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.salutation_id && (
                                            <div className="text-danger">
                                                {errors.salutation_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Gender</label>
                                        <select
                                            name="gender_id"
                                            className="form-control"
                                            value={data.gender_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Gender</option>
                                            {genders.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.gender_id && (
                                            <div className="text-danger">
                                                {errors.gender_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Blood Group</label>
                                        <select
                                            name="blood_id"
                                            className="form-control"
                                            value={data.blood_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Blood Group</option>
                                            {bloods.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.blood_id && (
                                            <div className="text-danger">
                                                {errors.blood_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Religion</label>
                                        <select
                                            name="religion_id"
                                            className="form-control"
                                            value={data.religion_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Religion</option>
                                            {religions.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.religion_id && (
                                            <div className="text-danger">
                                                {errors.religion_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Nationality</label>
                                        <select
                                            name="nationality_id"
                                            className="form-control"
                                            value={data.nationality_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Nationality</option>
                                            {nationalities.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.nationality_id && (
                                            <div className="text-danger">
                                                {errors.nationality_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Marital Status</label>
                                        <select
                                            name="marital_status"
                                            className="form-control"
                                            value={data.marital_status}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Marital Status</option>
                                            {maritals.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.marital_status && (
                                            <div className="text-danger">
                                                {errors.marital_status}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Date of Birth</label>
                                        <input
                                            type="date"
                                            name="date_of_birth"
                                            className="form-control"
                                            placeholder="date_of_birth"
                                            value={data.date_of_birth}
                                            onChange={handleChange}
                                        />
                                        {errors.date_of_birth && (
                                            <div className="text-danger">
                                                {errors.date_of_birth}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Age</label>
                                        <input
                                            type="text"
                                            name="age"
                                            className="form-control"
                                            placeholder="age"
                                            value={data.age}
                                            onChange={handleChange}
                                        />
                                        {errors.age && (
                                            <div className="text-danger">
                                                {errors.age}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Father Name</label>
                                        <input
                                            type="text"
                                            name="father_name"
                                            className="form-control"
                                            placeholder="father_name"
                                            value={data.father_name}
                                            onChange={handleChange}
                                        />
                                        {errors.father_name && (
                                            <div className="text-danger">
                                                {errors.father_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Mother Name</label>
                                        <input
                                            type="text"
                                            name="mother_name"
                                            className="form-control"
                                            placeholder="mother_name"
                                            value={data.mother_name}
                                            onChange={handleChange}
                                        />
                                        {errors.mother_name && (
                                            <div className="text-danger">
                                                {errors.mother_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Local Name</label>
                                        <input
                                            type="text"
                                            name="local_name"
                                            className="form-control"
                                            placeholder="local_name"
                                            value={data.local_name}
                                            onChange={handleChange}
                                        />
                                        {errors.local_name && (
                                            <div className="text-danger">
                                                {errors.local_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Spouse Name</label>
                                        <input
                                            type="text"
                                            name="spouse_name"
                                            className="form-control"
                                            placeholder="spouse_name"
                                            value={data.spouse_name}
                                            onChange={handleChange}
                                        />
                                        {errors.spouse_name && (
                                            <div className="text-danger">
                                                {errors.spouse_name}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <ul className="list-inline wizard mb-0">
                                <li className="next list-inline-item float-end">
                                    <a href="javascript:void(0);" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></a>
                                </li>
                                </ul>
                            </div>
                            <div className="tab-pane" id="tab2">
                                <div className="row d-flex">
                                    <div className="col-md-6" id="address-right">
                                        <p className="h4 col-md-6 text-center">Present Address</p>
                                        <hr />
                                        <div className="mb-3">
                                            <label>Country</label>
                                            <select
                                                name="pre_country_id"
                                                className="form-control"
                                                value={data.pre_country_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Country</option>
                                                {countries.map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.pre_country_id && (
                                                <div className="text-danger">
                                                    {errors.pre_country_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>State</label>
                                            <select
                                                name="pre_state_id"
                                                className="form-control"
                                                value={data.pre_state_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select State</option>
                                                {states
                                                    .filter(
                                                        (state) =>
                                                            state.country_id ===
                                                            parseInt(data.pre_country_id)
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
                                            {errors.pre_state_id && (
                                                <div className="text-danger">
                                                    {errors.pre_state_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>City</label>
                                            <select
                                                name="pre_city_id"
                                                className="form-control"
                                                value={data.pre_city_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select City</option>
                                                {cities
                                                    .filter(
                                                        (city) =>
                                                            city.state_id ===
                                                            parseInt(data.pre_state_id)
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
                                            {errors.pre_city_id && (
                                                <div className="text-danger">
                                                    {errors.pre_city_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Address</label>
                                            <textarea
                                                type="text"
                                                name="pre_address"
                                                className="form-control"
                                                placeholder="pre_address"
                                                value={data.pre_address}
                                                onChange={handleChange}
                                            />
                                            {errors.pre_address && (
                                                <div className="text-danger">
                                                    {errors.pre_address}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-md-6" id="address-left">
                                        <p className="h4 col-md-6 text-center">Permanent Address</p>
                                        <hr />
                                        <div className="mb-3">
                                            <label>Country</label>
                                            <select
                                                name="per_country_id"
                                                className="form-control"
                                                value={data.per_country_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Country</option>
                                                {countries.map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.per_country_id && (
                                                <div className="text-danger">
                                                    {errors.per_country_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>State</label>
                                            <select
                                                name="per_state_id"
                                                className="form-control"
                                                value={data.per_state_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select State</option>
                                                {states
                                                    .filter(
                                                        (state) =>
                                                            state.country_id ===
                                                            parseInt(data.per_country_id)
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
                                            {errors.per_state_id && (
                                                <div className="text-danger">
                                                    {errors.per_state_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>City</label>
                                            <select
                                                name="per_city_id"
                                                className="form-control"
                                                value={data.per_city_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select City</option>
                                                {cities
                                                    .filter(
                                                        (city) =>
                                                            city.state_id ===
                                                            parseInt(data.per_state_id)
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
                                            {errors.per_city_id && (
                                                <div className="text-danger">
                                                    {errors.per_city_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Address</label>
                                            <textarea
                                                type="text"
                                                name="per_address"
                                                className="form-control"
                                                placeholder="per_address"
                                                value={data.per_address}
                                                onChange={handleChange}
                                            />
                                            {errors.per_address && (
                                                <div className="text-danger">
                                                    {errors.per_address}
                                                </div>
                                            )}
                                        </div>

                                    </div>
                                </div>

                                <ul className="pager wizard mb-0 list-inline">
                                    <li className="previous list-inline-item">
                                        <button type="button" className="btn btn-light"><i className="ri-arrow-left-line me-1" /> Previous</button>
                                    </li>
                                    <li className="next list-inline-item float-end">
                                        <button type="button" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></button>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-pane" id="tab3">
                                <div className="row">
                                    <div className="mb-3 col-md-6">
                                        <label>Nid Number</label>
                                        <input
                                            type="text"
                                            name="nid_number"
                                            className="form-control"
                                            placeholder="nid_number"
                                            value={data.nid_number}
                                            onChange={handleChange}
                                        />
                                        {errors.nid_number && (
                                            <div className="text-danger">
                                                {errors.nid_number}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Tin No</label>
                                        <input
                                            type="text"
                                            name="tin_no"
                                            className="form-control"
                                            placeholder="tin_no"
                                            value={data.tin_no}
                                            onChange={handleChange}
                                        />
                                        {errors.tin_no && (
                                            <div className="text-danger">
                                                {errors.tin_no}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Birth Reg. No.</label>
                                        <input
                                            type="text"
                                            name="birth_reg_no"
                                            className="form-control"
                                            placeholder="birth_reg_no"
                                            value={data.birth_reg_no}
                                            onChange={handleChange}
                                        />
                                        {errors.birth_reg_no && (
                                            <div className="text-danger">
                                                {errors.birth_reg_no}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Birth Reg. No.</label>
                                        <input
                                            type="text"
                                            name="passport"
                                            className="form-control"
                                            placeholder="passport"
                                            value={data.passport}
                                            onChange={handleChange}
                                        />
                                        {errors.passport && (
                                            <div className="text-danger">
                                                {errors.passport}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Image</label>
                                        <input
                                            type="file"
                                            name="image"
                                            className="form-control"
                                            onChange={handleChange}
                                        />
                                        {errors.image && (
                                            <div className="text-danger">
                                                {errors.image}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Signature</label>
                                        <input
                                            type="file"
                                            name="signature"
                                            className="form-control"
                                            onChange={handleChange}
                                        />
                                        {errors.signature && (
                                            <div className="text-danger">
                                                {errors.signature}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <ul className="pager wizard mb-0 list-inline">
                                    <li className="previous list-inline-item">
                                        <button type="button" className="btn btn-light"><i className="ri-arrow-left-line me-1" /> Previous</button>
                                    </li>
                                    <li className="next list-inline-item float-end">
                                        <button type="button" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></button>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-pane" id="tab4">
                                <div className="row d-flex">
                                    {/* <div className="col-md-6" id="address-right"> */}
                                    <p className="h4 col-md-6 text-center">Personal Contact</p>
                                    <p className="h4 col-md-6 text-center">Emergency Contact</p>
                                    {/* </div> */}
                                </div>
                                <hr />
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label>Country Code</label>
                                            <select
                                                name="phone_code"
                                                className="form-control"
                                                value={data.phone_code}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Country</option>
                                                {countries.map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.phone_code}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.phone_code && (
                                                <div className="text-danger">
                                                    {errors.phone_code}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Contact Number</label>
                                            <input
                                                type="text"
                                                name="contact"
                                                className="form-control"
                                                placeholder="contact"
                                                value={data.contact}
                                                onChange={handleChange}
                                            />
                                            {errors.contact && (
                                                <div className="text-danger">
                                                    {errors.contact}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Additional Contact Number</label>
                                            <input
                                                type="text"
                                                name="contact2"
                                                className="form-control"
                                                placeholder="contact2"
                                                value={data.contact2}
                                                onChange={handleChange}
                                            />
                                            {errors.contact2 && (
                                                <div className="text-danger">
                                                    {errors.contact2}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-3">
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
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label>Contact Name</label>
                                            <input
                                                type="text"
                                                name="contact_name"
                                                className="form-control"
                                                placeholder="contact_name"
                                                value={data.contact_name}
                                                onChange={handleChange}
                                            />
                                            {errors.contact_name && (
                                                <div className="text-danger">
                                                    {errors.contact_name}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Relation</label>
                                            <select
                                                name="relation_id"
                                                className="form-control"
                                                value={data.relation_id}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Relation</option>
                                                {relations.map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.relation_id && (
                                                <div className="text-danger">
                                                    {errors.relation_id}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Phone</label>
                                            <input
                                                type="text"
                                                name="phone"
                                                className="form-control"
                                                placeholder="phone"
                                                value={data.phone}
                                                onChange={handleChange}
                                            />
                                            {errors.phone && (
                                                <div className="text-danger">
                                                    {errors.phone}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
                                            <label>Email</label>
                                            <input
                                                type="text"
                                                name="em_email"
                                                className="form-control"
                                                placeholder="email"
                                                value={data.em_email}
                                                onChange={handleChange}
                                            />
                                            {errors.em_email && (
                                                <div className="text-danger">
                                                    {errors.em_email}
                                                </div>
                                            )}
                                        </div>
                                        <div className="mb-3">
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
                                    </div>
                                </div>
                                <ul className="pager wizard mb-0 list-inline">
                                    <li className="previous list-inline-item">
                                        <button type="button" className="btn btn-light"><i className="ri-arrow-left-line me-1" /> Previous</button>
                                    </li>
                                    <li className="next list-inline-item float-end">
                                        <button type="button" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></button>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-pane" id="tab5">
                                <div className="row">
                                    <div className="mb-3 col-md-2">
                                        <label>Education Board</label>
                                        <select
                                            name="edu_board"
                                            className="form-control"
                                            value={data.edu_board}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Board</option>
                                            {educations.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.edu_board && (
                                            <div className="text-danger">
                                                {errors.edu_board}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-2">
                                        <label>Exam Name</label>
                                        <select
                                            name="exam_name"
                                            className="form-control"
                                            value={data.exam_name}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Exam</option>
                                            {exams.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.exam_name && (
                                            <div className="text-danger">
                                                {errors.exam_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-2">
                                        <label>Magor Group</label>
                                        <input
                                            type="text"
                                            name="magor"
                                            className="form-control"
                                            placeholder="magor"
                                            value={data.magor}
                                            onChange={handleChange}
                                        />
                                        {errors.magor && (
                                            <div className="text-danger">
                                                {errors.magor}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-2">
                                        <label>Institute Name</label>
                                        <input
                                            type="text"
                                            name="institute"
                                            className="form-control"
                                            placeholder="institute"
                                            value={data.institute}
                                            onChange={handleChange}
                                        />
                                        {errors.institute && (
                                            <div className="text-danger">
                                                {errors.institute}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-2">
                                        <label>Result</label>
                                        <input
                                            type="text"
                                            name="result"
                                            className="form-control"
                                            placeholder="result"
                                            value={data.result}
                                            onChange={handleChange}
                                        />
                                        {errors.result && (
                                            <div className="text-danger">
                                                {errors.result}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-2">
                                        <label>Passing Year</label>
                                        <input
                                            type="text"
                                            name="pass_year"
                                            className="form-control"
                                            placeholder="pass_year"
                                            value={data.pass_year}
                                            onChange={handleChange}
                                        />
                                        {errors.pass_year && (
                                            <div className="text-danger">
                                                {errors.pass_year}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="text-end p-2">
                                    <button className="btn"><i className="fa-regular fa-square-plus"></i></button>
                                    {/* <button className="btn"><i className="fa-solid fa-circle-plus"></i></button> */}
                                </div>
                                <ul className="pager wizard mb-0 list-inline">
                                    <li className="previous list-inline-item">
                                        <button type="button" className="btn btn-light"><i className="ri-arrow-left-line me-1" /> Previous</button>
                                    </li>
                                    <li className="next list-inline-item float-end">
                                        <button type="button" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></button>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-pane" id="tab6">
                                <div className="row">
                                    <div className="mb-3 col-md-6">
                                        <label>Salary Grade</label>
                                        <select
                                            name="company_id"
                                            className="form-control"
                                            value={data.company_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Salary Grade</option>
                                            {salarygrades.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.company_id && (
                                            <div className="text-danger">
                                                {errors.company_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Corporate Title</label>
                                        <select
                                            name="company_id"
                                            className="form-control"
                                            value={data.company_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Corporate Title</option>
                                            {ctitles.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.company_id && (
                                            <div className="text-danger">
                                                {errors.company_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Designation</label>
                                        <select
                                            name="company_id"
                                            className="form-control"
                                            value={data.company_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Designation</option>
                                            {designations.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.company_id && (
                                            <div className="text-danger">
                                                {errors.company_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Location</label>
                                        <select
                                            name="clocation_id"
                                            className="form-control"
                                            value={data.clocation_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Location</option>
                                            {location.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.location_name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.clocation_id && (
                                            <div className="text-danger">
                                                {errors.clocation_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Sub Location</label>
                                        <select
                                            name="csublocation_id"
                                            className="form-control"
                                            value={data.csublocation_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Sub Location</option>
                                            {subLocation
                                                .filter(
                                                    (item) =>
                                                    item.location_id ===
                                                    parseInt(data.clocation_id)
                                                    )
                                                    .map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.name}
                                                    </option>
                                                ))}
                                        </select>
                                        {errors.csublocation_id && (
                                            <div className="text-danger">
                                                {errors.csublocation_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Department</label>
                                        <select
                                            name="department_id"
                                            className="form-control"
                                            value={data.department_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Company</option>
                                            {departments.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.department_id && (
                                            <div className="text-danger">
                                                {errors.department_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Employee Type</label>
                                        <select
                                            name="em_type"
                                            className="form-control"
                                            value={data.em_type}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Employee Type</option>
                                            {emtypes.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.em_type && (
                                            <div className="text-danger">
                                                {errors.em_type}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Date of Joining</label>
                                        <input
                                            type="date"
                                            name="date_of_join"
                                            className="form-control"
                                            placeholder="date_of_join"
                                            value={data.date_of_join}
                                            onChange={handleChange}
                                        />
                                        {errors.date_of_join && (
                                            <div className="text-danger">
                                                {errors.date_of_join}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <ul className="pager wizard mb-0 list-inline">
                                    <li className="previous list-inline-item">
                                        <button type="button" className="btn btn-light"><i className="ri-arrow-left-line me-1" /> Previous</button>
                                    </li>
                                    <li className="next list-inline-item float-end">
                                        <button type="button" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></button>
                                    </li>
                                </ul>
                            </div>
                            <div className="tab-pane" id="tab7">
                                <div className="row">
                                    <div className="mb-3 col-md-6">
                                        <label>Company</label>
                                        <select
                                            name="company_id"
                                            className="form-control"
                                            value={data.company_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Company</option>
                                            {companies.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.company_id && (
                                            <div className="text-danger">
                                                {errors.company_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Department</label>
                                        <select
                                            name="department_id"
                                            className="form-control"
                                            value={data.department_id}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Company</option>
                                            {departments.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.department_id && (
                                            <div className="text-danger">
                                                {errors.department_id}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Employee Type</label>
                                        <select
                                            name="em_type"
                                            className="form-control"
                                            value={data.em_type}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Employee Type</option>
                                            {emtypes.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.em_type && (
                                            <div className="text-danger">
                                                {errors.em_type}
                                            </div>
                                        )}
                                    </div>
                                    <div className="mb-3 col-md-6">
                                        <label>Date of Joining</label>
                                        <input
                                            type="date"
                                            name="date_of_join"
                                            className="form-control"
                                            placeholder="date_of_join"
                                            value={data.date_of_join}
                                            onChange={handleChange}
                                        />
                                        {errors.date_of_join && (
                                            <div className="text-danger">
                                                {errors.date_of_join}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <ul className="pager wizard mb-0 list-inline">
                                    <li className="previous list-inline-item">
                                        <button type="button" className="btn btn-light"><i className="ri-arrow-left-line me-1" /> Previous</button>
                                    </li>
                                    <li className="next list-inline-item float-end">
                                        <button type="button" className="btn btn-info">Next<i className="ri-arrow-right-line ms-1" /></button>
                                    </li>
                                </ul>
                            </div>
                        </div> {/* tab-content */}
                    </div>
                    <div className='m-3 text-center' id="btnindex">
                        <Link href={route('employee.index')} className='btn btn-danger mx-2'>Back</Link>
                        <button type='submit' className='btn btn-success' disabled={processing}>
                        {processing ? 'Submitting...' : 'Submit'}
                        </button>
                    </div>
                </form>



                </div>
            </div>
        </Layout>
    );
}
