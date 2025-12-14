import { useState, useEffect } from 'react'



function App() {
  const [nombre, setNombre] = useState('')
  const [respuestaPost,setRespuestaPost] = useState('')
  useEffect( () => {
    
    fetch("/api/saludo")
    .then(respuesta => respuesta.json()).then(data => setNombre(data.mensaje))
    .catch(err => console.log(err));
  })
  async function agregarNombre(){
      try {
    const respuesta = await fetch('/api/saludo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre: "David" })
    });

    const data = await respuesta.json(); // <-- aquí parseas el JSON
    setRespuestaPost(data.mensaje);      // <-- accedes a la propiedad que envía tu backend
  } catch (error) {
    console.log(error);
  }
    
  }


  return (
    <>
      <h1>Hola,{nombre}</h1>
      <button onClick={agregarNombre}>Ejecutar Post</button>
    </>
  )
}

export default App
