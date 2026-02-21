// json
import AnbyaStories from '../AnbyaaStories/AnbeyaaStories.json'
// material ui
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
// imgs
import AnbyaaStorie from "../../assets/anbyaaStory.jpg"
// routing
import { useNavigate } from 'react-router-dom';
// styles
import '../../Styles/Azkar.css'
export default function AnbyaaStories() {
    const navigate = useNavigate();

    const StoriesList = AnbyaStories.map((story)=> {
        return (
            <Grid  key={story.id}>
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          backgroundColor: '#FFFFFF',
          textAlign: 'center',
          p: 5,
          borderRadius: 2,
          boxShadow:
            '0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0 5px 1px #1f2937',
          cursor: 'pointer',
           display: 'flex',
          alignItems: 'center',     
         justifyContent: 'center',
         minWidth:150,
        }}
        className='azkar-card'
          onClick={() => navigate(`/story/${story.id}`)}
      >
        {story.name}
        </Typography>
        </Grid>
    )
        
    })
    return (
        <>
       <Box>
         <div style={{
                     backgroundImage:`url(${AnbyaaStorie})`,
                     color: '#1f2937',
                     padding:'20px',
                     backgroundRepeat:'no-repeat',
                     position:'relative'
                }} className='img' >
                   
                  <h1 style={{fontSize:'60px',color:'#fbeec3',position:'relative',zIndex:'100'}}> قصص الانبياء</h1>
                  <span style={{fontSize:'25px',margin:'0',color:'#fbeec3',position:'relative',zIndex:'100'}}>مدرسة إيمانية، وعبرة لأولي الألباب، ومصدر تثبيت للقلوب</span>
                </div>
        
         <Grid container spacing={3} sx={{ padding: {md :'30px 100px' ,sm:'30px 180px',xs:'30px 50px' }, margin: '0 auto', maxWidth: '1200px', direction: 'rtl' }}
>
        {StoriesList}
      </Grid>
       </Box>
        </>
    )
}