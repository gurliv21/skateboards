import React from 'react'
import { Logo } from './Logo'
import Button from './Button'

function Header() {
  return (
    <div className='header  z-50  ~px-4/6 ~py-4/6 hd:h-32 flex flex-row flex-wrap justify-between '>
      <Logo className='h-24  text-brand-purple'/>
      <ul className='flex gap-8 mt-6'>
        <li>Team</li>
        <li>Customizer</li>
        <li>About</li>
      </ul>
      <div>
                  <Button  icon="cart" color="purple" >
            <span className="md:hidden">1</span>
            <span className="hidden md:inline">Cart (1)</span>
          </Button>

      </div>

      
    </div>
  )
}

export default Header
