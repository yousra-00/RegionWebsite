// material ui
import Typography from '@mui/material/Typography';
// img
import azkarbackground from '../../assets/azkarybackground.jpg'
// route
import { Link } from 'react-router-dom';
// json
import QuraanAzkar from '../Azkar/QuraanAzkar.json'
export default function Quraanazkar() {
  const QuraanAzkarList = QuraanAzkar.map((azkar, index) => {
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
                <h1 style={{fontSize:'60px',color:'#fbeec3'}}>ادعية من القرأن </h1>
                </Link>
                <span style={{fontSize:'25px',margin:'0',color:'#fbeec3'}}>  مفتاح الفرج وراحة البال </span>
              </div>
  {QuraanAzkarList}
  </>;
}
