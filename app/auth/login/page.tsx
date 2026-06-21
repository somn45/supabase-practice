"use client";

import { createClient } from "@/libs/supabase/client";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signInWithEmail = async (e: React.MouseEvent<HTMLInputElement>) => {
    e.preventDefault();
    const supabase = createClient();
    const response = await supabase.auth.signInWithPassword({
      email, password,
    })
    console.log(response);
  }

  return <div>
    <form>
      <label htmlFor="email">Email</label>
      <input id="email" type="text" name="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="이메일" />

      <label htmlFor="password">Password</label>
      <input id="password" type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="비밀번호" />
      
      <input type="submit" value="로그인" onClick={signInWithEmail} />
    </form>
  </div>
}