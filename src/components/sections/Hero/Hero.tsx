import Link from "next/link";
import { Container } from "@/components/common/Container";
import styles from "./Hero.module.scss";
import type { HeroProps } from "./Hero.types";

export function Hero({ title, subtitle, ctaLabel, ctaHref }: HeroProps) {
  return (
    <section className={styles.hero}>
      <Container>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {ctaLabel && ctaHref && (
          <Link href={ctaHref} className={styles.cta}>
            {ctaLabel}
          </Link>
        )}
      </Container>
    </section>
  );
}
