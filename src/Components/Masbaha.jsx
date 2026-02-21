// hooks
import { useState, useEffect } from 'react';
// material ui
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
// img
import masbahaImg from '../assets/tasbeeh.png'
const azkarList = [
  "سبحان الله",
  "الحمد لله",
  "الله أكبر",
  "لا اله الا الله",
  "سبحان الله وبحمده",
  "سبحان الله العظيم",
  "استغفر الله العظيم واتوب اليه",
  "اللهم صل علي سيدنا محمد"
];

export default function Misbaha() {
const [count, setCount] = useState(() => {
  const saved = localStorage.getItem('misbahaCount');
  return saved !== null ? Number(saved) : 0;
});

const [currentZikr, setCurrentZikr] = useState(() => {
  const saved = localStorage.getItem('misbahaZikr');
  return saved !== null ? Number(saved) : 0;
});



  useEffect(() => {
    localStorage.setItem('misbahaCount', count);
    localStorage.setItem('misbahaZikr', currentZikr);
     console.log(count)
    console.log(currentZikr)
  }, [count, currentZikr]);

  const handleIncrement = () => {
    const newCount = count + 1;
    console.log(newCount)
    if (newCount >= 33) {
      setCount(0);
      setCurrentZikr((currentZikr + 1) % azkarList.length);
    } else {
      setCount(newCount);
    }
  };
  const handleReset = () => {
    setCount(0);
    setCurrentZikr(0);
  };

  return (
    <>
      <div
        style={{
              backgroundImage: `url(${masbahaImg})`,
          padding: "20px",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover"
        }}
      >
          <h1 style={{ fontSize: '60px', color: '#fbeec3',zIndex:'100',position:'relative' }}>المسبحة</h1>
        <span style={{ fontSize: '25px', color: '#fbeec3',zIndex:'100',position:'relative' }}>
         الا بذكر الله تطمئن القلوب
        </span>
      </div>
    <Box 
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        direction: 'rtl',
          backgroundColor: '#FFFFFF',
                  textAlign: 'center',
                  borderRadius: 2,
                  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
                    m:2,
                    p:3,
                    width:'fit-content',
                    margin:' 60px auto'
      }}
    >

      <Typography variant="h5" style={{color:"#1f2937"}}>
        الذكر الحالي: {azkarList[currentZikr]}
      </Typography>

      <Typography variant="h3" sx={{ fontWeight: 'bold' , color:"#1f2937"}}>
        {count}
      </Typography>
      <div>
      <Button 
        variant="contained" 
        
        onClick={handleIncrement}
        sx={{ fontSize: '20px',margin:'10px 30px 0 0' , backgroundColor: '#1f2937',color:'#fbeec3'}}
      >
        تسبيح
      </Button>

      <Button 
        variant="outlined" 
       
        onClick={handleReset}
        sx={{ fontSize: '20px', margin:'10px 30px 0 0', color: '#1f2937', borderColor :  '#1f2937' }}
      >
       تصفير
      </Button>
      </div>
    </Box>
    </>
  );
}
