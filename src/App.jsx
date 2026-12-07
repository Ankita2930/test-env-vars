import { supabase } from './supabase.js'

const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

export default function App() {
  return (
    <main className="wrap">
      <h1>Env Variables Test App</h1>
      <p>Supabase client: {supabase ? 'configured' : 'missing keys'}</p>
      <p>Stripe key: {stripeKey ? 'set' : 'missing'}</p>
    </main>
  )
}
