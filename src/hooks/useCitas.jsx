// se antepone use al nombre por convencion

import { useState } from "react"
import{ citas_db } from "../data/citas_db.js"

export default function useCitas(){
    const [listaDeCitas, setListaDeCitas] = useState(citas_db)
    return{
        listaDeCitas
    }

}