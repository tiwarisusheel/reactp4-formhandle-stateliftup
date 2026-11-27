import { useState } from 'react';
import Login from './components/login'
import Register from './components/Register'
import UserProfile from './components/UserProfile';

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);

  console.log("app:",users)

  return (
    <>
    { toggle ? ( 
      users.map((user)=> <UserProfile user={user}/>)
    ) 
    /* { toggle ? (<Login setToggle={setToggle}/>)  */
    : (
    <Register setUsers={setUsers} setToggle={setToggle}/>
    ) }
    </>
  )
}

export default App