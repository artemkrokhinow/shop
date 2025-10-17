import { Injectable, HttpStatus, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {Product} from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';   


// Create and save a user

@Injectable()
export class ProductsService {
 constructor(
  @InjectRepository(Product)
  private readonly productRepository: Repository<Product>){}
  async create(createProductDto: CreateProductDto):Promise<Product> {
    const createProduct = this.productRepository.create(createProductDto)
    return this.productRepository.save(createProduct)

  }

  public async findAll() {
      const products = await this.productRepository.find()
    return  {status: HttpStatus.OK, message: 'success', products};
  }
 
  public async findOne(id: number) {
    const product = await this.productRepository.findOne({  where: {id} })
     console.log('data accepted ', product);
   return {status: HttpStatus.OK, message: 'success', product}
   
  
    
  }

  public async update(id: number, updateProductDto: UpdateProductDto) {
    const IdProduct = await this.productRepository.findOneById(id)
    console.log(IdProduct, ' gsigisrpgjsripgjsipgjpsrgjpsr')
   if(IdProduct == null){
      return 'fail update'
   }else { 
     Object.assign(IdProduct, updateProductDto)
    const updateProduct = await this.productRepository.save(IdProduct)
    return updateProduct;
   }

    
  }

  public  async remove(id: number) {
    const IdProduct = await this.productRepository.findOneById(id) 
      if(IdProduct == null){
      return 'fail update'
   }else {  
    const deleteProduct = await this.productRepository.remove(IdProduct)
    return deleteProduct ;
   }
  }
}
