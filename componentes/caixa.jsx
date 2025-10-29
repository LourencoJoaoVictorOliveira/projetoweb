import {h1, h3,  p, div, style} from 'react'
import './App.css'
export function Card({titulo, subtitulo, desc}){
    return(
        <div className = 'card'><h1>{titulo}</h1>
        <h3>{subtitulo}</h3>
        <p>{desc}</p>
        </div>
    )
}