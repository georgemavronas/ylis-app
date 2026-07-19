import ServiceCard from "./ServiceCard";
import ScrollArrow from "./ScrollArrow";
import "../styles/Services.css";

const services = [
  {
    title: "Πώληση Ακινήτων",
    text: "Βρίσκουμε τον κατάλληλο αγοραστή ή το ιδανικό ακίνητο για εσάς, με διαφάνεια σε κάθε βήμα της διαδικασίας.",
  },
  {
    title: "Ποιότητα, Ασφάλεια και Κανονιστική Συμμόρφωση Έργων",
    text: "Διασφαλίζουμε ότι κάθε έργο πληροί τα πρότυπα ποιότητας, ασφάλειας και τις ισχύουσες κανονιστικές απαιτήσεις.",
  },
  {
    title: "Διοίκηση και Διαχείριση Τεχνικών Έργων",
    text: "Οργανώνουμε και επιβλέπουμε κάθε φάση του έργου, από τον προγραμματισμό έως την ολοκλήρωση, με συνέπεια.",
  },
  {
    title: "Τεχνικός Σχεδιασμός, Μελέτες και Αδειοδοτήσεις",
    text: "Εκπονούμε μελέτες και αναλαμβάνουμε τις απαραίτητες αδειοδοτήσεις για να ξεκινήσει σωστά το έργο σας.",
  },
  {
    title: "Κατασκευή και Ανάπτυξη Ακινήτων",
    text: "Υλοποιούμε κατασκευαστικά έργα και αναπτύξεις ακινήτων με ποιοτικά υλικά και τήρηση χρονοδιαγράμματος.",
  },
];

function Services({ variant = "page" }) {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <p className="services-eyebrow">Υπηρεσίες</p>
        <h2 className="services-title">Τι κάνουμε</h2>
        <p className="services-subtitle">
          Από τη μελέτη έως την παράδοση, αναλαμβάνουμε κάθε φάση του έργου
          σας με συνέπεια και τεχνογνωσία.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            text={service.text}
          />
        ))}
      </div>

      {variant === "home" && <ScrollArrow to="#about" label="Μετάβαση στο Γιατί εμάς" />}
    </section>
  );
}

export default Services;
