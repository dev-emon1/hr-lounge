import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Demo() {
    const { user, users, flash } = usePage().props;
    const Items = users;

    const { data, setData, post, processing, errors } = useForm({
        file: [],
    });
    const handleChange = (e) => {
        const key = e.target.name;
        const value =
            e.target.type === "file" ? e.target.files[0] : e.target.value;

        // const value = e.target.type === "file" ? Array.from(e.target.files) : e.target.value;
        setData(key, value);
    };
    useEffect(() => {
        const $table = $("#example");
        if ($table.length) {
            try {
                console.log("Initializing DataTable...");
                const table = $table.DataTable();
                console.log("DataTable initialized successfully.");
                return () => {
                    table.destroy(true);
                    console.log("DataTable destroyed.");
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        // Create a FormData object
        const formData = new FormData();
        formData.append('file', data.file);

        post(route('users.import'), {
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        // post(route("users.import"), {
        //     // data: formData,
        //     headers: {
        //         "Content-Type": "multipart/form-data",
        //     },
        // });
    };
    return (
        <Layout>
            <div className="container">
                <div className="card bg-light mt-3 bg-transparent">
                    <div className="card-header">
                        Import & Export Data
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <input
                                type="file"
                                name="file"
                                className="form-control"
                                onChange={handleChange}
                            />
                            <br />
                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={processing}
                            >
                                {processing ? "Importing..." : "Import"}
                            </button>
                            <a
                                className="btn btn-warning float-end"
                                href={route("users.export")}
                            >
                                Export
                            </a>
                        </form>
                    </div>
                </div>
            </div>
            <Head title="Uploads"></Head>
            <div className="row">
                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Uploads</h1>
                </div>
                {flash.success && (
                    <div className="alert alert-success">{flash.success}</div>
                )}
                {/* <div className="text-center p-1" id="btnindex">
                    <Link
                        href={route("demo.create")}
                        className="btn btn-primary mx-2"
                    >
                        Add
                    </Link>
                </div> */}
                <div className="table-responsive">
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.email}</td>
                                        {/* <td>
                                            {Array.isArray(data.files) ? (
                                                data.files.map(
                                                    (file, fileIndex) => (
                                                        <img
                                                            key={fileIndex}
                                                            src={`/images/attachment/${file}`}
                                                            alt={file}
                                                            style={{
                                                                maxWidth:
                                                                    "50px",
                                                                maxHeight:
                                                                    "50px",
                                                                margin: "5px",
                                                            }}
                                                        />
                                                    )
                                                )
                                            ) : (
                                                <p>No files available</p>
                                            )}
                                        </td> */}
                                        <td id="btnindex">
                                            <Link
                                                href={route("upload.edit", {
                                                    upload: data.id,
                                                })}
                                                className="btn btn-info"
                                            >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
