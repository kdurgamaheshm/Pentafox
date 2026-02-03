import { useEffect } from "react";  
 import React from 'react'
 
 const Sol7 = () => {
    useEffect(()=>{
        let cancelled=false;
        async function fetchData(){
            const res=await fetch(`/search?q=${query}`);
            const data= await res.json();
            if(!cancelled){
                setResults(data);
            }
        }
        fetchData();
        return()=>{
            cancelled=true;
        }
    },[query]);
   return (
     <div>Sol7</div>
   )
 }
 
 export default Sol7