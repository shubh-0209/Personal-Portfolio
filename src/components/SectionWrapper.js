export default function SectionWrapper({ id, children }) {
    return (
      <section id={id} style={{ padding: "4rem 0" }}>
        {children}
      </section>
    );
  }
  