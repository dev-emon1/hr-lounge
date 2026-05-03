import React, { useState, useEffect } from "react";

export default function FontSize() {
    // Set initial font size state
    const [fontSize, setFontSize] = useState(12);

    // Update the body font size whenever `fontSize` changes

    useEffect(() => {
        // Update font size for both body and documentElement
        document.body.style.fontSize = `${fontSize}px`;
        document.documentElement.style.fontSize = `${fontSize}px`;

        // Clean up by resetting font sizes when the component is unmounted
        return () => {
            document.body.style.fontSize = "";
            document.documentElement.style.fontSize = "";
        };
    }, [fontSize]);


    // Handler to decrease font size
    const decreaseFontSize = () => {
        setFontSize((prevSize) => Math.max(prevSize - 2, 10)); // Minimum font size limit
    };

    // Handler to reset font size to default
    const resetFontSize = () => {
        setFontSize(12); // Default font size
    };

    // Handler to increase font size
    const increaseFontSize = () => {
        setFontSize((prevSize) => Math.min(prevSize + 2, 36)); // Maximum font size limit
    };

    return (
        <div className="font-size-container">
            <div id="fontSizeIcon">
                <i className="fa-solid fa-font"></i>
            </div>

            <div className="row" id="fontSize">
                <button
                    id="btn-increase"
                    className="btn btn-default"
                    type="button"
                    onClick={increaseFontSize}
                >
                    <i className="fa fa-font" aria-hidden="true" />+
                </button>
                <button
                    id="btn-orig"
                    className="btn btn-default"
                    type="button"
                    onClick={resetFontSize}
                >
                    <i className="fa fa-font" aria-hidden="true" />0
                </button>
                <button
                    id="btn-decrease"
                    className="btn btn-default"
                    type="button"
                    onClick={decreaseFontSize}
                >
                    <i className="fa fa-font" aria-hidden="true" />-
                </button>
            </div>
        </div>
    );
}
