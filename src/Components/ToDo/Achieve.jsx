// material ui
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LinearProgress from '@mui/material/LinearProgress';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
// hooks
import { useContext, useState } from 'react';
import { useEffect } from 'react';

// context
import { GoalContext } from '../../Contexts/GoalContext';
import { ToastContext } from '../../Contexts/ToastContext';
export default function Achieve() {
   const {showHideToast} = useContext(ToastContext)
   const [openstartdialog,setopenstartdialog] = useState(false)
   const [openNogoals,setOpenNogoals] = useState(false)
   function handlecloseNogoals() {
    setOpenNogoals(false)
   }
    const {updatedTodos,setUpdatedTodos} = useContext(GoalContext)
    const total = updatedTodos.length
    console.log(total)
    const completed = updatedTodos.filter((t)=> {
        return t.isCompleted
    })
    const completednumbers = completed.length
    let percentage = 0 

    if(total ==0) {
        percentage = 0
    }else {
        percentage = Math.round((completednumbers / total) * 100)
    }
    
useEffect(() => {
   let messages = []

   if (percentage === 100) {
      messages =["ما شاء الله، أتممت أهدافك اليوم ❤️","الحمد لله، يوم مليء بالطاعة💕","الحمد لله على التوفيق❤️","نسأل الله القبول💕"]

   } else if (percentage > 70) {
      messages = ["بقي القليل وتُتمّ يومك بإذن الله❤️","شدّ همتك، أنت قريب جدًا❤️","استمر، أنت قريب من الهدف💕","ممتاز جدا اقتربت من الإتمام💕"]

   } else if (percentage >= 30) {
        messages =["أنت تمضي بخطى ثابتة، واصل❤️","أحسنت، لا تتوقف ","اجعل همتك عالية، والباقي يسير بإذن الله❤️","استمر، فالثبات مفتاح التوفيق❤️"]
   } else if (percentage > 0) {
        messages =["خطوة اليوم الصغيرة تصنع فرقًا كبيرًا❤️","القليل المستمر خير من الكثير المنقطع💕","لا بأس بالبداية الصغيرة، المهم الاستمرار💕","كل عمل صالح يقرّبك أكثر💕"]
   }

   if (messages.length > 0) {
      const randomMessage =
         messages[Math.floor(Math.random() * messages.length)]

      showHideToast(randomMessage)
   }
}, [percentage])

  
     function handleresetclick() {
       if(total>0) { 
            setUpdatedTodos([])
            localStorage.removeItem("updatedTodos")
        setopenstartdialog(false)
       }else {
        setOpenNogoals(true)
       }
    }
    function handleOpenstart() {
       if(total === 0 ) {
        setOpenNogoals(true)
       }else{
         setopenstartdialog(true)
       }
    }
    function handlestartclose() {
        setopenstartdialog(false)
    }
   
    return(
        <>
        
         <Dialog
                open={openNogoals}
                onClose={handlecloseNogoals}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                dir='rtl'
                color='#1f2937'
              >
                
                <DialogContent>
                  <DialogContentText id="alert-dialog-description">
                   لا توجد اهداف لبدء يوم جديد
                  </DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handlecloseNogoals} color='#1f2937'>حسنا</Button>
                </DialogActions>
              </Dialog>



         <Dialog
                open={openstartdialog}
                onClose={handlestartclose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                dir='rtl'
                color='#1f2937'
              >
                <DialogTitle id="alert-dialog-title">
                  هل انت متأكد انك تريد بدء يوم جديد
                </DialogTitle>
                <DialogContent>
                  <DialogContentText id="alert-dialog-description">
                    لا يمكنك التراجع
                  </DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handlestartclose} color='#1f2937'>الغاء</Button>
                  <Button autoFocus onClick={handleresetclick} color='#1f2937'>
                    بدء
                  </Button>
                </DialogActions>
              </Dialog>
        
        <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
          <Card sx={{ width: 300 ,m:{xs:3,md:5}}} style={{  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937'}}>
      <CardContent>
       
       <EmojiEventsIcon sx={{color:'#e8b41b',fontSize:'90px',transition: 'all 0.5s ease'
}}/>
        <Typography variant='h3' sx={{color:'#1f2937'}}>{percentage}%</Typography>
        <Typography variant="h6">
        نسبة الانجاز اليوم
        </Typography>
<LinearProgress
  variant="determinate"
  value={percentage}
  sx={{
    height: 10,
    borderRadius: 5,
    mt: 2,
    backgroundColor: '#eee',
    transform: 'scaleX(-1)',   
    '& .MuiLinearProgress-bar': {
      backgroundColor: '#1f2937',
      transform: 'scaleX(-1)',  
    },
  }}
/>

        <Typography variant="h6" style={{direction:'rtl',margin:'15px 0'}}>
       {completednumbers} من {total} اهداف
        </Typography>

      </CardContent>
      <CardActions>
      </CardActions>
    </Card>
    
          <Button variant="outlined" style={{width:'fit-content',padding:'20px 40px',boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',border:'none',color:'#1f2937',fontSize:'18px',outline:'none',margin:'0 0 30px 0'}}
  onClick={handleOpenstart}
  >بدء يوم جديد</Button>
</div>

        </>
    )
}