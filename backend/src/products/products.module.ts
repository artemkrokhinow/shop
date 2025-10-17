
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // <-- Импорт TypeORM
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from './entities/product.entity'; // <-- Импорт вашей новой сущности

@Module({
  imports: [
    TypeOrmModule.forFeature([Product]), // <-- Регистрируем сущность здесь!
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}