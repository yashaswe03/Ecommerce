
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Card style={{ width: '18rem' }}>
      <Link to={`/Product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <Card.Img variant="top" src={product.thumbnail} alt={product.title} />
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">ID: {product.id}</Card.Subtitle>
          <Card.Text>
            Category: {product.category}
          </Card.Text>
          <Card.Text>
            Price: ${product.price}
          </Card.Text>
        </Card.Body>
      </Link>
    </Card>
  );
}

export default ProductCard;
