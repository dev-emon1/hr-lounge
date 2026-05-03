import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import WorkStr from "../WorkStr";

export default function Create() {
    const { user,salarygrades,ctitles,designations} =usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        salary_grade_id: "",
        corporate_title_id: "",
        designation_id: "",
        name: "",
        status: "",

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
        post(route("designation.store"));
    };

    return (
        <WorkStr>
            <Head title="Add Designation"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Add Designation</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Designation Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="name"
                                    value={data.name}
                                    onChange={handleChange}
                                />
                                {errors.name && (
                                    <div className="text-danger">
                                        {errors.name}
                                    </div>
                                )}
                            </div>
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
                                    <option value="">Select Corporate Title</option>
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
                                <label>Next Level</label>
                                <select
                                    name="designation_id"
                                    className="form-control"
                                    value={data.designation_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Designation</option>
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
                            <div className="text-center" id="btnindex">
                                 <BackButton href={route("designation.index")} />
                                     <SubmitButton processing={processing} />
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </WorkStr>
    );
}
