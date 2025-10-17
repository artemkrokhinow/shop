"use client"
import {useState, useRef, useEffect} from 'react'

const Header =()=>{
   const [IsOpen, setIsOpen] = useState(false)
   const closeKatalog = useRef<HTMLDivElement>(null)
    const closeKatalogButton = useRef<HTMLButtonElement>(null)
  const handleClick = (event: MouseEvent)=>{
   if(closeKatalog.current && !closeKatalog.current.contains(event.target as Node)  && closeKatalogButton.current && !closeKatalogButton.current.contains(event.target as Node) ){
      setIsOpen(!IsOpen)
      console.log('IFIF')
   }
  }
   useEffect(()=>{
      document.addEventListener("mousedown", handleClick)
         console.log('useEffect')
      return()=>document.removeEventListener("mousedown", handleClick)
   
   },[]);

   
 return (
    <div className= 'headerStyle'>
       <div className="relative">
        <button type= 'button'ref={closeKatalogButton}  onClick={()=>{setIsOpen(!IsOpen)}}  className="katalogButton">Katalog</button>
                {IsOpen && (
                             <div  ref={closeKatalog} className="absolute mt-2 w-48 rounded-lg bg-stone-700 shadow-lg p-2 flex flex-col z-50">
            <a href="#1" className="katalogList">option 1</a>
            <a href="#2" className="katalogList">option 2</a>
            <a href="#3" className="katalogList">option 3</a>
                    </div>
                )}
         </div>
         <a href="login">
         <button type='button' onClick={()=>{}} className={`loginButton `}   ///${IsOpen ? "translate-x-24" : "translate-x-0"}
         >Login</button></a>
    </div>
 )
}
export default Header