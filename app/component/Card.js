export function Card({ title, description }){
    return (
        <div className="px-5 py-3 border rounded-2 shadow-sm d-flex flex-column align-items-center">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}