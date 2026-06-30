"use client";

import { createClient } from '@/libs/supabase/client';
import {useState} from 'react';

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")
  const signUpNewUser = async (e: React.MouseEvent<HTMLInputElement>) => {
    e.preventDefault();
    const supabase = createClient();


    const response = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: "http://localhost:3000/auth/confirm"
      }
    })
  }
  return <div className="h-screen flex justify-center items-center">
    <form className="flex flex-col">
      <label className="w-60">Email</label>
      <input type="text" name="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="이메일" className="mb-4" />

      <label>Password</label>
      <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="비밀번호" />
      <input type="submit" onClick={e => signUpNewUser(e)} />
    </form>
  </div>
}