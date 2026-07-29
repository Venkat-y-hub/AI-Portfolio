from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    # Server configuration
    PORT: int = 5000
    HOST: str = "0.0.0.0"

    # Database configuration
    DATABASE_URL: str = "sqlite:///./portfolio.db"

    # Security
    SECRET_KEY: str = "dev_secret_key_change_me_in_production"

    # External integrations
    GITHUB_USERNAME: Optional[str] = None
    
    # SMTP Email Configuration
    SMTP_SERVER: Optional[str] = None
    SMTP_PORT: Optional[int] = None
    SENDER_EMAIL: Optional[str] = None
    SENDER_PASSWORD: Optional[str] = None
    RECEIVER_EMAIL: Optional[str] = None

    # Load configuration from .env file
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
