import React from 'react'
import Heading from '../../components/Heading'
import Bounded from '../../components/Bounded'
import Header from '../../components/Header'
import Button from '../../components/Button'
import { WideLogo } from './WideLogo'
import ImageScrool from './ImageScrool'
import Three from './Three'
import { WavyPath } from './WavyPath'


function HeroSection() {
          const boardTextureURLs =['/black-yellow-complete.png','/gray-black-complete.png','/pink-drop-complete.png','public/green-navy-complete.png','/grid-streaks-complete.png','/onimask-complete.png','public/red-black-complete.png']
  return (

    <Bounded className='bg-brand-pink  text-zinc-800  bg-texture !py-4'>
      <Header/>
      <div>
                        <Heading className={'font-extrabold mt-6'}>ESCAPE THE <br/>CUL-DE-SAC</Heading>
                        <div className='relative h-[70vh] flex justify-center items-center' >
                          <WideLogo className='opacity-20 mix-blend-multiply text-brand-purple absolute ' />
                          <WavyPath className='absolute'/>
                        <Three className='absolute inset-0'/>

                        </div>

                        <div className='sm:flex sm:justify-between '>
                          <p className='font-bold text-xl'>Not just a board, your board. Design a board <br/> thats as real as the place you take it </p>
                          <Button icon='skateboard ' className='mt-6 sm:mt-0'><span>Build Your Own Board</span></Button>
                        </div>

      </div>

    </Bounded>
  )
}

export default HeroSection
