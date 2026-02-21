// material ui 
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import CircularProgress from '@mui/material/CircularProgress';

// axios
import axios from "axios"
// images
import mosque from '../assets/blue-mosque-istanbul.jpg';
import PrayerTimeimg from '../assets/mosque.jpg'
// styles
import '../Styles/Home.css'
import '../Styles/transparentBackground.css'
// hooks
import { useState,useEffect } from 'react';
//moment
import moment from 'moment'
import momentHijri from 'moment-hijri'
import "moment/dist/locale/ar"

moment.locale('ar')
momentHijri.locale('ar-ly') 



export default function PrayerTime() {
     
const [timings, setTimings] = useState(null);
  const [city, setCity] = useState('');
  const [error, setError] = useState('');
  const [gregorian, setGregorian] = useState('');
const [hijri, setHijri] = useState('');
const [nextPrayerIndex,setNextPrayerIndex] = useState(3)
const [remainingTime,setRemainingTime] = useState("")
const azkarList = ["سبحان الله", "الحمد لله", "الله أكبر", "لا إله إلا الله","سبحان الله وبحمده","سبحان الله العظيم","استغفر الله العظيم"];
const PrayersArray = [
  {key:"Fajr",displayName:"الفجر"},
  {key:"Dhuhr",displayName:"الظهر"},
  {key:"Asr",displayName:"العصر"},
  {key:"Maghrib",displayName:"المغرب"},
  {key:"Isha",displayName:"العشاء"},
]
const [currentAzkar, setCurrentAzkar] = useState(azkarList[0]);
useEffect(() => {
  let index = 0;
  const interval = setInterval(() => {
    index = (index + 1) % azkarList.length;
    setCurrentAzkar(azkarList[index]);
  }, 1000); 
  return () => clearInterval(interval);
}, []);


  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await axios.get(
            `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=5`
          );
          setTimings(res.data.data.timings);
          setGregorian(res.data.data.date.readable )
          // setHijri(res.data.data.date.hijri.date )
try {
const cityRes = await axios.get(
`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=ar`
);

setCity(cityRes.data.city || cityRes.data.locality || cityRes.data.principalSubdivision || "غير معروف");

} catch {
setCity("غير معروف");
}

} catch (err) {
setError('لا يوجد اتصال بالإنترنت');
}

},
() => {
setError('يرجى تفعيل الموقع للوصول إلى الإحداثيات');
}
);
  }, []);
  const toArabicNumbers = (str) => {
  return str.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
}

 useEffect(()=>{
  const t = moment()
  const t_h = momentHijri().subtract(1, 'day')

  setGregorian(t.format("Do / MM / YYYY"))

  setHijri(
    toArabicNumbers(
      t_h.format('iD iMMMM iYYYY')
    )
  )
},[timings])

  function setUpCountdownTimer(){
    if (!timings) return; 
    const momentNow = moment();
    const FajrMoment = moment(timings["Fajr"],"HH:mm")
    const DuhrMoment = moment(timings["Dhuhr"],"HH:mm")
      const AsrMoment = moment(timings["Asr"],"HH:mm")
    const MaghribMoment = moment(timings["Maghrib"],"HH:mm")
    const IshaMoment = moment(timings["Isha"],"HH:mm")
     let prayIndex = 3;
    if(momentNow.isAfter(FajrMoment) && momentNow.isBefore(DuhrMoment)) {
      prayIndex = 1
    }else if (momentNow.isAfter(DuhrMoment)&& momentNow.isBefore(AsrMoment)) {
      prayIndex = 2
    }else if(momentNow.isAfter(AsrMoment)&& momentNow.isBefore(MaghribMoment)) {
      prayIndex = 3
    }else if(momentNow.isAfter(MaghribMoment)&& momentNow.isBefore(IshaMoment)) {
      prayIndex = 4
    }else{
      prayIndex = 0
    }
    setNextPrayerIndex(prayIndex)
    const nextPrayerObject = PrayersArray[prayIndex]
    const nextPrayerTime = timings[nextPrayerObject.key]
    const nextPrayerTimeMoment = moment(nextPrayerTime,"HH:mm")
   let remainingTime = moment(nextPrayerTime, "HH:mm").diff(momentNow)
   if(remainingTime < 0) {
    const midnightDiff = moment("23:59:59","HH:mm:ss").diff(momentNow)
    const fajrToMidnightDiff = nextPrayerTimeMoment.diff(moment("00:00:00","HH:mm:ss"))
    const totalDifference = midnightDiff + fajrToMidnightDiff
    remainingTime = totalDifference
   }
   const durationRemainingTime = moment.duration(remainingTime)
   setRemainingTime(`${durationRemainingTime.seconds()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.hours()}`)
   console.log(durationRemainingTime.minutes())
  }
 
  useEffect(()=> {
    let interval = setInterval(()=>{
      setUpCountdownTimer()
    },1000)
    return () => {
      clearInterval(interval)
    }
  },[timings])

  if (error) return <Typography style={{
     backgroundImage:`url(${mosque})`,
                 backgroundSize: "cover",
         backgroundPosition: "center",
         backgroundRepeat: "no-repeat",
         minHeight: "100vh",
         fontSize:'40px',
         fontWeight:'900',
         display:'flex',justifyContent:'center',
         alignItems:'center'
  }}
  
  >
    <span style={{
        color: '#1f2937',

  borderRadius: '16px',
  border: '1px solid rgba(0,0,0,0.05)',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.92)',
  p:6,
  width:'400px',
    }}
    >{error}</span>
    
    </Typography>;


  if (!timings) {

   return (
    <>
    <Box
      sx={{
        backgroundImage: `url(${mosque})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 4,
        color: '#1f2937'
      }}
    >
      <Box
        sx={{
          borderRadius: '16px',
          padding: 6,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.92)'
        }}
      >
        <CircularProgress size={80} thickness={4} sx={{ mb: 4 , color:'#1f2937'}} />
        <Typography variant="h4" style={{ fontWeight: '900', fontSize: '36px' }}>
          {currentAzkar}
        </Typography>
      </Box>
    </Box>
    </>
   )
  }


  const prayers = [
  { name: 'الفجر', time: timings.Fajr},
  { name: 'الظهر', time: timings.Dhuhr},
  { name: 'العصر', time: timings.Asr},
  { name: 'المغرب', time: timings.Maghrib},
  { name: 'العشاء', time: timings.Isha },

];
  return (
    <>

    <div style={{
             backgroundImage:`url(${PrayerTimeimg})`,
             color: '#1f2937',
             padding:'20px',
             backgroundRepeat:'no-repeat',
             position:'relative'
        }}
        className='img'
        >
           
          <h1 style={{fontSize:'60px',color:'#fbeec3',position:'relative',zIndex:'100'}}>مواقيت الصلاة</h1>
          <span style={{fontSize:'25px',margin:'0',color:'#fbeec3',position:'relative',zIndex:'100'}}>حافِظوا عَلَى الصَّلَواتِ وَالصَّلاةِ الوُسطى وَقوموا لِلَّهِ قانِتينَ</span>
        </div>

    <Box
      sx={{
        pt: 6, 
        px: 3, 
        direction:'rtl'
      }}
    >
      <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid size={{md:4,xs:12,sm:6}} sx={{
          color: '#1f2937',

  borderRadius: '16px',
   backgroundColor: '#FFFFFF',
  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
  p:3,
        }}>
          <Typography variant="h4" component="h2" gutterBottom >
           {gregorian}
          </Typography>
          <Typography variant="h4" component="h2">
           {hijri}
          </Typography>
        </Grid>
        <Grid size={{md:4,xs:12,sm:6}} sx={{color: '#1f2937',

  borderRadius: '16px',
   backgroundColor: '#FFFFFF',
  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
  p:3,}}>
           <Typography variant="h4" component="h2" gutterBottom style={{ fontWeight:'900'}}>
              الوقت الحالي
            </Typography>
            <Typography variant="h4" component="h2">
              { new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit"})}
            </Typography>
        </Grid>
        <Grid size={{md:4,xs:12,sm:6}} sx={{color: '#1f2937',

  borderRadius: '16px',
   backgroundColor: '#FFFFFF',
  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
  p:3,}}>
          <Typography variant="h4" component="h2" gutterBottom  style={{
                 fontWeight:'900'
            }}>
              المدينة
            </Typography>
            <Typography variant="h4" component="h2">
              {city}
            </Typography>
        </Grid>
      </Grid>
    </Box>
            
        <Box sx={{ flexGrow: 1, p: 3 }} style={{margin:'30px 0'}}>
      <Grid container spacing={2} justifyContent="center">
        {prayers.map((prayer, index) => (
          <Grid
            item
            key={index}
            sx={{
              flex: {md:'0 0 18%',sm:'0 0 25%',xs:'0 0 100%'},     
              borderRadius: '16px',color: '#1f2937',
              textAlign: 'center',
              p: 3,
           backgroundColor: '#FFFFFF',
  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937', border: '1px solid rgba(0,0,0,0.05)',
           
            }}
            className='prayer-card'
          >
            <Typography variant="h5" gutterBottom style={{fontWeight:'900',fontSize:'40px'}}>
              {prayer.name}
            </Typography>


            <Typography variant="h6" style={{fontSize:'30px'}}>
              {prayer.time}
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
    <Container maxWidth="sm">

        <Box  style={{  backgroundColor: '#FFFFFF',
  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937', border: '1px solid rgba(0,0,0,0.05)',padding:'40px', borderRadius: '16px',color: '#1f2937',margin:'30px 0'}}>
         <Typography variant="h4" component="h2" style={{fontWeight:'900',fontSize:'40px'}}>
              الصلاة القادمة: {PrayersArray[nextPrayerIndex].displayName} 
            </Typography>
            <span style={{fontSize:'25px'}}>متبقي</span>
            <span style={{fontSize:'30px'}}> {remainingTime} </span>
        </Box>

      </Container>
    </Box>

    </>
  );
}
