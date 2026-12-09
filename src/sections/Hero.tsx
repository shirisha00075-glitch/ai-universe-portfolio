
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const welcomeLineOne = "WELCOME TO MY";
const welcomeLineTwo = "PORTFOLIO!";

export default function Hero() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showIntro, setShowIntro] = useState(false);

  const portraitRef = useRef<HTMLImageElement>(null);
  const portraitFrozen = useRef(false);

  // Freeze the GIF on its current frame after one walk.
  const freezePortrait = () => {
    const img = portraitRef.current;

    if (!img || portraitFrozen.current) return;

    window.setTimeout(() => {
      const currentImage = portraitRef.current;

      if (
        !currentImage ||
        !currentImage.complete ||
        !currentImage.naturalWidth ||
        portraitFrozen.current
      ) {
        return;
      }

      const canvas = document.createElement("canvas");
      canvas.width = currentImage.naturalWidth;
      canvas.height = currentImage.naturalHeight;

      const context = canvas.getContext("2d");

      if (!context) return;

      context.drawImage(currentImage, 0, 0);

      try {
        const stillImage = canvas.toDataURL("image/png");
        portraitFrozen.current = true;
        currentImage.src = stillImage;
      } catch (error) {
        console.error("Could not freeze portrait:", error);
      }
    }, 2250);
  };

  useEffect(() => {
    const welcomeTimer = window.setTimeout(() => {
      setShowWelcome(false);
    }, 3400);

    const introTimer = window.setTimeout(() => {
      setShowIntro(true);
    }, 4100);

    return () => {
      window.clearTimeout(welcomeTimer);
      window.clearTimeout(introTimer);
    };
  }, []);

  return (
    <main className="shirisha-hero" id="home">
      {/* Background */}
      <div className="hero-background">
        <div className="burgundy-wave wave-left" />
        <div className="burgundy-wave wave-right" />
        <div className="gold-light-flow" />
        <div className="portrait-halo" />
        <div className="hero-floor" />
      </div>

      {/* Header */}
      <header className="shirisha-header">
        <a href="#home" className="shirisha-brand">
          <span className="brand-symbol">✳</span>
          <span>AI Universe</span>
        </a>

        <nav className="shirisha-nav">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="connect-button">
          Let's Connect <span>✦</span>
        </a>
      </header>

      {/* Welcome animation */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            className="welcome-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.75 }}
          >
            <div className="welcome-text">
              <div className="welcome-line">
                {welcomeLineOne.split("").map((letter, index) => (
                  <motion.span
                    key={`first-${index}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.075,
                      duration: 0.45,
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </div>

              <div className="welcome-line">
                {welcomeLineTwo.split("").map((letter, index) => (
                  <motion.span
                    key={`second-${index}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 1.1 + index * 0.075,
                      duration: 0.45,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.div
              className="welcome-underline"
              initial={{ width: 0 }}
              animate={{ width: 115 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main introduction */}
      {showIntro && (
        <section className="shirisha-content" id="home-intro">
          <motion.div
            className="shirisha-intro"
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <motion.div
              className="intro-star"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              ✦
            </motion.div>

            <motion.p
              className="intro-hello"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              HELLO, I AM
            </motion.p>

            <motion.h1
              className="intro-name"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
            >
              Mudavath Shirisha
            </motion.h1>

            <motion.h2
              className="intro-role"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              Full-Stack Developer
              <span>with AI</span>
            </motion.h2>

            <motion.div
              className="intro-divider"
              initial={{ width: 0 }}
              animate={{ width: 225 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            />

            <motion.p
              className="intro-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35, duration: 0.8 }}
            >
              Building thoughtful digital experiences.
            </motion.p>

            <motion.div
              className="intro-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
            >
              <a href="#projects" className="view-projects">
                View Projects <span>→</span>
              </a>

              <a href="#contact" className="contact-me">
                Contact <span>✦</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            className="shirisha-portrait"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.2,
              duration: 1.5,
              ease: "easeOut",
            }}
          >
            <img
              ref={portraitRef}
              src="/images/shirisha_walk_in.gif.gif"
              alt="Mudavath Shirisha"
              onLoad={freezePortrait}
              onError={() =>
                console.error(
                  "Portrait image failed to load. Check public/images/"
                )
              }
            />
          </motion.div>
        </section>
      )}

      <motion.a
        href="#home-intro"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.8, duration: 1 }}
      >
        <span>SCROLL DOWN</span>
        <span className="scroll-arrow">↓</span>
      </motion.a>

      <style>{`
        .shirisha-hero {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          height: 100vh;
          overflow: hidden;
          color: #E9E2D8;
          background: #0B0B0B;
          font-family: 'Inter', sans-serif;
        }

        /* Background */
        .hero-background {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at 70% 48%,
              rgba(198, 161, 91, .12),
              transparent 37%
            ),
            radial-gradient(
              ellipse at 48% 95%,
              rgba(114, 82, 44, .13),
              transparent 35%
            ),
            linear-gradient(
              110deg,
              #0B0B0B 0%,
              #171515 48%,
              #0B0B0B 100%
            );
        }

        .burgundy-wave {
          position: absolute;
          pointer-events: none;
          width: 55%;
          height: 30%;
          border: 1px solid rgba(198, 161, 91, .24);
          background: linear-gradient(
            145deg,
            rgba(36, 33, 33, .65),
            rgba(11, 11, 11, .08) 65%,
            transparent
          );
          filter: drop-shadow(
            0 0 12px rgba(198, 161, 91, .12)
          );
        }

        .wave-left {
          top: -12%;
          left: -17%;
          border-radius: 0 0 75% 15%;
          transform: rotate(-17deg);
        }

        .wave-left::after {
          content: "";
          position: absolute;
          inset: 16px 0 0 0;
          border-top: 1px solid rgba(233, 201, 139, .2);
          border-radius: 0 0 75% 15%;
        }

        .wave-right {
          right: -16%;
          bottom: 5%;
          width: 55%;
          height: 25%;
          border-radius: 80% 0 0 0;
          transform: rotate(-12deg);
        }

        .wave-right::after {
          content: "";
          position: absolute;
          inset: 15px 0 0 0;
          border-top: 1px solid rgba(233, 201, 139, .24);
          border-radius: 80% 0 0 0;
        }

        /* Flowing champagne gold animation */
        .gold-light-flow {
          position: absolute;
          top: -20%;
          left: 48%;
          width: 38%;
          height: 135%;
          background: linear-gradient(
            105deg,
            transparent 20%,
            rgba(198, 161, 91, .04) 38%,
            rgba(198, 161, 91, .22) 48%,
            rgba(233, 201, 139, .12) 53%,
            transparent 72%
          );
          filter: blur(22px);
          transform: rotate(8deg);
          animation: goldFlow 9s ease-in-out infinite alternate;
        }

        @keyframes goldFlow {
          0% {
            transform: translateX(-35px) rotate(8deg);
            opacity: .5;
          }
          100% {
            transform: translateX(40px) rotate(2deg);
            opacity: 1;
          }
        }

        /* Portrait halo */
        .portrait-halo {
          position: absolute;
          top: 7%;
          right: 17%;
          width: 27%;
          height: 82%;
          border-left: 4px solid rgba(233, 201, 139, .75);
          border-radius: 50%;
          transform: rotate(8deg);
          filter: blur(1px);
          box-shadow:
            -8px 0 25px rgba(198, 161, 91, .28),
            -20px 0 65px rgba(114, 82, 44, .18);
          animation: haloGlow 5s ease-in-out infinite alternate;
        }

        @keyframes haloGlow {
          from {
            opacity: .55;
            filter: blur(2px);
          }
          to {
            opacity: 1;
            filter: blur(0);
          }
        }

        .hero-floor {
          position: absolute;
          bottom: 13%;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(198, 161, 91, .45) 25%,
            #E9C98B 58%,
            rgba(198, 161, 91, .35) 80%,
            transparent
          );
          box-shadow: 0 0 16px 3px rgba(198, 161, 91, .3);
        }

        /* Header */
        .shirisha-header {
          position: relative;
          z-index: 5;
          width: 90%;
          height: 105px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          border-bottom: 1px solid rgba(198, 161, 91, .13);
        }

        .shirisha-brand {
          display: flex;
          align-items: center;
          gap: 18px;
          text-decoration: none;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(22px, 2.2vw, 34px);
          white-space: nowrap;
        }

        .brand-symbol {
          font-family: Georgia, serif;
          font-size: 55px;
          line-height: 1;
          color: #C6A15B;
        }

        .shirisha-nav {
          display: flex;
          align-items: center;
          gap: clamp(12px, 1.5vw, 22px);
        }

        .shirisha-nav a {
          position: relative;
          padding: 12px 0;
          color: #807A76;
          text-decoration: none;
          font-size: 13px;
          white-space: nowrap;
          transition: color .3s ease;
        }

        .shirisha-nav a:hover,
        .shirisha-nav a.active {
          color: #E9C98B;
        }

        .shirisha-nav a.active::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 2px;
          height: 1px;
          background: #C6A15B;
        }

        .connect-button {
          justify-self: end;
          display: flex;
          align-items: center;
          gap: 17px;
          padding: 12px 22px;
          border: 1px solid #C6A15B;
          border-radius: 40px;
          color: #E9E2D8;
          text-decoration: none;
          font-size: 14px;
          white-space: nowrap;
          transition: background .3s, color .3s;
        }

        .connect-button span {
          color: #E9C98B;
          font-size: 20px;
        }

        .connect-button:hover {
          background: #C6A15B;
          color: #0B0B0B;
        }

        /* Welcome animation */
        .welcome-overlay {
          position: absolute;
          z-index: 4;
          inset: 105px 0 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          text-align: center;
        }

        .welcome-text {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(36px, 6vw, 82px);
          letter-spacing: .015em;
          color: #E9E2D8;
          text-shadow: 0 5px 35px rgba(0, 0, 0, .25);
        }

        .welcome-line {
          display: flex;
          justify-content: center;
          line-height: 1.2;
        }

        .welcome-underline {
          height: 1px;
          margin-top: 32px;
          background: linear-gradient(
            90deg,
            transparent,
            #E9C98B,
            transparent
          );
        }

        /* Main introduction */
        .shirisha-content {
          position: relative;
          z-index: 2;
          width: 80%;
          height: calc(100vh - 125px);
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          align-items: center;
        }

        .shirisha-intro {
          position: relative;
          z-index: 3;
          padding-bottom: 35px;
        }

        .intro-star {
          width: 230px;
          margin-bottom: 18px;
          color: #E9C98B;
          text-align: center;
          font-size: 36px;
          line-height: 1;
        }

        .intro-hello {
          margin-bottom: 8px;
          color: #C6A15B;
          font-size: 14px;
          letter-spacing: 4px;
        }

        .intro-name {
          max-width: 800px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(43px, 5.4vw, 78px);
          font-weight: 400;
          line-height: 1.12;
          white-space: nowrap;
        }

        .intro-role {
          margin-top: 13px;
          color: #E9C98B;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(22px, 2.6vw, 36px);
          font-weight: 400;
          line-height: 1.35;
        }

        .intro-role span {
          margin-left: 8px;
        }

        .intro-divider {
          height: 1px;
          margin-top: 28px;
          background: linear-gradient(
            90deg,
            #C6A15B,
            transparent
          );
        }

        .intro-description {
          margin-top: 25px;
          color: #807A76;
          font-size: clamp(16px, 1.8vw, 23px);
          line-height: 1.7;
        }

        /* Buttons */
        .intro-buttons {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-top: 38px;
        }

        .view-projects,
        .contact-me {
          min-width: 185px;
          min-height: 60px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 0 27px;
          border-radius: 40px;
          text-decoration: none;
          font-size: 16px;
          transition: all .3s ease;
        }

        .view-projects {
          color: #0B0B0B;
          background: linear-gradient(
            110deg,
            #E9C98B,
            #C6A15B
          );
          box-shadow: 0 7px 25px rgba(198, 161, 91, .13);
        }

        .view-projects:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(233, 201, 139, .28);
        }

        .view-projects span {
          font-size: 25px;
        }

        .contact-me {
          color: #E9C98B;
          border: 1px solid #C6A15B;
          background: rgba(36, 33, 33, .35);
        }

        .contact-me:hover {
          background: rgba(198, 161, 91, .12);
          transform: translateY(-4px);
        }

        .contact-me span {
          font-size: 20px;
        }

        /* Portrait - original size and positioning preserved */
        .shirisha-portrait {
          position: relative;
          z-index: 2;
          justify-self: end;
          align-self: end;
          width: min(125%, 650px);
          height: min(88vh, 820px);
          margin-right: -3vw;
          overflow: hidden;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          -webkit-mask-image: linear-gradient(
            to bottom,
            black 0%,
            black 94%,
            transparent 100%
          );
          mask-image: linear-gradient(
            to bottom,
            black 0%,
            black 94%,
            transparent 100%
          );
        }

        .shirisha-portrait img {
          display: block;
          flex: 0 0 auto;
          width: 260%;
          height: 260%;
          max-width: none;
          object-fit: contain;
          object-position: center top;
          filter: drop-shadow(0 10px 30px rgba(0, 0, 0, .22));
        }

        /* Scroll indicator */
        .scroll-indicator {
          position: absolute;
          z-index: 5;
          left: 50%;
          bottom: 20px;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          color: #C6A15B;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 3px;
        }

        .scroll-arrow {
          font-size: 21px;
          animation: scrollFloat 1.6s ease-in-out infinite;
        }

        @keyframes scrollFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(7px);
          }
        }

        /* Tablet */
        @media (max-width: 1050px) {
          .shirisha-header {
            width: 94%;
            grid-template-columns: auto 1fr auto;
            gap: 20px;
          }

          .shirisha-nav {
            justify-content: center;
            gap: 12px;
          }

          .shirisha-nav a {
            font-size: 11px;
          }

          .shirisha-content {
            width: 90%;
            grid-template-columns: 1.1fr .9fr;
          }

          .intro-name {
            white-space: normal;
          }

          .shirisha-portrait {
            width: 100%;
            margin-right: 0;
          }
        }

        /* Mobile */
        @media (max-width: 760px) {
          .shirisha-hero {
            height: auto;
            min-height: 100vh;
          }

          .shirisha-header {
            height: auto;
            min-height: 90px;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 0;
          }

          .brand-symbol {
            font-size: 38px;
          }

          .shirisha-brand {
            font-size: 23px;
          }

          .connect-button {
            padding: 9px 14px;
            font-size: 12px;
          }

          .shirisha-nav {
            order: 3;
            width: 100%;
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            gap: 25px;
            padding: 12px 2px;
            overflow-x: auto;
            overflow-y: hidden;
            white-space: nowrap;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }

          .shirisha-nav::-webkit-scrollbar {
            display: none;
          }

          .shirisha-nav a {
            flex: 0 0 auto;
            font-size: 12px;
          }

          .shirisha-content {
            height: auto;
            min-height: calc(100vh - 150px);
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 60px 0 80px;
          }

          .shirisha-intro {
            padding-bottom: 0;
          }

          .intro-star {
            margin-left: auto;
            margin-right: auto;
          }

          .intro-name {
            white-space: normal;
            font-size: clamp(38px, 10vw, 58px);
          }

          .intro-role span {
            display: block;
            margin-left: 0;
          }

          .intro-divider {
            margin-left: auto;
            margin-right: auto;
          }

          .intro-buttons {
            justify-content: center;
            flex-wrap: wrap;
            gap: 14px;
          }

          .view-projects,
          .contact-me {
            min-width: 155px;
            min-height: 52px;
            font-size: 14px;
          }

          .shirisha-portrait {
            width: min(92%, 430px);
            height: 52vh;
            min-height: 340px;
            margin: 35px auto 0;
          }

          .shirisha-portrait img {
            width: 210%;
            height: 210%;
          }

          .portrait-halo {
            top: 48%;
            right: 15%;
            width: 70%;
            height: 45%;
          }

          .hero-floor {
            bottom: 5%;
          }

          .scroll-indicator {
            display: none;
          }

          .welcome-overlay {
            inset: 125px 0 0;
          }

          .welcome-text {
            font-size: clamp(32px, 8vw, 55px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gold-light-flow,
          .portrait-halo,
          .scroll-arrow {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
