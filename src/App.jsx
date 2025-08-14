import { useState } from 'react'
import './App.css'
import TurnOn from './image/TurnOn.jpg'
import TurnOff from './image/TurnOff.jpg'

function App() {
  const [isOn, setIsOn] = useState(false)

  const onImage = TurnOn
  const offImage = TurnOff

  const toggleSwitch = () => {
    setIsOn(!isOn);
  };


  return (
    <div
      className='app'
      style={{
        backgroundColor: '#121212',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff'
      }}
    >
      <h1>Image Toggle</h1>

      <img

        src={isOn ? onImage : offImage}
        alt={isOn ? 'Turn On' : 'Turn Off'}
        style={{ width: '300px', cursor: 'pointer',border: '3px solid white', borderRadius: '10px' }}
        onClick={toggleSwitch}

      />

      <button
        onClick={toggleSwitch}
        style={{ marginTop: '20px', padding: '10px 20px' }}
      >
        {isOn ? 'Turn Off' : 'Turn On'}
      </button>
    </div>

  )
}

export default App
