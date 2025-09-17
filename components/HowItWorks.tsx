import { Upload, Shield, Coins, Users } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Upload,
      title: "UPLOAD",
      description: "NGOs upload geo-tagged drone footage and biomass data from restoration sites",
      detail: "Comprehensive data collection including orthomosaics, site photos, and community agreements",
      color: "text-secondary",
      bgColor: "bg-green-500/10"
    },
    {
      icon: Shield,
      title: "VERIFY", 
      description: "Scientific partners validate data against satellite imagery and carbon models",
      detail: "NCCR scientists ensure data integrity and prevent fraud through rigorous verification",
      color: "text-primary",
      bgColor: "bg-gray-500/10"
    },
    {
      icon: Coins,
      title: "TOKENIZE",
      description: "Verified carbon tonnes are minted as unique, tradable Blue Carbon Tokens (BCTs)",
      detail: "Blockchain-secured tokens with immutable verification records and transparent provenance",
      color: "text-coral",
      bgColor: "bg-orange-400/10"
    },
    {
      icon: Users,
      title: "FUND",
      description: "Corporations purchase BCTs, funding restoration and rewarding communities",
      detail: "Direct impact funding with transparent allocation to restoration projects and local communities",
      color: "text-accent",
      bgColor: "bg-green-400/10"
    }
  ];

  return (
    <section className="py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-6">
            The Journey of a <span className="text-orange-500 bg-gradient-ocean bg-clip-text">Carbon Credit</span>
          </h2>
          <p className="text-xl text-gray-600 text-muted-foreground max-w-3xl mx-auto">
            From coastal restoration to verified impact - see how BlueBlock transforms environmental action into tradable value
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="group relative">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-border to-transparent z-0"></div>
                )}
                
                <div className="relative z-10 bg-card border rounded-2xl p-8 shadow-card hover:shadow-eco transition-all duration-300 group-hover:scale-105">
                  {/* Icon */}
                  <div className={`${step.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:animate-glow-pulse`}>
                    <IconComponent className={`w-8 h-8 ${step.color}`} />
                  </div>

                  {/* Step Number */}
                  <div className="text-sm font-display font-semibold text-muted-foreground mb-2">
                    STEP {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Detail */}
                  <p className="text-sm text-muted-foreground/80 leading-relaxed">
                    {step.detail}
                  </p>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Impact Statement */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-br from-orange-400 to-blue-500 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Transparent. Verifiable. Impactful.
            </h3>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Every Blue Carbon Token represents real, measurable impact on coastal ecosystem restoration, 
              with full blockchain transparency from mangrove to marketplace.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;