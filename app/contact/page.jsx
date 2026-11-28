
import SiteHeader from "../components/SiteHeader";
import ContactForm from "./contact-form";
import { Suspense } from "react";

export const metadata = {
  title: "Contact | NUVORA",
};

export default function Contact() {
  return (
    <>
      <SiteHeader />

      <section className="subhero">
        <div className="wrap">
          <label>NUVORA / CONTACT</label>
          <h1>
            Let's talk about
            <br />
            <em>your business.</em>
          </h1>
          <p>
            Tell us what you're trying to improve. We'll review your
            message and get back to you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contactgrid">
          <div>
            <h2>
              Every useful solution starts with a <em>problem.</em>
            </h2>
            <p>
              Share a little about your business and the process
              you'd like to make easier.
            </p>
            <b>hello@nuvoratech.in</b>
            <p>
              <small>
                Set up and verify this mailbox before publishing.
              </small>
            </p>
          </div>

          <Suspense fallback={<p>Loading contact form...</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>

      <footer>✳ NUVORA</footer>
    </>
  );
}
