import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";
import { doctor } from "@/data/doctor";

export default function DoctorIntroduction() {
  return (
    <section className="section-padding bg-ivory">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1fr] lg:gap-24">
          <ImageReveal className="relative aspect-[4/5] bg-cream">
            <img
              src={images.home.doctorPortrait}
              alt="Illustrative doctor portrait"
              loading="lazy"
              className="image-cover"
            />

            <div className="absolute bottom-0 left-0 bg-ivory px-6 py-5 md:px-9 md:py-7">
              <h3 className="font-serif text-3xl">
                {doctor.name}
              </h3>

              <p className="mt-1 text-[11px] uppercase tracking-widest text-muted">
                {doctor.designation}
              </p>
            </div>
          </ImageReveal>

          <TextReveal>
            <span className="eyebrow mb-7 text-olive">
              Meet your doctor
            </span>

            <h2 className="display-heading">
              Expertise with
              <br />

              <em className="text-olive">
                a human touch.
              </em>
            </h2>

            <p className="mt-8 max-w-xl text-muted">
              {doctor.description}
            </p>

            <p className="mt-5 max-w-xl text-muted">
              From the first consultation to recovery,
              our approach places understanding,
              communication and individual patient needs
              at the centre of care.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-5 border-y border-black/10 py-7">
              {doctor.expertise.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 text-xs font-medium leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />

                  {item}
                </div>
              ))}
            </div>

            <div className="mt-9">
              <Button href="/about">
                Discover My Approach
              </Button>
            </div>
          </TextReveal>
        </div>
      </Container>
    </section>
  );
}