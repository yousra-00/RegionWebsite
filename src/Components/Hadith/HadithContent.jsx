// hooks
import { Component, useState } from "react";
// route
import { useParams } from "react-router-dom";
// json
import abudawud from "../Hadith/abudawud.json";
import ahmed from "../Hadith/ahmed.json";
import bukhari from "../Hadith/bukhari.json";
import darimi from '../Hadith/darimi.json';
import ibnmajah from '../Hadith/ibnmajah.json'
import malik from '../Hadith/malik.json'
import muslim from '../Hadith/muslim.json'
import nasai from '../Hadith/nasai.json'
import tirmidhi from '../Hadith/tirmidhi.json'
// material ui
import { Box, Typography } from '@mui/material';
import Modal from '@mui/material/Modal';

// Component
import ScrollToTop from '../../Components/ScrollToTopButton';
export default function HadithDetails() {
  const { id } = useParams();
  const [randomHadith, setRandomHadith] = useState(null);
   const [open, setOpen] = useState(false);

  const books = {
    bukhari: bukhari,
    ahmad: ahmed,
    "abu-daud": abudawud,
    muslim: muslim,
    tirmidzi: tirmidhi,
    "nasai": nasai,
    "ibnu-majah": ibnmajah,
    malik: malik,
    darimi: darimi
  };

  const selectedBook = books[id];
  if (!selectedBook) return <Typography>الكتاب غير موجود</Typography>;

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

  function handlerandomHadith() {
    setOpen(true)
    const random = selectedBook[Math.floor(Math.random() * selectedBook.length)];
    setRandomHadith(random);
  }
  const handleClose = () => setOpen(false);
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '300px',
  backgroundColor: '#1f2937',
  boxShadow: 24,
  p: 4,
  borderRadius:'10px'
};


  return (
    <>
      <div className="surah-page">
        <Typography variant="h4" gutterBottom>
          <div className="surah-header">
            <h1>{booksArabicNames[id]}</h1>
          </div>
        </Typography>

        <button
          style={{
            padding: '10px',
            margin: '20px auto',
            boxShadow: '0 0 5px 1px rgba(220, 166, 18, 0.67)',
            display: 'block',
            borderRadius: '8px',
            color: '#fff',
            width: 'fit-content',
            cursor: 'pointer',
            background: 'transparent',
            outline: 'none'
          }}
          onClick={handlerandomHadith}
        >
          حديث عشوائي
        </button>

        <Box sx={{ p: 3 }}>
          {randomHadith && (
            <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-description" sx={{ fontSize:'18px' ,color: '#fbeec3',}}>
            {randomHadith.arab}
          </Typography>
        </Box>
      </Modal>
          )}

          {selectedBook.map(hadith => (
            <Box
              key={hadith.number}
              sx={{
                borderBottom: '1px solid #333333f7',
                margin: '10px',
                padding: '20px',
                color: '#fbeec3',
                fontSize: '25px',
              }}
            >
              <Typography sx={{ lineHeight: 2 }}>{hadith.arab}</Typography>
            </Box>
          ))}
        </Box>
      </div>
      <ScrollToTop />
    </>
  );
}
