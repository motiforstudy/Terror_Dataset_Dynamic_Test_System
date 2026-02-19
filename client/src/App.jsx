import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DataPage from './pages/data_page/DataPage'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<DataPage></DataPage>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
