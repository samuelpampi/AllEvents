export default function ScooterDetail({ params }) {
  // Acceder a params.id directamente
  return (
    <main className="mainContent">
      <h1>Detalle del producto {params.id}</h1>
    </main>
  );
}