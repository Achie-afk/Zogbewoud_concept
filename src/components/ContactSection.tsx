import React from 'react';
import { Mail, MessageCircle, ArrowUpRight, Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Reveal } from './InteractiveElements';
import { Button, Card, Label } from './ui';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;

  return (
    <section
      id={contact.id}
      aria-labelledby="contact-heading"
      className="zg-section"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div className="zg-container">
        <Reveal>
          <Card variant="feature" padding="lg">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <Label as="p" variant="eyebrow" className="mb-3">
                  {contact.eyebrow}
                </Label>
                <h2 id="contact-heading" className="max-w-xl" style={{ color: 'var(--ink)' }}>
                  {contact.title}
                </h2>

                {/* TODO: Vul de echte reactietijd in werkdagen in */}
                <p className="zg-lead mt-4">
                  {contact.subtitlePrefix}
                  <span className="font-medium" style={{ color: 'var(--ink)' }}>
                    {contact.responseTimePlaceholder}
                  </span>
                  {contact.subtitleSuffix}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    href={contact.email.href}
                    variant="primary"
                    size="md"
                    magnetic
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contact.email.label}</span>
                  </Button>

                  {/* TODO: Vervang het WhatsApp-nummer 31600000000 door het echte nummer */}
                  <Button
                    href={contact.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    magnetic
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{contact.whatsapp.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
                  </Button>
                </div>

                <Label
                  as="div"
                  variant="muted"
                  className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
                >
                  <span>E-mail: {contact.email.address}</span>
                  <span aria-hidden="true">·</span>
                  {/* TODO: Vervang de WhatsApp-plaatshouder door het echte 06-nummer */}
                  <span>WhatsApp: {contact.whatsapp.displayPlaceholder}</span>
                </Label>
              </div>

              <div
                className="lg:col-span-5 border-t pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h3 style={{ color: 'var(--ink)' }}>{contact.expectationsTitle}</h3>
                <ul className="mt-4 space-y-3.5">
                  {contact.expectations.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 zg-body"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};
