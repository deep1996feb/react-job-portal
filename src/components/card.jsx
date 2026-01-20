import { Bookmark } from 'lucide-react'
const Card = (Props) => {
  return (
    <div>
        <div className='card'>
        <div>
          <div className='top'>
          <img src={Props.brandLogo} alt=''></img>
          <button>Save <Bookmark size={14} /></button>
        </div>
        <div className='center'>
          <h3>{Props.company} <span>{Props.date_posted}</span></h3>
          <h2>{Props.post}</h2>
          <div className='tag'>
            <h4>{Props.tag1}</h4>
            <h4>{Props.tag2}</h4>
          </div>
        </div>
      </div>
        <div className='bottom'>
            <div>
              <h2>{Props.pay}</h2>
              <h3>{Props.location}</h3>
            </div>
            <button>Apply Now</button>
        </div>
      </div>  
    </div>
  )
}

export default Card