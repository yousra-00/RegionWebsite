// route
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

// json
import quraan from '../Quraan/quraan.json'
// material ui
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
// styles
import '../../Styles/quran.css'
// hooks
import { useState, useEffect } from 'react'
// components
import ScrollToTop from '../../Components/ScrollToTopButton';


export default function QuranApp() {

  const [search,setSearch] = useState("")
  const [savedBookmark,setSavedBookmark] = useState(null)

  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("quranBookmark")
    if(saved){
      setSavedBookmark(saved)
    }
  }, [])

  function goToLastRead() {
    if (savedBookmark) {
      navigate(`/quran/${savedBookmark}`);
    }
  }

  function normalizeArabic(text) {
    return text
      .replace(/[\u064B-\u0652]/g, '')
      .replace(/\s+/g, '') 
      .replace(/[آأإ]/g, 'ا')
      .replace(/ة/g, 'ه') 
      .toLowerCase();
  }

  const filteredSurahs = quraan.filter(surah =>
    normalizeArabic(surah.name).includes(normalizeArabic(search))
  );

  const handleRead = (item) => {
    navigate(`/quran/${item.number}`);
  };

  const handleListen = (item) => {
    navigate(`/listen/${item.number}`, {
      state: {
        surahName: item.name,
        surahNumber:item.number
      }
    });
  };

  const server = "https://server17.mp3quran.net/tafseer/tabri/";

  const handleTafseer = (item) => {
    navigate(`/tafseer/${item.number}`, {
      state: { surahName: item.name, surahNumber: item.number ,server:server }
    })
  }

  const QuraanList = filteredSurahs.map((item) => (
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
        className='quran-card'
      >
        
        <div style={{
          display:'flex',
          flexDirection:'column',
          justifyContent:'center',
          alignItems:'center',
          maxHeight:'40px'
        }}>
          
          <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
            {item.name}
            {savedBookmark == item.number && (
              <span style={{color:'#d8b98a'}}>📌</span>
            )}
          </div>

          <div
            className='options'
            style={{
              visibility:'hidden',
              fontSize:'18px',
              display:'flex',
              justifyContent:'center',
              alignItems:'flex-end',
              gap:'10px',
              marginTop:'10px',
              color:'#444',
              transition: '0.25s ease'
            }}
          >
            <span className='option' onClick={() => handleRead(item)}>قراءة</span>
            <hr style={{height:'15px',width:'1px',backgroundColor:'rgba(220, 166, 18, 0.98)'}}/>
            <span className='option' onClick={()=> handleListen(item)}>استماع</span>
            <hr style={{height:'15px',width:'1px',backgroundColor:'rgba(220, 166, 18, 0.98)'}}/>
            <span className='option' onClick={()=> handleTafseer(item)}>تفسير</span>
          </div>
        </div>
      </Typography>
    </Grid> 
  ))
  function goToKhatmaDuaa() {
  navigate('/finishquraan'); 
}

  
  return (
    <div style={{ direction: 'rtl' }}>
      
      <div className='quranImg'>
        <Link to='/quran'>
          <h1 style={{ fontSize: '60px', color: '#fbeec3',zIndex:'100',position:'relative' }}>
            القرأن الكريم
          </h1>
        </Link>
        <span style={{ fontSize: '25px', color: '#fbeec3',zIndex:'100',position:'relative' }}>
          ربيع القلوب ونور الصدور
        </span>
      </div>
      <div style={{display:'flex',justifyContent:'flex-end'}}>
{savedBookmark && (
        <div>
          <button
            onClick={goToLastRead}
            style={{
              backgroundColor: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
               boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
  color: '#1f2937',
  margin:'10px 60px',
  outline:'none'
            }}
          >
             الذهاب لآخر قراءة
          </button>
        </div>
      )}
      </div>
      <div >
      <input
        type='text'
        placeholder='ابحث بإسم السورة'
        className='surah-search'
        value={search}
        onChange={(e)=> setSearch(e.target.value)}
       style={{margin:'50px auto'}}
      />

      <Grid
        container
        spacing={3}
        sx={{
          padding: {md :'30px 100px' ,sm:'30px 180px',xs:'30px 50px' },
          margin: '0 auto',
          maxWidth: '1200px',
          direction: 'rtl'
        }}
      >
        {QuraanList}

      </Grid>
 
      <ScrollToTop/>
    </div>
    <button style={{
       borderRadius: '5px',
              cursor: 'pointer',
               boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
  color: '#1f2937',
  backgroundColor:'#fff',
  outline:'none',
  margin:'20px 0 40px',
  width:'300px'
  
 }}
 onClick={goToKhatmaDuaa}
 >دعاء ختم القرأن</button>
    </div>
  )
}
