"use client";
import Image from "next/image";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeader } from "../components/ui";
import { IMAGES, REQUIREMENTS } from "../data";
export function Requirements() {
  return (
    <section id="requirements" className="rb-sec rb-paper" aria-labelledby="rb-req-title">
      <div className="rb-wrap">
        <SectionHeader num="03" label="Requirements" title="Bring these and you are set."
          intro="Our rental requirements ensure a safe, smooth, and hassle-free booking experience. All renters are expected to comply with our rental policies and verification process before vehicle release. Submit all required details through our official Facebook Business Page Messenger; your submission will be reviewed within 15 minutes, after which a booking confirmation will be sent." />
        <Reveal>
          <div className="rb-ticket">
            <div className="rb-ticket__stub">
              <Icon name="license" size={36} />
              <p id="rb-req-title" className="rb-display">Renter checklist</p>
              <p className="rb-small">Admit one rider. Valid for any M&amp;D South rental.</p>
            </div>
            <ol className="rb-ticket__list">
              {REQUIREMENTS.map((r, i) => (
                <li key={r.title} className="rb-req">
                  <span className="rb-req__n ms-2">{i + 1}</span>
                  <div><h3 className="rb-h3">{r.title}</h3><p>{r.text}</p></div>
                </li>
              ))}
                        </ol>
          </div>
        </Reveal>
        <Reveal className="rb-refs" delay={1}>
          <Image className="rb-refs__img" src={IMAGES.acceptedIds} width={1152} height={864}
            alt="Acceptable IDs: National ID, SSS ID, Passport, Company ID, Valid Student ID, NBI Clearance, Postal ID and UMID. Surrender one valid ID for the duration of the rental."
            sizes="(min-width:768px) 560px, 100vw" loading="lazy" />
          <Image className="rb-refs__img" src={IMAGES.foreignReq} width={1152} height={864}
            alt="Requirements for foreign nationals: valid passport, driver's license, hotel booking and flight ticket."
            sizes="(min-width:768px) 560px, 100vw" loading="lazy" />
        </Reveal>
      </div>
    </section>
  );
}
