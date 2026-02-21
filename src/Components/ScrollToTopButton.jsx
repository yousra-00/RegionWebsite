// material ui
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
// styles
import '../Styles/Scorlltotop.css'
// hooks
import { useState } from 'react';

export default function ScrollToTop() {
     let [scroll_y ,setScrollY] = useState(0)
   window.onscroll = function() {
  setScrollY(this.scrollY)
   }
   function up() {
    window.scrollTo({
        top:'0',
        behavior:'smooth'
    })
   }
     return(
        <>
        
        <span>
            <ExpandLessIcon className={scroll_y  >= 1500 ? "show" : "remove"} onClick = {up}/>
        </span>
        </>
    )
}