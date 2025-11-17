import React from 'react'
import { Logo } from './Logo'
import Button from './Button'

function Header() {
  return (
    <div className='  z-50  ~px-4/6  pb-6 flex flex-row flex-wrap justify-between '>
      <div className='mx-auto grid w-full max-w-6xl grid-cols-[auto,auto] items-center gap-6 md:grid-cols-[1fr,auto,1fr]'>
        <Logo className='h-24  text-brand-purple'/>
      <ul className=' sm:mt-6 col-span-full row-start-2 md:col-span-1 md:col-start-2 md:row-start-1 flex flex-wrap items-center justify-center gap-8'>
        <li>Team</li>
        <li>Customizer</li>
        <li>About</li>
      </ul>
      <div className="justify-self-end">
                  <Button  icon="cart" color="purple" >
            <span className="md:hidden">1</span>
            <span className="hidden md:inline">Cart (1)</span>
          </Button>

      </div>


      </div>
      
      
    </div>
  )
}

export default Header
