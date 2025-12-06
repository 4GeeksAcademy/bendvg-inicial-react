import React from "react";

export const Card = () => {
    return (<div className="card mb-3" style={{ width: "18rem" }}>
        <img src="https://placehold.org/600x400/cccccc/000000?text=Placeholder" className="card-img-top" alt="Placeholder" />
        <div className="card-body">
            <h5 className="card-title text-center">Card title</h5>
            <p className="card-text text-center">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
            <a href="#" className="btn btn-primary d-flex justify-content-center">Go somewhere</a>
        </div>
    </div>

    );
};