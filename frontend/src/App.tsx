import { useEffect, useState } from 'react'
import axios from "axios";
import './App.css'

function App() {
  const [state, setState]= useState<String>("");
  const fetchProduct = () =>  {
    console.log("hellow");
  }

  useEffect(() => {
    fetchProduct();
  })
  return (
    <>
      
    </>
  )
}

export default App
