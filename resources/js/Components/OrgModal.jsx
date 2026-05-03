import React from "react";

export default function OrgModal({ onClose, selectedNode }) {
    return (
        <div className="modal fade show mt-5" style={{ display: "block" }} role="dialog">
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{selectedNode?.name}</h5>
                        <button
                            type="button"
                            className="close"
                            onClick={onClose}
                            aria-label="Close"
                        >
                            <span aria-hidden="true">×</span>
                        </button>
                    </div>
                    <div className="modal-body">
                        <img
                            src={selectedNode?.imageURL}
                            alt={selectedNode?.name}
                            style={{ width: '100px', borderRadius: '50%' }}
                        />
                        <p>Additional details about {selectedNode?.name}.</p>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
