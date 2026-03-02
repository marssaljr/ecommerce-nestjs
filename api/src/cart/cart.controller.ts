import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddCartItemDto, UpdateCartItemDto } from './cart.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProductsService } from '../products/products.service';

interface AuthenticatedRequest {
  user: {
    id: string;
    email: string;
    name: string;
  };
}

@ApiTags('cart')
@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CartController {
  constructor(
    private cartService: CartService,
    private productsService: ProductsService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get user cart' })
  @ApiResponse({ status: 200, description: 'Cart items' })
  getCart(@Request() req: AuthenticatedRequest) {
    const cart = this.cartService.getCart(req.user.id);
    const items = cart.items.map((item) => {
      const product = this.productsService.findById(item.productId);
      return {
        ...item,
        product,
        subtotal: item.price * item.quantity,
      };
    });
    const total = this.cartService.getTotal(req.user.id);
    return { items, total };
  }

  @Post('items')
  @ApiOperation({ summary: 'Add item to cart' })
  @ApiResponse({ status: 201, description: 'Item added to cart' })
  addItem(
    @Request() req: AuthenticatedRequest,
    @Body() addCartItemDto: AddCartItemDto,
  ) {
    this.cartService.addItem(
      req.user.id,
      addCartItemDto.productId,
      addCartItemDto.quantity,
    );
    return this.getCart(req);
  }

  @Put('items/:productId')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiParam({ name: 'productId', description: 'Product ID' })
  @ApiResponse({ status: 200, description: 'Item updated' })
  updateItem(
    @Request() req: AuthenticatedRequest,
    @Param('productId') productId: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    this.cartService.updateItem(
      req.user.id,
      productId,
      updateCartItemDto.quantity,
    );
    return this.getCart(req);
  }

  @Delete('items/:productId')
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiParam({ name: 'productId', description: 'Product ID' })
  @ApiResponse({ status: 200, description: 'Item removed' })
  removeItem(
    @Request() req: AuthenticatedRequest,
    @Param('productId') productId: string,
  ) {
    this.cartService.removeItem(req.user.id, productId);
    return this.getCart(req);
  }

  @Delete()
  @ApiOperation({ summary: 'Clear cart' })
  @ApiResponse({ status: 200, description: 'Cart cleared' })
  clearCart(@Request() req: AuthenticatedRequest) {
    this.cartService.clearCart(req.user.id);
    return { items: [], total: 0 };
  }
}
