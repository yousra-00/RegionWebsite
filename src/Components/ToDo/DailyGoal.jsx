// material ui
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';

// hooks
import { useEffect, useState } from 'react';
// components
import Todo from '../ToDo/Todo';
import Achieve from '../ToDo/Achieve';
// uuidv4
import { v4 as uuidv4 } from 'uuid';
// context
import { useContext } from 'react';
import { GoalContext } from '../../Contexts/GoalContext';
// styles
import '../../Styles/DailyGoal.css' 
// imgs
import dailyGoal from '../../assets/goal.jfif'
 
export default function DailyGoal() {
  // context
 const {updatedTodos,setUpdatedTodos} = useContext(GoalContext)
   const [inputTitle,setinputtitle] = useState('')


    // toggle
    const [displayTodostype, setdisplayTodostype] = useState('all');

 function changeDisplaytodosType(e) {
  setdisplayTodostype(e.target.value)
 }
  const completedTodos = updatedTodos.filter((t)=> {
    return t.isCompleted
  })
  const uncompletedTodos = updatedTodos.filter((t)=> {
    return !t.isCompleted
  })
  let TodosToRender = updatedTodos
  if(displayTodostype == "done") {
    TodosToRender = completedTodos
  }else if (displayTodostype == "undone") {
    TodosToRender = uncompletedTodos
  }else {
    TodosToRender = updatedTodos
  }
  //  add function
  function handleAddClick() {
    const newTodo = {
      id:uuidv4(),
      title:inputTitle,
      isCompleted:false
    }
    const updatedTodo= [...updatedTodos,newTodo]
    setUpdatedTodos(updatedTodo)
    setinputtitle('')
    localStorage.setItem("updatedTodos",JSON.stringify(updatedTodo))
  }
    const todosList = TodosToRender.map((todo)=> {
        return <Todo todo={todo} key={todo.id}/>
    })
   

  // localStorage
  useEffect(()=>{
    const storedtodos = JSON.parse(localStorage.getItem("updatedTodos"))||[]
    setUpdatedTodos(storedtodos)
  },[])
    return (
        <>
        <div
                style={{
                      backgroundImage: `url(${dailyGoal})`,
                  padding: "30px",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  position:'relative'
                }}
                className='img'
              >
                  <h1 style={{ fontSize: '60px', color: '#fbeec3',zIndex:'100',position:'relative' }}>هدف اليوم</h1>
                <span style={{ fontSize: '25px', color: '#fbeec3',zIndex:'100',position:'relative' }}>
                تتبع اهداف اليوم الدينية 
                </span>
              </div>

            <div style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  flexWrap: 'wrap'   
}}>
         <Container maxWidth="sm">
       <Card className = 'my-card' sx={{
      
          backgroundColor: '#FFFFFF',
                  textAlign: 'center',
                  borderRadius: 2,
                  width:'100%',
                  boxShadow: 
  '  0 0 5px 1px rgba(220, 166, 18, 0.67), 0px 0px 5px 1px #1f2937',
                    
                    }} style={{margin:'50px 0 ',maxHeight:'80vh',overflow:'scroll'}}>
      <CardContent>
        <Typography gutterBottom sx={{ fontSize: 55 , color:'#1f2937', mb:0 }}>
            اهداف اليوم
        </Typography>
         <Divider variant="middle" sx={{mt:0,mb:2}}/>
       
         <ToggleButtonGroup
      
      value={displayTodostype}
      exclusive
      onChange={changeDisplaytodosType}
      aria-label="Platform"
     
    >
      <ToggleButton value="done"  style={{fontSize:'18px',outline:'none'}}>المنجز</ToggleButton>
      <ToggleButton value="undone"  style={{fontSize:'18px',outline:'none'}}>غير المنجز</ToggleButton>
      <ToggleButton value="all"  style={{fontSize:'18px',outline:'none'}}>الكل</ToggleButton>
    </ToggleButtonGroup>

      </CardContent>
      <CardActions>
       
      </CardActions>
      {todosList}
      <div style={{display:'flex',justifyContent:'space-around',alignItems:'center',padding:'0 0 35px'}}>
      <Button variant="contained" style={{width:'100px',padding:'10px',backgroundColor:inputTitle.trim().length>0?'#1f2937':'#777777b7',color:inputTitle.trim().length>0?'#fbeec3':'#1f2937',fontSize:'20px'}} 
      onClick={handleAddClick} disabled={inputTitle.trim().length>0?false:true}
      >اضافة</Button>
<TextField label="اضف هدف جديد" variant="outlined" dir='rtl' 
  value={inputTitle} onChange={(e)=> {setinputtitle(e.target.value)}}
  sx={{width:{xs:'200px',md:'400px',sm:'400px'}}}
  color='#fbeec3'
/>
</div>
    </Card>
      </Container>
         <Achieve/>
            </div>
             
        </>
    )
}