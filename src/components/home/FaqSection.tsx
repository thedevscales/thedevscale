'use client';

import { useState } from 'react';
import type { HomeContent } from '@/content/home';
import styles from './FaqSection.module.scss';

interface FaqSectionProps {
  data: HomeContent['faq'];
}

export function FaqSection({ data }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(data.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className={styles.faq} aria-labelledby="faq-heading">
      <div className={styles.faq__inner}>
        <div className={styles.faq__layout}>
          <header className={styles.faq__header}>
            <p className={styles.faq__eyebrow}>{data.eyebrow}</p>
            <h2 id="faq-heading" className={styles.faq__heading}>
              {data.heading}
            </h2>
            <p className={styles.faq__intro}>{data.intro}</p>
          </header>

          <div className={styles.faq__list}>
            {data.items.map((item) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id} className={styles.faq__item}>
                  <h3 className={styles['faq__question-heading']}>
                    <button
                      id={triggerId}
                      type="button"
                      className={styles.faq__trigger}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span>{item.question}</span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className={`${styles.faq__icon} ${isOpen ? styles['faq__icon--open'] : ''}`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className={styles.faq__panel}
                  >
                    <p className={styles.faq__answer}>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
