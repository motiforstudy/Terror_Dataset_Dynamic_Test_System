import Question from "../../components/questions/Question"
import UserAnswer from "../../components/user_answer/UserAnswer"
import ButtonsNav from "../../components/buttons_nav/ButtonsNav"

function DataQuiz() {
    return (
        <div>
            <h2>terror data quiz</h2>
            <Question></Question>
            <UserAnswer></UserAnswer>
            <ButtonsNav></ButtonsNav>
        </div>
    )
}

export default DataQuiz
