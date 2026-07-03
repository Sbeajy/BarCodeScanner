import logo from './logo.svg';
import './App.css';
import { Html5QrcodeScanner }
  from 'html5-qrcode';//{ Html5QrcodeScanner }
import { useState, useEffect } from 'react';


function App() {
  const [scanResult, setScanResult] = useState(null);
  
  useEffect(() => {


    const scanner = new Html5QrcodeScanner("reader", {
      qrbox: {
        width: 250,
        height: 250,
      },
      fps: 5,
    });
    function success(result) {
      scanner.clear();
      setScanResult(result);
    }
    function error(err) {
      console.warn(err);
    }

    scanner.render(success, error);

  }, [])
  return (
    <div className="App">
      {scanResult ? <div>Success: <a href={"http://" + scanResult}>{scanResult}</a></div> :
        <div id="reader"></div>}
    </div>
  );
}

export default App;
