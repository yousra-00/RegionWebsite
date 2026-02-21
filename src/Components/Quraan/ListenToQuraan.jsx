// hooks
import { useState, useEffect } from 'react';
// axios
import axios from 'axios';
// material ui
import Typography from '@mui/material/Typography';
// style
import '../../Styles/quran.css';
import '../../Styles/SurahPage.css';
// route
import { useLocation } from 'react-router-dom';

export default function ListenSurah() {
  const location = useLocation();
  const surahName = location.state?.surahName;
  const surahNumber = location.state?.surahNumber; 

  const [readers, setReaders] = useState([]);
  const [currentReader, setCurrentReader] = useState(null);
  const [moshafs, setMoshafs] = useState([]);
  const [selectedMoshaf, setSelectedMoshaf] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const normalizeArabic = (text) => {
    return text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .trim();
  };

  const highlightText = (text, search) => {
    if (!search) return text;
    const normalizedText = normalizeArabic(text);
    const normalizedSearch = normalizeArabic(search);

    let result = [];
    let i = 0;
    while (i < text.length) {
      let match = '';
      for (let j = 0; j < normalizedSearch.length; j++) {
        const tChar = normalizedText[i + j];
        const sChar = normalizedSearch[j];
        if (tChar !== sChar) break;
        match += text[i + j]; 
      }

      if (match.length === normalizedSearch.length) {
        result.push(<span style={{ backgroundColor: '#fbeec3', color: 'black' }}>{match}</span>);
        i += match.length;
      } else {
        result.push(text[i]);
        i++;
      }
    }

    return result;
  };

  const filteredReaders = readers.filter(reader => {
    const normalized = normalizeArabic(reader.name);
    const search = normalizeArabic(searchTerm);
    return normalized.includes(search);
  });

  useEffect(() => {
    axios.get('https://www.mp3quran.net/api/v3/reciters?language=ar')
      .then(res => setReaders(res.data.reciters))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (!currentReader) {
      setMoshafs([]);
      setSelectedMoshaf(null);
      return;
    }
    axios.get(`https://www.mp3quran.net/api/v3/reciters?language=ar&reciter=${currentReader}`)
      .then(res => {
        setMoshafs(res.data.reciters[0].moshaf);
        console.log(res.data.reciters[0].moshaf)
        setSelectedMoshaf(null);
      })
      .catch(err => console.error(err));
  }, [currentReader]);

  useEffect(() => {
    if (!selectedMoshaf || !surahNumber) return;
    const paddedNumber = String(surahNumber).padStart(3, '0');
    const url = `${selectedMoshaf.server}${paddedNumber}.mp3`;
    setAudioUrl(url);
  }, [selectedMoshaf, surahNumber]);

  return (
    <div style={{ direction: 'rtl' }}>
      <div className="surah-page">
        <Typography variant="h4" gutterBottom>
          <div className="surah-header">
            <h1>{surahName}</h1>
          </div>
        </Typography>

        <div style={{maxWidth: '300px', margin: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' ,justifyContent:'center',alignItems:'center'}}>
          <div style={{textAlign:'center'}}>
          <input
            type="text"
            placeholder="اكتب اسم القارئ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              boxShadow: '0 0 5px 1px rgba(220, 166, 18, 0.67)',
              border: 'none',
              outline: 'none',
              padding: '20px',
              fontSize: '18px',
              width: '300px',
              borderRadius: '8px',
              margin:'auto',
              textAlign:'center',
            
            }}
          />
</div>
          <div style={{
            borderRadius: '8px',
            maxHeight: '200px',
            overflowY: 'auto',
            boxShadow: '0 0 5px 1px rgba(220, 166, 18, 0.67)',
            marginTop: '5px',
            width:'340px'
          }}
          className='my-card'
          >
            {filteredReaders.length > 0 ? filteredReaders.map(reader => (
              <div
                key={reader.id}
                onClick={() => { setCurrentReader(reader.id); setSearchTerm(reader.name); }}
                style={{ padding: '10px', cursor: 'pointer', color:'#fff',margin:'auto' }}
              >
                {highlightText(reader.name, searchTerm)}
              </div>
            )): (
              <div style={{ padding: '10px', color: 'gray' }}>لا توجد نتائج متطابقة</div>
            )}
          </div>

          <div style={{margin:'auto',width:'300px',display:'flex',justifyContent:'center'}}>
            <select
              disabled={!moshafs.length}
              onChange={(e) =>
                setSelectedMoshaf(moshafs.find(m => m.id == e.target.value))
              }
              style={{
                padding: '10px',
                margin: '20px auto',
                boxShadow: '0 0 5px 1px rgba(220, 166, 18, 0.67)',
                display: 'block',
                width: '100%',
                borderRadius: '8px',
                
              }}
            >
              <option value="">اختر الرواية</option>
              {moshafs.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        {audioUrl && (
          <audio controls style={{ width: '80%', margin: '50px auto' }}>
            <source src={audioUrl} type="audio/mpeg" />
            المتصفح لا يدعم تشغيل الصوت
          </audio>
        )}
      </div>
    </div>
  );
}
