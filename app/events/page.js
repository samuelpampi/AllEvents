import EventCard from "../component/EventCard";


export default function Events() {
    return (
    <>
      {/* CONTENIDO */}
      <div className="container mainContent mb-5">
        <h2>Eventos</h2>
        <div className="grid">
          <div className="row mt-3">
            <div className="m-auto">
              {/*DESTACADOS TARJETAS*/}
              <div className="d-flex p-2 flex-wrap justify-content-start gap-3 mb-4">
                
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                  <EventCard img="ejemplo.jpg" titulo={"Vuelta España"} descripcion={"Comienza la vuelta ciclista España"}/>
                
              </div>
                
            </div>
            
          </div>
        </div>  
      </div>
    </>
    );
  }
  