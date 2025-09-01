"use client"

import { useState } from "react"

export default function Blog(){
    const [count,setcount]=useState(0)
    return (
        <div>
            <h1>blog</h1>
            <div>{count}</div>
            <div onClick={()=>{setcount(count+1)}}>Click me</div>
        </div>
    );
} 