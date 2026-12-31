// se antepone use al nombre por convencion
//Un hook en React es una función especial que permite "enganchar" estado, ciclo de vida, contexto y otras capacidades internas de React dentro de componentes de función, sin necesidad de escribir clases
import { useState } from "react"
import{ citas_db } from "../data/citas_db.js"

export default function useCitas(){
    const [listaDeCitas, setListaDeCitas] = useState(citas_db)
    const [seleccionarCita, setSeleccionarCita] = useState('')
    
    const selectCita = (id)=>{
        const citaSelect = listaDeCitas.find( cita => cita.id === id)
        //console.log("Cita seleccionada:", citaSelect)
        setSeleccionarCita(citaSelect)
    }
 
    return{
        listaDeCitas,
        seleccionarCita,
        selectCita
    }

}