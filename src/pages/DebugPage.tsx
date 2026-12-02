export function DebugPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">🧪 GrowthSpace Debug Page</h1>
        
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-indigo-400 mb-2">✅ System Status</h2>
            <div className="space-y-2 text-gray-300">
              <p>✓ React is loaded</p>
              <p>✓ TailwindCSS is working</p>
              <p>✓ Dark theme is active</p>
              <p>✓ Routing is configured</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-indigo-400 mb-2">🎨 Theme Test</h2>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-blue-500 p-4 rounded text-white">Blue</div>
              <div className="bg-purple-500 p-4 rounded text-white">Purple</div>
              <div className="bg-green-500 p-4 rounded text-white">Green</div>
              <div className="bg-orange-500 p-4 rounded text-white">Orange</div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-indigo-400 mb-2">🔗 Available Routes</h2>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="text-indigo-300 hover:text-indigo-200">/ - Landing Page</a></li>
              <li><a href="/login" className="text-indigo-300 hover:text-indigo-200">/login - Login</a></li>
              <li><a href="/signup" className="text-indigo-300 hover:text-indigo-200">/signup - Sign Up</a></li>
              <li><a href="/app/dashboard" className="text-indigo-300 hover:text-indigo-200">/app/dashboard - Dashboard (Protected)</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-indigo-400 mb-2">📱 Viewport Info</h2>
            <div className="text-gray-300 font-mono">
              <p>Width: {window.innerWidth}px</p>
              <p>Height: {window.innerHeight}px</p>
              <p>Device: {/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop'}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/20">
            <p className="text-gray-400 text-sm">
              If you see this page with proper styling, all systems are GO! 🚀
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
