import { useState } from 'react'
import './App.css'
import Form from './components/Form.jsx'
import Card from './components/Card.jsx'
import Button from './components/Button.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
function App() {

  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
  }

  return (
    <div className="container">
      <Header />
    

      <Card
        title="My First Card"
        description="This is my first React Props example."
      />

      <h2>Button Click Count: {count}</h2>

      <Button
        text="Click Me"
        onClick={handleClick}
      />

      <Form />
      <Footer />
    </div>
  )
}

export default App