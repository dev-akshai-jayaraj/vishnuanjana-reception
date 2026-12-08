import { useEffect, useRef, useState } from "react";
import Couple from "./components/Couple";
import Evening from "./components/Evening";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Invitation from "./components/Invitation";
import Music from "./components/Music";
import { play as playMusic } from "./lib/music";

// Deep links such as ...#evening skip the palace doors.
const startOpen = () => Boolean(window.location.hash && window.location.hash !== "#");

export default function App() {
  const [opened, setOpened] = useState(startOpen);
  const main = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !opened);
    if (!opened) return;
    main.current?.focus({ preventScroll: true });
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [opened]);

  const open = () => {
    playMusic(); // inside the tap, so browsers allow sound
    setOpened(true);
  };

  return (
    <>
      <Intro opened={opened} onOpen={open} />
      <Music visible={opened} />
      <main ref={main} tabIndex={-1} inert={!opened} className={opened ? "is-open" : ""}>
        <Hero />
        <Invitation />
        <Couple />
        <Evening />
        <Gallery />
        <Footer />
      </main>
    </>
  );
}
