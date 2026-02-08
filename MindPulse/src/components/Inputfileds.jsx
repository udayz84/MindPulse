import {useState} from 'react'

export default function Inputfields(){

const [hours, setHours] = useState(0);
const [submited,setSubmited] = useState(false);

    return (
        <div>
            <h4>Enter daily working Hours:</h4>
            <input type='number' placeholder="Ener Hours" onChange={(e)=>setHours(e.target.value)} />
            <button onClick={()=>setSubmited(true)}>Submit</button>
            {submited ? <p>You have worked for {hours} hours</p> :<p>you are working {hours} hours ?? give a number</p>}
            <br />
        </div>
    )
}