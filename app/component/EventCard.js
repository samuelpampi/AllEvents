'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Link from 'next/link';

export default function EventCard({img, titulo, descripcion}) {
  return (
    <Card className="mb-2" style={{ width: '15rem' }} >
      <Card.Img variant="top" src={"./img/" + img} alt="Foto Scooter 01"/>
      <Card.Body className="d-flex flex-column justify-content-between">
        <Card.Title>{titulo}</Card.Title>
        <Card.Text>
          {descripcion}
        </Card.Text>
        <Button variant="primary">
          <Link className="link-light" href={"./scooter/"}>Ver más</Link>
        </Button>
      </Card.Body>
    </Card>
  );
}
