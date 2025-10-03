"use client"

import { Button } from "../ui/button";
import {signIn, signOut, useSession} from 'next-auth/react'

export const Navbar = () => {
  const session = useSession()

  const handleLogin = async () => {
    await signIn('google')
  }

  const handleLogout = async () => {
    await signOut()
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-300 px-4">
      <h1>QnA</h1>

      <div>
        {session.data?.user ? 
        <Button onClick={handleLogout}>Log out</Button>
      :  
        <Button onClick={handleLogin}>Sign in with Google</Button>
      }
      </div>
    </header>
  );
};
