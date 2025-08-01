import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { 
  HomeIcon, 
  UserIcon, 
  CogIcon, 
  ChartBarIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline'

// 主页面组件
function Home() {
  const [count, setCount] = useState(0)
  const [isDark, setIsDark] = useState(false)

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8">
        {/* 头部 */}
        <header className="text-center mb-12">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              现代化React应用
            </h1>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg transition-colors ${
                isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'
              } shadow-lg`}
            >
              {isDark ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
            </button>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            使用最新技术栈构建的现代化React应用
          </p>
        </header>

        {/* 技术栈展示 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className={`p-6 rounded-xl shadow-lg transition-all hover:scale-105 ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold mb-2">Vite</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">极速构建工具</p>
          </div>
          <div className={`p-6 rounded-xl shadow-lg transition-all hover:scale-105 ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="text-3xl mb-4">⚛️</div>
            <h3 className="text-lg font-semibold mb-2">React 18</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">最新React版本</p>
          </div>
          <div className={`p-6 rounded-xl shadow-lg transition-all hover:scale-105 ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold mb-2">Tailwind CSS</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">实用优先的CSS框架</p>
          </div>
          <div className={`p-6 rounded-xl shadow-lg transition-all hover:scale-105 ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="text-3xl mb-4">📝</div>
            <h3 className="text-lg font-semibold mb-2">TypeScript</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">类型安全的JavaScript</p>
          </div>
        </div>

        {/* 交互演示 */}
        <div className={`p-8 rounded-xl shadow-lg ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}>
          <h2 className="text-2xl font-bold mb-6 text-center">交互演示</h2>
          <div className="text-center">
            <button
              onClick={() => setCount((count) => count + 1)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              点击次数: {count}
            </button>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              编辑 <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">src/App.tsx</code> 来测试热重载
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// 关于页面组件
function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">关于我们</h1>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <p className="text-lg leading-relaxed">
            这是一个使用最新技术栈构建的现代化React应用，展示了现代Web开发的最佳实践。
          </p>
        </div>
      </div>
    </div>
  )
}

// 设置页面组件
function Settings() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">设置</h1>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <p className="text-lg">应用设置页面</p>
        </div>
      </div>
    </div>
  )
}

// 统计页面组件
function Stats() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">统计</h1>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <p className="text-lg">数据统计页面</p>
        </div>
      </div>
    </div>
  )
}

// 导航组件
function Navigation() {
  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-blue-600">React App</Link>
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                <HomeIcon className="w-5 h-5" />
                <span>首页</span>
              </Link>
              <Link to="/about" className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                <UserIcon className="w-5 h-5" />
                <span>关于</span>
              </Link>
              <Link to="/stats" className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                <ChartBarIcon className="w-5 h-5" />
                <span>统计</span>
              </Link>
              <Link to="/settings" className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
                <CogIcon className="w-5 h-5" />
                <span>设置</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

// 主应用组件
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
