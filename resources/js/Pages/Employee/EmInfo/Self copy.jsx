import Layout from "@/Layouts/Layout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import SelfService from "@/Components/Employee/SelfService"
import EmployeeInfo from "@/Components/Employee/EmployeeInfo"
import LocalInfo from "@/Components/Employee/LocalInfo"
import EmployeeDetails from "@/Components/Employee/EmployeeDetails"
import Workstation from "@/Components/Employee/Workstation"
import ContactDetails from "@/Components/Employee/ContactDetails"
import WorkExperience from "@/Components/Employee/WorkExperince"
import FamilyInfo from "@/Components/Employee/FamilyInfo"
import Education from "@/Components/Employee/Education"
import Training from "@/Components/Employee/Training"
import BankDetails from "@/Components/Employee/BankDetails"
import Passport from "@/Components/Employee/Passport"
import Attachment from "@/Components/Employee/Attachment"
import OfficeItem from "@/Components/Employee/OfficeItem"

export default function Self() {
    const {flash, user,employee,employees, salutations,companies,religions, genders,attachments,bloods,maritals,nationalities,countries,states,cities,educations,exams,departments,emtypes,relations,emcategories,salarygrades,ctitles,designations,locations,subLocations,costs,currencies} = usePage().props;

    // employees.forEach(employee => {
    //     const emname = `${employee.first_name} ${employee.last_name}`;
    //     // console.log(emname);
    //   });

    return (
        <Layout>
            <Head title="Employee Information" />
            {flash.success && (<div className="alert alert-success mt-2">{flash.success}</div>)}
            <div className="row d-flex">
                <div className="col-md-9">
                    <div className="row" id="second_row">
                    <div className="accordion " id="accordionExample">
                        {/* Employee Info */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                Employee Information
                            </button>
                            </h2>
                            <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <EmployeeInfo user={user} employee={employee} salutations={salutations} companies={companies} religions={religions}  genders={genders} bloods={bloods} maritals={maritals} nationalities={nationalities}></EmployeeInfo>
                                </div>
                            </div>
                        </div>
                        {/* Local Info */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                Local Information
                            </button>
                            </h2>
                            <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <LocalInfo user={user} employee={employee}></LocalInfo>
                                </div>
                            </div>
                        </div>
                        {/* Employee Details */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                Employee Details
                            </button>
                            </h2>
                            <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <EmployeeDetails user={user} employee={employee} salarygrades={salarygrades} ctitles={ctitles} designations={designations} locations={locations} subLocations={subLocations} costs={costs} emtypes={emtypes} emcategories={emcategories}></EmployeeDetails>

                                </div>
                            </div>
                        </div>
                        {/* Workstation */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                Workstation Details
                            </button>
                            </h2>
                            <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <Workstation user={user} employee={employee} employees={employees} companies={companies}></Workstation>
                                </div>
                            </div>
                        </div>
                        {/* Contact Details */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                                Contact Details
                            </button>
                            </h2>
                            <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <ContactDetails user={user} employee={employee} countries={countries} states={states} cities={cities}></ContactDetails>
                                </div>
                            </div>
                        </div>
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                Other Details
                            </button>
                            </h2>
                            <div id="collapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <div className="row">
                                            <div className="col-md-6 d-flex">
                                                <div className="col-md-4">
                                                        <p>Uniform Size</p>
                                                </div>
                                                <div className="col-md-6">
                                                        <p>{employee.nick_name ? employee.nick_name : 'N/A'}</p>
                                                </div>
                                            </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Work Experience */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse6" aria-expanded="false" aria-controls="collapse6">
                                Work Experience Details
                            </button>
                            </h2>
                            <div id="collapse6" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <WorkExperience user={user} employee={employee}></WorkExperience>
                                </div>
                            </div>
                        </div>
                        {/* Family Information */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse7" aria-expanded="false" aria-controls="collapse7">
                                Family Information
                            </button>
                            </h2>
                            <div id="collapse7" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <FamilyInfo user={user} employee={employee} genders={genders} relations={relations}></FamilyInfo>
                                </div>
                            </div>
                        </div>
                        {/* Education */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse8" aria-expanded="false" aria-controls="collapse8">
                                Educational Qualification
                            </button>
                            </h2>
                            <div id="collapse8" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                <Education user={user} employee={employee} educations={educations} exams={exams}></Education>
                                </div>
                            </div>
                        </div>
                        {/* Training */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse88" aria-expanded="false" aria-controls="collapse88">
                                Training Attended
                            </button>
                            </h2>
                            <div id="collapse88" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <Training user={user} employee={employee}></Training>
                                </div>
                            </div>
                        </div>
                        {/* Bank Details */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse9" aria-expanded="false" aria-controls="collapse9">
                            Bank Details
                            </button>
                            </h2>
                            <div id="collapse9" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <BankDetails user={user} employee={employee} currencies={currencies}></BankDetails>
                                </div>
                            </div>
                        </div>
                        {/* Passport */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse10" aria-expanded="false" aria-controls="collapse10">
                            Passport and Other Articles
                            </button>
                            </h2>
                            <div id="collapse10" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                    <Passport user={user} employee={employee} attachments={attachments} countries={countries}></Passport>
                                </div>
                            </div>
                        </div>
                        {/* Attachment */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse11" aria-expanded="false" aria-controls="collapse11">
                            Attachments
                            </button>
                            </h2>
                            <div id="collapse11" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                <Attachment user={user} employee={employee} attachments={attachments}></Attachment>
                                </div>
                            </div>
                        </div>
                        {/* Office Item */}
                        <div className="accordion-item mt-2">
                            <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse12" aria-expanded="false" aria-controls="collapse12">
                            Office Items Issued
                            </button>
                            </h2>
                            <div id="collapse12" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                <div className="accordion-body">
                                <OfficeItem user={user} employee={employee}></OfficeItem>
                                </div>
                            </div>
                        </div>

                    </div>

                    </div>
                </div>
                <div className="col-md-3">
                    <SelfService user={user} employee={employee}></SelfService>
                </div>
            </div>
        </Layout>
    );
}
