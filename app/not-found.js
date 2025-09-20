import Link from 'next/link'
 
export default function NotFound() {
  return (
    <main className="text-center mainContent pt-5">
        <img src="./img/notfound.png" height={250}/>
        <h2 className="color404 font-weight-bold"> ¡Ups! Parece que hubo un problema</h2>
        <p className="mt-5"> No podemos encontrar la ruta que nos pides</p>
        <p>Vuelve al <Link href="/">Home</Link> y utiliza la barra de navegación</p>
    </main>
  )
}