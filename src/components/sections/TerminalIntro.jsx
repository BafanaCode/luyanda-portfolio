import { useEffect, useState } from 'react';
import { terminalInit } from '../../data/profile.js';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const { command, steps } = terminalInit;

/**
 * Progressive terminal initialization sequence: types the command line quickly,
 * reveals the status lines one by one, and keeps a blinking cursor on completion.
 */
export default function TerminalIntro() {
  const [charCount, setCharCount] = useState(() => (prefersReducedMotion() ? command.length : 0));
  const [stepCount, setStepCount] = useState(() => (prefersReducedMotion() ? steps.length : 0));
  const commandDone = charCount >= command.length;
  const allDone = commandDone && stepCount >= steps.length;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let timer;
    let chars = 0;
    let shown = 0;

    const revealStep = () => {
      shown += 1;
      setStepCount(shown);
      if (shown < steps.length) {
        timer = setTimeout(revealStep, 170);
      }
    };

    const typeChar = () => {
      chars += 1;
      setCharCount(chars);
      if (chars < command.length) {
        timer = setTimeout(typeChar, 18);
      } else {
        timer = setTimeout(revealStep, 180);
      }
    };

    timer = setTimeout(typeChar, 220);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="terminal-intro" aria-label="Developer profile initialization">
      <p className="terminal-intro__cmd">
        <span>{command.slice(0, charCount)}</span>
        {!commandDone && <span className="cursor cursor--solid" aria-hidden="true" />}
      </p>
      {steps.slice(0, stepCount).map((step, i) => {
        const isLast = i === stepCount - 1;
        return (
          <p key={step.text} className={`terminal-intro__line ${step.tag === 'READY' ? 'is-ready' : ''}`}>
            <span className="terminal-intro__tag">[ {step.tag} ]</span> {step.text}
            {commandDone && isLast && <span className={`cursor ${allDone ? '' : 'cursor--solid'}`} aria-hidden="true" />}
          </p>
        );
      })}
    </div>
  );
}
