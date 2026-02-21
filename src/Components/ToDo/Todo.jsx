// material ui
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneIcon from '@mui/icons-material/Done';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

// contexts
import { useContext } from 'react';
import { GoalContext } from '../../Contexts/GoalContext';
// hooks
import { useState } from 'react';

export default function Todo({todo}) {
    // context
    const {updatedTodos,setUpdatedTodos} = useContext(GoalContext)

    // check complete
   function handlecompleteClick() {
    const updatedTodo = updatedTodos.map((t)=> {
        if(t.id == todo.id) {
            t.isCompleted = !t.isCompleted
        }
        return t
    })
    setUpdatedTodos(updatedTodo)
    localStorage.setItem("updatedTodos",JSON.stringify(updatedTodo))
   }

//    Delete Functions
    const [opendeletedialog, setopendeletedialog] = useState(false);
    const handleDeleteClose = () => {
    setopendeletedialog(false);
  };
  function handleDeleteClick() {
    setopendeletedialog(true)
  }
  function handleConfirmDelete() {
    const updatedTodo = updatedTodos.filter((t)=> {
            return t.id != todo.id
        
    })
    setUpdatedTodos(updatedTodo)
    localStorage.setItem("updatedTodos",JSON.stringify(updatedTodo))
  }

// edit functions
const [editedtodo,seteditedtodo] = useState()
const [openEditDialog, setOpenEdit] = useState(false);
  function handleEditClick() {
    setOpenEdit(true)
    seteditedtodo(todo.title)
    
  }

  const handleClose = () => {
    setOpenEdit(false);
  };
  function handleConfirmEdit() {
    const updatedTodo = updatedTodos.map((t)=>{
        if(t.id == todo.id) {
            return {...t,title: editedtodo}
        }else{
            return t
        }
    })
   
    setUpdatedTodos(updatedTodo)
    setOpenEdit(false)
    localStorage.setItem("updatedTodos",JSON.stringify(updatedTodo))
  }
 
    return (
        <>
        {/* Edit Dialog */}
      <Dialog open={openEditDialog} onClose={handleClose} dir='rtl' >
        <DialogTitle >تعديل الهدف</DialogTitle>
        <DialogContent>
          
          <form  id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              label="اضف التعديل"
              type="text"
              fullWidth
              variant="standard"
              value={editedtodo}
              onChange={(e)=>{
                seteditedtodo(e.target.value)
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color='#1f2937'>الغاء</Button>
          <Button onClick={handleConfirmEdit} color='#1f2937'>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
        

        {/* DeleteDialog */}
      <Dialog
        open={opendeletedialog}
        onClose={handleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        dir='rtl'
        color='#1f2937'
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متأكد انك تريد حذف الهدف
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose} color='#1f2937'>الغاء</Button>
          <Button autoFocus onClick={handleConfirmDelete} color='#1f2937'>
            حذف
          </Button>
        </DialogActions>
      </Dialog>

    <Box component="section" sx={{  backgroundColor:'#1f2937',color:'#fbeec3'}} style={{margin:'0 10px 20px',padding:' 10px',boxShadow:' 0 0 5px 1px rgba(220, 166, 18, 0.45)',borderRadius:'5px'}}>
     <div style={{
        direction:'rtl',
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center'
     }}>
      <Typography gutterBottom sx={{ color:'#fbeec3' ,fontSize:'30px', wordWrap: 'break-word',    
    whiteSpace: 'normal', maxWidth:'60%',textDecoration:todo.isCompleted?"line-through":""}}>
       {todo.title}
        </Typography>
        <Typography gutterBottom >
           <IconButton style={{color:todo.isCompleted? '#fff' : '#8bc34a',backgroundColor:todo.isCompleted?'#8bc341' : '#fff',margin:'5px',border:'2px solid #8bc34a'}} onClick={handlecompleteClick}>
            <DoneIcon />
            </IconButton>
            <IconButton style={{color:' #1769aa',backgroundColor:'#fff',margin:'5px',border:'2px solid #1769aa'}} onClick={handleEditClick}>
            <ModeEditIcon />
            </IconButton>
            <IconButton style={{color:' #b23c17',backgroundColor:'#fff',margin:'5px',border:'2px solid #b23c17'}} onClick={handleDeleteClick}>
            <DeleteIcon />
           </IconButton>
        </Typography>
     </div>
    </Box>
        </>
    )
}