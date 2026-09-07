function Hero({ subtitle, description, image, theme }) {
  const isDark = theme === 'dark'

  return (
    <section id="inicio" className="scroll-mt-24">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center gap-8 text-center">
          <div className="space-y-5">
            <div className="space-y-4">
              <h1
                className={`text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl ${
                  isDark ? 'text-slate-50' : 'text-slate-900'
                }`}
              >
                Gaspar Diaz
              </h1>
              <p className={`text-xl font-medium sm:text-2xl ${isDark ? 'text-sky-200' : 'text-slate-600'}`}>
                {subtitle}
              </p>
              <p className={`mx-auto max-w-2xl text-base leading-8 sm:text-lg ${isDark ? 'text-slate-300' : 'text-black'}`}>
                {description}
              </p>
            </div>
          </div>

        </div>

        <div className="flex min-h-[26rem] items-center justify-center lg:min-h-[32rem]">
          <div className="flex w-full justify-center">
            <img
              src={image}
              alt="Imagen principal de Gaspar Diaz"
              className="hero-image-fade h-auto max-h-[34rem] w-full max-w-md object-contain lg:max-h-[38rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
