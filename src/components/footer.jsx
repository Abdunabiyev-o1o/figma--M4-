import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 pt-14 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-yellow-400 text-2xl font-bold mb-4">LOGO</h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Biz reklama va dizayn xizmatlarini yuqori darajada taqdim etamiz.
            Sizning biznesingiz uchun kreativ va zamonaviy yechimlar.
          </p>

          <div className="flex gap-4 mt-5">
            <div className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-yellow-500 hover:text-black transition cursor-pointer">
              T
            </div>
            <div className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-pink-500 transition cursor-pointer">
              I
            </div>
            <div className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-blue-500 transition cursor-pointer">
              F
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4 text-yellow-400">Xizmatlar</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Вывески</li>
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Гибкий неон</li>
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">УФ печать</li>
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Наклейки</li>
          </ul>
        </div>

        <div>
          <h3 className=" text-lg font-semibold mb-4 text-yellow-400">Sahifalar</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Bosh sahifa</li>
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Xizmatlar</li>
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Portfolio</li>
            <li className="hover:text-yellow-400 hover:translate-x-1 transition cursor-pointer">Aloqa</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Bog‘lanish</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li> 🌐 Bukhara, Uzbekistan</li>
            <li> ☎️ +998 90 123 45 67</li>
            <li> 📨 abdunabiyevsiroj@gmail.com</li>
          </ul>

          <div className="mt-4">
            <input
              type="text"
              placeholder="Email kiriting..."
              className="w-full px-3 py-2 rounded bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button className="w-full mt-2 bg-yellow-500 text-black py-2 rounded hover:bg-yellow-400 transition">
              Yuborish
            </button>
          </div>
        </div>

      </div>


    </footer>
  );
}