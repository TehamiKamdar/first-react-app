import logo from './logo.svg';
import './App.css';

function App() {
  let myname = "Tehami Kamdar"
  let arr = ["Tehami", "Ronit", "Hassan", "Shehryar", "Absar", "Shahrukh", "Osama", "Wali", "Qadir"]
  return (
    <div className="App">
      <h1>{myname}</h1>
      {
        arr.map((uName)=>{
          return(
            <h2 className='text-franklin'>{uName}</h2>
          )
        })
      }
    </div>
  );
}

export default App;