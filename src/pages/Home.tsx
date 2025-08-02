import MoodInput from "@/components/MoodInput"
import MoodOutput from "@/components/MoodOutput"

import { useState } from 'react'

const Home = () => {

    const [mood, setMood] = useState("");
    const [subject, setSubject] = useState("");
    const [footer, setFooter] = useState("");
    const [generated, setGenerated] = useState(false);

    const handleGenerate = () => {
        const moodLower = mood.toLowerCase();

        if (moodLower.includes("happy")) {
            setSubject("Your Happy Mood Subject");
            setFooter("Your Happy Mood Email Body");
        } else if (moodLower.includes("sad")) {
            setSubject("Your Sad Mood Subject");
            setFooter("Your Sad Mood Email Body");
        } else if (moodLower.includes("angry")) {
            setSubject("Your Angry Mood Subject");
            setFooter("Your Angry Mood Email Body");
        } else {
            setSubject("Your Neutral Mood Subject");
            setFooter("Your Neutral Mood Email Body");
        }

        setGenerated(true);
    }   


    const handleReset = () => {
        setMood("");
        setSubject("");
        setFooter("");
        setGenerated(false);
    }

  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800 '>Moodmail Generator</h2>
        
        {!generated ? (
            <MoodInput mood={mood} setMood={setMood}
         onGenerate={handleGenerate} disabled={generated} />
        ) : (
            <MoodOutput subject={subject} body={footer}
            onReset={handleReset} />
        )}

        
    </div>
  )
}

export default Home