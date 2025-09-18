import { useEffect, useState } from "react";

function DateTime(){
    const [date,setdate] = useState(new Date())
    useEffect(()=>{
        const timer = setInterval(()=>{
            setdate(new Date())
        },1000);
        return () =>{
            clearInterval(timer)

        };
    },[]);


    return(
        
        <>  
        {date.toLocaleTimeString() } , 
    {date.toLocaleDateString()}
        </>
    )
}
export default DateTime;