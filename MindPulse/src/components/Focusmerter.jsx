import {useState} from 'react'  

export default function Focusmerter() {
    const [focus, setFocus] = useState(0);
    const [submited,setSubmited] = useState(false);
    return (
        <div>
            <h1>Focusmerter</h1>
            <input type='number' placeholder='Enter Focus Time' onChange={(e)=>setFocus(e.target.value)} />
            <button onClick={()=>setSubmited(true)}>Submit</button>
            {submited ? <p>You have focused for {focus} minutes</p> : <p>you are focusing {focus} minutes ?? give a number</p>}
        </div>
    )
}