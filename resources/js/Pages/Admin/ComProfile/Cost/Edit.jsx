import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit() {
    const { user, cost } = usePage().props;
    // console.log(costs);

    // Initialize the form state using useForm
    const { data, setData, put, processing, errors } = useForm({
        cost_name: cost.cost_name || "",
        cost_description: cost.cost_description || "",
        status: cost.status || "",
        _method: 'put',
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
        put(route("cost.update",cost.id));
    };

    return (
        <CompanyProfile>
            <Head title="Add Cost Center"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Cost Center</h1>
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
