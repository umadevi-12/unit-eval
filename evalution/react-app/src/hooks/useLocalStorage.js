import { useState,useEffect } from "react";

export default function useLocalStorage(key,intialValue){
    const[value,setValue] = useState (() =>{
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : intialValue;
    });

    useEffect (() =>{
        localStorage.setItem(key.JSON.stringify(value));

    },[key,value]);
    return [value,setValue]
}