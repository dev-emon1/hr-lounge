import BackButton from "@/Components/Button/BackButton";
import SubmitButton from "@/Components/Button/SubmitButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import HouseKeeping from "../HouseKeeping";

export default function Create() {
    const { user} =usePage().props;
    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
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
        post(route("education.store"));
    };

    return (
        <HouseKeeping>
            <Head title="Add Education Board"></Head>
            <div className="row">
                <div className="col-md-8 m-auto">

                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Add Education Board</h1>
                    <Help/>
                </div>
                <div className="form_submission p-2">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="mb-3 col-md-12">
                                <label>Education Board Name</label>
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
                            <div className="text-center p-1" id="btnindex">
                                <BackButton href={route("education.index")} />
                                <SubmitButton processing={processing} />
                                {/* <Link
                                    href={route("education.index")}
                                    className="btn btn-danger mx-2"
                                >
                                    Back
                                </Link>
                                <button
                                    type="submit"
                                    className="btn btn-success"
                                    disabled={processing}
                                >
                                    {processing ? "Submitting..." : "Submit"}
                                </button> */}
                            </div>
                        </div>
                    </form>
                    </div>
                </div>
            </div>
        </HouseKeeping>
    );
}
