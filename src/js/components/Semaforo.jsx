import { useState } from "react"

function Semaforo() {
    const [color, setColor] = useState("")

    return (

        <div className="Semaforo">

            <div onClick={() =>setColor("red")} className= {`light red ${color === "red" ? "glow" : ""}`}></div>

            <div onClick={() =>setColor("amber")} className= {`light amber ${color === "amber" ? "glow" : ""}`}></div>

            <div onClick={() =>setColor("green")} className= {`light green ${color === "green" ? "glow" : ""}`}></div>

        </div>
    )
}

export default Semaforo