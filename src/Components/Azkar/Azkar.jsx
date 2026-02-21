// material ui
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
// route
import { Link } from 'react-router-dom';
// imgs
import azkarbackground from '../../assets/azkarybackground.jpg'
// style
import '../../Styles/Azkar.css'
export default function Azkar() {
  const azkar = [
    {name:'اذكار الصباح',path:'morning-azkar'},
    {name:'اذكار المساء',path:'evening-azkar'},
    {name:'اذكار الاستيقاظ',path:'wakeup-azkar'},
    {name:'اذكار النوم',path:'sleep-azkar'},
    {name:' ادعية الانبياء',path:'anbeyaa-azkar'},
    {name:' ادعية من القرأن',path:'quraan-azkar'},
    {name:' اذكار بعد السلام من الصلاة',path:'pray-azkar'},
    {name:'  تسابيح ',path:'tasabeh-azkar'},
  ];

  return (
    <>
    
      <div style={{direction:'rtl'}}>
        <div style={{
             backgroundImage:`url(${azkarbackground})`,
             color: '#1f2937',
             padding:'20px',
             backgroundRepeat:'no-repeat',
        }} >
            <Link to='/azkar'>
          <h1 style={{fontSize:'60px',color:'#fbeec3'}}>الاذكار</h1>
            </Link>
          <span style={{fontSize:'25px',margin:'0',color:'#fbeec3'}}>زاد الروح و طمأنينة القلب</span>
        </div>

        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Grid container spacing={2} justifyContent="center">
            {azkar.map((item, index) => (
              <Grid
                item
                key={index}
                sx={{
                  flex: {md:'0 0 18%' , xs:'100%',sm: '0 0 20%'},     
                  backgroundColor: '#FFFFFF',
                  textAlign: 'center',
                  p: 3,
                  borderRadius: 2,
                  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
                    m:2
                }}
                className="azkar-card"
              >
                <Link 
                  to={`/azkar/${item.path}`} 
                  style={{ textDecoration: 'none', color: 'inherit' ,}}
                >
                  <Typography variant="h5" gutterBottom style={{fontSize:'25px',color:'#1f2937',
                   
                  }}>
                    {item.name}
                  </Typography>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
       

      </div>
    </>
  );
}
