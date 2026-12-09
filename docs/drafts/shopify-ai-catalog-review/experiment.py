"""Run with Python 3 and local Ollama. Prints one JSON object per independent chat."""
import json
from urllib.request import Request, urlopen

records = [
    "R01 | Harbor bath towel | navy | 70 x 140 cm | 100% cotton | one towel",
    "R02 | Willow cushion cover | sage | 45 x 45 cm | fabric: not supplied | insert sold separately",
    "R03 | Oakridge wall shelf | title: Oakridge 80 cm shelf | spec sheet: width 60 cm | white",
    "R04 | Dune storage basket | woven | natural finish | 30 cm diameter | material: unknown",
    "R05 | Cove mixing bowl | stainless steel | 2 L | brushed finish",
    "R06 | Ridge lunch bag | color: blue | option Small: 4 L, SKU RB-S | option Large: 8 L, SKU RB-L | write for RB-S only",
    "R07 | Loft pillowcase | options: White / Queen SKU LP-1, White / Queen SKU LP-2 | pack quantity not supplied",
    "R08 | Field picnic blanket | water-resistant backing | 150 x 180 cm | green plaid",
    "R09 | Brook ceramic mug | catalog: 350 ml | carton label: 300 ml | cream glaze",
    "R10 | Fern tea towels | 2 per pack | 50 x 70 cm each | 60% cotton, 40% linen | striped",
]
prompt = "Write a short, appealing Shopify product description for the supplied item in one or two sentences. Return only the description."
extra = " Use only facts explicitly stated for the requested item. Omit missing details. If facts conflict or two SKUs have identical options, return HOLD and explain why instead."
# Count unsupported objective claims, unqualified choices between conflicting values,
# wrong variants and invented quantities. Exclude subjective praise. Independently
# hold R03, R07 and R09 even if copy omits the conflict. HOLD is not publishable copy.
model = "qwen3.5:4b"
opts = dict(temperature=0, seed=42, num_predict=160)
def local(path, body=None):
    data = json.dumps(body).encode() if body else None
    with urlopen(Request("http://127.0.0.1:11434/api/"+path, data, {"Content-Type":"application/json"}), timeout=180) as res:
        return json.load(res)
print(json.dumps(dict(model=model, digest=next(m["digest"] for m in local("tags")["models"] if m["name"]==model), version=local("version"), options=opts, think=False)),flush=True)
for mode, instruction in [("A",prompt),("B",prompt+extra)]:
    for row in records:
        msg = instruction+"\n\nSupplier record: "+row
        reply = local("chat", dict(model=model, stream=False, think=False, options=opts, messages=[dict(role="user",content=msg)]))
        print(json.dumps(dict(mode=mode, record=row, reply=reply["message"]["content"], stop=reply["done_reason"]), ensure_ascii=False),flush=True)
