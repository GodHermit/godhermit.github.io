import { clsx } from 'clsx';
import { useTranslations } from 'next-intl';
import { Specimen } from '@/components/botanica/Specimen';
import { TornPaper } from '@/components/editorial/Paper';
import { projects } from '@/content/craft';
import { profile } from '@/content/profile';
import { heightOf, setInPixels } from '@/lib/tupper';
import { EnigmaMachine } from './EnigmaMachine';
import styles from './Projects.module.css';
import { TuringTape } from './TuringTape';

const pixels = setInPixels('OLEH WAS HERE');
const k = heightOf(pixels);

function TupperPlot({ label }: { label: string }) {
  return (
    <div className={styles.figure}>
      <svg
        className={styles.plot}
        viewBox="-0.5 -0.5 107 18"
        shapeRendering="crispEdges"
        role="img"
        aria-label={label}
      >
        <path d="M0 0H106V17H0Z" className={styles.plotFrame} />
        <path
          data-scan=""
          fill="currentColor"
          d={pixels.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')}
        />
      </svg>
      <p className={clsx('annotation', styles.k)} aria-hidden="true">
        k = {k}
      </p>
    </div>
  );
}

export function Projects() {
  const t = useTranslations('projects');

  const links = (
    name: string,
    { live, source }: (typeof projects)[keyof typeof projects]
  ) => (
    <p className={clsx('label', styles.links)}>
      <a href={live} className="ink-link" target="_blank" rel="noreferrer">
        {t('live')}
        <span className="sr-only">: {name}</span>
      </a>
      <a href={source} className="ink-link" target="_blank" rel="noreferrer">
        {t('source')}
        <span className="sr-only">: {name}</span>
      </a>
    </p>
  );

  return (
    <div id="projects" className={styles.projects}>
      <Specimen
        name="leaf"
        sizes="(min-width: 1024px) 9vw, 1px"
        className={styles.leaf}
        depth={-0.08}
        drift={14}
      />
      <header className={styles.header}>
        <h3 className={styles.title}>{t('title')}</h3>
        <p data-lines="">{t('lead')}</p>
        <a
          href={profile.github}
          className="label ink-link"
          target="_blank"
          rel="noreferrer"
        >
          {t('all')}
        </a>
      </header>

      <TornPaper
        stock="lavender"
        seed={287}
        ratio={1.9}
        className={clsx(styles.sheet, styles.enigma)}
      >
        <article className={clsx(styles.study, styles.wide)}>
          <h4 className={styles.name}>{t('enigmaTitle')}</h4>
          <EnigmaMachine />
          <p>{t('enigma')}</p>
          {links(t('enigmaTitle'), projects.enigma)}
        </article>
      </TornPaper>

      <TornPaper
        stock="ivory"
        seed={311}
        ratio={1.1}
        className={clsx(styles.sheet, styles.turing)}
      >
        <article className={styles.study}>
          <h4 className={styles.name}>{t('turingTitle')}</h4>
          <TuringTape />
          <p>{t('turing')}</p>
          {links(t('turingTitle'), projects.turing)}
        </article>
      </TornPaper>

      <TornPaper
        stock="parchment"
        seed={352}
        ratio={1.1}
        className={clsx(styles.sheet, styles.tupper)}
      >
        <article className={styles.study}>
          <h4 className={styles.name}>{t('tupperTitle')}</h4>
          <TupperPlot label={t('tupperFigure')} />
          <p>{t('tupper')}</p>
          {links(t('tupperTitle'), projects.tupper)}
        </article>
      </TornPaper>
    </div>
  );
}
