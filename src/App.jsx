import React from 'react'
import Users from './components/Users'
import qizi from '../src/assets/qizi.png'
import rasm2 from '../src/assets/rasm2.png'
import Users2 from './components/Users2';
import rasm3 from '../src/assets/rasm3.png'
import rasm4 from '../src/assets/rasm4.png'
import rasm5 from '../src/assets/rasm5.png'
import rasm6 from '../src/assets/rasm6.png'
import rasm7 from '../src/assets/rasm7.png'
import rasm8 from '../src/assets/rasm8.png'
import tog1 from '../src/assets/tog1.png'
import tog2 from '../src/assets/tog2.png'
import tog3 from '../src/assets/tog3.png'
import Cards from './components/Cards';


const App = () => {
  const teamMembers = [
  {
    name: "Emily Johnson",
    role: "Product Manager Product Development",
    img: qizi,
  },
  {
    name: "Arjun Patel",
    role: "Software Engineer Technology",
    img: rasm2,
  },
  {
    name: "Carlos Hernández",
    role: "UI Designer Design",
    img: rasm3,
  },
  {
    name: "Amina Idris",
    role: "Marketing Specialist Marketing",
    img: rasm4,
  },
  {
    name: "Takumi Sato",
    role: "HR Specialist Human Resources",
    img: rasm5,
  },
  {
    name: "Chen Wei",
    role: "Data Analyst Data Science",
    img: rasm6,
  },
  {
    name: "Emma Dubois",
    role: "Sales Manager Sales",
    img: rasm7,
  },
  {
    name: "Igor Sokolov",
    role: "Quality Assurance Quality Control",
    img: rasm8,
  }
];
const arr2 = [
  {
    img: tog1,
    name:"Unraveling the Mysteries of the Ocean",
    description: 'From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. '
  },
    {
    img: tog2,
    name:"Discovering the World of Mountains",
    description: 'In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. '
  },
      {
    img: tog2,
    name:"Discovering the World of Mountains",
    description: 'In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. '
  },
      {
    img: tog2,
    name:"Discovering the World of Mountains",
    description: 'In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. '
  },
      {
    img: tog3,
    name:"Exploring the Secrets of the Forest",
    description: 'Step into the mesmerizing realm of the forest, a sanctuary of life teeming with a symphony of sounds, scents, and vibrant green hues. '
  },
]
const val = teamMembers.slice(0, 4)
const valtwo = teamMembers.slice(4, 8)
  return (
    <>
                  <h1 className='text-center text-[50px] mb-[100px]'>User Card</h1>
<div className='flex items-center flex-wrap justify-center gap-[50px]'>
  
    {val.map((e , index) => (
      <Users key={index} ismi={e.name} role={e.role} rasm={e.img} />
    ))}

     {valtwo.map((y, i) => (
        <Users2 key={i} ismi={y.name} role={y.role} rasm={y.img} />
      ))}
      

</div>
                   <h1 className='pt-20 text-center text-[50px] mb-[100px]'>Info Card</h1>
               <div className='flex items-center justify-center flex-wrap'>
                 {arr2.map((item , index) => (
                   <Cards key={index} rasm={item.img} title={item.name} description={item.description} />
                 ))}
               </div>
    </>
  )
}

export default App