import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Card from "./components/card"

function App() {

  return (
    <>
      <Navbar/>
    <div className="cards">
     <Card tittle="Kapil bhai details" description="Enginner" img="./kapil.jpg" />
      <Card tittle="Rohit bhai details" description="Farmer" />
       <Card tittle="Rohan bhai details" description="Farmer"/>
        <Card tittle="Harshit bhai details" description="Enginner"/>
    
    </div>
      <Footer/>
    </>
  )
}

export default App
