import React from "react"
import { useState,useEffect } from "react";

//Usage
const[text,setText]=useState("");
const debounceText=useDebounce(text,500);
//Main function
export function useDebounce(value,delay){
    const [debouncedValue,setDebouncedValue]=useState(value);
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setDebouncedValue(value);
        },delay);

        return()=>clearTimeout(timer);
    },[value,delay]);
    return debouncedValue;

}