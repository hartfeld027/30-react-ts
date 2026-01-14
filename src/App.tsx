import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Todolist from './components/Todolist/Todolist'

function App() {

  return (
    <div className="app">
      
      <Header/>
      <main>
      <Todolist/>
      </main>
      
      <Footer/>
    </div>
  )
}

export default App
