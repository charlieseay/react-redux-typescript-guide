import React from 'react';
import { AsyncDataComponent } from '../components/AsyncDataComponent';
import { AsyncData, asyncData } from '../redux/async-data-adt';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface ProductError {
  code: string;
  message: string;
}

interface ProductComponentExampleProps {
  productData: AsyncData<Product, ProductError>;
}

export const ProductComponentExample: React.FC<ProductComponentExampleProps> = ({
  productData,
}) => {
  return (
    <AsyncDataComponent<Product, ProductError>
      data={productData}
      onNotAsked={() => <p>Click to load product</p>}
      onLoading={() => <p>Loading product...</p>}
      onSuccess={(product) => (
        <div>
          <h2>{product.name}</h2>
          <p>Price: ${product.price}</p>
        </div>
      )}
      onFailure={(error) => (
        <div>
          <p>Error: {error.message}</p>
          <p>Code: {error.code}</p>
        </div>
      )}
    />
  );
};

// Example usage
export const exampleStates = {
  notAsked: asyncData.notAsked<Product, ProductError>(),
  loading: asyncData.loading<Product, ProductError>(),
  success: asyncData.success<Product, ProductError>({
    id: 1,
    name: 'Laptop',
    price: 999.99,
  }),
  failure: asyncData.failure<Product, ProductError>({
    code: 'FETCH_ERROR',
    message: 'Failed to fetch product',
  }),
};
