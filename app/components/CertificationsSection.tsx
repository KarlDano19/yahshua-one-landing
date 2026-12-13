import Image from "next/image";
import Link from "next/link";
import styles from "./CertificationsSection.module.css";

const STANDARDS = [
  {
    name: "SOC 2 Type II",
    covers: "Security controls, checked by an independent audit.",
    image: "/SOC2 TYPE 2.png",
    width: 359,
    height: 357,
  },
  {
    name: "ISO 27001",
    covers: "A certified information-security management system.",
    image: "/ISO27001-certificate-logo-4 (1).png",
    width: 474,
    height: 474,
  },
  {
    name: "GDPR",
    covers: "The EU standard we hold ourselves to for handling personal data.",
    image: "/EU GDPR.png",
    width: 278,
    height: 274,
  },
];

const BIR_SEAL = "/BIR Registration Seal Badge_1.png";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className={`section section--sheet ${styles.section}`}
    >
      <div className="container">
        <div className={styles.grid}>
          <div>
            <p className="runhead">On record</p>
            <h2 id="certifications-heading" className="display d-md">
              Registered with the BIR. <em>Audited for security.</em>
            </h2>
            <figure className={styles.seal}>
              <Image
                src={BIR_SEAL}
                alt="BIR registration seal"
                width={1545}
                height={2000}
                sizes="132px"
                className={styles.sealImg}
              />
              <figcaption>
                <span className={styles.sealTitle}>BIR registered</span>
                <span className="small">Bureau of Internal Revenue, Republic of the Philippines</span>
                <Link
                  prefetch={false}
                  href={encodeURI(BIR_SEAL)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="textlink"
                  style={{ fontSize: 14.5, marginTop: 8 }}
                >
                  View the seal <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </Link>
              </figcaption>
            </figure>
          </div>

          <table className={styles.ledger}>
            <caption className="sr-only">Security and privacy standards</caption>
            <thead>
              <tr>
                <th scope="col" className="ledger-head">
                  Standard
                </th>
                <th scope="col" className="ledger-head">
                  What it covers
                </th>
                <th scope="col" className="ledger-head">
                  <span className="sr-only">Badge</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {STANDARDS.map((s) => (
                <tr key={s.name}>
                  <th scope="row">
                    <span className={styles.std}>
                      <Image
                        src={s.image}
                        alt=""
                        width={s.width}
                        height={s.height}
                        sizes="40px"
                        className={styles.logo}
                      />
                      {s.name}
                    </span>
                  </th>
                  <td>{s.covers}</td>
                  <td>
                    <Link
                      prefetch={false}
                      href={encodeURI(s.image)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="textlink"
                    >
                      Badge <span aria-hidden="true">↗</span>
                      <span className="sr-only">: view the {s.name} badge (opens in a new tab)</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
