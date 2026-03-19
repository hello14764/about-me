import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joe Tate | AI Implementation • Brand Logic • Full-Stack Operator",
  description: "I help companies stop talking about AI and start using it to compress time. Builder by nature, visionary by trade.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Hero Section */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Joe Tate
        </h1>
        <p className="text-xl md:text-2xl text-cyan-400 font-semibold">
          AI Implementation • Brand Logic • Full-Stack Operator
        </p>
      </section>

      {/* The Pitch */}
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-slate-300">THE PITCH</h2>
        <p className="text-lg leading-relaxed text-slate-300">
          I help companies stop talking about AI and start using it to compress time. 
          I am a builder by nature and a visionary by trade—specializing in high-stakes 
          technical execution that most shops won&apos;t touch. Whether it&apos;s a physical 
          product or a digital workflow, I solve for the result.
        </p>
      </section>

      {/* The AI Logic */}
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-cyan-400">THE AI LOGIC: HOW I IMPLEMENT</h2>
        <p className="text-lg leading-relaxed text-slate-300 mb-8">
          Most companies have &quot;Identity Friction&quot;—their goals and their processes 
          don&apos;t align. I fix that by implementing AI where it actually moves the needle:
        </p>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <span className="text-cyan-400 font-bold">• The Pause:</span>
            <span className="text-slate-300">We stop the &quot;shiny object&quot; chasing to audit the actual workflow.</span>
          </div>
          <div className="flex gap-4">
            <span className="text-cyan-400 font-bold">• The Goal:</span>
            <span className="text-slate-300">We define the 1% of AI tools that will solve 80% of your bottlenecks.</span>
          </div>
          <div className="flex gap-4">
            <span className="text-cyan-400 font-bold">• The Process:</span>
            <span className="text-slate-300">I iterate fast. Using a &quot;Vibe Coding&quot; approach (Next.js + AI-native development), I build and deploy custom solutions that integrate into your specific business logic.</span>
          </div>
        </div>
      </section>

      {/* Proof of Execution */}
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-slate-300">PROOF OF EXECUTION</h2>
        
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">Scale & Exit</h3>
            <p className="text-slate-300">
              Founded and scaled a company to $1.5M in its first fiscal year at age 27. 
              Later executed a 7-year strategic build and successful exit.
            </p>
          </div>
          
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">Technical Engineering</h3>
            <p className="text-slate-300">
              Achieved &quot;impossible&quot; physical branding results—from microscopic DNA helix 
              embroidery to technical thread engineering on premium leather.
            </p>
          </div>
          
          <div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">Modern Stack</h3>
            <p className="text-slate-300">
              Top 1% AI power user. I build projects using Next.js and the latest 
              LLM-orchestration tools to automate high-level business functions.
            </p>
          </div>
        </div>
      </section>

      {/* What I'm Building */}
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-slate-300">WHAT I&apos;M BUILDING</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">For Small Companies</h3>
            <p className="text-slate-300">
              I act as a fractional &quot;Chief of AI,&quot; identifying where manual processes 
              are burning cash and replacing them with automated logic.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">For AI Builders</h3>
            <p className="text-slate-300">
              I provide the &quot;Visionary Layer.&quot; I translate complex tech into high-end 
              brand identities and user-centric execution.
            </p>
          </div>
        </div>
      </section>

      {/* Skills / Stack */}
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-slate-300">THE STACK</h2>
        <div className="flex flex-wrap gap-3">
          {["Next.js", "TypeScript", "Supabase", "Stripe", "React Native", "AI/LLM", "OpenClaw", "Vercel", "Vibe Coding"].map((skill) => (
            <span 
              key={skill}
              className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-full text-slate-300 text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* The Human Side */}
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold mb-6 text-slate-300">THE HUMAN SIDE</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">The Long Game</h3>
            <p className="text-slate-300">
              I&apos;ve been a builder my whole life. I&apos;ve gone from having no experience 
              to outperforming professional contractors in home renovation, and from &quot;no money&quot; 
              to successful exits.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">The Foundation</h3>
            <p className="text-slate-300">
              Deeply obsessed with staying at the edge of the AI curve while staying grounded 
              in my family. I&apos;m playing for the long haul—in business, in tech, and at home.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-3xl mx-auto px-6 py-16 border-t border-slate-800 text-center">
        <h2 className="text-2xl font-bold mb-6 text-slate-300">LET&apos;S BUILD</h2>
        <div className="space-y-4">
          <a 
            href="mailto:joe@logoclothingshop.com" 
            className="block text-xl text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            joe@logoclothingshop.com
          </a>
          <a 
            href="https://github.com/hello14764" 
            target="_blank"
            rel="noopener noreferrer"
            className="block text-xl text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            github.com/hello14764
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-6 py-8 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Joe Tate. All rights reserved.</p>
      </footer>
    </main>
  );
}
