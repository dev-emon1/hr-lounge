import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        label_name: "",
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
        post(route("companydef.store"));
    };

    return (
        <CompanyProfile>
            <Head title="Add Company Defination"></Head>
            <div className="row">
                <h1 className="p-4 text-center h2">Add Company Defination</h1>
                <div className="col-md-8 m-auto">
                    <form onSubmit={handleSubmit}>
                        <div className="m-3">
                            <input
                                type="text"
                                name="label_name"
                                value={data.label_name}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Name"
                            />
                            {errors.label_name && (
                                <div className="text-danger">
                                    {errors.label_name}
                                </div>
                            )}
                        </div>

                        <div className="m-3 text-center" id="btnindex">
                             <BackButton href={route("companydef.index")} />
                               <SubmitButton processing={processing} />
                        </div>
                    </form>
                </div>
            </div>
        </CompanyProfile>
    );
}
