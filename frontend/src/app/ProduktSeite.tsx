"use client"
import Image from "next/image";
import LOADING from './LOADING.png'
import {useEffect, useState} from 'react'

interface Product{
  id: number;
  name: string;
  price: number;
   imageUrl: string; 
}

 const ProduktSeite =()=>{
const [products, setProducts] = useState<Product[]>([])
console.log('server products', products);
    useEffect(()=>{
      const getProducts = async ()=>{
        try{
       const response = await fetch('./api/products')
        if (!response.ok) {
                throw new Error('response fail ');
            }
       const data : Product[] = await response.json()
          console.log('server date', data);
       setProducts(data)
       
          }catch(error){
            console.error("Не удалось получить продукты:", error);
      }}
      getProducts()
    },[])
    
    return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-8 gap-6 p-2">

      {products.map((product)=>(<a  href={`./product/ ${product.id}`}>
        <button className='productCard' key={product.id} onClick={()=>{}}>
          <Image src={product.imageUrl} alt={'Loading'} className="productImage"/> 
          <div className="productName">{product.name}</div>
          <div className="productPrice">{product.price}</div>
          </button>
          </a>
      ))}
    </div>
  );
}
export default ProduktSeite