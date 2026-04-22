import Button from "../Button/Button";
import styles from "./Contact.module.css";
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { useState } from "react";

const ContactForm = () => {
  const [name, setName] = useState("name");
  const [email, setEmail] = useState("support@dosomecoding.com");
  const [text, setText] = useState("Subscribe to this channel");

  const onSubmit = (event) => {
    event.preventDefault();
    console.log(name, email, text);
  };

  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
          <Button
            text="VIA SUPPORT CHAT"
            icon={<MdMessage fontSize="24px" />}
          />
          <Button
            text="VIA CALL"
            icon={<FaPhoneAlt fontSize="24px" />}
          />
        </div>

        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<HiMail fontSize="24px" />}
        />

        <form onSubmit={onSubmit}>
          <div className={styles.form_control}>
            <fieldset className={styles.fieldset}>
              <legend>Name</legend>
              <input type="text" name="name" />
            </fieldset>
          </div>

          <div className={styles.form_control}>
            <fieldset className={styles.fieldset}>
              <legend>Email</legend>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </fieldset>
          </div>

          <div className={styles.form_control}>
            <fieldset className={styles.fieldset}>
              <legend>Text</legend>
              <textarea
                name="text"
                rows="8"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </fieldset>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "end",
            }}
          >
            <Button text="SUBMIT BUTTON" type="submit" />
          </div>


        </form>
      </div>

      <div className={styles.contact_image}>
        <img src="/contact.svg" alt="contact" />
      </div>
    </section>
  );
};

export default ContactForm;