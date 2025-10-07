import React from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Sidebar = ({ selectedUsers, setSelectedUsers }) => {
  const navigate = useNavigate()

  return (
    <div className={`bg-[#8185b2]/10 h-full p-5 rounded-r-xl overflow-y-scroll text-white ${selectedUsers ? 'max-md:hidden' : ''}`}>
      <div style={{padding: '12px'}}>
        <div className='flex justify-between items-center'>
          <img src={assets.logo} alt='logo' className='max-w-40' />
          <div className='relative py-2 group'>
            <img src={assets.menu_icon} alt='menu' className='max-h-5 cursor-pointer' />
            <div style={{padding: '12px'}} className='absolute top-full right-0 z-20 w-32 rounded-md bg-[#282142] border border-gray-600 text-gray-100 hidden group-hover:block'>
              <p  className='cursor-pointer text-sm' onClick={() => navigate('/profile')}>Edit Profile</p>
              <hr style={{marginTop: '12px', marginBottom: '12px'}} className='broder-t border-gray-500' />
              <p className='cursor-pointer text-sm'>Logout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar