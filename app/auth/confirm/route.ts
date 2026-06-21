import { redirect } from 'next/navigation'
import { type NextRequest } from 'next/server'
import { createClient } from '@/libs/supabase/server'
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      // redirect user to specified redirect URL or root of app
      redirect('/')
    }
  }
  // redirect the user to an error page with some instructions
  redirect('/auth/auth-code-error')
}