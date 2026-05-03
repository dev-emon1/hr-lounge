import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import WorkStr from "../WorkStr";

export default function Index() {
    const { user, jobDescriptions, flash } = usePage().props;
    const Items = jobDescriptions;
    const catId = Items.childcat_id;

    const { patch: restoredata } = useForm();

    const handleRestore = (id) => {
            restoredata(route("jobDescription.restore", { id: id }));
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
        <WorkStr>
            <Head title="Job Descriptions"></Head>
            <div className="row">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Job Descriptions</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                         <AddButton href={route("jobDescription.create")}></AddButton> 
                           <ListButton href={route("jobDescription.index")}></ListButton> 
                            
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
                                <th>Salary Grade</th>
                                <th>Corporate Title</th>
                                <th>Designation</th>
                                <th>Attachment</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.salarygrade ? data.salarygrade.name : 'N/A'}</td>
                                        <td>{data.ctitle ? data.ctitle.name : 'N/A'}</td>
                                        <td>{data.designation ? data.designation.name : 'N/A'}</td>
                                        <td className="text-center">
                                            {data.file ? (
                                                <a
                                                href={`/images/description/${data.file}`}
                                                className="btn btn-light"
                                                id="attachment"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <i className="fa-solid fa-eye"></i>
                                            </a>): 'N/A'}
                                        </td>
                                        <td id="btnindex">
                                             <RestoreButton onRestore={() =>handleRestore(data.id)}/>
                                           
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
        </WorkStr>
    );
}
