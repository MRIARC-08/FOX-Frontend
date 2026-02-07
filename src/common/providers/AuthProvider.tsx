'use client'
import React, { useEffect } from 'react'
import { useUserStore } from '@/store/user.store'

function AuthProvider({children}: {children: React.ReactNode}) {

  const restore = useUserStore((s)=>s.restore)

  useEffect(()=>{
    restore()
  },[restore])


  
  return (
    <>
      {children}
    </>
  )
}

export default AuthProvider
