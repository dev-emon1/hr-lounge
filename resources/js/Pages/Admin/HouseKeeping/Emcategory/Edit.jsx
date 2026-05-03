import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import HouseKeeping from "../HouseKeeping";

export default function Create() {
    const { user, emcategory,emtypes } = usePage().props;
    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        emtype_id: emcategory.emtype_id || "",
        name: emcategory.name || "" ,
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
        post(route("emcategory.update",{ emcategory: emcategory.id }));
    };

    return (
        <HouseKeeping>
            <Head title="Edit Employee Category"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Edit Employee Category</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Category Name</label>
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
                                <label>Employee Type</label>
                                <select
                                    name="emtype_id"
                                    className="form-control"
                                    value={data.emtype_id}
                                    onChange={handleChange}
                                >
                                    <option value="">Employee Type</option>
                                    {emtypes.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.emtype_id && (
                                    <div className="text-danger">
                                        {errors.emtype_id}
                                    </div>
                                )}
                            </div>
                            <div className="text-center p-1" id="btnindex">
                                 <BackButton href={route("emcategory.index")} />
                                    <UpdateButton processing={processing} />                            
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </HouseKeeping>
    );
}
