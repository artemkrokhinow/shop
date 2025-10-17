import { NextRequest, NextResponse } from 'next/server';
const url = 'http://localhost:3000/products'

export async function GET(req: NextRequest) {
    try{
    const backendResponse =  await fetch(url,{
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


export async function POST(req: NextRequest) {
  const data = await req.json();
  try {
    const backendResponse = await fetch(url,{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
    const NextResponse = await backendResponse.json()
    return NextResponse.json()
  } catch(error) {}
  return NextResponse.json({ message: 'POST request received', data });
}
