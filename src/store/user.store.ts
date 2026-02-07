import {create} from "zustand"
import { apiUrls } from "@/common/constants/apiURLS"

interface User {
    userId: string
    emailId: string
    phoneNumber: string
  
}


interface UserStore {
    user : User | null
    setUser : (user:User) => void
    clearUser : ()=> void
    restore : ()=> Promise<void>

}

export const useUserStore = create<UserStore>((set,get)=>({
    user: null,
    setUser : (user) => set({user}),
    clearUser: () => set({user: null}),

    restore : async()=>{
      const {me} = apiUrls

      try {
        const res = await fetch(me,{
        credentials: 'include'
        });
        if(res.ok){
          const user  = await res.json()
          set({user})
        
        }else {
          set({user: null})
        }
        
      } catch (error) {
        
      }

    }
}))







