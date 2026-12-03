import CategoryView from "./CategoryView";

export default function Skill() {
  return (
    <CategoryView
      category="Skill/Level"
      title="🔥 Skill & Level"
      subtitle="Test your timing & reflexes"
      themeClass="skill-meadow"
      decorations={["☁️", "☁️", "🐇", "🌱", "🐇", "🌼"]}
    />
  );
}
