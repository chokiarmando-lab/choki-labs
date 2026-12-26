import Link from "next/link";
import AnimatedLogo from "@/components/sections/AnimatedLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/Button";
import GreetingWord from "./greeting-word";
import { ArrowRightIcon } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-28">
      <div className="max-w-lg space-y-6">
        <Badge
          variant="outline"
          className="bg-card rounded-full text-green-700 dark:text-green-400"
        >
          Available
        </Badge>

        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <GreetingWord />I am Choki
        </h1>

        <p className="text-muted-foreground text-xl font-medium sm:text-2xl">
          Data Science &amp; Full-Stack Developer
        </p>

        <p className="text-muted-foreground text-base">
          I work on data science projects and also build full-stack web
          applications.
        </p>

        <div className="flex items-center gap-2.5 pt-2">
          <Button
            variant="outline"
            className="h-11 rounded-full px-4 text-base"
            render={<a href="/cv.pdf" download />}
            nativeButton={false}
          >
            Download CV
          </Button>

          <Button
            className="h-11 gap-2 rounded-full px-4 text-base"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Let&apos;s connect
            <ArrowRightIcon className="size-4" />
          </Button>
        </div>
      </div>

      <AnimatedLogo
        src="/DeLonge.png"
      />
    </section>
  );
};

export default HeroSection;