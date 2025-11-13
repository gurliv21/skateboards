import React, { Children } from 'react'
import clsx from 'clsx'
function Button({children}) {
  return (
    <button className="vertical-btn">
      <div className="vertical-btn-inner">
        {children}
      </div>
    </button>
  )
}

export default Button
