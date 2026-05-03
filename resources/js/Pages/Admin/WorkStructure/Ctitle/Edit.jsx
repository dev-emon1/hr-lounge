import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import WorkStr from "../WorkStr";

export default function Edit() {
    const { user,ctitle, salarygrades} =usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        name: ctitle.name || "",
        salary_id: ctitle.salary_id || "",
        is_top: ctitle.is_top ? true : false,
        status: "",
        _method: 'put',
    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("ctitle.update",{ ctitle: ctitle.id }));
    };

    return (
        <WorkStr>
            <Head title="Edit Corporate Title"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Corporate Title</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Corporate Title</label>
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
                            <div className="mb-3 col-md-12">
                                <label>Salary Grade</label>
                                <select
                                    name="salary_id"
                                    className="form-control"
                                    value={data.salary_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Salary Grade</option>
                                    {salarygrades.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.salary_id && (
                                    <div className="text-danger">
                                        {errors.salary_id}
                                    </div>
                                )}
                            </div>
                            <div className="mx-2 form-check">
                                <input
                                    type="checkbox"
                                    name="is_top"
                                    className="form-check-input"
                                    checked={data.is_top}
                                    onChange={handleChange}
                                    />
                                <label className="form-check-label" htmlFor="flexCheckDefault">
                                    Top In Hierarchy
                                </label>
                                {errors.is_top && (
                                    <div className="text-danger">
                                        {errors.is_top}
                                    </div>
                                )}
                            </div>
                            <div className="text-center p-1" id="btnindex">
                                  <BackButton href={route("ctitle.index")} />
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
