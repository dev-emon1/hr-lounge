import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import Help from "@/Pages/Help/Help";

export default function Index() {
    const { user, uploads, flash } = usePage().props;
    const Items = uploads;
    const catId = Items.length > 0 ? Items[0].childcat_id : null;

    const { delete: deletedata } = useForm();

    const handleDelete = (id) => {
            deletedata(route("upload.destroy", { upload: id }));
    };

    useEffect(() => {
        const $table = $('#example');
        if ($table.length && Items.length > 0) { 
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error('Error initializing DataTable:', error);
            }
        }
    }, []);

    return (
        <Layout>
               <Toaster message={flash.success} type={flash.type} />
            <Head title="Uploads"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Uploads</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                             <AddButton href={route("upload.create")}></AddButton> 
                            {/* <Link
                                href={route("upload.trash")}
                                className="btn btn-secondary"
                            >
                               <i className="fa-solid fa-recycle"></i>
                            </Link> */}
                        </div>
                    </div>
                </div>
                <div className="table-responsive">
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Type</th>
                                <th>Comments</th>
                                <th>Attachment</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.attachment.name}</td>
                                        <td>{data.comment}</td>
                                        <td>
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
                                        </td>
                                        <td id="btnindex">
                                              <EditButton href={route("upload.edit",{upload: data.id,})}/>
                                               <DeleteButton onConfirm={() =>handleDelete(data.id)}/>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
