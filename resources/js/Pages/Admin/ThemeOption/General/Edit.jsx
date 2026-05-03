import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Edit(catId) {
    const { user, general,timezones} = usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        subcat_id: "27",
        title: general.title || "",
        slogan: general.slogan ||"",
        timezone_id: general.timezone_id ||"",
        logo: null,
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
        post(route("general.update",general.id));
    };

    return (
        <Layout>
            <Head title="Edit General Setting"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit General Setting</h1>
                    <Help catId={catId} />
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <input type="hidden" name="subcat_id" value="27"/>
                        <div className="row">
                            <div className="mb-3 col-md-6">
                                <label>Site Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    className="form-control"
                                    placeholder="site_title"
                                    value={data.title}
                                    onChange={handleChange}
                                />
                                {errors.title && (
                                    <div className="text-danger">
                                        {errors.title}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Slogan</label>
                                <input
                                    type="text"
                                    name="slogan"
                                    className="form-control"
                                    placeholder="slogan"
                                    value={data.slogan}
                                    onChange={handleChange}
                                />
                                {errors.slogan && (
                                    <div className="text-danger">
                                        {errors.slogan}
                                    </div>
                                )}
                            </div>

                            <div className="mb-3 col-md-12">
                                <label>Timezone</label>
                                <select
                                    name="timezone_id"
                                    value={data.timezone_id}
                                    className="form-control"
                                    onChange={handleChange}
                                >
                                    <option value="">Select Timezone</option>
                                    {timezones.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.timezone_id && (
                                    <div className="text-danger">
                                        {errors.timezone_id}
                                    </div>
                                )}
                            </div>

                            <div className="mb-3 col-md-6">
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
                            <div className="mb-3 col-md-6">
                                <label>Background Image</label>
                                <input
                                    type="file"
                                    name="bgi"
                                    className="form-control"
                                    onChange={handleChange}
                                />
                                {errors.bgi && (
                                    <div className="text-danger">
                                        {errors.bgi}
                                    </div>
                                )}
                            </div>
                            <div className="m-3 text-center" id="btnindex">
                                 <BackButton href={route("general.index")} />
                                     <UpdateButton processing={processing} />  
                               
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
        </Layout>
    );
}
