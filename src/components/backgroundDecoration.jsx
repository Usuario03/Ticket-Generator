export const BackgroundDecoration = () => {
  return (
    <>
      {/* Imagen inferior responsiva */}
      <picture>
        <source
          srcSet="/assets/images/pattern-squiggly-line-bottom-desktop.svg"
          media="(min-width: 768px)"
        />
        <img
          src="/assets/images/pattern-squiggly-line-bottom-mobile-tablet.svg"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-[14rem] md:w-[56.25rem] max-w-full opacity-80 pointer-events-none"
        />
      </picture>

      {/* Imagen superior (misma para todos los tamaños) */}
      <img
        src="/assets/images/pattern-squiggly-line-top.svg"
        alt=""
        aria-hidden="true"
        className="absolute top-[2.5rem] right-0 w-52 lg:w-[400px] max-w-full opacity-80 pointer-events-none"
      />
    </>
  );
};
