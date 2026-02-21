// hooks
import { useEffect, useState } from "react";
// axios
import axios from "axios";
// material ui
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from '@mui/material/Grid';

// imgs
import hadithImg from '../../assets/hadith.jpg'
// route
import { useNavigate } from "react-router-dom";
// style
import '../../Styles/transparentBackground.css'
import '../../Styles/Hadith.css'
export default function HadithSection() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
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

  const booksArabicNames = {
  bukhari: "صحيح البخاري",
  muslim: "صحيح مسلم",
  tirmidzi: "سنن الترمذي",
  "abu-daud": "سنن أبي داود",
  "nasai": "سنن النسائي",
 "ibnu-majah": "سنن ابن ماجه",
  ahmad: "مسند الإمام أحمد",
  malik: "موطأ الإمام مالك",
  darimi: "سنن الدارمي"
};
const navigate = useNavigate();
 const handleShow = (item) => {
    navigate(`/hadith/${item.id}`);
  };

  useEffect(() => {
    setLoading(true)
    axios
      .get("https://api.hadith.gading.dev/books")
      .then(res => {
        const booksData = res.data.data;
        console.log(booksData)
        setBooks(booksData);
          setLoading(false);

      })
      .catch(err => console.error(err)
    
    );
  }, []);

  useEffect(() => {
    if (!books) return;

    setLoading(true);
  }, []);
  if (loading) {
      return (
        <>
         <div
      className="img"
        style={{
                     backgroundImage:`url(${hadithImg})`,
                     color: '#1f2937',
                     padding:'30px',
                     backgroundRepeat:'no-repeat',
                     position:'relative'
                }}
      >
          <h1 style={{ fontSize: '60px', color: '#fbeec3',zIndex:'100',position:'relative' }}>الأحاديث النبوية</h1>
        <span style={{ fontSize: '25px', color: '#fbeec3',zIndex:'100',position:'relative' }}>
         نور القلوب، ومنهج الحياة، وروح السنة النبوية المطهرة
        </span>
      </div>
        <div style={{
    
  color:'#d8b98a',
  display:'flex',
  justifyContent:'center',
  alignItems:'center',
  flexDirection:'column',
  margin:'100px auto'
   }}>
    <CircularProgress size={80} thickness={4} sx={{ mb: 4 , color:'#d8b98a'}} />
            <Typography variant="h4" style={{ fontWeight: '900', fontSize: '36px' }}>
              {currentAzkar}
            </Typography>

  </div>
  </>
      )
    }
  return (
    <>
      <div
      className="img"
        style={{
                     backgroundImage:`url(${hadithImg})`,
                     color: '#1f2937',
                     padding:'20px',
                     backgroundRepeat:'no-repeat',
                     position:'relative'
                }}
      >
          <h1 style={{ fontSize: '60px', color: '#fbeec3',zIndex:'100',position:'relative' }}>الأحاديث النبوية</h1>
        <span style={{ fontSize: '25px', color: '#fbeec3',zIndex:'100',position:'relative' }}>
         نور القلوب، ومنهج الحياة، وروح السنة النبوية المطهرة
        </span>
      </div>
    <Box sx={{ flexGrow: 1, p: 3 }} >
          <Grid container spacing={2} justifyContent="center">
            {books.map((item) => (
              <Grid
              className="hadith-card"
                item
                key={item.id}
                sx={{
                  flex: {md:'0 0 18%' , xs:'100%',sm: '0 0 20%'},     
                  backgroundColor: '#FFFFFF',
                  textAlign: 'center',
                  
                  borderRadius: 2,
                  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
                    m:2
                }}
                style={{
                  padding:'5px 5px 25px'
                }}
              >
                 
                  <Typography variant="h5" gutterBottom style={{fontSize:'25px',color:'#1f2937',
                   margin:'10px'
                  }}>
                  {booksArabicNames[item.id.trim()] || item.name}
                  
                  </Typography>
                   <div className='showbutton' style={{visibility:'hidden',fontSize:'18px',display:'flex',justifyContent:'center',alignItems:'flex-end',gap:'10px',color:'#444', transition: '0.25s ease'}}>
                  <span className='showhidden' onClick={() => handleShow(item)}>عرض الاحاديث</span>
                 </div>
              </Grid>
            ))}
          </Grid>
        </Box>
       </>
  );
}
