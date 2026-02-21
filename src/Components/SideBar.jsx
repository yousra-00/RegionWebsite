// MatrialUI
import * as React from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import BookIcon from '@mui/icons-material/Book';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SpaIcon from '@mui/icons-material/Spa';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import ListAltIcon from '@mui/icons-material/ListAlt';
// images
import logo from '../assets/logo.png';
// reactrouter
import { Link } from 'react-router-dom';

export default function SideBar() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (status) => () => {
    setOpen(status);
  };

  const sections = [
  { text: 'مواقيت الصلاة', icon: <AccessTimeIcon />, path: '/prayerTimes' },
  { text: ' اتجاه القبلة', icon: <LocationOnIcon />, path: '/Qibla' },
  { text: 'الأذكار والأدعية', icon: <SpaIcon />, path: '/azkar' },
  { text: 'المسبحة', icon: <FavoriteIcon />, path: '/tasbeeh' },
  { text: 'القرآن الكريم', icon: <BookIcon />, path: '/quran' },
  { text: 'الأحاديث', icon: <MenuBookIcon />, path: '/hadith' },
  { text: 'التقويم الهجري', icon: <CalendarTodayIcon />, path: '/hijri' },
  { text: 'اسماء الله الحسني', icon: <FavoriteIcon />, path: '/asmaaallah' },
  { text: ' قصص الانبياء', icon: <VolunteerActivismIcon />, path: '/anbeyaastories' },
  { text: 'هدف اليوم', icon: <ListAltIcon />, path: '/today_goal' },
];


  const list = () => (
    <Box
    style={{width:'300px',
        backgroundColor: '#1f2937',
        height:'100vh',
    }}
     >
      <Box sx={{ p: 0, mb: 0,  borderRadius: 1 }} style={{
        padding:' 10px'
      }}>
        <Link to='/home'>
        <img src={logo} style={{
            width:'70px',
            
        }}/>
        </Link>
      </Box>

     <List>
  {sections.map((section) => (
    <ListItem
      key={section.text}
      disablePadding
      sx={{ mb: 1  }} 
      // style={{padding:'5px'}}
    >
      <ListItemButton
        style={{
            textAlign:'center',
        }}
     component={Link}
        to={section.path} >
        <ListItemText
          primary={section.text}
          sx={{ color: '#fbeec3'}}
         
        />
        <ListItemIcon sx={{ color: '#fbeec3', minWidth: 'auto'}}>
          {section.icon}
        </ListItemIcon>
      </ListItemButton>
    </ListItem>
  ))}
</List>

    </Box>
  );

  return (
    <div>
      <IconButton
        onClick={toggleDrawer(true)}
        sx={{
          position: 'fixed',
          top: 16,
          right: 16,
          color: '#333',
          zIndex: 2000,
        }}
      >
        <MenuIcon fontSize="large" />
      </IconButton>

      <SwipeableDrawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
      >
        {list()}
      </SwipeableDrawer>
    </div>
  );
}
