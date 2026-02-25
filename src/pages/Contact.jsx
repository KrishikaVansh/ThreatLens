function Contact() {
  return (
    <div className="page">
      <h2>Contact Us</h2>
      <form className="form">
        <input placeholder="Your Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message" rows="4" />
        <button type="button">Send</button>
      </form>
    </div>
  );
}

export default Contact;