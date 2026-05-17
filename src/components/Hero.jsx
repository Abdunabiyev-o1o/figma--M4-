import React from "react";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-between px-12 md:px-24 py-24 min-h-[500px] bg-[#1a1a1a] bg-cover bg-center bg-[url(hero.png)] bg-no-repeat">
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto gap-12">
        <div className="flex flex-col text-left max-w-2xl md:ml-auto md:pr-79">
          <h1 className="text-7xl md:text-8xl font-extrabold text-transparent [-webkit-text-stroke:2px_#ffffff] tracking-wide leading-tight relative group cursor-pointer w-fit">
            Стань <br /> заметнее!
            <span className="absolute bottom-[-10px] left-0 w-0 h-1 bg-[#ffaa00] transition-all duration-300 group-hover:w-full"></span>
          </h1> 
          
        </div>

        <div className="flex flex-col text-white max-w-md gap-6">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Добро пожаловать <br /> в рекламную компанию M4!
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Мы более 10 лет занимаемся производством наружной рекламы и
            полиграфии. Найдем подходящее решение для Вашего заказа!
            <br />
            <br />
            Оставьте заявку и мы свяжемся с Вами.
          </p>

          <a
            href="#"
            className="inline-block w-fit bg-[#ffaa00] text-white font-semibold text-sm py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:bg-[#e69900] hover:scale-105 active:scale-95"
          >
            ОСТАВИТЬ ЗАЯВКУ
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;