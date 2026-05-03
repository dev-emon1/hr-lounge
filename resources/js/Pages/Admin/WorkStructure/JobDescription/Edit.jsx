import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import WorkStr from "../WorkStr";

export default function Create() {
    const { user,jobDescription,salarygrades,ctitles,designations} =usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        salary_grade_id: jobDescription.salary_grade_id || "",
        corporate_title_id: jobDescription.corporate_title_id || "",
        designation_id: jobDescription.designation_id || "",
        reviewd_date: jobDescription.reviewd_date || "",
        upgrate_designation: jobDescription.upgrate_designation || "",
        purpose_of_designation: jobDescription.purpose_of_designation || "",
        staff: jobDescription.staff || "",
        file: "",
        financed_responsibility: jobDescription.financed_responsibility || "",
        others_info: jobDescription.others_info || "",
        status: "",
        _method: 'put',
    });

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
        post(route("jobDescription.update",{ jobDescription: jobDescription.id }));
    };

    return (
        <WorkStr>
            <Head title="Edit Job Description"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Job Description</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-4">
                                <label>Salary Grade</label>
                                <select
                                    name="salary_grade_id"
                                    className="form-control"
                                    value={data.salary_grade_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Salary Grade</option>
                                    {salarygrades.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.salary_grade_id && (
                                    <div className="text-danger">
                                        {errors.salary_grade_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-4">
                                <label>Corporate Title</label>
                                <select
                                    name="corporate_title_id"
                                    className="form-control"
                                    value={data.corporate_title_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Salary Grade</option>
                                    {ctitles.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.corporate_title_id && (
                                    <div className="text-danger">
                                        {errors.corporate_title_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-4">
                                <label>Designation</label>
                                <select
                                    name="designation_id"
                                    className="form-control"
                                    value={data.designation_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Salary Grade</option>
                                    {designations.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.designation_id && (
                                    <div className="text-danger">
                                        {errors.designation_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Reviewd Date</label>
                                <input
                                    type="date"
                                    name="reviewd_date"
                                    className="form-control"
                                    placeholder="reviewd_date"
                                    value={data.reviewd_date}
                                    onChange={handleChange}
                                />
                                {errors.reviewd_date && (
                                    <div className="text-danger">
                                        {errors.reviewd_date}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Related Attachment</label>
                                <input
                                    type="file"
                                    name="file"
                                    className="form-control"
                                    onChange={handleChange}
                                />
                                {errors.file && (
                                    <div className="text-danger">
                                        {errors.file}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Upgrate Designation</label>
                                <input
                                    type="text"
                                    name="upgrate_designation"
                                    className="form-control"
                                    placeholder="upgrate_designation"
                                    value={data.upgrate_designation}
                                    onChange={handleChange}
                                />
                                {errors.upgrate_designation && (
                                    <div className="text-danger">
                                        {errors.upgrate_designation}
                                    </div>
                                )}
                            </div>

                            <div className="mb-3 col-md-12">
                                <label>Purpose of Designation</label>
                                <textarea
                                    name="purpose_of_designation"
                                    className="form-control"
                                    placeholder="purpose_of_designation"
                                    value={data.purpose_of_designation}
                                    onChange={handleChange}>
                                </textarea>
                                {errors.purpose_of_designation && (
                                    <div className="text-danger">
                                        {errors.purpose_of_designation}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Staff</label>
                                <input
                                    type="text"
                                    name="staff"
                                    className="form-control"
                                    placeholder="staff"
                                    value={data.staff}
                                    onChange={handleChange}
                                />
                                {errors.staff && (
                                    <div className="text-danger">
                                        {errors.staff}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Financed Responsibility</label>
                                <textarea
                                    name="financed_responsibility"
                                    className="form-control"
                                    placeholder="financed_responsibility"
                                    value={data.financed_responsibility}
                                    onChange={handleChange}>
                                </textarea>
                                {errors.financed_responsibility && (
                                    <div className="text-danger">
                                        {errors.financed_responsibility}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Others Related Information</label>
                                <textarea
                                    name="others_info"
                                    className="form-control"
                                    placeholder="others_info"
                                    value={data.others_info}
                                    onChange={handleChange}>
                                </textarea>
                                {errors.others_info && (
                                    <div className="text-danger">
                                        {errors.others_info}
                                    </div>
                                )}
                            </div>
                            <div className="text-center p-1" id="btnindex">
                                 <BackButton href={route("jobDescription.index")} />
                                  <UpdateButton processing={processing} /> 
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </WorkStr>
    );
}
