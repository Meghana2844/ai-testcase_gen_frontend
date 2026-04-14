"use client"

import { useState } from "react"
import Navbar from "../../../components/Navbar"
import api from "../api/axios" 

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await api.post("/contact-messages/", formData)

      console.log(res.data)
      alert("Message sent successfully!")

      setFormData({
        name: "",
        email: "",
        message: ""
      })

    } catch (err) {
      console.error(err)
      alert("Failed to send message")
    } finally {
      setLoading(false)
    }
  }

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
              <p>
                Email:{' '}
                <a className="hover:text-blue-600" href="mailto:support@outlier.dev">
                  support@outlier.dev
                </a>
              </p>
              <p>Location: India</p>
              <p>Open to feedback and collaborations</p>
            </div>
          </div>

        
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label htmlFor="name" className="block mb-2 text-sm font-medium">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mauve-600"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mauve-600"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-sm font-medium">Message</label>
              <textarea
                id="message"
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mauve-600"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-mauve-600 text-white px-6 py-3 rounded-lg hover:bg-mauve-700 transition w-full"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>

        </div>
      </main>
    </>
  )
}