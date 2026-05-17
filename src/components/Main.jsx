import React from "react";

const Main = () => {
  return (
    <section
      className="relative flex flex-col justify-center items-center px-6 md:px-12 py-12 bg-[#252525]"
      style={{ minHeight: "375px", height: "375px" }}
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto text-center mb-12 select-none">
        <div className="flex items-center justify-center gap-6 group cursor-pointer">
          <hr className="w-24 border-t-2 border-[#ffaa00] transition-all duration-300 ease-in-out group-hover:w-32" />

          <h2 className="text-white text-2xl md:text-3xl font-bold tracking-wider uppercase px-4 transition-colors duration-300 group-hover:text-[#ffaa00]">
            ПОЧЕМУ ВЫБИРАЮТ ИМЕННО HAC?
          </h2>

          <hr className="w-24 border-t-2 border-[#ffaa00] transition-all duration-300 ease-in-out group-hover:w-32" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-6 gap-6 px-4">
        <div className="flex flex-col items-center group cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ">
            <img
              src="main.png"
              alt="Решение любой задачи"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="text-sm text-white text-center mt-3 font-medium leading-tight">
            Решение <br /> любой задачи
          </span>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ">
            <img
              src="main.png"
              alt="Только проверенные материалы"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="text-sm text-white text-center mt-3 font-medium leading-tight">
            Только проверенные <br /> материалы
          </span>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ">
            <img
              src="main.png"
              alt="Скорость исполнения"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="text-sm text-white text-center mt-3 font-medium leading-tight">
            Скорость <br /> исполнения
          </span>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ">
            <img
              src="main.png"
              alt="Нестандартные решения"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="text-sm text-white text-center mt-3 font-medium leading-tight">
            Нестандартные <br /> решения
          </span>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ">
            <img
              src="main.png"
              alt="Современное производство"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="text-sm text-white text-center mt-3 font-medium leading-tight">
            Современное <br /> производство
          </span>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg ">
            <img
              src="main.png"
              alt="Гарантия качества"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span className="text-sm text-white text-center mt-3 font-medium leading-tight">
            Гарантия <br /> качества
          </span>
        </div>
      </div>
    </section>
  );
};

export default Main;
