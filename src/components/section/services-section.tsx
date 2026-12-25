import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function ServicesSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Services</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
            What I can build for you
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
            One person from idea to launch: design, development, hosting and
            the automation around it.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto w-full">
        {DATA.services.map((service, id) => (
          <BlurFade
            key={service.title}
            delay={BLUR_FADE_DELAY * 12 + id * 0.05}
            className="h-full"
          >
            <div className="flex h-full flex-col gap-3 rounded-xl border bg-background p-5 ring-2 ring-border/20">
              <div className="flex size-9 items-center justify-center rounded-lg border bg-muted">
                <service.icon className="size-4 text-foreground" aria-hidden />
              </div>
              <h3 className="font-semibold leading-none">{service.title}</h3>
              <p className="text-sm text-muted-foreground text-pretty">
                {service.description}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
      <div className="flex justify-center">
        <Link
          href={`mailto:${DATA.contact.email}?subject=${encodeURIComponent("Project inquiry")}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Tell me about your project
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
