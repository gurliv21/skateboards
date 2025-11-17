import React, { useState } from 'react'
import img1 from '/guy-1.png'
import img2 from '/guy-2.png'
import img3 from '/guy-3.png'
import img4 from '/guy-4.png'
import Bounded from '../../components/Bounded'
import Heading from '../../components/Heading'
import Button from '../../components/Button'
import bg from '/paint-background.png'
import clsx from 'clsx'
import { useEffect,useRef } from 'react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";
import ParallaxImage from './ParallaxImage'

gsap.registerPlugin(ScrollTrigger,ScrollSmoother);

const cards=[
    {id:1,title:"CRAFTED FOR THE KICKFLIP" ,bg:"bg-blue-600",line:"Built for big tricks and hard landings, our boards are designed to handle every flip, grind, and bail. Perfect balance, every time.",image:img1},
    {id:2,title:"NOT JUST A DECK, IT’S YOUR CANVAS" ,bg:"bg-orange-500",line:"Each board is a canvas for expression, crafted for those who treat the backstreets as their own art gallery.",image:img2},
    {id:3,title:"BUILT FOR HARD LANDINGS" ,bg:"bg-indigo-900",line:"Skateboarding isn’t always smooth. Our boards are built tough to survive the scuffs, scratches, and slams that come with real skating.",image:img3},
    {id:4,title:"FUELING THE NEXT GENERATION" ,bg:"bg-brand-lime",line:"We’re committed to supporting young skaters and DIY projects, giving back to the communities that keep skateboarding alive and evolving.",image:img4}
]

const topMap = ["top-0", "top-[50px]", "top-[100px]", "top-[150px]"];


function ImageSection() {
    const containerRef = useRef(null)
    const cardRef = useRef([])
    const [Fixed, setFixed] = useState(true)

    useGSAP(function(){
        const cards = cardRef.current;
        console.log("c",cards)
        // gsap.to(containerRef.current,{
        //     scrollTrigger: {
        //     trigger: containerRef.current,
        //     start: "top top",
        //     end: `+=600`,
        //     scrub: true,
        //   }
        // })
cards.forEach((card, i) => {
  ScrollTrigger.create({
    trigger: card,
    // start: `top top+=${i * 50}`, 
    // endTrigger: cards[3],
    // end: "bottom bottom" ,
    // pin: true,
    // pinSpacing: false,
    // scrub: true,
    // markers: false,
    onEnter:(()=>setFixed(true),console.log(Fixed))
  });
});
    })



  return (
   <div className=' 'ref={containerRef}>
             {cards.map((c,index)=>(
                <div className={`  bg-texture ${c.bg} px-6 lg:px-0  sticky ${topMap[index]}`} key={c.id} ref={(el)=>cardRef.current[index]=el}>
                     <div className='mx-auto w-full max-w-6xl sm:grid sm:grid-cols-2 gap-14' >
        <div className={clsx(index%2===0? "order-1":"order-2" ) }>
            <Heading className={`text-white font-extrabold mt-10 ${c.bg==='bg-blue-600'?'text-black':''}`}>{c.title}</Heading>
            <p className={`text-white   text-xl mt-6 mr-8 ${c.bg==='bg-brand-lime'?'text-black/80':''}` }>{c.line}</p>
            <Button className='mt-10'><span>Shop Boards</span></Button>
        </div>
        <div className={`${index % 2 === 0 ? "order-2" : "order-1"}`}>
            <div className='relative py-6'>
              <ParallaxImage foregroundImage={c.image} backgroundImage={bg}/>
                {/* <img src={bg}  className='h-[600px] w-auto'/>
                <img src={c.image} className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  h-[550px] w-auto '/> */}

            </div>

            
        </div>

    </div>

                </div>
                
        
    ))}
    

   </div>

  )
}

export default ImageSection
