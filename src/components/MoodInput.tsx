import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type props = {
  mood: string;
  setMood: (mood: string) => void;
  onGenerate: () => void;
  disabled: boolean;
}

const MoodInput = ({mood, setMood, onGenerate, disabled}: props) => {
  return (
    <div  className='space-y-4'>
      <Input 
      placeholder='How are you feeling today?  {happy,sad,angry.....}' 
      value={mood}
      onChange={(e) => {
        // Handle input change
        setMood(e.target.value)
      }}
      disabled={false}
      />


      <Button className='w-full' onClick={onGenerate} disabled={disabled}>
        Generate Mood mail
      </Button>
      
    </div>
  )
}

export default MoodInput