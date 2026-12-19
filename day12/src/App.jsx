import Home from './pages/Home';
import About from './pages/About';
import Students from './pages/Students';
import Contact from './pages/Contact';
import { Routes, Route, NavLink } from 'react-router-dom';
import NotFound from './pages/NotFound';
function App() {
    return (
        <>
           <nav>
    <NavLink to="/">Home</NavLink> |
    <NavLink to="/about">About</NavLink> |
    <NavLink to="/students">Students</NavLink> |
    <NavLink to="/contact">Contact</NavLink>
</nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/students" element={<Students />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/students/:id" element={<Students />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}

export default App;