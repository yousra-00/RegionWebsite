// material ui
import Typography from '@mui/material/Typography';
// img
import azkarbackground from '../../assets/azkarybackground.jpg'
// json
import tasabeeh from '../Azkar/Tasabeeh.json'
// route
import { Link } from 'react-router-dom';
export default function Tasabeh() {
  const tasabeehList = tasabeeh.map((azkar, index) => {
    return (
      <>
      <div key={index} dir='rtl'>  
        <Typography variant="h5" gutterBottom  sx={{
                       
                  backgroundColor: '#FFFFFF',
                  textAlign: 'center',
                  p: 3,
                  borderRadius: 2,
                  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
                    m:2
                }}>
          {azkar.content}
          <div style={{display:'flex',fontSize:'15px',color:'#777',justifyContent:'space-between'}}>
          <span >{azkar.description}</span>
           <span style={{fontWeight:'bold'}}>التكرار : {azkar.count} </span>
          </div>
        </Typography>
        
      </div>
      </>
    );
  });

  return <>
   <div style={{
               backgroundImage:`url(${azkarbackground})`,
               color: '#1f2937',
               padding:'20px',
               backgroundRepeat:'no-repeat',
          }}>
                <Link to="/azkar">
                <h1 style={{fontSize:'60px',color:'#fbeec3'}}>تسابيح </h1>
                </Link>
                <span style={{fontSize:'25px',margin:'0',color:'#fbeec3'}}>   كلمات تفتح ابواب الخير</span>
              </div>
  {tasabeehList}
  </>;
}
