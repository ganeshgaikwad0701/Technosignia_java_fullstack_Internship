import Header from './component/Header'
import Home from './component/Home'
import Footer from './component/Footer'
import './App.css'
function App() {
    return (
        <>
            <Header title="My First React Project" />

            <Home
                name="Ganesh"
                course="Java Full Stack"
                year={2026}
                city = "Solapur"
                college = "ADCET"
            />

            <Footer />
        </>
        
    )
}
export default App