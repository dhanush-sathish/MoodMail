import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from './ui/textarea'


type MoodOutputProps = {
  subject: string;
  body: string;
  onReset: () => void;
}

const MoodOutput = ({ subject, body, onReset }: MoodOutputProps) => {
  return (
    <div className='space-y-4'>
      <div>
        <label className=' block font-medium'>Subject:</label>
        <Input value={subject} readOnly  />
         
      </div>
      <div>
        <label className=' block font-medium'>Body:</label>
        <Textarea value={body} readOnly  />
      </div>

    <Button variant='destructive' className=' w-full' onClick={onReset}>Reset Moodmail</Button>
    </div>
  )
}

export default MoodOutput