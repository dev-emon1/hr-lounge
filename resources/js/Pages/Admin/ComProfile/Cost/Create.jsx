import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create() {
    const { user} = usePage().props;

    // console.log(allusers);

    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        cost_name: "",
        cost_description: "",
        status: "",
    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("cost.store"));
    };

    return (
        <CompanyProfile>
            <Head title="Add Cost Center"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Add Cost Center</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Cost Center Name</label>
                                <input
                                    type="text"
                                    name="cost_name"
                                    className="form-control"
                                    placeholder="cost_name"
                                    value={data.cost_name}
                                    onChange={handleChange}
                                />
                                {errors.cost_name && (
                                    <div className="text-danger">
                                        {errors.cost_name}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-12">
                                <label>Cost Center Description</label>
                                <textarea
                                    type="text"
                                    name="cost_description"
                                    className="form-control"
                                    placeholder="cost_description"
                                    value={data.cost_description}
                                    onChange={handleChange}
                                />
                                {errors.cost_description && (
                                    <div className="text-danger">
                                        {errors.cost_description}
                                    </div>
                                )}
                            </div>

                            <div className="m-3 text-center" id="btnindex">
                                <BackButton href={route("cost.index")} />
                                  <SubmitButton processing={processing} />
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </CompanyProfile>
    );
}
