import React from "react";
import SubmitButton from "@/Components/Button/SubmitButton";

export default function ShiftScheduleForm({ handleFinalSubmit, handleReset, processing }) {
    return (
        <div className="m-3 text-center">
            <button type="button" className="btn btn-dark rounded-3 mx-1" onClick={handleReset}>
                Reset
            </button>
            <SubmitButton processing={processing}>Save Schedule</SubmitButton>
        </div>
    );
}
