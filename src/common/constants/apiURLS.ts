import { register } from "module";

export const apiUrls = {
   login: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v0/users/login`,
   register: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v0/users/register`,
   logout: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v0/users/logout`,
   me: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v0/users/me`

    
}

