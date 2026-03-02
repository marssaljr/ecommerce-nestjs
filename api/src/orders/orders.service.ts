import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CartService } from '../cart/cart.service';

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  stripePaymentIntentId?: string;
  createdAt: Date;
}

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private nextId = 1;

  constructor(private cartService: CartService) {}

  createOrder(userId: string): Order {
    const cart = this.cartService.getCart(userId);

    if (cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const total = this.cartService.getTotal(userId);

    const order: Order = {
      id: String(this.nextId++),
      userId,
      items: [...cart.items],
      total,
      status: 'pending',
      createdAt: new Date(),
    };

    this.orders.push(order);
    return order;
  }

  getOrders(userId: string): Order[] {
    return this.orders.filter((o) => o.userId === userId);
  }

  getOrder(userId: string, orderId: string): Order {
    const order = this.orders.find(
      (o) => o.id === orderId && o.userId === userId,
    );
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  updateOrderStatus(
    orderId: string,
    status: Order['status'],
    paymentIntentId?: string,
  ): Order {
    const order = this.orders.find((o) => o.id === orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = status;
    if (paymentIntentId) {
      order.stripePaymentIntentId = paymentIntentId;
    }

    return order;
  }
}
