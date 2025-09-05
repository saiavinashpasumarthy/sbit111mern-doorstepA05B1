import logo from './sbit logo.jpeg';
import './App.css';
import Home from './Home';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Home />
        <img src={logo} className="App-logo" alt="logo" />
        <p>
        swarna bharathi institute of science and technology (autonomous),khammam,Telangana,India.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Know More
        </a>
      </header>
    </div>
  );
}

export default App;
