// routing
import { useParams } from 'react-router-dom';
// json
import AnbyaStories from '../AnbyaaStories/AnbeyaaStories.json';
// styles
import '../../Styles/StoryPage.css';
// material ui
import KeyboardDoubleArrowDownIcon from '@mui/icons-material/KeyboardDoubleArrowDown';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
// hooks
import { useState,useEffect } from 'react';


export default function StoryPage() {
  const { id } = useParams(); 
  const story = AnbyaStories.find(s => s.id === Number(id));
  const [loading, setLoading] = useState(true); 
const azkarList = ["سبحان الله", "الحمد لله", "الله أكبر", "لا إله إلا الله","سبحان الله وبحمده","سبحان الله العظيم","استغفر الله العظيم"];
const [currentAzkar, setCurrentAzkar] = useState(azkarList[0]);
useEffect(() => {
  let index = 0;
  const interval = setInterval(() => {
    index = (index + 1) % azkarList.length;
    setCurrentAzkar(azkarList[index]);
  }, 1000); 
  return () => clearInterval(interval);
}, []);

  return (
    <div className="storyPage">
      <div className='storyHeader'>
        <h1>قصة {story.name} </h1>
      </div>
      <div className='storyContainer'>
        <p>{story.story}</p>
      </div>
      <div style={{
        display:'flex',
        justifyContent:'center',
        alignItems:"center",
        margin:'20px auto ',

      }} >
        <span className='icon'>
          <KeyboardDoubleArrowDownIcon sx={{fontSize:'60px',color:'#d8b98a'}}/>
        </span>
      </div>

      {loading && (
       <div style={{
     background: "linear-gradient(to bottom, var(--bg-soft), var(--bg-dark))",
      minHeight: "100vh",
  color:'#d8b98a',
  display:'flex',
  justifyContent:'center',
  alignItems:'center',
  flexDirection:'column'
   }}>
    <CircularProgress size={80} thickness={4} sx={{ mb: 4 , color:'#d8b98a'}} />
            <Typography variant="h4" style={{ fontWeight: '900', fontSize: '36px' }}>
              {currentAzkar}
            </Typography>

  </div>
      )}

      <iframe 
        width='100%' 
        height="900" 
        src={story.video} 
        title={story.name} 
        frameBorder="0" 
        allowFullScreen
        onLoad={() => setLoading(false)} 
        style={{ display: loading ? 'none' : 'block' }} 
      ></iframe>
    </div>
  )
}
