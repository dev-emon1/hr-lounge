import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import WorkStr from "../WorkStr";

export default function Edit() {
    const { user,salarygrade, currencies} =usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        name: salarygrade.name || "",
        currency_id: salarygrade.currency_id || "",
        min: salarygrade.min || "",
        mid: salarygrade.mid || "",
        max: salarygrade.max || "",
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
        post(route("salarygrade.update",{ salarygrade: salarygrade.id }));
    };

    return (
        <WorkStr>
            <Head title="Edit Salary Grade"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Salary Grade</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Salary Name</label>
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
                                <label>Currency</label>
                                <select
                                    name="currency_id"
                                    className="form-control"
                                    value={data.currency_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Currency</option>
                                    {currencies.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.currency_id && (
                                    <div className="text-danger">
                                        {errors.currency_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-4">
                                <label>Minimum</label>
                                <input
                                    type="text"
                                    name="min"
                                    className="form-control"
                                    placeholder="min"
                                    value={data.min}
                                    onChange={handleChange}
                                />
                                {errors.min && (
                                    <div className="text-danger">
                                        {errors.min}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-4">
                                <label>Midium</label>
                                <input
                                    type="text"
                                    name="mid"
                                    className="form-control"
                                    placeholder="mid"
                                    value={data.mid}
                                    onChange={handleChange}
                                />
                                {errors.mid && (
                                    <div className="text-danger">
                                        {errors.mid}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-4">
                                <label>Maximum</label>
                                <input
                                    type="text"
                                    name="max"
                                    className="form-control"
                                    placeholder="max"
                                    value={data.max}
                                    onChange={handleChange}
                                />
                                {errors.max && (
                                    <div className="text-danger">
                                        {errors.max}
                                    </div>
                                )}
                            </div>
                            <div className="text-center p-1" id="btnindex">
                                 <BackButton href={route("salarygrade.index")} />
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
