import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';
import { Jumbotron } from './components/Jumbotron';
import { Navbar } from './components/Navbar';
import { Card } from './Card';
import { Footer } from './components/Footer';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Navbar />
    <Jumbotron />
    <div className="d-flex justify-content-around flex-wrap mt-4">
      <Card />
      <Card />
      <Card />
      <Card />
    </div>
    <Footer />
  </React.StrictMode>,
)
