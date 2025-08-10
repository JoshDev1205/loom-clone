'use client'
import { useState } from 'react'
import Image from 'next/image'

const DropDownList = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='relative'>
      <div
        className='curso-pointer'
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className='filter-trigger'>
          <figure>
            <Image
              src='/assets/icons/hamburger.svg'
              alt='menu'
              width={14}
              height={14}
            />
            Most recent
          </figure>
          <Image
            src='/assets/icons/arrow-down.svg'
            alt='arrow-down'
            width={20}
            height={20}
          />
        </div>
      </div>
      {isOpen && (
        <ul className='dropdown'>
          {['Most recent', 'Most liked'].map((option) => (
            <li
              key={option}
              className='list-item'
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default DropDownList
