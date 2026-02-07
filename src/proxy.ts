import { NextRequest, NextResponse } from "next/server";

import React from 'react'

export  function proxy(request : NextRequest) {

    const pathname = request.nextUrl.pathname
    const protectedRoutes = [
        "/profile",
        "/create",
    ]

    const token  = request.cookies.get("jwt_fox")
    console.log(token)

    if(!token && protectedRoutes.includes(pathname)){
        return NextResponse.redirect(new URL('/auth', request.url))
    }

    return NextResponse.next()
    
  
}


