"use client"

import Navbar from "../../../components/Navbar"

export default function Contact() {
  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-16">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 bg-white shadow-lg rounded-2xl p-10">
        
        <div>
          <h1 className="text-4xl font-bold mb-6 text-mauve-700">
            Contact Us
          </h1>

          <p className="text-gray-600 mb-8">
            Have questions about Outlier or want to collaborate?  
            Reach out and we’ll get back to you soon.
          </p>

          <div className="space-y-4 text-gray-700">
            <p> Email:<a className="hover:text-blue-600" href="mailto:support@outlier.dev">
                 support@outlier.dev
              </a> </p>
            <p> Location: India</p>
            <p> Open to feedback and collaborations</p>
          </div>
        </div>

        <form className="space-y-6">
          
          <div>
            <label className="block mb-2 text-sm font-medium">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mauve-600"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mauve-600"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mauve-600"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-mauve-600 text-white px-6 py-3 rounded-lg hover:bg-mauve-700 transition w-full"
          >
            Send Message
          </button>

        </form>

      </div>

    </main>
    </>
  )
}