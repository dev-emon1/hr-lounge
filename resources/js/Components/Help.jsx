import Index from "@/Pages/Help/Index";
import React, { useState } from "react";

export default function Help() {
    const [showModal, setShowModal] = useState(false);

    const openModal = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };
    return (
        <div>
            <button
                type="button"
                className="btn btn-primary"
                data-toggle="modal"
                data-target="#exampleModalCenter"
                onClick={openModal}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-help-circle"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            </button>
            <div
             className={`modal fade${showModal ? ' show' : ''}`}
             style={{ display: showModal ? 'block' : 'none' }}
            //   className="modal fade"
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
                  <div className="modal-content">
                      <div className="modal-header">
                          <h5
                              className="modal-title"
                              id="exampleModalLongTitle"
                          >
                              Help
                          </h5>
                          <button
                              type="button"
                              className="close"
                              data-dismiss="modal"
                              onClick={closeModal}
                          >
                              <span aria-hidden="true">×</span>
                          </button>
                      </div>
                      <div className="modal-body">
                        <Index></Index>
                      </div>
                      <div className="modal-footer">
                          <button
                              type="button"
                              className="btn btn-secondary"
                              data-dismiss="modal"
                          >
                              Close
                          </button>
                          {/* <button type="button" className="btn btn-primary">
                              Save changes
                          </button> */}
                      </div>
                  </div>
              </div>
          </div>

        </div>
    );
}
