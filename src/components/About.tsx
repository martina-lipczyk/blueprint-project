import { Link } from "react-router";
import "./About.css";

// describes one of the boxes in the About section
interface AboutFeature {
    icon: string;
    title: string;
    text: string;
    link: string;      // where the button goes
    linkText: string;
}

// the two main parts of the site - kept in a list so we can .map() over them
const features: AboutFeature[] = [
    {
        icon: "🎮",
        title: "Play Games",
        text: "Free browser games you can play right here - no downloads, no sign-ups. Browse by category: Puzzle, Action, Kids and Miscellaneous.",
        link: "/games",
        linkText: "Browse games",
    },
    {
        icon: "💡",
        title: "Wordle Hints",
        text: "Stuck on today's Wordle? Reveal hints one at a time, from vague to specific, so you only see as much as you need.",
        link: "/hints",
        linkText: "Get hints",
    },
];

function About()
{
    return (
        // id="about" lets the scroll transition find this section
        <section className="about" id="about">
            <h2 className="about-title">About Us</h2>

            <p className="about-intro">
                Gaming Gallery is a cozy corner of the internet for casual gamers.
                Play a quick game when you need a break, or get a nudge in the right
                direction on today's puzzle - all in one place.
            </p>

            <div className="about-features">
                {features.map((feature) => (
                    <div className="about-card" key={feature.title}>
                        <span className="about-icon">{feature.icon}</span>
                        <h3>{feature.title}</h3>
                        <p>{feature.text}</p>
                        <Link to={feature.link} className="about-button">{feature.linkText}</Link>
                    </div>
                ))}
            </div>

            <p className="about-footer">
                Made with React + TypeScript for the Blueprint Fellowship.
            </p>
        </section>
    );
}

export default About;