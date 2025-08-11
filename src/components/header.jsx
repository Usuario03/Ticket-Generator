export const Header = ({ ticketGenerado, nombreUsuario, correoUsuario }) => {
  return (
    <div className="text-center max-w-2xl mx-auto px-4">
      <div>
        <img
          src="/assets/images/logo-full.svg"
          alt="Coding Conf Logo"
          className="mx-auto mb-10 w-32 md:w-40"
        />
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-4 text-white">
          {ticketGenerado ? (
            <>
              <span className="inline-block sm:block sm:whitespace-nowrap">
                Congrats,  {nombreUsuario}!
              </span>
              <span className="block bg-gradient-to-t from-[hsl(7,86%,67%)] to-[hsl(0,0%,100%)] bg-clip-text text-transparent">
                Your ticket is ready.
              </span>
            </>
          ) : (
            <>
              <span className="inline-block sm:block sm:whitespace-nowrap">
                Your Journey to Coding Conf
              </span>
              <span className="block bg-gradient-to-t from-[hsl(7,86%,67%)] to-[hsl(0,0%,100%)] bg-clip-text text-transparent">
                2025 Starts Here!
              </span>
            </>
          )}
        </h2>
      </div>

      <div>
        <p className="text-sm sm:text-base md:text-lg text-[#D1CCD9]">
          {ticketGenerado ? (
            <>
              We’ve emailed your ticket to{" "}
              <span
                className="font-semibold block"
                style={{
                  background: "linear-gradient(to right, hsl(7, 86%, 67%), hsl(0, 0%, 100%))",
                  WebkitBackgroundClip: "text",
                  color: "transparent"
                }}
              >
                {correoUsuario} and will send updates in
              </span>
              the run up to the event.
            </>
          ) : (
            "Secure your spot at next year's biggest coding conference."
          )}
        </p>
      </div>
    </div>
  );
};
