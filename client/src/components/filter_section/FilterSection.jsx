import { useNavigate } from "react-router-dom"

function FilterSection() {

    const navigate = useNavigate()

    function goToQuiz(){
        navigate("/quiz")
    }

    return (
        <div>
            <label htmlFor="search">search:</label>
            <input type="text" name='search' id='search' />
            <label htmlFor="olderThanYear">year{">"}</label>
            <input type="number" name='olderThanYear' id='olderThanYear' />
            <label htmlFor="youngerThanYear">year{"<"}</label>
            <input type="number" name='youngerThanYear' id='youngerThanYear' />
            <button>Filter</button><br />
            <button onClick={goToQuiz}>go to quiz</button>
        </div>
    )
}

export default FilterSection
