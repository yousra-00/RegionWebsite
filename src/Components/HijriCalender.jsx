// hooks
import { useEffect, useState } from "react";
// axios
import axios from "axios";
// imgs
import higriCalender from '../assets/higri.jpg'
// material ui
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

const hijriMonths = [
  "محرم",
  "صفر",
  "ربيع الأول",
  "ربيع الآخر",
  "جمادى الأولى",
  "جمادى الآخرة",
  "رجب",
  "شعبان",
  "رمضان",
  "شوال",
  "ذو القعدة",
  "ذو الحجة",
];

const weekDays = ["خ", "ج", "س", "ح", "ن", "ث", "ر"];

export default function HijriCalendar() {
  const today = new Date();

  const [currentHijri, setCurrentHijri] = useState(null);
  const [month, setMonth] = useState(null);
  const [year, setYear] = useState(null);
  const [calendarDays, setCalendarDays] = useState([]);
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
  useEffect(() => {
    const fetchToday = async () => {
      try {
        const res = await axios.get(
          `https://api.aladhan.com/v1/gToH?date=${today.getDate()}-${
            today.getMonth() + 1
          }-${today.getFullYear()}`
        );

        const hijri = res.data.data.hijri;

        setCurrentHijri({
          day: parseInt(hijri.day - 1),
          month: parseInt(hijri.month.number),
          year: parseInt(hijri.year),
        });

        setMonth(parseInt(hijri.month.number));
        setYear(parseInt(hijri.year));
      } catch (err) {
        console.error(err);
      }
    };

    fetchToday();
  }, []);

  useEffect(() => {
    if (!month || !year) return;

    const fetchMonth = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `https://api.aladhan.com/v1/hToGCalendar/${month}/${year}`
        );

        const days = res.data.data.map((d) => ({
          day: parseInt(d.hijri.day),
        }));

        setCalendarDays(days);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMonth();
  }, [month, year]);

  const handlePrev = () => {
    let newMonth = month - 1;
    let newYear = year;

    if (newMonth < 1) {
      newMonth = 12;
      newYear--;
    }

    setMonth(newMonth);
    setYear(newYear);
  };

  const handleNext = () => {
    let newMonth = month + 1;
    let newYear = year;

    if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    }

    setMonth(newMonth);
    setYear(newYear);
  };

  if (loading) return (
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
  )

  return (
    <>
    <div style={{
                     backgroundImage:`url(${higriCalender})`,
                     color: '#1f2937',
                     padding:'20px',
                     backgroundRepeat:'no-repeat',
                     position:'relative'
                }}
                >
                   
                  <h1 style={{fontSize:'60px',color:'#fbeec3',position:'relative',zIndex:'100'}}>  التقويم الهجري</h1>
                  <span style={{fontSize:'25px',margin:'0',color:'#fbeec3',position:'relative',zIndex:'100'}}>   رمز الهوية الاسلامية  </span>
                </div>
    <Typography style={{ padding: "30px",margin: "60px auto" , direction:'rtl',  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937', borderRadius:'15px'}}
  sx={{width:{sm:'500px',md:'700px',xs:'300px'}}}
  >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={handlePrev}>◀</button>

        <h2>
          {hijriMonths[month - 1]} {year} هـ
        </h2>

        <button onClick={handleNext}>▶</button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          marginTop: "20px",
          fontWeight: "bold",
        }}
      >
        {weekDays.map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "8px",
          marginTop: "10px",
        }}
      >
        {calendarDays.map((d, i) => (
          <div
            key={i}
            style={{
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
              background:
                currentHijri &&
                d.day === currentHijri.day &&
                month === currentHijri.month &&
                year === currentHijri.year
                  ? '#1f2937'
                  : "#f5f5f5",
              color:
                currentHijri &&
                d.day === currentHijri.day &&
                month === currentHijri.month
                  ?'#fbeec3'
                  : "#333",
             
            }}
          >
            {d.day}
          </div>
        ))}
      </div>
      
    </Typography>
    </>
  );
}
