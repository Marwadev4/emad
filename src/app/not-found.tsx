"use client";

import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
      <div className="glass p-12 rounded-[40px] border-2 border-[#d4a017] max-w-lg w-full">
        <h1 className="text-6xl font-black mb-6 text-[#d4a017]">404</h1>
        <h2 className="text-2xl font-bold mb-4 text-white">لم يتم العثور على الصفحة</h2>
        <p className="text-gray-400 mb-8 leading-relaxed">
          عذراً، الصفحة التي تحاول الوصول إليها غير موجودة أو تم نقلها.
        </p>
        <Link 
          href="/" 
          className="inline-block bg-[#d4a017] text-black font-bold px-8 py-3 rounded-xl hover:scale-105 transition-transform"
        >
          العودة للرئيسية
        </Link>
      </div>

      <style jsx>{`
        .glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
        }
      `}</style>
    </main>
  )
}
