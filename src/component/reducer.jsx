import { useDispatch, useSelector } from "react-redux"
import { fetchs,selectanswer,incmark,nextque,timer} from "./Slice"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useSnackbar } from "notistack";
import '../App.css'

function Reducer(){
    const navigate=useNavigate()
    const { enqueueSnackbar } = useSnackbar()
        const {data,loading,error,select,mark,questionno,time}=useSelector((state)=>state.hi)
      let dispatch=useDispatch()
      
    useEffect(()=>{
       dispatch(  fetchs())
    },[])

    useEffect(()=>{
        if(questionno==6){
            navigate("/score")
        }
    },[data,questionno])


    useEffect(()=>{
       const times= setInterval(()=>{
            dispatch(timer())

        },1000)
        return()=>clearInterval(times)
    },[timer,dispatch])

    useEffect(()=>{
        if(time<0){
            dispatch(nextque())
        }
    },[time,dispatch])


    function submit(){
        if(questionno>data.length){
            navigate("/score" )
        }else{
        enqueueSnackbar("please answer all the question!", { variant: "warning" })

        }
    }

    function handle(item){
        if(qusno.answer==item){
 enqueueSnackbar("✅ Correct!", { variant: "success" });
            dispatch(incmark())
             dispatch(nextque())
           
            
           
        }else{
             enqueueSnackbar("❌ Wrong!", { variant: "error" });
        }
        
    }

    const qusno=data.length>0?data.find((item)=>item.id==questionno):null
   
  
    if(loading)return <p>....loading</p>

  
    return(
        <>
        <div className="quizCon">
        <div className="top">
            <span className="title">JavaScript Basics Quiz</span>
             <h1 className="timer" >Time Remaining : {time} Sec</h1>
            <h1 >Total Score :{mark}</h1>
            </div>
        <div className="questionsmain">
            <div className="quizcard">
              <h1>{qusno?.question}</h1>
             

               {qusno?.options?.map((item)=>{
                   return(
                       <>
                    <li className={(item===select)? 'selected' : 'list'} onClick={()=> dispatch(selectanswer(item))}>
                        <label>
                            <input type="radio" onChange={()=>dispatch(selectanswer(item))} checked={item==select}/>
                            {item}
                        </label>
                    </li>
                    </>
                )
                
            })}
            <div className="buttons">
        <button className="button" onClick={()=>handle(select)}>next </button>
        <button className="button" onClick={()=>submit()}>submit</button>
            </div>
            </div>
        </div>
      
       
            </div>
        </>
    )
}

export default Reducer