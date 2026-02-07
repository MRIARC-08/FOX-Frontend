'use client'
import React, { SetStateAction, useState } from 'react'
import SignUpForm from './componnets/Register/SignUpForm'
import SignInForm from './componnets/Login/SignInForm'
import { apiUrls } from '@/common/constants/apiURLS'
import { useUserStore } from '@/store/user.store'
import { register } from 'module'


function Page() {

  const [isLogin, setIsLogin] : [boolean, React.Dispatch<SetStateAction<boolean>>] = useState(true)

  const handleSubmit = async(e : React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const formdata = new FormData(e.currentTarget)
    const data = Object.fromEntries(formdata.entries())
    
    if(isLogin){
      const {login} = apiUrls

      try {
        console.log('runing...')
        const res = await fetch(login,{
          method : "POST",
          headers: {'Content-Type' : 'application/json' },
          credentials: 'include',
          body :  JSON.stringify(data)

        } )

        await useUserStore.getState().restore()
        console.log(await res.json())
      } catch (error) {
        console.log(error)
      }
    }else{
      const {register} = apiUrls

      const lData = {emailId: data.emailId, password : data.password}
      console.log(lData)
      try {
        const res = await fetch(register,{
          method : "POST",
          headers: {'Content-Type' : 'application/json' },
          credentials: 'include',
          body :  JSON.stringify(lData)

        } )
        await useUserStore.getState().restore()
        console.log(await res.json())
        console.log(useUserStore.getState().user)
      } catch (error) {
        console.log(error)
      }
    }
    
  }

  return (
    <form onSubmit={handleSubmit}>
      {
        isLogin ? <SignInForm setIsLogin = {setIsLogin}></SignInForm> : <SignUpForm setIsLogin = {setIsLogin}></SignUpForm>
      }
    </form>
  )
}

export default Page
