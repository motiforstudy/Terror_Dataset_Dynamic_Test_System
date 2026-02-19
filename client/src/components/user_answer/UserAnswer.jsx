import { useState } from "react";

function UserAnswer() {

    let correct;
    const [answer, setAnswer] = useState("");
    const [isGoodAnswer, setIsGoodAnswer] = useState(false)

    function handleChange(e) {
        setAnswer(e.target.value);
    }

    async function isCorrect() {
        if (answer === correct) {
            try {
                const res = await fetch("http://localhost:3000/user_answer", {
                    method: "post",
                    headers: {
                        "Content-Type": "application/json",
                        'Access-Control-Allow-Origin': '*',
                    },
                    body: JSON.stringify({ answer }),
                });
            } catch (error) {
                console.log("the problem is in post user_answer", error);
            }
            setIsGoodAnswer(true)
        }
    }

    return (
        <div>
            <input type="text" onChange={handleChange} /><br />
            <button onClick={isCorrect}>submit answer</button>
            {isGoodAnswer && <p>the anser is correct</p>}
        </div>
    )
}

export default UserAnswer
