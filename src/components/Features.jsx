import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="features">
      <FeatureCard 
        title="Custom Aesthetic Themes"
        description="Choose visually rich layouts crafted for artists and designers."
      />
      <FeatureCard 
        title="Showcase Without Limits"
        description="Upload paintings, sketches, photography, and digital art effortlessly."
      />
      <FeatureCard 
        title="Express Your Unique Style"
        description="Personalize colors, typography, and layouts to match your creative identity."
      />
    </section>
  );
}

export default Features;
