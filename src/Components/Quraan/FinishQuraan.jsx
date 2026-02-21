import finishQuraan from '../Quraan/finish.json'
import '../../Styles/SurahPage.css'
import { Typography } from '@mui/material'
export default function FinishQuraan() {
    return (
        <>
           <div className="surah-page">
         
                <div >
              <div className="surah-header">
                <h1>دعاء ختم القرأن</h1>
                
              </div>
        
                </div>
              <div className="ayahs-container">
                <Typography style={{color: '#fbeec3',fontSize:'20px'}}>
               {finishQuraan.finish}
               </Typography>
              </div>
        
            </div>
        </>
    )
}