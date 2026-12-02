import React from 'react';
import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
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
      <div className="zg-container-narrow">
        <Reveal>
          <Card variant="feature" padding="lg">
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
          </Card>
        </Reveal>
      </div>
    </section>
  );
};
