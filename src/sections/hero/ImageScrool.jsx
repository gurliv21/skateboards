import React, { useLayoutEffect,useRef } from 'react'
import clsx from 'clsx'
import { useGSAP } from '@gsap/react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger);

function ImageScrool({className,boardTextureURLs}) {
    const containerRef = useRef([])
    useGSAP(()=>{
        const items = containerRef.current;
        const total = items.length
        const radius =200
        console.log("hello",items)
        items.forEach((items,index)=>{
            const angle = Math.PI * (index / (total - 1)); // 0 to 3.14 radians
    const targetX = Math.cos(angle) * radius;
    const targetY = Math.sin(angle) * radius * -0.2; // invert Y for top arc

        gsap.fromTo(items,
            { x: targetX, y: targetY,
                opacity:index==3 ? 1:0
             },
        {
          x: 0,
          y: 0,
          opacity: 1,
          ease: "",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom top",
            scrub: true,
          }}
        )
        })

    },{scope:containerRef})

  return (
    <div className={clsx("flex gap-12",className)}>
        {boardTextureURLs.map((board,index)=>(
            <div ref={(e)=>containerRef.current[index]=e} key={index} >
                <img src={board} className='h-[380px]'/>
            </div>
        ))}
      
    </div>
  )
}

export default ImageScrool
