import { useState } from "react"

function Question() {

    const [newQuestion, setNewQuestion] = useState("")

    return (
        <div>
            <p>when <b>country</b> = <b></b> and <b>Year</b> = <b></b>, what is the <b>attack type</b> </p>
        </div>
    )
}

export default Question
