import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ProductsService } from '../products/products.service';

export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Cart {
  userId: string;
  items: CartItem[];
}

@Injectable()
export class CartService {
  private carts: Map<string, Cart> = new Map();

  constructor(private productsService: ProductsService) {}

  getCart(userId: string): Cart {
    let cart = this.carts.get(userId);
    if (!cart) {
      cart = { userId, items: [] };
      this.carts.set(userId, cart);
    }
    return cart;
  }

  addItem(userId: string, productId: string, quantity: number): Cart {
    const product = this.productsService.findById(productId);

    const cart = this.getCart(userId);
    const existingItem = cart.items.find(
      (item) => item.productId === productId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        quantity,
        price: product.price,
      });
    }

    return cart;
  }

  updateItem(userId: string, productId: string, quantity: number): Cart {
    if (quantity < 1) {
      throw new BadRequestException('Quantity must be at least 1');
    }

    const cart = this.getCart(userId);
    const item = cart.items.find((item) => item.productId === productId);

    if (!item) {
      throw new NotFoundException('Item not found in cart');
    }

    item.quantity = quantity;
    return cart;
  }

  removeItem(userId: string, productId: string): Cart {
    const cart = this.getCart(userId);
    cart.items = cart.items.filter((item) => item.productId !== productId);
    return cart;
  }

  clearCart(userId: string): void {
    this.carts.set(userId, { userId, items: [] });
  }

  getTotal(userId: string): number {
    const cart = this.getCart(userId);
    return cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }
}
