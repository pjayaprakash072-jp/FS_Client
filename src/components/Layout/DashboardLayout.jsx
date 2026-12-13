import { useState ,useEffect} from "react"
import Navbar from "../Navbar/Navbar"
import Sidebar from "../Sidebar/Sidebar"

const DashboardLayout = ({children}) => {
    const[open,setOpen]=useState(false);// open is just a state like it is used to set state(open/close) for sidebar.
  const [dark,setDark] = useState(
    ()=>{
      return localStorage.getItem("theme") === "dark";
    }
  );
  useEffect(
    ()=>{
      document.documentElement.classList.toggle("dark",dark);
      localStorage.setItem("theme" , dark? "dark":"light")
    },[dark]
  )
  return (
    <div className="app-layout">
        <Navbar openSidebar={() => setOpen(true)} dark={dark} setDark={setDark}/>
        <Sidebar open={open} CloseSidebar={()=>setOpen(false)} dark={dark} setDark={setDark} />
          <main className="app-main">
            {children}
          </main>
    </div>
  )
}

export default DashboardLayout