import React from 'react'

export default function Contact(){
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-3xl font-semibold text-slate-900">Contact Us</h1>
        <p className="mt-2 text-slate-600">We're happy to help — fill the form or reach out directly.</p>

        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="bg-white border rounded-xl p-6 shadow-sm">
            <form onSubmit={(e)=>{ e.preventDefault(); alert('Thanks — we will get back to you.') }}>
              <label className="block text-sm font-medium text-slate-700">Name</label>
              <input required className="mt-2 w-full rounded-md border px-3 py-2" />

              <label className="block text-sm font-medium text-slate-700 mt-4">Email</label>
              <input required type="email" className="mt-2 w-full rounded-md border px-3 py-2" />

              <label className="block text-sm font-medium text-slate-700 mt-4">Message</label>
              <textarea required rows={6} className="mt-2 w-full rounded-md border px-3 py-2" />

              <div className="mt-4">
                <button type="submit" className="inline-flex items-center px-5 py-2 rounded-md bg-indigo-600 text-white font-medium">Send message</button>
              </div>
            </form>
          </div>

          <div className="flex flex-col justify-between">
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold">PlaceSmart — Support</h3>
              <div className="mt-2 text-sm opacity-90">Email: support@placesmart.example</div>
              <div className="mt-1 text-sm opacity-90">Phone: +1 (555) 123-4567</div>
              <div className="mt-4 text-sm">We aim to respond within 1 business day.</div>
            </div>

            <div className="mt-6 text-sm text-slate-600">Or reach out to our partnerships team at partnerships@placesmart.example for integrations and university partnerships.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
