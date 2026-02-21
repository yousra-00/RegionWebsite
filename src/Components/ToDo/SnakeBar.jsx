import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function MySnackBar({open,message}) {
    return (
        <>
      <Snackbar open={open} >
        <Alert
          severity="success"
          variant="filled"
          sx={{ width: '100%',direction:'rtl',textAlign:'center' }}
        >
         {message}
        </Alert>
      </Snackbar>
        </>
    )
}