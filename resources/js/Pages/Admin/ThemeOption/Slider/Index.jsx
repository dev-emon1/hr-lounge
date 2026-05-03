import AddButton from "@/Components/Button/AddButton";
import TrashButton from "@/Components/Button/TrashButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const { user, sliders, flash } = usePage().props;
    const Items = sliders;
    // const catId = Items[0].subcat_id;

    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        deletedata(route("slider.destroy", { slider: id }));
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
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Slider</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {Items.length <= 3 && (
                                <>
                                    <AddButton
                                        href={route("slider.create")}
                                    ></AddButton>
                                </>
                            )}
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
                                <th>Site Title</th>
                                <th>Description</th>
                                <th>Logo</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.title}</td>
                                        <td>{data.description}</td>
                                        {/* <td>{data.companyDef ? data.companyDef.id : 'Uncategorized'}</td> */}
                                        <td>
                                            {data.image ? (
                                                <img
                                                    src={`/images/theme/${data.image}`}
                                                    alt={data.images}
                                                    style={{
                                                        maxWidth: "50px",
                                                        maxHeight: "50px",
                                                    }}
                                                />
                                            ) : (
                                                <img
                                                    src="https://dummyimage.com/300x200/000/fff.jpg&text=image"
                                                    alt="Image"
                                                    style={{
                                                        maxWidth: "50px",
                                                        maxHeight: "50px",
                                                    }}
                                                />
                                            )}
                                        </td>
                                        <td id="btnindex">
                                            <EditButton
                                                href={route("slider.edit", {
                                                    slider: data.id,
                                                })}
                                            />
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
