import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome" />
           
            <div className="container mt-4">
                    <h3 className="text-start mb-4">Employees Summary</h3>
                    {/* Tab navigation */}
                    <ul className="nav nav-tabs" id="employeeTabs" role="tablist">
                        <li className="nav-item" role="presentation">
                        <a className="nav-link active" id="total-employees-tab" data-bs-toggle="tab" href="#total-employees" role="tab">Total Employees</a>
                        </li>
                        <li className="nav-item" role="presentation">
                        <a className="nav-link" id="total-male-tab" data-bs-toggle="tab" href="#total-male" role="tab">Total Male</a>
                        </li>
                        <li className="nav-item" role="presentation">
                        <a className="nav-link" id="total-female-tab" data-bs-toggle="tab" href="#total-female" role="tab">Total Female</a>
                        </li>
                    </ul>
                    {/* Tab content */}
                    <div className="tab-content mt-3" id="employeeTabsContent">
                        {/* Total Employees Tab */}
                            <input type="text" className="form-control mb-3" placeholder="Search keyword" />
                        <div className="tab-pane fade show active" id="total-employees" role="tabpanel">
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Abdul Alim Rana</p>
                                        <p>Employee ID: EZ-UNC022</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Abul Kalam Azad</p>
                                        <p>Employee ID: EZ-UNC023</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Rahim Mia</p>
                                        <p>Employee ID: EZ-UNC024</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Asma Akter</p>
                                        <p>Employee ID: EZ-UNC022</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Sumana Khatun</p>
                                        <p>Employee ID: EZ-UNC025</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Total Male Tab */}
                        <div className="tab-pane fade" id="total-male" role="tabpanel">
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Abdul Alim Rana</p>
                                        <p>Employee ID: EZ-UNC022</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Abul Kalam Azad</p>
                                        <p>Employee ID: EZ-UNC023</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Rahim Mia</p>
                                        <p>Employee ID: EZ-UNC024</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Total Female Tab */}
                        <div className="tab-pane fade" id="total-female" role="tabpanel">
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Asma Akter</p>
                                        <p>Employee ID: EZ-UNC022</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                            <div className="card mb-2">
                                <div className="d-flex p-2">
                                    <div>
                                        <img className="rounded-circle" src="https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg" alt="" width={70}/>
                                    </div>
                                    <div className="px-2 text-start lh-1">
                                        <p className="h4">Sumana Khatun</p>
                                        <p>Employee ID: EZ-UNC025</p>
                                        <p>Designation: Manager, Recruitment</p>
                                        <p>Job Duration: 2 years 3 months 26 days</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="card rounded-3" style={{width: '22rem'}}>
                    <div className="card-body">
                        <div className="d-flex align-items-center mb-3">
                            <div className="me-2">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ZjviUDptiVQI7qIDOrDIoFvV0Z0wW9gs7g&s" className="rounded-circle shadow border border-light p-1" alt="Logo" style={{width: 40, height: 40}} />
                            </div>
                            <div className="text-start">
                                <h5 className="card-title mb-0">Florence Group</h5>
                                <p className="card-text">Group</p>
                            </div>
                        </div>
                        <div id="orgcard-br"/>
                        <div className="d-flex justify-content-between">
                            <div className="text-start">
                                <h6 className="mb-0">29</h6>
                                <small>Total Employees</small>
                            </div>
                            <div className="text-start">
                                <h6 className="mb-0">9</h6>
                                <small>Total Male</small>
                            </div>
                            <div className="text-start">
                                <h6 className="mb-0">3</h6>
                                <small>Total Female</small>
                            </div>
                        </div>
                    </div>
                    <div id="orgcard">
                        <div id="orgcard-count">
                            <span>3</span>
                        </div>
                    </div>
                </div>
        </>
    );
}
