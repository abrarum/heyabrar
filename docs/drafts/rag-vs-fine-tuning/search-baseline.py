"""Local buyer-demo fixture. No model, network, personal data or live permissions."""
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
    CREATE VIRTUAL TABLE policies USING fts5(body, audience UNINDEXED, current UNINDEXED);
    INSERT INTO policies VALUES ('Purchasing policy: office equipment over $500 requires finance approval.', 'staff', '1');
    INSERT INTO policies VALUES ('Purchasing exceptions: send discount disputes to the commercial review desk.', 'buyers', '1');
""")

def results(audiences, current_only=True):
    slots = ", ".join("?" for _ in audiences)
    query = f"SELECT body FROM policies WHERE policies MATCH ? AND audience IN ({slots})"
    if current_only:
        query += " AND current = '1'"
    return [row[0] for row in db.execute(query + " ORDER BY rowid", ('"purchasing"', *audiences))]

assert len(results(["staff"])) == 1
db.execute("UPDATE policies SET current = '0' WHERE audience = 'staff'")
db.execute("INSERT INTO policies VALUES (?, 'staff', '1')", ("Purchasing policy: office equipment over $1,000 requires finance approval.",))
for label, rows in [
    ("Current and archived staff pages", results(["staff"], False)),
    ("Current staff pages", results(["staff"])),
    ("Before simulated removal of buyers group", results(["staff","buyers"])),
    ("After simulated removal of buyers group", results(["staff"])),
]:
    print(label, *rows, sep="\n  ")
assert len(results(["staff"], False)) == 2
assert results(["staff"]) == ["Purchasing policy: office equipment over $1,000 requires finance approval."]
assert len(results(["staff","buyers"])) == 2
