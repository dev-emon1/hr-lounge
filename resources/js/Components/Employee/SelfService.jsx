import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function SelfService({nationalities,religions,bloods }) {
    const {auth,employee} = usePage().props
    const toggleEditMode = () => {
        setIsEditing(!isEditing);
    };
    const fullName = `${employee?.first_name || ''} ${employee?.last_name || ''}`.trim();

    const nationality = (id) => {
        const item = nationalities.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const religion = (id) => {
        const item = religions.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };
    const blood = (id) => {
        const item = bloods.find(item => item.id === parseInt(id));
        return item ? item.name : 'N/A';
    };

    // console.log(employee.user_id)
    const { data, setData, post, processing, errors } = useForm({
        image: null,
        signature: null,
        cover: null,

        _method: "put",
    });
    const [previewImage, setPreviewImage] = useState(null);
    const [previewCover, setPreviewCover] = useState(null);
    const handleChange = (e) => {
        const key = e.target.name;
        const value =
            e.target.type === "file" ? e.target.files[0] : e.target.value;
        if (key === "image" && e.target.files[0]) {
            // Create a preview URL for the selected image
            const imagePreviewUrl = URL.createObjectURL(e.target.files[0]);
            setPreviewImage(imagePreviewUrl);
        }

        if (key === "cover" && e.target.files[0]) {
            const coverPreviewUrl = URL.createObjectURL(e.target.files[0]);
            setPreviewCover(coverPreviewUrl);
        }
        setData(key, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("employee.update", employee.id));
    };
    return (
        <div className="profile-card">
            <form onSubmit={handleSubmit}>
                <div className="profile-header">
                    <div id="cover">
                    <div id="editicon">
                        <i className="fa-solid fa-camera">
                            <input
                                type="file"
                                name="cover"
                                onChange={handleChange}
                            />
                        </i>
                    </div>

                    {/* Cover image preview */}
                    {previewCover ? (
                        <img src={previewCover} alt="Cover"/>
                        ) :(
                        <img src={employee.cover ? `/images/employee/cover/${employee.cover}` : "/assets/images/cover.jpg"}alt="cover"/>
                    )}
                    </div>
                    <div id="profile">
                    {previewImage ? (
                            <img src={previewImage} alt={employee.image} className="rounded-circle border border-success"/>
                        ) : (
                            <img src={employee.image? `/images/employee/profile/${employee.image}`: "/assets/images/profile.jpg"} alt="image" className="rounded-circle border border-success"/>)}
                        <div id="selfimage">
                            <i class="fa-solid fa-camera">
                                <input
                                    type="file"
                                    name="image"
                                    onChange={handleChange}
                                />
                            </i>
                        </div>
                    </div>
                </div>
                <div id="save"><button className="btn btn-success" type="submit">{processing ? "Saving..." : "Save"}</button></div>
            </form>
            <div className="profile-complete">
                <div className="py-4">
                    <p className="text-center h4 font-weight-bold mb-2">{fullName ? fullName : auth.name}</p>
                    <div className="d-flex justify-content-center">
                        <div className="me-4 text-start">
                            <strong>Head of Design</strong>
                            <p>Department</p>
                        </div>
                        <div>
                            <strong>Sr. UI/UX Designer</strong>
                            <p>Department</p>
                        </div>
                    </div>
                </div>
                <div id="progress">
                    Your Profile 64% Complete
                    <div className="progress-bar">
                        <div className="progress" />
                    </div>
                </div>
            </div>
            <div className="profile-details">
                <p className="mt-1 h5">Details</p>
                <hr className="mb-2 mt-0"/>
                <div className="row mb-0">
                    <div className="col-md-6 detail">
                        <strong>Employee ID:</strong>
                        <p>141</p>
                    </div>
                    <div className="col-md-6 detail">
                        <strong>Date of Hire:</strong>
                        <p>September 10, 2023</p>
                    </div>
                    <div className="col-md-6 detail">
                        <strong>Service Time:</strong>
                        <p>3 Years+</p>
                    </div>
                    <div className="col-md-6 detail">
                        <strong>Blood Group:</strong>
                        <p>{blood(employee.blood_id)}</p>
                    </div>
                    <div className="col-md-6 detail">
                        <strong>Nationality:</strong>
                        <p>{nationality(employee.nationality_id)}</p>
                    </div>
                    <div className="col-md-6 detail">
                        <strong>Religion:</strong>
                        <p>{religion(employee.religion_id)}</p>
                    </div>
                </div>

            </div>
            <div className="profile-department text-start mb-1">
                <p className="h5 mb-2">My Department</p>
                <div>
                    <img
                        src="https://via.placeholder.com/30"
                        alt="Department Member"
                    />
                    <img
                        src="https://via.placeholder.com/30"
                        alt="Department Member"
                    />
                    <img
                        src="https://via.placeholder.com/30"
                        alt="Department Member"
                    />
                    <img
                        src="https://via.placeholder.com/30"
                        alt="Department Member"
                    />
                    <img
                        src="https://via.placeholder.com/30"
                        alt="Department Member"
                    />
                    <span>+10 more</span>
                </div>
            </div>
        </div>
    );
}
