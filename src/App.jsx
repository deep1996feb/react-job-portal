
import Card from './components/card'
const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS Software Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Chennai, India",
  },
  {
    brandLogo: "https://www.designmantic.com/blog/wp-content/uploads/2016/07/Netflix-New-Logo.jpg",
    companyName: "Netflix",
    datePosted: "1 week ago",
    post: "Platform Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Remote",
  },
  {
    brandLogo: "https://pbs.twimg.com/media/Excd448VcAAwiSB.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/020/336/044/non_2x/tesla-logo-tesla-icon-transparent-png-free-vector.jpg",
    companyName: "Tesla",
    datePosted: "2 weeks ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Pune, India",
  },
  {
    brandLogo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/02-nvidia-logo-color-grn-500x200-4c25-p@2x.png",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Software Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://substackcdn.com/image/fetch/$s_!aFzv!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa27a43b7-f1ec-4586-9898-5f43c9b7cdbf_1000x1000.jpeg",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Cloud Engineer",
    tag1: "Part-time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://images.icon-icons.com/2699/PNG/512/oracle_logo_icon_168918.png",
    companyName: "Oracle",
    datePosted: "10 weeks ago",
    post: "Database Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$78/hr",
    location: "Gurugram, India",
  },
];
console.log(jobOpenings)
  return (
    <div className='parent'>
      {jobOpenings.map((elem, index) => (
      <Card key={index} data={elem} 
      company={elem.companyName} 
      post={elem.post} 
      date_posted={elem.datePosted} 
      tag1={elem.tag1} 
      tag2={elem.tag2}
      pay={elem.pay}
      location={elem.location}
      brandLogo={elem.brandLogo}
      />
    ))}
      
    </div>
  )
}

export default App