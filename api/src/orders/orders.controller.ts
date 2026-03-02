import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import Stripe from 'stripe';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CartService } from '../cart/cart.service';
import { ConfirmPaymentDto, CreatePaymentIntentDto } from './orders.dto';
import { OrdersService } from './orders.service';

interface AuthenticatedRequest {
  user: {
    id: string;
    email: string;
    name: string;
  };
}

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder',
  {
    apiVersion: '2025-02-24.acacia',
  },
);

@ApiTags('orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrdersController {
  constructor(
    private ordersService: OrdersService,
    private cartService: CartService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get user orders' })
  @ApiResponse({ status: 200, description: 'List of orders' })
  getOrders(@Request() req: AuthenticatedRequest) {
    return this.ordersService.getOrders(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ status: 200, description: 'Order details' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  getOrder(@Request() req: AuthenticatedRequest, @Param('id') id: string) {
    return this.ordersService.getOrder(req.user.id, id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({ status: 201, description: 'Order created' })
  @ApiResponse({ status: 400, description: 'Cart is empty' })
  createOrder(@Request() req: AuthenticatedRequest) {
    const order = this.ordersService.createOrder(req.user.id);
    return order;
  }

  @Post('payment-intent')
  @ApiOperation({ summary: 'Create Stripe payment intent' })
  @ApiResponse({ status: 201, description: 'Payment intent created' })
  async createPaymentIntent(
    @Request() req: AuthenticatedRequest,
    @Body() createPaymentIntentDto: CreatePaymentIntentDto,
  ) {
    const total = this.cartService.getTotal(req.user.id);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100),
      currency: 'usd',
      metadata: {
        orderId: createPaymentIntentDto.orderId,
        userId: req.user.id,
      },
    });

    return {
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    };
  }

  @Post('confirm')
  @ApiOperation({ summary: 'Confirm payment and complete order' })
  @ApiResponse({ status: 200, description: 'Payment confirmed' })
  async confirmPayment(
    @Request() req: AuthenticatedRequest,
    @Body() confirmPaymentDto: ConfirmPaymentDto,
  ) {
    const paymentIntent = await stripe.paymentIntents.retrieve(
      confirmPaymentDto.paymentIntentId,
    );

    if (paymentIntent.status === 'succeeded') {
      this.ordersService.updateOrderStatus(
        confirmPaymentDto.orderId,
        'paid',
        confirmPaymentDto.paymentIntentId,
      );
      this.cartService.clearCart(req.user.id);
      return { success: true, status: 'paid' };
    }

    return { success: false, status: paymentIntent.status };
  }
}
