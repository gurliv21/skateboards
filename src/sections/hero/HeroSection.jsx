import React from 'react'
import Heading from '../../components/Heading'
import Bounded from '../../components/Bounded'
import Header from '../../components/Header'
import Button from '../../components/Button'
import { WideLogo } from './WideLogo'


function HeroSection() {
  return (

    <Bounded className='bg-brand-pink  text-zinc-800  bg-texture '>
      <Header/>
      <div>
                        <Heading className={'font-extrabold '}>ESCAPE THE <br/>CUL-DE-SAC</Heading>
                        <WideLogo className='opacity-20 mix-blend-multiply text-brand-purple'/>
                        <div className='flex justify-between'>
                          <p className='font-bold text-xl'>Not just a board, your board. Design a board <br/> thats as real as the place you take it </p>
                          <Button icon='skateboard'><span>Build Your Own Board</span></Button>
                        </div>

      </div>

    </Bounded>
  )
}

export default HeroSection
