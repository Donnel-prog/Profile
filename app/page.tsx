import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import Frameworks from "./components/Frameworks";
import Gallery from "./components/Gallery";
import Skills from "./components/Skills";
import Journey from "./components/journey";
import Scene from "./components/Scene";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

export default function Home() {
    return (
        <main className="relative min-h-screen">
            <Preloader />
            <Scene />
            <Navigation />

            <div className="relative z-10">
                <Hero />
                <Profile />
                <Frameworks />
                <Gallery />
                <Skills />
                <Journey />
                <Footer />
            </div>
        </main>
    );
}
