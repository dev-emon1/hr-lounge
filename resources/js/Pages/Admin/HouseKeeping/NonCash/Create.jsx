import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import HouseKeeping from "../HouseKeeping";
import QuillEditor from "@/Components/Editor/QuillEditor";

export default function Create() {
    const { user} =usePage().props;


    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        description: "",
        status: "",

    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.description;
        const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
        setData(key, value);
    };
    const handleDescriptionChange = (value) => {
        setData("description", value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(data);
        post(route("nonCash.store"));
    };

    return (
        <HouseKeeping>
            <Head title="Add Non Cash Benefit"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Add Non Cash Benefit</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Description</label>
                                <QuillEditor
                                    value={data.description}
                                    onChange={handleDescriptionChange}
                                />
                                {errors.description && (
                                    <div className="text-danger">
                                        {errors.description}
                                    </div>
                                )}
                            </div>
                            <div className="text-center p-1" id="btnindex">
                                <BackButton href={route("nonCash.index")} />
                                     <SubmitButton processing={processing} /> 
                                
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </HouseKeeping>
    );
}
