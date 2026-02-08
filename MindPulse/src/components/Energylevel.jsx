import { useState } from 'react'

export default function Energylevel() {
    const [energy, setEnergy] = useState(0);
        const [submited, setSubmited] = useState(false);
        const handleEnergy = (e) => {
            setEnergy(e.target.value);
            setSubmited(true);
        }
    return (
        <div>
            <h1>Energylevel</h1>
            <select
                value={energy}
                onChange={handleEnergy}
            >
                <option value="">Select energy level</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            {submited ? <p>You have energy level {energy}</p> : <p>you are {energy} energy level ?? select a level</p>}
        </div>
    )
}