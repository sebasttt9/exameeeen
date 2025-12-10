import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientModule } from './client/client.module';
import { OrderModule } from './order/order.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductModule } from './product/product.module';
import { SellerModule } from './seller/seller.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    PrismaModule,
    ProductModule,
    OrderModule,
    ClientModule,
    SellerModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
