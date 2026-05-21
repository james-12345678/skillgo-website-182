import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";

const Index = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen overflow-x-hidden" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.03) 0%, transparent 50%, rgba(251, 191, 36, 0.03) 100%)'}}>
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            {/* Label */}
            <div className="mb-6">
              <p className="text-sm sm:text-base lg:text-lg font-semibold text-logo-blue tracking-wide uppercase">
                The Global AI Talent Market
              </p>
            </div>

            {/* Headline */}
            <div className="mb-8">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                We don't just show what talent built.
                <br />
                <span className="bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">
                  We prove how they think.
                </span>
              </h1>
            </div>

            {/* Subheadline */}
            <div className="mb-10 max-w-2xl mx-auto">
              <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
                Skillgo.africa is the global AI talent market that verifies thought process — not just output. Through structured project interviews, we surface the signals employers worldwide can't find anywhere else.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg"
              >
                <Link to="/register-cohort" className="flex items-center justify-center">
                  Apply to the Incubator
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-logo-gold text-logo-gold hover:bg-logo-gold/5 px-8 py-6 text-base font-bold"
              >
                Hire Verified AI Talent
              </Button>
            </div>

            {/* Stats Bar */}
            <div className="p-8 rounded-lg bg-gradient-to-r from-logo-blue/5 to-logo-gold/5 border border-logo-gold/30">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent mb-2">
                    1.6M
                  </p>
                  <p className="text-sm sm:text-base text-foreground/70">
                    Open AI roles globally, fewer than 520K qualified candidates
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent mb-2">
                    $4.6T
                  </p>
                  <p className="text-sm sm:text-base text-foreground/70">
                    Projected value of the global AI market by 2030
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent mb-2">
                    70%
                  </p>
                  <p className="text-sm sm:text-base text-foreground/70">
                    Employers say AI hiring is their biggest challenge today
                  </p>
                </div>
              </div>
            </div>

            {/* Who We Serve Card */}
            <div className="mt-8 max-w-5xl mx-auto">
              <div className="p-8 rounded-lg bg-gradient-to-br from-white via-logo-blue/5 to-logo-gold/5 border-2 border-transparent bg-clip-padding" style={{backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, rgb(59, 130, 246, 0.1), rgb(251, 191, 36, 0.1))', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box'}}>
                <h3 className="text-lg font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent mb-6 text-center">Who We Serve</h3>
                <div className="text-sm text-center space-y-2" style={{display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '12px', width: 'fit-content', margin: '0 auto'}}>
                  <span className="text-logo-blue font-bold mt-3">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Job seekers:</span> Build a living portfolio, get hired faster.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Recruiters:</span> Reduce bad hires by verifying real human‑AI collaboration.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Entrepreneurs:</span> Turn ideas into working products quickly.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Final-year students:</span> Gain real-world, job-ready AI skills.</span>

                  <span className="text-logo-blue font-bold">✓</span>
                  <span className="text-foreground text-left"><span className="font-semibold text-logo-blue">Career switchers:</span> Transition into AI product roles confidently.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-12">
              See SkillGo in Action
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="rounded-lg h-48 sm:h-64 overflow-hidden shadow-sm">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fa8248156080b48459a332d26e8ec1c3d%2Fe88bc0f123cc41588f2f0a69a0ab5c4d?format=webp&width=800&height=1200"
                  alt="Why Choose SkillGo - Key features display"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg h-48 sm:h-64 overflow-hidden shadow-sm">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fa8248156080b48459a332d26e8ec1c3d%2F734db10b93e84855821da5f7cb8cc749?format=webp&width=800&height=1200"
                  alt="Team collaboration with Evolving CV and AI features"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              {user ? (
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-logo-blue to-logo-gold hover:from-logo-blue/90 hover:to-logo-gold/90 text-white px-8 py-6 text-base font-bold shadow-lg"
                >
                  <Link to="/forensic-app" className="flex items-center justify-center">
                    Stop Claiming. Start Proving.
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-logo-blue text-logo-blue hover:bg-logo-blue/5 px-8 py-6 text-base font-bold"
                >
                  <Link to="/signin" className="flex items-center justify-center">
                    Stop Claiming. Start Proving.
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <div className="bg-slate-50 dark:bg-slate-900/50 py-6 sm:py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <p className="text-center text-xs sm:text-sm text-slate-900 dark:text-foreground font-medium">
            <span className="font-semibold">Disclaimer:</span> GitHub is a trademark of GitHub, Inc. Skillgo Verify Ltd is not affiliated with or endorsed by GitHub, Inc.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Index;
