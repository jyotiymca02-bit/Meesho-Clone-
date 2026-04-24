
import './App.css';
import Navbar from './Components/Navbar.js';
import Header from './Components/Header.js';
import Banner1 from './Components/Banner1.js';
import Features from './Components/Features.js'; 
import Banner2 from './Components/Banner2.js';
import Banner3 from './Components/Banner3.js';
// import Section4 from './Components/Slider/section4.js';
import Section5 from './Components/section5.js';
// import Section6 from './Components/section6.js';
import ProductSec7 from './Components/ProductSec7.js';
//  import ban3Btn from './Components/ban3Btn.js';
 import Footer from './Components/Footer.js';

function App() {
  return (
    <div className="App">
     <div>
<Navbar/>
<Header/>
<Banner1/>

<Features/>
<Banner2/>
{/* <Section6/> */}
<Section5/>
<Banner3/>
{/* <ban3Btn/> */}
<ProductSec7/>
<Footer/>

      </div>
    </div>
    
  );

}
export default App;
