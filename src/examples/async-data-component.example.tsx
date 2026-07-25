import React from 'react';
import { AsyncDataComponent, ConditionalAsyncData } from '../components/AsyncDataComponent';
import { RemoteData, success, loading, failure } from '../redux/async-data-adt';

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface ProductError {
  code: string;
  details: string;
}

// Example 1: Using AsyncDataComponent with fold pattern
export const ProductListExample: React.FC<{ data: RemoteData<ProductError, Product[]> }> = ({
  data,
}) => (
  <AsyncDataComponent
    data={data}
    onNotAsked={() => <p>Click to load products</p>}
    onLoading={() => <div className="spinner">Loading products...</div>}
    onFailure={(error) => (
      <div className="error">
        <h3>Error: {error.code}</h3>
        <p>{error.details}</p>
      </div>
    )}
    onSuccess={(products) => (
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    )}
  />
);

// Example 2: Using ConditionalAsyncData
export const ProductDetailExample: React.FC<{ data: RemoteData<ProductError, Product> }> = ({
  data,
}) => (
  <ConditionalAsyncData
    data={data}
    loading={<div>Fetching product details...</div>}
    error={(error) => <div>Failed to load: {error.details}</div>}
    fallback={<div>No product selected</div>}
  >
    {(product) => (
      <div className="product-detail">
        <h2>{product.name}</h2>
        <p className="price">${product.price}</p>
      </div>
    )}
  </ConditionalAsyncData>
);

// Example usage
const mockProduct: Product = { id: 1, name: 'Laptop', price: 999 };
const mockProducts: Product[] = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Mouse', price: 29 },
];

export const DemoComponent: React.FC = () => {
  const [productData] = React.useState<RemoteData<ProductError, Product>>(
    success(mockProduct)
  );
  const [productsData] = React.useState<RemoteData<ProductError, Product[]>>(
    success(mockProducts)
  );

  return (
    <div>
      <h1>Products</h1>
      <ProductListExample data={productsData} />
      <h2>Product Detail</h2>
      <ProductDetailExample data={productData} />
    </div>
  );
};
