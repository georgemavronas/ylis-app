import "../styles/Contact.css";

const mapUrl =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("Πλαστήρα Νικολάου 24, Νέα Σμύρνη 17121") +
  "&output=embed";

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

      <section className="contact-main">
        <div className="contact-layout">
          <dl className="contact-list">
            <div className="contact-item">
              <dt>Τηλέφωνο</dt>
              <dd>
                <a href="tel:+302103000235">2103000235</a>
              </dd>
            </div>

            <div className="contact-item">
              <dt>Email</dt>
              <dd>
                <a href="mailto:info@ylis.gr">info@ylis.gr</a>
              </dd>
            </div>

            <div className="contact-item">
              <dt>Διεύθυνση</dt>
              <dd>
                Πλαστήρα Νικόλαου 24
                <br />
                Νέα Σμύρνη Αττική 17121
              </dd>
            </div>

            <div className="contact-item">
              <dt>Ώρες λειτουργίας</dt>
              <dd>Δευ - Παρ: 08:00 - 17:00</dd>
            </div>
          </dl>

          <iframe
            className="contact-map"
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Χάρτης τοποθεσίας YLIS"
          />
        </div>
      </section>
    </>
  );
}

export default Contact;
