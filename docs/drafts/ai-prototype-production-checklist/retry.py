"""Local, synthetic retry drill. Run with Python 3 and Ollama qwen3.5:4b."""
import json
import os
import sqlite3
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

model = "qwen3.5:4b"
prompt = ("Extract the one assigned task as a single line: name, action, deadline. "
          "No commentary. Notes: Mia will send the revised proposal by Friday. "
          "A discount was discussed but nobody agreed to offer one.")
job = "meeting-17"

def event(**fields):
    print(json.dumps(fields, ensure_ascii=False), flush=True)

def attempt(db, policy, failure):
    conn = sqlite3.connect(db)
    row = conn.execute("SELECT draft FROM drafts WHERE job=?", (job,)).fetchone()
    if row and policy == "reuse":
        event(action="return saved draft", output=row[0])
        return
    with urlopen(Request("http://127.0.0.1:11434/api/chat", data=json.dumps({
        "model": model, "messages": [{"role": "user", "content": prompt}],
        "stream": False, "think": False, "options": {"temperature": 0, "num_predict": 80}
    }).encode(), headers={"Content-Type": "application/json"}), timeout=120) as response:
        result = json.load(response)
    draft = result["message"]["content"].strip()
    assert draft and result["done_reason"] == "stop", result
    event(action="generated", output=draft, output_tokens=result["eval_count"])
    with conn:
        conn.execute("INSERT INTO drafts VALUES (?,?)", (job, draft))
        conn.execute("INSERT INTO ledger VALUES (?,1)", (job,))
        if failure == "before":
            os._exit(42)
    if failure == "after":
        os._exit(42)
    event(action="returned new draft", output=draft)

if len(sys.argv) > 1:
    attempt(*sys.argv[1:])
else:
    event(date=datetime.now(timezone.utc).isoformat(), model=model, prompt=prompt,
          job=job, units="simulated app credits, no money or payment API")
    for policy, failure, expected in [("rerun","after",2), ("reuse","after",1), ("reuse","before",1)]:
        with tempfile.TemporaryDirectory() as root:
            db = str(Path(root) / "test.sqlite")
            conn = sqlite3.connect(db)
            conn.executescript("CREATE TABLE drafts(job,draft); CREATE TABLE ledger(job,credits);")
            for number, interrupt in enumerate([failure, "none"], 1):
                event(policy=policy, interrupt=interrupt, attempt=number)
                proc = subprocess.run([sys.executable, __file__, db, policy, interrupt])
                assert proc.returncode == (42 if number == 1 else 0)
                count = conn.execute("SELECT count(*) FROM drafts").fetchone()[0]
                credits = conn.execute("SELECT coalesce(sum(credits),0) FROM ledger").fetchone()[0]
                event(exit_code=proc.returncode, saved_drafts=count, credits_used=credits)
                assert count == credits == (expected if number == 2 else int(failure == "after"))
            conn.close()
