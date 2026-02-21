// material ui
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
// json
import AsmaaData from '../AsmaaAllah/AsmaaAllah.json'
// styles
import '../../Styles/Azkar.css'
import '../../Styles/transparentBackground.css'
// components
import ScrollToTop from '../../Components/ScrollToTopButton';
// imgs
import asmmaImg from '../../assets/pray.jpg'
export default function AsmaaAllah() {
   
   console.log(AsmaaData)
  const asmaaList = AsmaaData.map((item)=> {
    return ( 
     <Grid item key={item.number}>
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
      >
        {item.name}
        </Typography>
        </Grid>
    )
   })
    return(
        <>
        <div className='img' style={{
                     backgroundImage:`url(${asmmaImg})`,
                     color: '#1f2937',
                     padding:'20px 0',
                     backgroundRepeat:'no-repeat',
                     position:'relative',
                    
                }} >
                   
                  <h1 style={{fontSize:'60px',color:'#fbeec3', zIndex:'100',position:'relative'}}>اسماء الله الحسني</h1>
                  <span style={{fontSize:'25px',margin:'0',color:'#fbeec3', zIndex:'100',position:'relative'}}>أعظم أبواب المعرفة بالله  </span>
                </div>
       <Box >
      <Grid container spacing={3} sx={{ padding: {md :'30px 100px' ,sm:'30px 180px',xs:'30px 60px' }, margin: '0 auto', maxWidth: '1200px', direction: 'rtl' }}
>
        {asmaaList}
      </Grid>
      <ScrollToTop/>
       </Box>
        </>
    )
}