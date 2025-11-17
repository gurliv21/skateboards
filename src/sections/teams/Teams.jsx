import React from 'react'
import Bounded from '../../components/Bounded'
import Heading from '../../components/Heading'
import Button from '../../components/Button'
import { SkaterScribble } from './SkaterScribble'

function Teams() {
    const teams = [
        { name: "Sophie ", last: "Castillo", image: "/sophie-back.png", img: "/sophie-front.png" },
        { name: "Dylan ", last: "foster", image: "/dylan-back.png", img: "/dylan-front.png" },
        { name: "carter ", last: "bell", image: "/carter-back.png", img: "/carter-front.png" },
        { name: "jordan ", last: "lee", image: "/jordan-back.png", img: "/jordan-front.png" }
    ]
    const color=[
        "text-brand-blue",
    "text-brand-lime",
    "text-brand-orange",
    "text-brand-pink",
    "text-brand-purple",
    ]
  return (
    <Bounded className=' bg-texture bg-brand-navy'>
        <Heading className='text-white text-center'>THE TEAM</Heading>
        <div className='grid grid-cols-1   gap-10 md:grid-cols-4 mt-16'>
            {teams.map((team,index)=>(
                <div  key={index} className=' flex flex-col justify-center items-center '>

                                       
                    <div className='relative group  h-[360px] w-[266px] skater overflow-hidden bg-pink-400' >


                        <img src={team.image} className=' absolute inset-0  h-[360px]  transform transition-all duration-1000 ease-in-out group-hover:scale-0-90 group-hover:brightness-75 group-hover:saturate-[.8] '/>

                            <SkaterScribble className={`absolute indent-0 ${color[index]}`}/>

                        <img src={team.img} className=' absolute inset-0  h-[360px] transform transition-transform duration-1000 ease-in-out group-hover:scale-110'/>
                        <h3 className='text-white font-bowlby font-bold text-4xl justify-self-start p-2   place-self-end absolute bottom-0'>
                            <span>{team.name}</span><br/>
                            <span>{team.last}</span>
                        </h3>

                    </div>
                    <div className='flex mx-auto'> 
                                                  <Button className='mt-8  inline-flex'><span>Build their Board</span></Button>
                    </div>

                        



                </div>
            ))}
        </div>
        
      
    </Bounded>
  )
}

export default Teams
