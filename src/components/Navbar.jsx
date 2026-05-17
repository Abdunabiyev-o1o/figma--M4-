import React from 'react';

const Navbar = () => {
  const menuItems = [
    { name: 'Главная' },
    { name: 'Услуги' },
    { name: 'Портфолио' },
    { name: 'Контакты' },
    { name: 'Информация' },
    { name: 'Вакансии' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center bg-[#0d0d0d] px-12 py-5 text-white">
        <div className="flex items-center gap-4">
          <img 
            src="/Vector.png" 
            alt="Logo" 
            className="w-12 h-12 object-contain" 
          />
          <div className="text-sm font-bold leading-tight tracking-wide">
            РЕКЛАМНАЯ<br />КОМПАНИЯ
          </div>
        </div>

        <ul className="flex gap-10 list-none">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className="group relative px-3 py-2 text-base font-medium text-[#a1a1a1] hover:text-white transition"
              >
                {item.name}

                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#ffaa00] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pt-24"></div>
    </>
  );
};

export default Navbar;