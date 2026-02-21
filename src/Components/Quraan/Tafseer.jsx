// route
import { useLocation } from 'react-router-dom';
// json
import tafseer from '../Quraan/Tasfseer.json';
// material ui
import Typography from '@mui/material/Typography';
// components
import ScrollToTop from '../../Components/ScrollToTopButton';
export default function TafseerPage() {
  
  const location = useLocation();
  const surahNumber = location.state?.surahNumber;
const surahName = location.state?.surahName
  const filteredTafseer = tafseer.filter(t => t.number === String(surahNumber));

  return (
    <div>
       <div className="surah-page">
      
        <Typography variant="h4" gutterBottom > 
                <div className="surah-header">
                  <h1>{surahName}</h1>
                </div>
              </Typography>
      {filteredTafseer.length === 0 ? (
        <Typography variant="body1">لا يوجد تفسير لهذه السورة.</Typography>
      ) : (
        filteredTafseer.map((ayah, index) => (
          <div key={index} style={{ marginBottom: '1rem' }}>
            <Typography variant="body1" style={{
            borderBottom:'1px solid #333333f7',
               margin:'0',
               padding:'20px',
               color:'#fbeec3',
               fontSize:'20px'

            }}>
              <div style={{margin:'10px',fontWeight:'bold'}}>۞ {ayah.aya}</div> 
              <div>{ayah.text}</div>
            </Typography>
          </div>
        ))
      )}
    </div>
    <ScrollToTop/>
    </div>

  );
}
