import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	return (
      <div className="bg-light p-5 rounded-3">
            <div className="container py-5">
                <h1 className="display-4 fw-bold">¡Hola, mundo!</h1>
                <p className="col-md-8 fs-4">
                    Este es un ejemplo de cómo recrear un jumbotron en Bootstrap 5.
                    Puedes usar utilidades de espaciado, tipografía y colores para lograr el mismo efecto.
                </p>
                <a className="btn btn-primary btn-lg" href="#" role="button">Aprender más</a>
            </div>
        </div>
	);
};

export default Home;