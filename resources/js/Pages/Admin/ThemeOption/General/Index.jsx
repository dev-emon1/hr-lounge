import AddButton from "@/Components/Button/AddButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { user, generals, flash } = usePage().props;
    const Items = generals;
    // const catId = Items[0].subcat_id;
    console.log("Generals in Index: ", generals);

    // console.log("vv",general.bgi)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        deletedata(route("general.destroy", { general: id }));
    };
    useEffect(() => {
        const $table = $("#example");
        if ($table.length && Items.length > 0) {
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, []);
    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="General Setting"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">General Setting</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {Items.length === 0 && (
                                <>
                                    <AddButton
                                        href={route("general.create")}
                                    ></AddButton>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    <div className="table-responsive">
                        <table
                            className="table table-bordered table-hover dt-responsive w-100 text-center"
                            id="example"
                        >
                            <thead>
                                <tr>
                                    <th id="si">SL NO.</th>
                                    <th>Site Title</th>
                                    <th>Slogan</th>
                                    <th>Logo</th>
                                    <th>Background Image</th>
                                    <th id="ac">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Items.length > 0 ? (
                                    Items.map((data, index) => (
                                        <tr key={data.id}>
                                            <td>{index + 1}</td>
                                            <td>{data.title}</td>
                                            <td>{data.slogan}</td>
                                            {/* <td>{data.companyDef ? data.companyDef.id : 'Uncategorized'}</td> */}
                                            <td id="admin_image">
                                                {data.logo && (
                                                    <img
                                                        src={`/images/theme/${data.logo}`}
                                                        alt={data.file}
                                                        style={{
                                                            maxWidth: "50px",
                                                            maxHeight: "50px",
                                                        }}
                                                    />
                                                )}
                                            </td>
                                            <td id="admin_image">
                                                {data.bgi && (
                                                    <img
                                                        src={`/images/theme/${data.bgi}`}
                                                        alt={data.file}
                                                        style={{
                                                            maxWidth: "50px",
                                                            maxHeight: "50px",
                                                        }}
                                                    />
                                                )}
                                            </td>
                                            <td id="btnindex">

                                                <EditButton
                                                    href={route(
                                                        "general.edit",
                                                        { general: data.id }
                                                    )}
                                                />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6">No Data found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
