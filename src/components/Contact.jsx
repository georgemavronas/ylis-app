import "../styles/Contact.css";

const contactInfo = [
  { icon: "📞", label: "Τηλέφωνο", value: "ΤΗΛΕΦΩΝΟΟΟ", href: "tel:ΤΗΛΕΦΩΝΟΟΟ" },
  { icon: "✉️", label: "Email", value: "EMAIL@ylis.gr", href: "mailto:EMAIL@ylis.gr" },
  { icon: "📍", label: "Διεύθυνση", value: "ΔΙΕΥΘΥΝΗΗΗ", href: null },
  { icon: "🕘", label: "Ώρες λειτουργίας", value: "Δευ - Παρ: 08:00 - 17:00", href: null },
];

function Contact() {
  return (
    <>
      <section className="contact-hero">
        <p className="contact-eyebrow">Επικοινωνία</p>
        <h1 className="contact-title">Ας μιλήσουμε για το έργο σας</h1>
        <p className="contact-subtitle">
          Καλέστε μας, στείλτε μας email ή επισκεφτείτε μας στο γραφείο.
          Είμαστε εδώ για να σας βοηθήσουμε.
        </p>
      </section>

      <section className="contact-details">
        <div className="contact-grid">
          {contactInfo.map((item) => {
            const CardTag = item.href ? "a" : "div";
            return (
              <CardTag
                key={item.label}
                {...(item.href ? { href: item.href } : {})}
                className="contact-card"
              >
                <span className="contact-card-icon">{item.icon}</span>
                <p className="contact-card-label">{item.label}</p>
                <p className="contact-card-value">{item.value}</p>
              </CardTag>
            );
          })}
        </div>
      </section>

      <section className="contact-map">
        <iframe
          className="contact-map-frame"
          src="https://www.google.com/maps?q=Athens%2C%20Greece&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Χάρτης τοποθεσίας YLIS"
        />
      </section>
    </>
  );
}

export default Contact;
