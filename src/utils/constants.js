export const PERSONAL_INFO = {
  "name": "Sujal Rana",
  "title": "Frontend & Full Stack Developer",
  "tagline": "I build responsive web experiences, from the interface to the API, with an eye for performance.",
  "location": "Gujarat, India",
  "email": "ranasujal04@gmail.com",
  "bio": [
    "I’m a Computer Science and Engineering graduate and frontend developer at Baroda Web. I turn UI designs into responsive React interfaces, improve frontend performance and connect applications to backend data. My full-stack work includes real-time messaging, e-commerce and hotel discovery with room inquiries."
  ]
}
PERSONAL_INFO.resume = import.meta.env.BASE_URL + 'resume.pdf'

export const SOCIAL_LINKS = { github: 'https://github.com/sujalranatech' }
export const ABOUT_STATS = [{label:'Degree',value:'B.Tech'}, {label:'Graduated',value:'2025'}, {label:'Certifications',value:'6'}]
export const NAV_LINKS = ['projects','about','experience','skills','services','contact'].map(id => ({id,label:id[0].toUpperCase()+id.slice(1)}))
