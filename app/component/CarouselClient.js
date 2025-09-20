'use client'
import React, { Component } from "react";
import Carousel from 'react-bootstrap/Carousel';

export default function CarouselClient(){
    return(
        <Carousel>
            <Carousel.Item>
                <img className="d-block w-100" src="./img/evento1.jpg" alt="First slide" style={{height:"600px", objectFit: "cover"}}/>
                <Carousel.Caption>
                <h3 className="fw-bold bg-secondary bg-opacity-75">Digital Enterprise Show</h3>
                <p className="fw-bold bg-secondary bg-opacity-75">Nutrete con los mejores emprendores de la era digital</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img className="d-block w-100" src="./img/evento2.jpg" alt="Second slide" style={{height:"600px", objectFit: "cover"}}/>
                <Carousel.Caption>
                <h3 className="fw-bold bg-secondary bg-opacity-75">Tomorrowland</h3>
                <p className="fw-bold bg-secondary bg-opacity-75">Vive la experiencia inolvidable</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}