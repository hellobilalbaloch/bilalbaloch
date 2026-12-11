import React from 'react';

const EMAIL = 'bilalbalochwork@gmail.com'; // Replace with your Gmail address

const ELSEWHERE_LINKS = [
  {
    label: 'github.com/hellobilalbaloch',
    href: 'https://github.com/hellobilalbaloch',
  },
];

export default function ContactLinksSection() {
  return (
    <section
      id="contact"
      className="bg-[#f7f6f2] text-[#1c1c1c] py-16 px-5 sm:px-8"
    >
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight bg-[#f5e79e] px-2 py-0.5 rounded-[2px]">
            Contact
          </h2>
          <p className="text-sm text-[#525252]">
            
          </p>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-lg font-semibold text-[#1c1c1c]">Email</h3>
          <p>
            <a
              href={`mailto:${EMAIL}`}
              className="text-sm text-[#262626] underline underline-offset-4 decoration-[#a3a3a3] hover:decoration-[#1c1c1c] transition"
            >
              {EMAIL}
            </a>
          </p>
          <p className="text-sm text-[#404040] pt-1">Hyderabad, Sindh</p>
          <p className="text-sm text-[#404040] pt-1">
            If you want to say{' '}
            <a
              href={`mailto:${EMAIL}?subject=Hello`}
              className="underline underline-offset-4 decoration-[#a3a3a3] hover:decoration-[#1c1c1c] transition"
            >
              hi
            </a>
            , you probably should.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          <h3 className="text-lg font-semibold text-[#1c1c1c]">Elsewhere</h3>
          <ul className="space-y-2">
            {ELSEWHERE_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#262626] underline underline-offset-4 decoration-[#a3a3a3] hover:decoration-[#1c1c1c] transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}