// route
import { useParams } from 'react-router-dom';
// hooks
import { useEffect, useState } from 'react';
// material ui
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
// components
import ScrollToTop from '../../Components/ScrollToTopButton';
// style
import '../../Styles/SurahPage.css';
import axios from 'axios';

export default function SurahPage() {
  const { surahNumber } = useParams();
  const [ayahs, setAyahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [surahName, setSurahName] = useState("");

  const [savedBookmark, setSavedBookmark] = useState(null);

  const azkarList = [
    "سبحان الله",
    "الحمد لله",
    "الله أكبر",
    "لا إله إلا الله",
    "سبحان الله وبحمده",
    "سبحان الله العظيم",
    "استغفر الله العظيم"
  ];

  const [currentAzkar, setCurrentAzkar] = useState(azkarList[0]);

  // Azkar animation
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % azkarList.length;
      setCurrentAzkar(azkarList[index]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Load bookmark
  useEffect(() => {
    const saved = localStorage.getItem("quranBookmark");
    if (saved) setSavedBookmark(saved);
  }, []);

  // Load surah from API
  useEffect(() => {
    const fetchSurah = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://api.alquran.cloud/v1/surah/${surahNumber}/ar.alafasy`
        );
        if (res.data && res.data.data && res.data.data.ayahs) {
          setAyahs(res.data.data.ayahs);
          setSurahName(res.data.data.name);
        } else {
          setError("السورة غير موجودة");
        }
      } catch (err) {
        console.error(err);
        setError("حدث خطأ أثناء تحميل السورة");
      } finally {
        setLoading(false);
      }
    };

    fetchSurah();
  }, [surahNumber]);

  // Save bookmark
  function handleSaveBookmark() {
    localStorage.setItem("quranBookmark", surahNumber);
    setSavedBookmark(surahNumber);
  }

  if (loading) {
    return (
      <div style={{
        background: "linear-gradient(to bottom, var(--bg-soft), var(--bg-dark))",
        minHeight: "100vh",
        color: '#d8b98a',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      }}>
        <CircularProgress size={80} thickness={4} sx={{ mb: 4, color: '#d8b98a' }} />
        <Typography variant="h4" style={{ fontWeight: '900', fontSize: '36px' }}>
          {currentAzkar}
        </Typography>
      </div>
    );
  }

  if (error) return <div className="error">{error}</div>;

  return (
    <>
      <div className="surah-page">
        {/* Bookmark Button */}
        <button 
          onClick={handleSaveBookmark} 
          style={{
            width: 'fit-content',
            display: 'flex',
            boxShadow: '0 0 5px 1px rgba(220, 166, 18, 0.67)',
            backgroundColor: 'transparent',
            color: '#fff',
            outline: 'none',
            margin: '7px 0',
            padding: '5px 12px',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          حفظ علامة 📌
        </button>

        {parseInt(savedBookmark) === parseInt(surahNumber) && (
          <div style={{ margin: '0 0 10px 0', fontSize: '22px' }}>📌  </div>
        )}

        <div className="surah-header">
          <h1>{surahName}</h1>
        </div>

        <div className="ayahs-container" style={{}}>
          {ayahs.length > 0 ? (
            ayahs.map((ayah) => (
              <span className="ayah" key={ayah.number}>
                {ayah.text}
                <span className="ayah-number">{ayah.numberInSurah}</span>
              </span>
            ))
          ) : (
            <Typography variant="h6" style={{ textAlign: 'center', marginTop: '20px' }}>
              لا توجد آيات لعرضها
            </Typography>
          )}
        </div>

        <ScrollToTop />
      </div>
    </>
  );
}
