import React from 'react'
import { FooterPhysics } from '../components/FooterPhysics'
import Bounded from '../components/Bounded'
import { Logo } from '../components/Logo'
function Footer() {
    const boardTextureURLs =['/black-yellow-complete.png','/gray-black-complete.png','/pink-drop-complete.png','/black-yellow-complete.png','/gray-black-complete.png','public/green-navy-complete.png','/grid-streaks-complete.png','/onimask-complete.png','/pink-drop-complete.png']
  return (
    <footer className='bg-texture bg-zinc-900 text-white overflow-hidden'>
        <div className='relative h-[75vh]  md:aspect-auto overflow-hidden '>
        <img src='/pexels-artempodrez-4816744.jpg' className='object-cover h-[75vh] md:h-auto'/>
        <Logo className="pointer-events-none relative h-20 mix-blend-exclusion md:h-28 " />
        <FooterPhysics boardTextureURLs={boardTextureURLs} className='absolute inset-0 overflow-hidden '/>

        </div>
        <Bounded as='nav'>
            <ul className="flex flex-wrap justify-center gap-8 ~text-lg/xl">
                <li>Team</li>
                <li>Customizer</li>
                <li>About</li>
            </ul>

        </Bounded>

    </footer>
  )
}

export default Footer
