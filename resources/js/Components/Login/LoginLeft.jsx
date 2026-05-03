import React from "react";

export default function LoginLeft({ sliders }) {
    const defaultSliders = [
        { image: "default1.jpg", title: "Default Title 1", description: "Default Description 1", altText: "Image 1" },
        { image: "default2.jpg", title: "Default Title 2", description: "Default Description 2", altText: "Image 2" },
        { image: "default3.jpg", title: "Default Title 3", description: "Default Description 3", altText: "Image 3" },
    ];

    const items = sliders && sliders.length > 0 ? sliders : defaultSliders;

    return (
        <div
            id="carouselExampleCaptions"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="8000" // Adjust the interval time as needed
        >
            <div className="carousel-indicators">
                {items.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        data-bs-target="#carouselExampleCaptions"
                        data-bs-slide-to={index}
                        className={index === 0 ? "active" : ""}
                        aria-current={index === 0 ? "true" : undefined}
                        aria-label={`Slide ${index + 1}`}
                    />
                ))}
            </div>
            <div className="carousel-inner">
                {items.map((item, index) => (
                    <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                        <img
                            src={`/images/theme/${item.image}`}
                            className="d-block w-100"
                            alt={item.altText}
                            // height={600}
                        />
                        <div className="carousel-caption d-none d-md-block">
                            <p className="h4">{item.title}</p>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide="prev"
            >
                <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                />
                <span className="visually-hidden">Previous</span>
            </button>
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide="next"
            >
                <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                />
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
}
