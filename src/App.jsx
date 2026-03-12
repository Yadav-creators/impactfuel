const UIC_URL = "https://detgen.in/verify.impactfuel.in/";

export default function App() {
  return (
    <main className="app">
      <iframe
        title="Impact Fuel UIC Verification"
        src={UIC_URL}
        className="uic-frame"
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <noscript>
        JavaScript is required to load this page. Open{" "}
        <a href={UIC_URL}>{UIC_URL}</a>.
      </noscript>
    </main>
  );
}
