import sqlite3
import os

def init_db():
    db_path = os.path.join(os.path.dirname(__file__), "portfolio.db")
    schema_path = os.path.join(os.path.dirname(__file__), "schema.sql")
    seed_path = os.path.join(os.path.dirname(__file__), "seed.sql")

    # Connect/create the database
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    # Read and execute schema
    print("Running schema.sql...")
    with open(schema_path, "r", encoding="utf-8") as f:
        cursor.executescript(f.read())

    # Read and execute seed data
    print("Running seed.sql...")
    with open(seed_path, "r", encoding="utf-8") as f:
        cursor.executescript(f.read())

    conn.commit()
    conn.close()
    print("Database portfolio.db successfully initialized!")

if __name__ == "__main__":
    init_db()
