"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { StageLayout } from "@/components/layout";
import { StarDecoration } from "@/components/decorations";
import { TicketButton } from "@/components/interactive";
import { OwlMascot } from "@/components/mascot";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Choice {
  id: string;
  text: string;
}

const STORY_THEMES = [
  { id: "forest", emoji: "🌲", label: "Enchanted Forest", prompt: "a magical adventure in an enchanted forest with friendly woodland creatures" },
  { id: "ocean", emoji: "🐠", label: "Ocean Friends", prompt: "an underwater adventure with colorful fish and sea creatures" },
  { id: "space", emoji: "🚀", label: "Space Journey", prompt: "a gentle space adventure to visit friendly planets and stars" },
  { id: "castle", emoji: "🏰", label: "Castle Kingdom", prompt: "a magical castle with a kind princess/prince and helpful dragons" },
  { id: "garden", emoji: "🦋", label: "Magic Garden", prompt: "a secret garden where flowers talk and butterflies grant wishes" },
  { id: "clouds", emoji: "☁️", label: "Cloud Land", prompt: "a fluffy cloud kingdom where dreams come true" },
];

function parseChoices(text: string): { content: string; choices: Choice[] } {
  const choices: Choice[] = [];
  let content = text;

  // Extract choices using regex - handles both [CHOICE_1]: and [ANY_ID]: formats
  const choiceRegex = /\[([A-Z0-9_]+)\]:\s*(.+?)(?=\n\[|\[STORY_END\]|$)/gs;
  let match;
  let choiceIndex = 0;
  while ((match = choiceRegex.exec(text)) !== null) {
    const id = match[1];
    // Skip STORY_END marker
    if (id === "STORY_END") continue;
    choices.push({
      id: String(choiceIndex++),
      text: match[2].trim(),
    });
  }

  // Remove choice markers from content
  content = content.replace(/\n?\[([A-Z0-9_]+)\]:\s*.+?(?=\n\[|\[STORY_END\]|$)/gs, "").trim();
  content = content.replace(/\[STORY_END\]/g, "").trim();

  return { content, choices };
}

export default function StoryPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<"theme" | "story">("theme");
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStory, setCurrentStory] = useState("");
  const [choices, setChoices] = useState<Choice[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStoryEnd, setIsStoryEnd] = useState(false);
  const [owlMood, setOwlMood] = useState<"happy" | "curious" | "excited">("curious");
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (storyRef.current) {
      storyRef.current.scrollTop = storyRef.current.scrollHeight;
    }
  }, [currentStory]);

  const startStory = async (theme: typeof STORY_THEMES[0]) => {
    setPhase("story");
    setIsLoading(true);
    setOwlMood("excited");

    const userMessage: Message = { role: "user", content: `Tell me a story about ${theme.prompt}` };
    setMessages([userMessage]);

    try {
      const response = await fetch("/api/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [userMessage], theme: theme.prompt }),
      });

      if (!response.ok) throw new Error("Failed to start story");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const parsed = JSON.parse(data);
              fullText += parsed.text;
              setCurrentStory(fullText);
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }

      const { content, choices: parsedChoices } = parseChoices(fullText);
      setCurrentStory(content);
      setChoices(parsedChoices);
      setIsStoryEnd(fullText.includes("[STORY_END]"));
      setMessages((prev) => [...prev, { role: "assistant", content: fullText }]);
      setOwlMood("happy");
    } catch (error) {
      console.error("Error starting story:", error);
      setCurrentStory("Oops! Something went wrong. Let's try again!");
      setOwlMood("curious");
    } finally {
      setIsLoading(false);
    }
  };

  const makeChoice = async (choice: Choice) => {
    setIsLoading(true);
    setOwlMood("excited");
    setChoices([]);

    const userMessage: Message = { role: "user", content: `I choose: ${choice.text}` };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setCurrentStory("");

    try {
      const response = await fetch("/api/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error("Failed to continue story");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const parsed = JSON.parse(data);
              fullText += parsed.text;
              setCurrentStory(fullText);
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }

      const { content, choices: parsedChoices } = parseChoices(fullText);
      setCurrentStory(content);
      setChoices(parsedChoices);
      setIsStoryEnd(fullText.includes("[STORY_END]"));
      setMessages((prev) => [...prev, { role: "assistant", content: fullText }]);
      setOwlMood("happy");
    } catch (error) {
      console.error("Error continuing story:", error);
      setCurrentStory("Oops! Something went wrong. Let's try again!");
      setOwlMood("curious");
    } finally {
      setIsLoading(false);
    }
  };

  const startNewStory = () => {
    setPhase("theme");
    setMessages([]);
    setCurrentStory("");
    setChoices([]);
    setIsStoryEnd(false);
    setOwlMood("curious");
  };

  return (
    <StageLayout showValance={false}>
      <StarDecoration count={12} />

      <div className="relative z-10 flex min-h-dvh w-full flex-col items-center px-4 py-8">
        {/* Header */}
        <motion.div
          className="mb-6 flex items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <OwlMascot size="small" mood={owlMood} />
          <h1 className="font-playful text-2xl font-bold text-text-primary sm:text-3xl">
            {phase === "theme" ? "Pick Your Adventure!" : "Story Time"}
          </h1>
        </motion.div>

        <AnimatePresence mode="wait">
          {phase === "theme" ? (
            /* Theme Selection */
            <motion.div
              key="themes"
              className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {STORY_THEMES.map((theme, index) => (
                <motion.button
                  key={theme.id}
                  className="flex flex-col items-center gap-2 rounded-card bg-white/80 p-6 shadow-soft transition-all hover:scale-105 hover:shadow-card active:scale-95"
                  onClick={() => startStory(theme)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-4xl">{theme.emoji}</span>
                  <span className="font-display text-sm font-semibold text-text-primary">
                    {theme.label}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            /* Story Display */
            <motion.div
              key="story"
              className="flex w-full max-w-2xl flex-1 flex-col"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Story Content */}
              <div
                ref={storyRef}
                className="mb-6 flex-1 overflow-y-auto rounded-card bg-white/90 p-6 shadow-card"
                style={{ maxHeight: "50vh" }}
              >
                {isLoading && !currentStory ? (
                  <div className="flex items-center justify-center py-8">
                    <motion.div
                      className="h-8 w-8 rounded-full border-4 border-gold border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="ml-3 font-display text-text-secondary">
                      Creating your story...
                    </span>
                  </div>
                ) : (
                  <motion.p
                    className="whitespace-pre-wrap font-display text-lg leading-relaxed text-text-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {currentStory}
                  </motion.p>
                )}
              </div>

              {/* Choices */}
              {choices.length > 0 && !isLoading && (
                <motion.div
                  className="mb-6 flex flex-col gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-center font-playful text-lg text-text-secondary">
                    What happens next?
                  </p>
                  {choices.map((choice, index) => (
                    <motion.button
                      key={choice.id}
                      className="rounded-button bg-gradient-to-r from-pink to-secondary px-6 py-4 font-display text-base font-semibold text-text-primary shadow-soft transition-all hover:scale-102 hover:shadow-md active:scale-98"
                      onClick={() => makeChoice(choice)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {choice.text}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* Story End */}
              {isStoryEnd && !isLoading && (
                <motion.div
                  className="flex flex-col items-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="font-playful text-xl text-gold">🌟 The End! 🌟</p>
                  <div className="flex gap-4">
                    <TicketButton onClick={startNewStory}>
                      New Story
                    </TicketButton>
                    <TicketButton variant="secondary" onClick={() => router.push("/")}>
                      Go Home
                    </TicketButton>
                  </div>
                </motion.div>
              )}

              {/* Back Button (during story) */}
              {!isStoryEnd && (
                <motion.button
                  className="mt-auto self-center font-display text-sm text-text-muted underline-offset-2 hover:text-text-secondary hover:underline"
                  onClick={startNewStory}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  ← Choose a different adventure
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StageLayout>
  );
}
