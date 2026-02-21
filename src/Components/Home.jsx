// Styles
import '../Styles/Home.css'
// components
import RandomVerse from './RandomVerse';
// imgs
import mosque from '../assets/blue-mosque-istanbul.jpg';

export default function Home() {
    return(
         <>
         <div className='home' style={{
            backgroundImage:`url(${mosque})`,
            backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    position:'relative'

         }}>
            <RandomVerse/>
            
         </div>
         <div className="footer">
            <footer>Made With <span style={{fontWeight:'900',fontSize:'18px'}}>Yousra Nader</span></footer>
         </div>
         </>
    )
}