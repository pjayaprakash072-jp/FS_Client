import { useEffect, useState } from "react"


const useSmartNavbar = (threshold = 10) => {

  // Initially, navigation links are visible.
  const [showNavLinks,setShowNavLinks] = useState(true);

  useEffect(
    ()=>{
      
      // Store the previous scroll position
      let lastScroll = window.scrollY;

      const handleScroll = ()=>{


        // get current scroll position

        const currentScroll = window.scrollY;

        // Always show links near the top

        if(currentScroll <= 50 ){
          setShowNavLinks(true);
          lastScroll = currentScroll;
          return;
        }

        // Calculate scroll difference
        const difference = currentScroll - lastScroll;

        // ignore tiny scroll movements

        if(Math.abs(difference) < threshold){
          return;
        } 

        // scrolling down = hide links
        // scrollin up show links

        setShowNavLinks(difference< 0);

        // update previous position

        lastScroll = currentScroll;
      };

      window.addEventListener("scroll", handleScroll,{
        passive:true,
      });

      // Remove listner when component unmounts

      return ()=>{
        window.removeEventListener("scroll",handleScroll)
      }


    },[threshold]
  )

  return showNavLinks;
}

export default useSmartNavbar;