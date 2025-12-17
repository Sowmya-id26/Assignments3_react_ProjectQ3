// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import Counter from './Counter'; './Counter'
// import MainPage from './MainPage'
import MessageCard from './MessageCard'



function App(){
  return(
    <>
    <MessageCard
    title="Hello User"
    message="The app is user friendly"
    />
    <MessageCard
    title="Second Page of app"
    message="Click on Sign up if you don't have account "
    />
    <MessageCard
    title="Third Page of app"
    message="This is a Dashboard of app"
    />
   
    </>
    
  );
}
  
export default App;
