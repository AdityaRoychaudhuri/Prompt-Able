"use client"

import React from 'react'
import { SessionProvider } from 'next-auth/react'


// Higher order component
const Provide = ({ session, children }) => {
  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  )
}

export default Provide