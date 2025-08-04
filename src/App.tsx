import Header from './components/Header/index.tsx'
import Home from './components/Home/index.tsx'
import Resume from './components/Resume/index.tsx'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProjectsCarousel from './components/Projects/index.tsx';


function App() {

  return (
    <>
      <Header/>
      <Home/>
      <Resume/>
      <ProjectsCarousel/>
    </>
  )
}

export default App
