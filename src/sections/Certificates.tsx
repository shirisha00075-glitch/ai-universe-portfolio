
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BrainCircuit,
  Sparkles,
  ExternalLink,
  GraduationCap,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const certificates = [
  {
    number: "01",
    title: "AI Agents",
    issuer: "Hugging Face",
    description:
      "Learning the foundations of AI agents and how intelligent systems can perform tasks using tools and workflows.",
    icon: BrainCircuit,
    category: "ARTIFICIAL INTELLIGENCE",
    certificateUrl: "/certificates/hugging-face-ai-agents.jpg.webp",
  },
  {
    number: "02",
    title: "AI Fundamentals",
    issuer: "IBM SkillsBuild",
    description:
      "Exploring core artificial intelligence concepts, applications and the role of AI in modern technology.",
    icon: Sparkles,
    category: "AI FUNDAMENTALS",
    certificateUrl: "/certificates/ibm-ai-fundamentals.pdf",
  },
];

export default function Certificates() {
  const [fileStatus, setFileStatus] = useState<Record<string, boolean | null>>({
    "01": null,
    "02": null,
  });

  useEffect(() => {
    let active = true;

    const verifyFiles = async () => {
      const results = await Promise.all(
        certificates.map(async (certificate) => {
          try {
            const response = await fetch(certificate.certificateUrl, {
              method: "HEAD",
              cache: "no-cache",
            });

            return {
              number: certificate.number,
              exists: response.ok,
            };
          } catch {
            return {
              number: certificate.number,
              exists: false,
            };
          }
        })
      );

      if (active) {
        setFileStatus((previous) => {
          const updated = { ...previous };

          results.forEach((result) => {
            updated[result.number] = result.exists;
          });

          return updated;
        });
      }
    };

    verifyFiles();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">
        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="certificates-eyebrow">
            <Award size={15} />
            LEARNING & ACHIEVEMENTS
          </span>

          <h2>
            Certifications &<span>Learning.</span>
          </h2>

          <p>
            Every certification represents a step forward in my journey
            of learning, exploring and growing in technology.
          </p>
        </motion.div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => {
            const Icon = certificate.icon;
            const status = fileStatus[certificate.number];

            return (
              <motion.article
                className="certificate-card"
                key={certificate.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >
                <div className="certificate-top">
                  <span>{certificate.number} / CERTIFICATE</span>
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <div className="certificate-icon">
                  <GraduationCap size={30} strokeWidth={1.4} />
                </div>

                <span className="certificate-category">
                  {certificate.category}
                </span>

                <h3>{certificate.title}</h3>

                <span className="certificate-issuer">
                  Issued by {certificate.issuer}
                </span>

                <p>{certificate.description}</p>

                <div className="certificate-bottom">
                  <span>CONTINUOUS LEARNING</span>
                  <ExternalLink size={18} />
                </div>

                <div className="certificate-verification">
                  {status === true ? (
                    <>
                      <CheckCircle2 size={15} />
                      <span>Certificate file verified</span>
                    </>
                  ) : status === false ? (
                    <>
                      <AlertCircle size={15} />
                      <span>Check certificate file location</span>
                    </>
                  ) : (
                    <span>Verifying certificate...</span>
                  )}
                </div>

                <a
                  className="certificate-view"
                  href={certificate.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${certificate.title} certificate`}
                >
                  <span>VIEW CERTIFICATE</span>
                  <ArrowUpRight size={17} />
                </a>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="certificates-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Sparkles size={19} />
          <span>Learning today. Building tomorrow.</span>
        </motion.div>
      </div>

      <style>{`
        .certificates-section {
          position: relative;
          isolation: isolate;
          width: 100%;
          padding: 125px 8% 120px;
          overflow: hidden;
          color: #E9E2D8;
          background: #0B0B0B;
          font-family: 'Inter', sans-serif;
        }

        .certificates-section::before {
          content: "";
          position: absolute;
          z-index: -1;
          right: -180px;
          top: 15%;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(198, 161, 91, .08);
          border-radius: 50%;
          box-shadow:
            0 0 0 50px rgba(198, 161, 91, .018),
            0 0 0 100px rgba(198, 161, 91, .012);
          pointer-events: none;
        }

        .certificates-container {
          max-width: 1350px;
          margin: 0 auto;
        }

        .certificates-heading {
          max-width: 720px;
          margin-bottom: 65px;
        }

        .certificates-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #C6A15B;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
        }

        .certificates-eyebrow svg {
          color: #E9C98B;
        }

        .certificates-heading h2 {
          margin-top: 23px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(40px, 5.5vw, 70px);
          font-weight: 400;
          line-height: 1.2;
        }

        .certificates-heading h2 span {
          color: #C6A15B;
          font-style: italic;
        }

        .certificates-heading > p {
          max-width: 560px;
          margin-top: 20px;
          color: #807A76;
          font-size: 15px;
          line-height: 1.9;
        }

        .certificates-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .certificate-card {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 460px;
          padding: 32px;
          overflow: hidden;
          border: 1px solid rgba(198, 161, 91, .18);
          border-radius: 5px;
          background:
            radial-gradient(
              circle at 100% 0%,
              rgba(198, 161, 91, .09),
              transparent 45%
            ),
            #242121;
          transition:
            transform .35s ease,
            border-color .35s ease,
            background .35s ease;
        }

        .certificate-card:hover {
          transform: translateY(-6px);
          border-color: rgba(233, 201, 139, .55);
          background: #292524;
        }

        .certificate-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #C6A15B;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .certificate-top svg {
          color: #E9C98B;
        }

        .certificate-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 62px;
          height: 62px;
          margin-top: 32px;
          border: 1px solid rgba(198, 161, 91, .35);
          border-radius: 50%;
          color: #E9C98B;
          background: rgba(198, 161, 91, .07);
          transition: transform .35s ease;
        }

        .certificate-card:hover .certificate-icon {
          transform: rotate(-8deg) scale(1.05);
        }

        .certificate-category {
          margin-top: 25px;
          color: #C6A15B;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.7px;
        }

        .certificate-card h3 {
          margin-top: 12px;
          color: #E9E2D8;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 30px;
          font-weight: 500;
        }

        .certificate-issuer {
          margin-top: 8px;
          color: #E9C98B;
          font-size: 12px;
        }

        .certificate-card > p {
          margin-top: 17px;
          color: #A39A93;
          font-size: 13px;
          line-height: 1.9;
        }

        .certificate-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 25px;
          color: #807A76;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .certificate-bottom svg {
          color: #C6A15B;
        }

        .certificate-verification {
          display: flex;
          align-items: center;
          gap: 8px;
          min-height: 20px;
          margin-top: 15px;
          color: #C6A15B;
          font-size: 11px;
        }

        .certificate-view {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-top: 12px;
          padding: 14px 15px;
          border: 1px solid rgba(198, 161, 91, .5);
          color: #E9C98B;
          background: rgba(198, 161, 91, .08);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          text-decoration: none;
          cursor: pointer;
          transition:
            background .3s ease,
            color .3s ease,
            border-color .3s ease;
        }

        .certificate-view:hover {
          color: #0B0B0B;
          background: #C6A15B;
          border-color: #C6A15B;
        }

        .certificates-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          margin-top: 55px;
          color: #807A76;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 17px;
          font-style: italic;
        }

        .certificates-note svg {
          color: #C6A15B;
        }

        @media (max-width: 850px) {
          .certificates-section {
            padding: 95px 6%;
          }

          .certificates-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .certificates-section {
            padding: 80px 6%;
          }

          .certificates-heading {
            margin-bottom: 40px;
          }

          .certificates-heading h2 {
            font-size: 42px;
          }

          .certificate-card {
            min-height: 430px;
            padding: 25px;
          }

          .certificate-card h3 {
            font-size: 27px;
          }

          .certificates-note {
            font-size: 15px;
          }
        }
      `}</style>
    </section>
  );
}
