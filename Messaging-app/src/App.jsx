import Login from './Components/Login';
import Message from './Components/Message';
import Register from './Components/Register';

import {   Route, Routes } from 'react-router-dom';


function App() {
  return (

 <>
        <Routes>
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/messages" element={<Message user={{ _id: 'yourUserId' }} />} />
        </Routes>
        </>

  );
}

export default App;
