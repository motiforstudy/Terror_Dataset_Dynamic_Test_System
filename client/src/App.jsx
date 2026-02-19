import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DataPage from './pages/data_page/DataPage'
import DataQuiz from './pages/data_quiz/DataQuiz'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<DataPage></DataPage>}></Route>
          <Route path='/quiz' element={<DataQuiz></DataQuiz>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
