import { useNavigate } from "react-router-dom"

function ButtonsNav() {

    const navigate = useNavigate()

    function goToDataPage(){
        navigate("/")
    }

    function changeQusetion(){
        navigate("/quiz")
    }

    return (
        <div>
            <button onClick={goToDataPage}>back to data page</button>
            <button onClick={changeQusetion}>next question</button>
        </div>
    )
}

export default ButtonsNav
