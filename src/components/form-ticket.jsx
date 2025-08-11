export const FormTicket = ({ formData }) => {
  const randomNumber = Math.floor(10000 + Math.random() * 90000);

  return (
    <div className="mt-10 w-full max-w-lg mx-auto relative">
      {/* Fondo del ticket */}
      <img
        src="/assets/images/pattern-ticket.svg"
        alt="Ticket"
        className="w-full"
      />

      {/* Número rotado */}
      <span className="
        absolute 
        right-2 sm:right-4 
        top-1/2 -translate-y-1/2 
        rotate-90 text-white/60 
        text-sm sm:text-lg font-medium
      ">
        #{randomNumber}
      </span>

      {/* Contenido sobre el ticket */}
      <div className="absolute top-0 left-0 w-full h-full p-4 sm:p-6 flex flex-col justify-between text-white">
        
        {/* Parte superior */}
        <div>
          <h2 className="text-xl sm:text-3xl font-bold flex items-center gap-2 sm:gap-4">
            <img src="/assets/images/logo-mark.svg" alt="" className="h-6 sm:h-8" />
            Coding Conf
          </h2>
          <p className="text-xs sm:text-sm opacity-80 mt-2 sm:mt-4 ml-10 sm:ml-12">
            Jan 31, 2025 / Austin, TX
          </p>
        </div>

        {/* Parte inferior */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Avatar */}
          <img src="/assets/images/image-avatar.jpg" alt="" className="h-12 sm:h-16 rounded-lg" />
          
          {/* Datos usuario */}
          <div>
            <p className="font-semibold text-lg sm:text-2xl">{formData.fullName}</p>
            <p className="text-xs sm:text-sm opacity-80 flex items-center gap-1 sm:gap-2">
              <img src="/assets/images/icon-github.svg" className="h-4 sm:h-5 w-4 sm:w-5 rounded-lg" />
              {formData.github}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
