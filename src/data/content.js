/* All copy and images for the home page live here.
   Names, numbers, reviews and contact details are placeholders: replace them
   with real ones before launch. */

import architecture from '../assets/images/service-architecture.jpg'
import management from '../assets/images/service-management.jpg'
import homes from '../assets/images/service-homes.jpg'
import kitchens from '../assets/images/service-kitchens.jpg'
import outdoor from '../assets/images/service-outdoor.jpg'
import renovations from '../assets/images/service-renovations.jpg'
import project1 from '../assets/images/project-1.jpg'
import project2 from '../assets/images/project-2.jpg'
import project3 from '../assets/images/project-3.jpg'
import member1 from '../assets/images/member-1.jpg'
import member2 from '../assets/images/member-2.jpg'
import member3 from '../assets/images/member-3.jpg'
import client1 from '../assets/images/client-1.jpg'
import client2 from '../assets/images/client-2.jpg'
import client3 from '../assets/images/client-3.jpg'
import client4 from '../assets/images/client-4.jpg'
import client5 from '../assets/images/client-5.jpg'
import client6 from '../assets/images/client-6.jpg'
import client7 from '../assets/images/client-7.jpg'
import client8 from '../assets/images/client-8.jpg'
import client9 from '../assets/images/client-9.jpg'
import client10 from '../assets/images/client-10.jpg'
import blog1 from '../assets/images/blog-1.jpg'
import blog2 from '../assets/images/blog-2.jpg'
import blog3 from '../assets/images/blog-3.jpg'
import blog4 from '../assets/images/blog-4.jpg'
import author1 from '../assets/images/author-1.jpg'
import author2 from '../assets/images/author-2.jpg'
import author3 from '../assets/images/author-3.jpg'
import author4 from '../assets/images/author-4.jpg'

export const BRAND = 'Lebanon'

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blogs', href: '#blog' },
]

export const ABOUT_STATS = [
  { value: 25, label: 'Years Building Across Lebanon' },
  { value: 450, label: 'Homes Designed & Built' },
]

export const PROMISES = [
  { title: 'Fixed Pricing', text: 'One written price, agreed before we break ground.' },
  { title: 'Craftsmanship', text: 'Local stone and master trades, built for decades.' },
  { title: 'One Team', text: 'The same people run your build from start to end.' },
  { title: 'On Time', text: 'A clear programme with an update every single week.' },
]

export const SERVICES = [
  { title: 'Architectural Design', text: 'Homes drawn for Lebanese light and land.', image: architecture },
  { title: 'Construction Management', text: 'Every trade on site, run by one team.', image: management },
  { title: 'Custom Home Building', text: 'From an empty plot to your front door.', image: homes },
  { title: 'Kitchens & Bathrooms', text: 'Hard-working rooms, finely finished.', image: kitchens },
  { title: 'Outdoor Living', text: 'Terraces, pools and mountain views.', image: outdoor },
  { title: 'Renovations & Additions', text: 'New life for the house you already love.', image: renovations },
]

export const STATS = [
  { value: 1500, prefix: '₹', suffix: ' Cr+', label: 'Value Built for Clients' },
  { value: 450, suffix: '+', label: 'Homes Completed' },
  { value: 98, suffix: '%', label: 'On-Time Delivery' },
  { value: 25, suffix: '+', label: 'Years of Building' },
]

export const PROJECTS = [
  { title: 'Faqra Residence', type: 'New Build', image: project1 },
  { title: 'Batroun Bay Home', type: 'Custom Home', image: project2 },
  { title: 'Bekaa House', type: 'Custom Home', image: project3 },
]

export const STEPS = [
  { title: 'Consult', text: 'We walk your site, hear how you live and agree on a realistic budget.' },
  { title: 'Design', text: 'Our studio draws a home that can be built, at a price that is fixed.' },
  { title: 'Build', text: 'One team takes it from foundations to handover, on time and on budget.' },
]

export const APPROACH = [
  { title: 'Discover', text: 'We listen to your ideas, understand your requirements, and define the project’s goals.' },
  { title: 'Plan', text: 'Our team develops a clear strategy covering design, resources, timelines, and budget expectations.' },
  { title: 'Build', text: 'We bring the plan to life through skilled execution, quality materials, and consistent project coordination.' },
  { title: 'Deliver', text: 'We complete the final checks, review every detail, and prepare your project for handover.' },
]

export const TEAM_POINTS = [
  { title: 'Experience', text: 'Decades of building on the coast, in the city and in the mountains.' },
  { title: 'Design', text: 'Good design leads every decision, from first idea to last detail.' },
  { title: 'Quality', text: 'Careful work, checked at each stage before the next one begins.' },
  { title: 'Client Care', text: 'Straight answers and one point of contact throughout your build.' },
]

export const TEAM = [
  { name: 'Karim Haddad', role: 'Founder & Principal Builder', field: 'Architectural Design', image: member1 },
  { name: 'Daniel Khoury', role: 'Lead Architect', field: 'Renovations & Additions', image: member2 },
  { name: 'Nabil Saab', role: 'Design Director', field: 'Kitchens & Bathrooms', image: member3 },
]

export const TESTIMONIALS = [
  { quote: 'Our family home was finished the week they promised, for the price they promised. We still notice new details every day.', name: 'Michel & Sara Khalil', place: 'Homeowners · Faqra', image: client1 },
  { quote: 'We live abroad, so the weekly updates meant everything. We always knew what was happening on site.', name: 'Rami & Nour Aoun', place: 'Homeowners · Ehden', image: client2 },
  { quote: 'They restored my grandfather’s house without losing its character. The new rooms feel like they were always there.', name: 'Walid Mansour', place: 'Renovation Client · Achrafieh', image: client3 },
  { quote: 'A difficult plot right on the water became the calmest place I know. Every room has the sea in it.', name: 'Elena Rizk', place: 'Homeowner · Batroun', image: client4 },
  { quote: 'I was given one number and it never changed. That made the whole project easy to live with.', name: 'James Nassar', place: 'Homeowner · Broummana', image: client5 },
  { quote: 'One team answered for everything, from the drawings to the door handles. We never had to chase anyone.', name: 'The Tannous Family', place: 'Homeowners · Jounieh', image: client6 },
  { quote: 'The kitchen joinery is beautiful. Two years of family lunches later, it still looks new.', name: 'Rana Chahine', place: 'Kitchen Remodel · Beirut', image: client7 },
  { quote: 'They listened to our budget, kept to our dates and finished better than we had hoped.', name: 'Tony & Grace Maalouf', place: 'Homeowners · Zahle', image: client8 },
  { quote: 'The courtyard changed how we use the house. We now spend most of the year outside.', name: 'Sofia Gemayel', place: 'Homeowner · Bikfaya', image: client9 },
  { quote: 'You can tell these people care about building. I would trust them with my own parents’ home.', name: 'Marc Raad', place: 'Homeowner · Byblos', image: client10 },
]

export const POSTS = [
  {
    category: 'Renovation Guides',
    title: 'What a Custom Home Costs in Lebanon in 2026',
    text: 'Where the money goes when you build from scratch, and how a fixed price keeps the budget under control.',
    author: 'Daniel Khoury',
    avatar: author1,
    image: blog1,
  },
  {
    category: 'Design & Architecture',
    title: 'One Team or Many? Choosing How to Build',
    text: 'What changes when designers and builders work together.',
    author: 'Liam Farah',
    avatar: author2,
    image: blog2,
  },
  {
    category: 'The Build Process',
    title: 'Ten Things to Ask Before You Hire a Builder',
    text: 'A short list that quickly shows who knows the job.',
    author: 'Khalil Bassil',
    avatar: author3,
    image: blog3,
  },
  {
    category: 'Sustainable Building',
    title: 'Reading a Building Contract With Confidence',
    text: 'The clauses worth checking twice before you sign.',
    author: 'Adam Fares',
    avatar: author4,
    image: blog4,
  },
].map((post) => ({ ...post, date: 'May 3, 2026' }))

export const CONTACT = {
  address: 'Gouraud Street, Gemmayzeh,\nBeirut, Lebanon',
  email: 'hello@lebanon.example',
  phone: '+961 1 000 000',
}
