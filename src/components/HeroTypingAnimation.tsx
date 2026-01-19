import { useState, useEffect } from 'react';

const questions = [
  "Which customer accounts are at risk of churn this week, and why?",
  "Which services breached SLAs in the last 4 weeks?",
  "Which customers exceeded usage limits but weren't billed?",
  "What changed in product usage since yesterday that needs attention?",
];

const resultIndicators = [
  "✓ Judgment produced",
  "✓ Reasoning trace available",
  "✓ Confidence bounds applied",
];

export const HeroTypingAnimation = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [showSynthesizing, setShowSynthesizing] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const currentQuestion = questions[currentQuestionIndex];
    
    if (isTyping) {
      if (displayedText.length < currentQuestion.length) {
        // Type next character
        const timeout = setTimeout(() => {
          setDisplayedText(currentQuestion.slice(0, displayedText.length + 1));
        }, 40 + Math.random() * 30); // Slight randomness for natural feel
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, show result after brief pause
        setIsTyping(false);
        const timeout = setTimeout(() => {
          setShowSynthesizing(true);
          setTimeout(() => {
            setShowSynthesizing(false);
            setShowResult(true);
          }, 800);
        }, 300);
        return () => clearTimeout(timeout);
      }
    } else if (showResult) {
      // Pause on completed question, then fade and move to next
      const timeout = setTimeout(() => {
        setIsFading(true);
        setTimeout(() => {
          setDisplayedText('');
          setShowResult(false);
          setIsFading(false);
          setIsTyping(true);
          setCurrentQuestionIndex((prev) => (prev + 1) % questions.length);
        }, 400);
      }, 1200);
      return () => clearTimeout(timeout);
    }
  }, [displayedText, isTyping, showResult, currentQuestionIndex]);

  const currentResultIndex = currentQuestionIndex % resultIndicators.length;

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
              {showSynthesizing && (
                <span className="font-mono text-xs text-muted-foreground/60">
                  Synthesizing against connected data + skills…
                </span>
              )}
            </div>

            {/* Result indicators */}
            <div className="h-20 font-mono text-sm space-y-1">
              {showResult && (
                <>
                  <div className="text-foreground">{resultIndicators[currentResultIndex]}</div>
                  <div className="text-muted-foreground/70">
                    {resultIndicators[(currentResultIndex + 1) % resultIndicators.length]}
                  </div>
                  <div className="text-muted-foreground/50">
                    {resultIndicators[(currentResultIndex + 2) % resultIndicators.length]}
                  </div>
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
