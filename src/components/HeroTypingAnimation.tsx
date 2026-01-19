import { useState, useEffect } from 'react';

const questions = [
  "Which customer accounts are at risk of churn this week, and why?",
  "Which services breached SLAs in the last 4 weeks?",
  "Which customers exceeded usage limits but weren't billed?",
  "What changed in product usage since yesterday that needs attention?",
];

const resultIndicators = [
  "✓ Judgment produced",
  "✓ Reasoning trace attached",
  "✓ Confidence bounds applied",
];

type Phase = 'typing' | 'synthesizing' | 'showing-results' | 'fading';

export const HeroTypingAnimation = () => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('typing');
  const [visibleResultCount, setVisibleResultCount] = useState(0);

  const currentQuestion = questions[questionIndex];
  const displayedText = currentQuestion.slice(0, charIndex);

  // Typing phase
  useEffect(() => {
    if (phase !== 'typing') return;
    
    if (charIndex < currentQuestion.length) {
      const timeout = setTimeout(() => {
        setCharIndex(prev => prev + 1);
      }, 40 + Math.random() * 30);
      return () => clearTimeout(timeout);
    } else {
      // Done typing, move to synthesizing
      const timeout = setTimeout(() => {
        setPhase('synthesizing');
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [phase, charIndex, currentQuestion.length]);

  // Synthesizing phase - hold for 1.2 seconds
  useEffect(() => {
    if (phase !== 'synthesizing') return;
    
    const timeout = setTimeout(() => {
      setPhase('showing-results');
      setVisibleResultCount(0);
    }, 1200);
    return () => clearTimeout(timeout);
  }, [phase]);

  // Showing results phase - reveal lines sequentially
  useEffect(() => {
    if (phase !== 'showing-results') return;
    
    if (visibleResultCount < resultIndicators.length) {
      const timeout = setTimeout(() => {
        setVisibleResultCount(prev => prev + 1);
      }, 250);
      return () => clearTimeout(timeout);
    } else {
      // All results shown, pause then fade
      const timeout = setTimeout(() => {
        setPhase('fading');
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [phase, visibleResultCount]);

  // Fading phase - transition to next question
  useEffect(() => {
    if (phase !== 'fading') return;
    
    const timeout = setTimeout(() => {
      setQuestionIndex(prev => (prev + 1) % questions.length);
      setCharIndex(0);
      setVisibleResultCount(0);
      setPhase('typing');
    }, 400);
    return () => clearTimeout(timeout);
  }, [phase]);

  const isFading = phase === 'fading';

  return (
    <section>
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
        <div className="max-w-3xl mb-20">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
            Operational reasoning, made executable.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Connect your databases and APIs. Ask real operational questions. Turn expert logic into repeatable,
            auditable decisions.
          </p>
        </div>

        {/* Typing Animation Container */}
        <div className="mt-16">
          <div className={`transition-opacity duration-300 ${isFading ? 'opacity-30' : 'opacity-100'}`}>
            {/* Ask label + question */}
            <div className="mb-6">
              <span className="text-muted-foreground font-mono text-sm">Ask:</span>
              <div className="font-mono text-lg md:text-xl text-foreground mt-2 min-h-[3.5rem] md:min-h-[2rem]">
                {displayedText}
                <span className="inline-block w-0.5 h-5 bg-foreground ml-0.5 animate-pulse" />
              </div>
            </div>

            {/* Synthesizing indicator */}
            <div className="h-6 mb-4">
              {phase === 'synthesizing' && (
                <span className="font-mono text-xs text-muted-foreground/60 animate-fade-in">
                  Synthesizing against connected data + skills…
                </span>
              )}
            </div>

            {/* Result indicators - sequential reveal */}
            <div className="h-20 font-mono text-sm space-y-1">
              {phase === 'showing-results' && (
                <>
                  {resultIndicators.map((indicator, index) => (
                    <div
                      key={index}
                      className={`transition-all duration-200 ${
                        index < visibleResultCount
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 -translate-y-1'
                      } ${
                        index === 0
                          ? 'text-foreground'
                          : index === 1
                          ? 'text-muted-foreground/70'
                          : 'text-muted-foreground/50'
                      }`}
                    >
                      {indicator}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroTypingAnimation;
