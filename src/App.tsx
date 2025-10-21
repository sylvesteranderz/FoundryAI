import { useState } from 'react'
import { Icon } from '@iconify/react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('books')

  const handleSidebarClick = (tab: string) => {
    setActiveTab(tab)
    console.log(`Switched to ${tab} tab`)
  }
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Main Content Area */}
      <div className="flex rounded-3xl overflow-hidden shadow-lg">
          {/* Left Sidebar */}
          <div className="w-15 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-6 rounded-l-3xl rounded-r-3xl">
            {/* Monitor/Person Icon */}
            <button 
              onClick={() => handleSidebarClick('dashboard')}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                activeTab === 'dashboard' ? 'bg-gray-200' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <Icon icon="heroicons:computer-desktop" className="w-6 h-6 text-gray-600" />
            </button>

            {/* Edit Icon */}
            <button 
              onClick={() => handleSidebarClick('edit')}
              className={`w-8 h-8 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                activeTab === 'edit' ? 'bg-blue-200' : 'bg-blue-100 hover:bg-blue-200'
              }`}
            >
              <Icon icon="heroicons:pencil" className="w-6 h-6 text-blue-600" />
            </button>

            {/* Books Icon */}
            <button 
              onClick={() => handleSidebarClick('books')}
              className={`w-8 h-8 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                activeTab === 'books' ? 'bg-black' : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <Icon 
                icon="heroicons:book-open" 
                className={`w-6 h-6 ${activeTab === 'books' ? 'text-white' : 'text-gray-600'}`} 
              />
            </button>
            <div className={`text-xs text-center transition-colors ${activeTab === 'books' ? 'text-black -mt-4 font-medium' : 'text-gray-600'}`}>Books</div>

            {/* PoS Icon */}
            <button 
              onClick={() => handleSidebarClick('pos')}
              className={`w-8 h-8 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                activeTab === 'pos' ? 'bg-black' : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <Icon 
                icon="heroicons:qr-code" 
                className={`w-6 h-6 ${activeTab === 'pos' ? 'text-white' : 'text-gray-600'}`} 
              />
            </button>
            <div className={`text-xs text-center -mt-4 transition-colors ${activeTab === 'pos' ? 'text-black font-medium' : 'text-gray-600'}`}>PoS</div>

            {/* People Icon */}
            <button 
              onClick={() => handleSidebarClick('people')}
              className={`w-8 h-8 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                activeTab === 'people' ? 'bg-black' : 'bg-white border-2 border-gray-200 hover:border-gray-300'
              }`}
            >
              <Icon 
                icon="heroicons:users" 
                className={`w-6 h-6 ${activeTab === 'people' ? 'text-white' : 'text-gray-600'}`} 
              />
            </button>
            <div className={`text-xs text-center -mt-4 transition-colors ${activeTab === 'people' ? 'text-black font-medium' : 'text-gray-600'}`}>People</div>

            {/* Plus Icon */}
            <button 
              onClick={() => handleSidebarClick('add')}
              className="w-8 h-8 bg-white border-2 border-gray-200 rounded-2xl flex items-center justify-center hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 hover:scale-105"
            >
              <Icon icon="heroicons:plus" className="w-6 h-6 text-gray-600" />
            </button>

            {/* Collapse Arrow */}
            <button 
              onClick={() => handleSidebarClick('collapse')}
              className="w-8 h-8 bg-white border-2 border-gray-200 rounded-2xl flex items-center justify-center mt-auto hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 hover:scale-105"
            >
              <Icon icon="heroicons:chevron-right" className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white rounded-r-3xl">
            {/* Top Header Bar */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-tr-3xl rounded-tl-3xl">
              <div className="flex items-center space-x-4">
                <div className="text-sm font-medium text-gray-700">Daily Limits</div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-2xl overflow-hidden">
                    <div className="w-1/5 h-full bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-600">20/100 Credits</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button className="p-2 hover:bg-gray-100 rounded-2xl">
                  <Icon icon="heroicons:cog-6-tooth" className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-2xl">
                  <Icon icon="heroicons:information-circle" className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-2xl relative">
                  <Icon icon="heroicons:bell" className="w-5 h-5 text-gray-600" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-2xl"></div>
                </button>
                <div className="w-8 h-8 bg-gradient-to-br from-orange-200 to-orange-300 rounded-2xl flex items-center justify-center">
                  <Icon icon="heroicons:user" className="w-5 h-5 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="p-6 space-y-8 ">
              {/* Main Content Container with Border */}
              <div className="bg-white; border border-gray-200 rounded-3xl p-8 space-y-8">
              {/* Hero Section */}
              <div>
                <h1 className="text-xl mt-10 font-bold text-center mb-4">
                  <span className="bg-gradient-to-r from-[#C65C3E] via-[#DFAF3E] to-[#4C6CB3] bg-clip-text text-transparent ">Turn everyday business activities into<br />game-changing impact with Foundry</span>.
                </h1>
                <p className="text-l text-gray-600 text-center">
                  Empower your business with the tools needed for growth.
                </p>
              </div>

              {/* Pinned Apps Section */}
              <div>
                <div className="flex items-center justify-between -mt-10 mb-4">
                  <div className="flex items-center space-x-2">
                  
                    <h2 className="text-l font-semibold text-gray-800 mt-4">Pinned Apps</h2>
                    <Icon icon="mage:pin" className="w-5 h-5 mt-4  text-gray-400" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    
                  </div>
                  <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">See all &gt;</a>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {/* Books Card */}
                  <div className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Books</h3>
                        <p className="text-xs text-gray-500">Just now</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Built to simplify bookkeeping, auto...</p>
                  </div>

                  {/* Point of Sale Card */}
                  <div className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Point of Sale</h3>
                        <p className="text-xs text-gray-500">11 September</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Point of Sale of every business activi...</p>
                  </div>

                  {/* Digital Lending Card */}
                  <div className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Digital Lending</h3>
                        <p className="text-xs text-gray-500">12 September</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Secure access to credit using your trans..</p>
                  </div>

                  {/* Supply Flow Card */}
                  <div className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </div>
      <div>
                        <h3 className="font-semibold text-gray-800">Supply Flow</h3>
                        <p className="text-xs text-gray-500">12 September</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Connect to international suppliers</p>
                  </div>
                </div>
              </div>

              {/* Suggested Actions */}
              <div className="flex space-x-3">
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  <span>Help me increase sales</span>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                  </svg>
                  <span>Design a marketing plan</span>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>Learn about accounting</span>
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>Analyze Im</span>
                </button>
              </div>

              {/* Foundry AI Section */}
              <div className="bg-gray-50 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-xl font-semibold text-gray-800">Foundry AI</h2>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>Upgrade Now</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <input
                      type="text"
                      placeholder="Ask me anything..."
                      className="flex-1 text-gray-600 placeholder-gray-400 focus:outline-none rounded-xl px-3 py-2 border border-gray-200"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 transition-colors">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                        <span>Attach</span>
                      </button>
                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 transition-colors">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span>Analyse</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                        </svg>
                        <span>Voice</span>
                      </button>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        <span>Send</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* Footer
            <div className="bg-white border-t border-gray-200 px-6 py-4 rounded-br-3xl rounded-bl-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <a href="#" className="text-gray-400 hover:text-gray-600 p-2 rounded-2xl hover:bg-gray-100">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-gray-600 p-2 rounded-2xl hover:bg-gray-100">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-gray-600 p-2 rounded-2xl hover:bg-gray-100">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
        </a>
      </div>
                <div className="text-xs text-gray-500 bg-gray-50 rounded-2xl p-3">
                  Foundry AI generates AI-based insights based on your connected applications. Cookie Preferences.
                </div> */}
              {/* </div>
            </div> */}
          </div>
        </div>
      </div>
  )
}

export default App