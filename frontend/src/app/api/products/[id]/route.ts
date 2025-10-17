import { NextRequest, NextResponse } from 'next/server';
const url = 'http://localhost:3000/products'

export async function GET(req: NextRequest,  { params }: { params: Promise<{ id: string }>}) {
  const {id} = await params 
 const idUrl = (`${url}/${id}`)  
  try{
    const backendResponse =  await fetch(idUrl,{
        cache: 'no-cache'
    })
    if(!backendResponse.ok){
        return new NextResponse('error get from backend' ,{status: backendResponse.status})
    }  
    const data = await backendResponse.json()
    return NextResponse.json(data.products)
   } catch(error) {
   console.error("Failed to fetch from backend:", error);
        return new NextResponse('Failed to connect to backend', { status: 500 });
    }
}
export async function PUT( req: NextRequest,  { params }: { params: Promise<{ id: string }>})  {
  const data = await req.json();
  const {id} = await params 
 const idUrl = (`${url}/${id}`)
  
  try{
    const backendResponse = await fetch(idUrl,{
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
    const NextResponse = await backendResponse.json()
    return NextResponse.json()
  } catch(error) {}
  return NextResponse.json({ message: 'PUT request received', data });
}

export async function DELETE(req: NextRequest, {params}: {params: Promise<{id: string}>}) {
 const {id} = await params
 const idUrl = (`${url}/${id}`)
 try{ 
  const backendResponse = await fetch(idUrl,{
    method: 'DELETE'
  })
  const NextResponse = await backendResponse.json()
  return NextResponse.json();
 }catch(error){
  return NextResponse.json({ message: ' DELETE request received',id });
 } 
}