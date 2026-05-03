import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";

export default function Create() {
    const { user, locations,subLocation,allusers } =
        usePage().props;

    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        location_id: subLocation.location_id || "",
        head_of_sub_location: subLocation.head_of_sub_location || "",
        name: subLocation.name ||"",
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
        // console.log(data);
        post(route("subLocation.update",subLocation.id));
    };

    return (
        <CompanyProfile>
            <Head title="Edit Sub Branch"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Sub Location</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Name</label>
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
                            <div className="mb-3 col-md-6">
                                <label>Location</label>
                                <select
                                    name="location_id"
                                    className="form-control"
                                    value={data.location_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Location</option>
                                    {locations.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.location_name}
                                        </option>
                                    ))}
                                </select>
                                {errors.location_id && (
                                    <div className="text-danger">
                                        {errors.location_id}
                                    </div>
                                )}
                            </div>
                            <div className="mb-3 col-md-6">
                                <label>Head Of Sub Location</label>
                                <select
                                    name="head_of_sub_location"
                                    className="form-control"
                                    value={data.head_of_sub_location}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Head</option>
                                    {allusers.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.head_of_sub_location && (
                                    <div className="text-danger">
                                        {errors.head_of_sub_location}
                                    </div>
                                )}
                            </div>

                            <div className="m-3 text-center" id="btnindex">
                                 <BackButton href={route("subLocation.index")} />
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
