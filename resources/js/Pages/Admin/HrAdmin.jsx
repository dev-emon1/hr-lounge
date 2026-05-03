import Layout from "@/Layouts/Layout";
import { usePage,Link, Head } from '@inertiajs/react';
import React from 'react'

export default function HrAdmin() {
    const {user, users} = usePage().props
    const { permissions } = usePage().props;
    // console.log(permissions);
  return (
    <Layout>
        <Head title="Administration"></Head>
        <div className="cart" id="administration">
            <div className='card-header'>
                Administration
            </div>
            <div className="row p-4">
                <div className="col-lg-3 fs-5 mb-3">
                    {permissions.includes("Company Definition-Read") && (
                    <Link href={route('companydef.index')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Company Profile</p>
                    </Link>
                )}
                    <div className='mx-3 mt-2 fs-6'>
                        {permissions.includes("Company Definition-Read") && (
                        <div className="mt-1">
                            <Link href={route("companydef.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Company Definition</p>
                            </Link>
                        </div>
                )}
                        {/* {permissions.includes("Company Hierarchy-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("companyHierarchy.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Company Hierarchy</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Location-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("location.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Location</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Sub Location-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("subLocation.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Sub Location</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Cost Center-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("cost.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Cost Center</p>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 fs-5 mb-3">
                    {/* {permissions.includes("House Keeping-Read") && (
                )} */}
                    <Link href={route('blood.index')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>House Keeping</p></Link>
                    <div className='mx-3 mt-2 fs-6'>
                        {/* {permissions.includes("Blood Group-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("blood.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Blood Group</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Gender-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("gender.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Gender</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Merital Status-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("marital.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Merital Status</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Religion-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("religion.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Religion</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Salutation-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("salutation.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Salutation</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Relationships-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("relation.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Relation</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Education Board-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("education.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Education Board</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Exam Name-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("exam.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Exam Name</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Non Cash Benefit-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("nonCash.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>NonCash Benefit</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Attachment Type-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("attachment.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Attachment</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Employee Type-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("emtype.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Employee Type</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Employee Category-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("emcategory.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Employee Category</p>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 fs-5 mb-3">
                    {/* {permissions.includes("Salary Grade-Read") && (
                )} */}
                    <Link href={route('salarygrade.index')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Work Structure</p></Link>
                    <div className='mx-3 mt-2 fs-6'>
                        {/* {permissions.includes("Salary Grade-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("salarygrade.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Salary Structure</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Corporate Title-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("ctitle.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Corporate Title</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Designation-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("designation.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Designation</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Department-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("department.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Department</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("Job Description-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("jobDescription.index")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Job Description</p>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 fs-5 mb-3">
                    {/* {permissions.includes("Country-Read") && (
                )} */}
                    <Link href={route('country')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Geo Code Information</p></Link>
                    <div className='mx-3 mt-2 fs-6'>
                        {/* {permissions.includes("Country-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("country")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Country</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("State-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("state")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>State</p>
                            </Link>
                        </div>
                        {/* {permissions.includes("City-Read") && (
                )} */}
                        <div className="mt-1">
                            <Link href={route("city")} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>City</p>
                            </Link>
                        </div>
                    </div>
                </div>
                {/* {permissions.includes("Common Control-Read") && (
                )} */}
                <div className="col-lg-3 fs-5 mb-3"><Link  href={route('label.index')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Common Control</p></Link></div>
                {/* {permissions.includes("Upload Images-Read") && (
                )} */}
                <div className="col-lg-3 fs-5 mb-3"><Link href={route('upload.index')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Upload Images</p></Link></div>
                {/* {permissions.includes("Bulk Upload-Read") && (
                )} */}
                <div className="col-lg-3 fs-5 mb-3"><Link href={route('user.index')} className='d-flex align-items-center'><i class="fa-solid fa-link me-2"></i><p className='mb-0'>Bulk Upload</p></Link></div>


                {/* <div className="col-lg-2 box text-center">
                    <Link href={route("gender.index")}>
                        <i className="fa-solid fa-shield-halved"></i>
                        <p>Bulk Upload</p>
                    </Link>
                </div> */}
            </div>
        </div>
    </Layout>
  )
}
