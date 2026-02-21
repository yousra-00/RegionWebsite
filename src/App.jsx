// styles
import './App.css'
// routes
import { Route,Routes } from 'react-router-dom'
// components
import MySnackBar from './Components/ToDo/SnakeBar'
import Home from './Components/Home'
import SideBar from './Components/SideBar'
import Layout from './Components/Layout'
import PrayerTime from './Components/PrayerTime'
import Azkar from './Components/Azkar/Azkar'
import Morningazkar from './Components/Azkar/MorningAzkar';
import QuranApp from './Components/Quraan/Quraan'
import Eveningazkar from './Components/Azkar/EveningAzkar'
import WakeUpAzkar from './Components/Azkar/WakeUpAzkar'
import SleepingAzkar from './Components/Azkar/SleepingAzkar'
import SurahPage from './Components/Quraan/SurahPage'
import Anbeya_aAzkar from './Components/Azkar/AnbeyaaAzkar'
import Quraanazkar from './Components/Azkar/QuraanAzkar'
import PrayAzkar from './Components/Azkar/PrayAzkar'
import Tasabeh from './Components/Azkar/Tasabeeh'
import ListenSurah from './Components/Quraan/ListenToQuraan'
import Misbaha from './Components/Masbaha'
import TafseerPage from './Components/Quraan/Tafseer'
import HijriCalendar from './Components/HijriCalender'
import HadithSection from './Components/Hadith/Hadith'
import AsmaaAllah from './Components/AsmaaAllah/AsmaaAllah'
import AnbyaaStories from './Components/AnbyaaStories/AnbyaaStories'
import QiblaCompass from './Components/QiblaDirection'
import StoryPage from './Components/AnbyaaStories/StoryPage'
import HadithDetails from './Components/Hadith/HadithContent'
import DailyGoal from './Components/ToDo/DailyGoal'
// context
import { GoalContext } from './Contexts/GoalContext'
import { ToastContext } from './Contexts/ToastContext'
// uuidv4
import { v4 as uuidv4 } from 'uuid';
// hooks
import { useState } from 'react'
import FinishQuraan from './Components/Quraan/FinishQuraan'
function App() {
  // dailyGoalComponent
   const [open, setOpen] = useState(false);
   const [message,setmessage] = useState("")
function showHideToast(message) {
  setOpen(true)
  setmessage(message)
  setTimeout(()=> {
    setOpen(false)
  },2000)
}
 const todos = [
    {
      id:uuidv4(),
      title:'المهمة الاولي',
      isCompleted:false
    },
    {
      id:uuidv4(),
      title:'المهمة الثانية',
      isCompleted:false
    },
    {
      id:uuidv4(),
      title:'المهمة الثالثة',
      isCompleted:false
    },
  ]
  const [updatedTodos,setUpdatedTodos] = useState(todos)
  return (
    <>
    <ToastContext value={{showHideToast}} >
    <GoalContext.Provider value={{updatedTodos,setUpdatedTodos}}>
      <SideBar/>
      {/* components */}
    <Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
   <Route path="/home" element={<Home />} />
     <Route path="/prayerTimes" element={<PrayerTime />} />
    <Route path="/azkar" element={<Azkar />} />
    <Route path="/quran" element={<QuranApp />} />
    <Route path="/tasbeeh" element={<Misbaha />} />
    <Route path="/asmaaallah" element={<AsmaaAllah />} />
    <Route path="/hijri" element={<HijriCalendar />} />
      <Route path="/hadith" element={<HadithSection />} />
      <Route path="/anbeyaastories" element={<AnbyaaStories />} />
      <Route path="/Qibla" element={<QiblaCompass />} />
    <Route path='/today_goal' element={<DailyGoal/>}></Route>
  </Route>
</Routes>
{/* azkar */}
<Routes>
        <Route path="/azkar/morning-azkar" element={<Morningazkar/>} />
        <Route path="/azkar/evening-azkar" element={<Eveningazkar/>} />
        <Route path="/azkar/wakeup-azkar" element={<WakeUpAzkar/>} />
        <Route path="/azkar/sleep-azkar" element={<SleepingAzkar/>} />
        <Route path="/azkar/anbeyaa-azkar" element={<Anbeya_aAzkar/>} />
        <Route path="/azkar/quraan-azkar" element={<Quraanazkar/>} />
        <Route path="/azkar/pray-azkar" element={<PrayAzkar/>} />
        <Route path="/azkar/tasabeh-azkar" element={<Tasabeh/>} />
       
      </Routes>
       <Routes>
     {/* quuraan */}
      <Route path="/quran/:surahNumber" element={<SurahPage />} />
      <Route path="/listen/:surahId" element={<ListenSurah />} />
      <Route path="/tafseer/:surahId" element={<TafseerPage />} />
      <Route path='/finishquraan' element ={<FinishQuraan/>}/>
    </Routes>
    {/* hadith */}
    <Routes>
      <Route path="/hadith/:id" element={<HadithDetails />} />

    </Routes>
    {/* asmaaalah */}
    <Routes>
      <Route path="/asmaaallah/:number" element={<AsmaaAllah />} />
    </Routes>
{/* AnbyaaStories */}
    <Routes>
     <Route path="/story/:id" element={<StoryPage />} />
    </Routes>
    <MySnackBar open={open} message={message}/>
    </GoalContext.Provider>
    </ToastContext>
    </>
  )
}

export default App
