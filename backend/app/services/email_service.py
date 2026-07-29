import os
import smtplib
from email.mime.text import MIMEText
from dotenv import load_dotenv

load_dotenv()

class EmailService:
    @staticmethod
    def send_notification(name: str, email: str, message: str) -> bool:
        # Retrieve settings from env
        smtp_server = os.getenv("SMTP_SERVER")
        smtp_port = os.getenv("SMTP_PORT")
        sender_email = os.getenv("SENDER_EMAIL")
        sender_password = os.getenv("SENDER_PASSWORD")
        receiver_email = os.getenv("RECEIVER_EMAIL")

        subject = f"New Portfolio Contact Message from {name}"
        body = f"Name: {name}\nEmail: {email}\n\nMessage:\n{message}"
        
        msg = MIMEText(body)
        msg["Subject"] = subject
        msg["From"] = sender_email or "no-reply@portfolio.com"
        msg["To"] = receiver_email or "owner@portfolio.com"

        # If SMTP configuration is missing, print/log the message to console as fallback
        if not all([smtp_server, smtp_port, sender_email, sender_password, receiver_email]):
            print(f"\n--- [MOCK EMAIL SENT] ---\nTo: {receiver_email or 'Owner'}\nSubject: {subject}\nBody:\n{body}\n-------------------------\n")
            return True

        try:
            with smtplib.SMTP(smtp_server, int(smtp_port)) as server:
                server.starttls()
                server.login(sender_email, sender_password)
                server.send_message(msg)
            return True
        except Exception as e:
            print(f"Failed to send email: {e}")
            return False
