"use client"

import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <span className="font-bold text-white">JobAlert</span>
            </div>
            <p className="text-sm text-gray-400">
              Your trusted platform for finding government jobs and competitive exam preparation.
            </p>
            <div className="flex gap-4 mt-4">
              <Facebook className="w-5 h-5 hover:text-white cursor-pointer transition" />
              <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition" />
              <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition" />
              <Instagram className="w-5 h-5 hover:text-white cursor-pointer transition" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Latest Jobs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Results
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Admit Cards
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Government Jobs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Banking Jobs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Railway Jobs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Teaching Jobs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Study Material
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Preparation Guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Mock Tests
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© 2025 JobAlert. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
