import Image from "next/image";
import CarouselClient from "./component/CarouselClient";
import { Card } from "./component/Card";

export default function Home() {
  return (
    <main className="mainContent">
      <CarouselClient />
      <div className="d-flex justify-content-center gap-4 my-5 flex-wrap">
        <Card title="Todos los eventos" description="Accede a todos los eventos de la zona" />
        <Card title="Lugares" description="Explora los lugare y averigua sus eventos" />
        <Card title="Los mejores" description="Explora los eventos más demandados" />
      </div>
    </main>
  );
}
