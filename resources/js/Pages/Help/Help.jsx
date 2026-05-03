import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import HTMLReactParser from "html-react-parser";

export default function Help(catId) {
    const { user } = usePage().props;
    const [showModal, setShowModal] = useState(false);
    const [data, setData] = useState([]);
    // const helps = data?.data || [];
    // console.log(data);
    const openModal = async () => {
        setShowModal(true);

        try {
            const response = await fetch("/api/helps"); // Replace with your Laravel API endpoint
            const jsonData = await response.json();
            setData(jsonData);
            // console.log("fetching data:", jsonData);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const closeModal = () => {
        setShowModal(false);
    };

    // const HelpID = data.filter((item) => {
    //    return item.childcat_id == catId.catId;
    // });
    const HelpID = data.filter((item) => {
        return item.childcat_id == catId.catId || item.subchildcat_id == catId.catId;
     });

    return (
        <div>
            <a
                // type="button"
                // className="btn btn-warning"
                data-toggle="modal"
                data-target="#exampleModalCenter"
                onClick={openModal} 
                id="helpbutton"
            >
                <i className="fa-solid fa-circle-info"></i>
            </a>

            <div
                className={`modal fade${showModal ? " show" : ""}`}
                style={{ display: showModal ? "block" : "none" }}
                id="exampleModalCenter"
                tabIndex={-1}
                role="dialog"
                aria-labelledby="exampleModalCenterTitle"
                aria-hidden={!showModal}
            >
                <div
                    className="modal-dialog modal-dialog-centered"
                    role="document"
                >
                    <div className="modal-content shadow-lg rounded-lg p-2">
                        <div className="modal-header">
                            <h5
                                className="modal-title"
                                id="exampleModalLongTitle"
                            >
                                Help
                            </h5>
                            {/* <button
                                type="button"
                                className="close"
                                data-dismiss="modal"
                                onClick={closeModal}
                            >
                                <span aria-hidden="true">×</span>
                            </button> */}
                        </div>
                        <div className="modal-body">
                            {HelpID.length > 0 ? (
                                <div>
                                    {HelpID.map((item, index) => (
                                        <div key={index}>
                                            <div>
                                                {HTMLReactParser(
                                                    item.description
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>Not Found ...</p>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-dismiss="modal"
                                onClick={closeModal}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
