import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Wireless Headphones',
      description:
        'Premium noise-cancelling wireless headphones with 30-hour battery life',
      price: 299.99,
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      category: 'Electronics',
      stock: 50,
    },
    {
      id: '2',
      name: 'Smart Watch',
      description:
        'Fitness tracking smartwatch with heart rate monitor and GPS',
      price: 449.99,
      image:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      category: 'Electronics',
      stock: 30,
    },
    {
      id: '3',
      name: 'Laptop Stand',
      description: 'Ergonomic aluminum laptop stand with adjustable height',
      price: 79.99,
      image:
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
      category: 'Accessories',
      stock: 100,
    },
    {
      id: '4',
      name: 'Mechanical Keyboard',
      description: 'RGB mechanical keyboard with Cherry MX switches',
      price: 189.99,
      image:
        'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400',
      category: 'Electronics',
      stock: 25,
    },
    {
      id: '5',
      name: 'USB-C Hub',
      description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
      price: 59.99,
      image:
        'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400',
      category: 'Accessories',
      stock: 75,
    },
    {
      id: '6',
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse with precision tracking',
      price: 49.99,
      image:
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
      category: 'Accessories',
      stock: 60,
    },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findById(id: string): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  findByCategory(category: string): Product[] {
    return this.products.filter((p) => p.category === category);
  }
}
