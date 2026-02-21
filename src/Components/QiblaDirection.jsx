// hooks
import { useState, useEffect } from 'react';
// material ui
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

// axios
import axios from 'axios';
// imgs
import Qibla from '../assets/qibla.jpg'
export default function QiblaCompass() {
  const [qiblaAngle, setQiblaAngle] = useState(0);
  const [deviceHeading, setDeviceHeading] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        axios
          .get(`https://api.aladhan.com/v1/qibla/${latitude}/${longitude}`)
          .then((res) => {
            setQiblaAngle(res.data.data.direction);
          })
          .catch(() => setError('خطأ في جلب اتجاه القبلة'));
      },
      () => setError('يجب السماح بالوصول للموقع')
    );
  }, []);

  const enableOrientation = async () => {
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      const permission = await DeviceOrientationEvent.requestPermission();
      if (permission === 'granted') {
        window.addEventListener('deviceorientation', handleOrientation);
      }
    } else {
      window.addEventListener('deviceorientation', handleOrientation);
    }
  };

  const handleOrientation = (event) => {
    if (event.alpha !== null) {
      setDeviceHeading(event.alpha);
    }
  };

  const rotation = qiblaAngle - deviceHeading;

  if (error)
    return <Typography 
  sx={{  color: '#1f2937',

  borderRadius: '16px',
  border: '1px solid rgba(0,0,0,0.05)',
  width:'350px',
      fontSize:'40px',
         fontWeight:'900',
         margin:'330px auto',
          backgroundColor: '#FFFFFF',
                  textAlign: 'center',
                  p: 3,
                
                  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
         
}}
    
    
    >
      <span style={{
        display:'flex',
        justifyContent:'center',
        alignItems:'center'
      }}>{error}</span>
      
      </Typography>;

  return (
    <>
    <div style={{
                 backgroundImage:`url(${Qibla})`,
                 color: '#1f2937',
                 padding:'20px',
                 backgroundRepeat:'no-repeat',
                 position:'relative'
            }}
            className='img'
            >
               
              <h1 style={{fontSize:'60px',color:'#fbeec3',position:'relative',zIndex:'100'}}> اتجاه القبلة</h1>
              <span style={{fontSize:'25px',margin:'0',color:'#fbeec3',position:'relative',zIndex:'100'}}>محور توحيد المسلمين ورمز وحدتهم</span>
            </div>
    
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        mt: 5
      }}
    >

      <Button
       style={{
           backgroundColor: '#FFFFFF',
          textAlign: 'center',
          p: 5,
          borderRadius: 4,
          boxShadow:
            '0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0 5px 1px #1f2937',
          cursor: 'pointer',
          color: '#1f2937',
          fontWeight:'bold',
          fontSize:'18px',
          outline:'none',
       }}
        sx={{ mb: 3 }}
        onClick={enableOrientation}
      >
        تفعيل البوصلة
      </Button>

      <Box
        sx={{
          width: 260,
          height: 260,
          borderRadius: '50%',
          border: '6px solid #1f2937',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(circle, #fbeec3 0%, #ffffff 100%)',
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 110,
            backgroundColor: '#dcaa12',
            position: 'absolute',
            bottom: '50%',
            transformOrigin: 'bottom center',
            borderRadius: 2,
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 0.2s linear'
          }}
        />

        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            backgroundColor: '#1f2937',
            position: 'absolute'
          }}
        />
      </Box>
    </Box>
    </>
  );
}
