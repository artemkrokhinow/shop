import { IsString, IsNotEmpty, IsNumber, IsOptional, IsUrl } from 'class-validator';
export class CreateProductDto {
     @IsString() 
  @IsNotEmpty() 
     name: string;
      @IsNumber() 
  @IsNotEmpty()
     price: number;
      @IsUrl() 
  @IsOptional()
    imageUrl: string;
}
