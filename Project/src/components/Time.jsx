import {useState,useEffect, useRef} from 'react'

function Time() {

    const [seconds , setSeconds] = useState(0)
    const [isActive , setIsActive] = useState(false)
    const interval = useRef(null)


    useEffect(()=>{
        if(isActive){
            interval.current = setInterval(()=>{
                setSeconds((prev)=>prev+1)
            },1000)
        }
        else if(!isActive  && interval.current!=null){
            clearInterval(interval.current)
            interval.current=null;
        }

        return ()=>clearInterval(interval.current)
    },[isActive])
        


        const toggeletimer = ()=>{
            setIsActive(prev=>!prev)
        }

        const resettimer =()=>{
            setSeconds(0)
            setIsActive(false)
        }


  return (
    <div style={{textAlign:'center',margin:'auto',width:'50%',height:'50%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',fontSize:'30px'}}>
      
      <h1>Timer:{seconds}</h1>
      <button  onClick={toggeletimer}>

         {isActive?'Stop':'Start'}
      </button>

      <button onClick={resettimer} style={{marginLeft:"10px"}} >Reset</button>
     
    </div>
  )
}

export default Time
