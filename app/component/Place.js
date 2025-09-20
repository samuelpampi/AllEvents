import { Button } from "react-bootstrap";

export function Place({ name, address, img }){
    return (
        <div className="px-5 py-3 border d-flex align-items-start">
            <img src={img} alt={name} className="img-fluid rounded-1" style={{height:"170px"}}/>

            <div className="ms-3 d-flex flex-column align-items-start justify-content-between" style={{height:"170px", width:"400px"}}>                
                <h3>{name}</h3>
                <p>{address}</p>
                <Button variant="primary" className="mt-auto align-self-start text-info bg-info-subtle border-0 mb-2" style={{width:"130px"}}>Ver en el mapa</Button>
                <Button variant="primary" className="mt-auto align-self-start text-info bg-info-subtle border-0" style={{width:"130px"}}>Ver eventos</Button>
            </div>

            <p>El Teatro Barceló es uno de los espacios culturales y de ocio más emblemáticos de Madrid. Inaugurado en los años treinta como sala de espectáculos, su arquitectura combina elegancia clásica con toques modernos que lo han mantenido siempre a la vanguardia.</p>

        </div>
    );
}