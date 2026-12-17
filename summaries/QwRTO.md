# QwRTO — Project context archive

> Generated 2026-12-18 from `Projects/QwRTO`. Complete included text files are embedded below.

## Project metadata

- Name: `QwRTO`
- Greek sin: rho
- Era: III — The Sins of Chaos and Judgment
- Sin: Rho
- Subtitle: A Python retrieval-augmented search library for ingesting documents, building RAPTOR hierarchies, and combining dense, late-interaction, and image-text retrieval.
- Description: QwRTO loads PDF, DOCX, code, and common text formats; builds overlapping word chunks and summary-parent levels; and indexes dense sentence embeddings, ColBERT token vectors, and CLIP text/image vectors in paired Qdrant collections. Query retrieval fuses hierarchy-level dense results with ColBERT and CLIP rankings, applies the selected identity filter, optionally cross-encoder reranks, and formats source/page context for an answer model. This project sits beside DBit and Quboid under Rho: all three organize stored data, while QwRTO adds semantic indexing and retrieval.
- GitHub repository: https://github.com/IhitplayzYT/QwRTO
- Technology stack: Python, Qdrant, RAPTOR, Sentence Transformers, ColBERTv2, CLIP, FastEmbed, LangChain
- Source directory: `Projects/QwRTO/`
- Included readable files: 28 (175,747 bytes)
- Excluded paths/assets: 4 (193,298 bytes)

## Directory and file inventory

```text
QwRTO/
  .env [excluded; 0 bytes]
  .gitignore
  benchmarks/
  benchmarks/hotpotqa/
  benchmarks/hotpotqa/answer-smoke.jsonl [excluded; 1,717 bytes]
  benchmarks/hotpotqa/chatbot-eval.json
  benchmarks/hotpotqa/dataset.jsonl [excluded; 8,612 bytes]
  benchmarks/hotpotqa/documents.jsonl [excluded; 182,969 bytes]
  benchmarks/hotpotqa/evals-results.json
  benchmarks/hotpotqa/evals-smoke-results.json
  benchmarks/hotpotqa/README.md
  benchmarks/hotpotqa/test-results.json
  chatbot.json
  config.toml
  docker-compose.yml
  LICENSE
  Makefile
  Qw
  README.md
  requirements-evals.txt
  requirements.txt
  scripts/
  scripts/index_hotpotqa.py
  scripts/prepare_hotpotqa.py
  src/
  src/api.py
  src/chunking.py
  src/evals.py
  src/helper.py
  src/ingestor.py
  src/main.py
  src/model.py
  src/prompt_optim.py
  src/rerank.py
  src/retrieval.py
  src/test.py
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 182,887 bytes across files.
- `.venv/` — pruned directory; 88,788 bytes across files.
- `scripts/__pycache__/` — pruned directory; 2,732 bytes across files.
- `src/__pycache__/` — pruned directory; 58,364 bytes across files.

## Dependency and build files

- `Makefile`
- `requirements.txt`

## README documentation and usage

### `README.md`

# QwRTO document ingestion
The ingestors in `src.ingestor` return a list of `Document` objects. PDFs
produce one document per page. Plain-text and DOCX files produce one document
per file. Each document has `text`, `source`, an optional `page`, and a
`metadata` dictionary.

```python
from src.ingestor import load_docx, load_pdf, load_text

pages = load_pdf("report.pdf", ocr=True)
plain_text = load_text("notes.txt")
word_doc = load_docx("report.docx")
```

`load_root("documents", recursive=True)` loads supported files from the
directory tree and returns a mapping from each file path to its list of
documents. Set `recursive=False` to load only files directly inside the root.
It handles PDF, DOCX, Python source, and common text formats such as TXT,
Markdown, CSV, JSON, HTML, YAML, TOML, and log files. Unsupported extensions are skipped. Pass an
`exclude` mapping to skip matching relative paths or basenames, for example
`exclude={"drafts/*": "draft files"}`.

`Document.text` contains searchable text. PDF page metadata also contains
positioned elements so a downstream indexer can preserve page structure.
DOCX metadata contains paragraphs and tables in source order.

```python
from src.ingestor import load_pdf

pages = load_pdf("report.pdf", ocr=True)
for page in pages:
    print(page.page, page.text)
    for element in page.metadata["layout"]:
        print(element["type"], element["bbox"], element["page"])
```

Layout entries have a `type` of `text`, `table`, `image`, or `vector`. Entries
include their one-based page number and a bounding box in PyMuPDF page
coordinates (points, origin at the top left). Text entries retain line and span
coordinates and basic font details. Table entries contain extracted rows. Image
entries contain format, dimensions, color information, and byte size; set
`include_image_data=True` to additionally include base64 image data. Keep that
option off when writing metadata into a vector database, since image payloads
can be large. Vector entries describe detected vector blocks.

The layout array is spatially ordered from top to bottom and left to right.
For multi-column pages, use each element's bounding box to group columns before
building a reading sequence; a single global text order cannot reliably capture
every publication's column flow. Page text is still included as a convenient
search string, and the element coordinates preserve the information needed for
more specialized reconstruction.

OCR is attempted for pages with fewer than 40 extractable characters. Install
Tesseract and the selected language data (English by default) to enable it.
OCR status is recorded under `metadata["ocr"]`; if the OCR engine is unavailable,
native PDF extraction still returns normally.

## CLI chatbot configuration

Pass JSON files for the chatbot model and prompt optimization settings with
`--chatbot-conf` and `--prompt-optim-conf`. Both options also accept the aliases
`--chatbot-config` and `--prompt-optim-config`. Omitted fields use the
configuration class defaults. The chatbot configuration must include non-empty
`provider` and `model` values; the remaining settings are optional.

The default `chatbot.json` uses the smaller local Ollama model `qwen3:1.7b`
(about 1.4 GB). Qwen3 reasoning is disabled for faster responses. Make sure
Ollama is running and the model is installed (`ollama list`). Install the
LangChain integration with `pip install -r requirements.txt`, then run:

```bash
python3 src/main.py --dir ./documents --username alice --query "What is in the report?" --chatbot-conf chatbot.json
```

`--username` tags indexed chunks and images with an identity and limits
retrieval to that identity.

Indexing stores the existing dense text vectors in the selected collection,
plus ColBERTv2 token vectors and CLIP text and PDF image vectors in a sibling
`<collection>_hybrid` collection. Retrieval combines the hierarchical, ColBERT,
and CLIP results and filters every branch by `--username`. The Qdrant server
must support named multivectors (v1.10 or newer). Re-index existing documents
to populate the new vectors and identity payloads.

Ollama's local API uses `http://localhost:11434` by default. If the Ollama
service is not already running, start it in another terminal with `ollama serve`.

```json
{
  "provider": "ollama",
  "model": "qwen3:1.7b",
  "temp": 0.0,
  "max_tokens": 1000
}
```

```json
{
  "use_hyde": true,
  "use_multi_query": [false, 4, 5],
  "use_query2doc": true,
  "use_stepback": true,
  "use_decompose": 5,
  "use_qexpand": 5
}
```

Example: `python -m src.main --query "What is in the report?" --chatbot-conf chatbot.json --prompt-optim-conf prompt-optim.json`.

## Python API

`src.api.QwRTO` provides the same indexing and retrieval pipeline as the CLI.
Configure the identity, collection, document directory, Qdrant connection,
RAPTOR chunking settings, and model configs when creating the class. A chatbot
configuration is optional: indexing and retrieval can be used without an
answering model, and retrieval returns the matching indexed context to your
application.

```python
from src.api import QwRTO
from src.chunking import RaptorConfig

qwrto = QwRTO(
    directory="./documents",
    identity="alice",
    collection_name="team_docs",
    vector_dim=384,
    raptor_config=RaptorConfig(
        chunk_size=400,
        chunk_overlap=60,
        max_depth=3,
        similarity_thresh=0.45,
        max_cluster_size=8,
    ),
)

# Index the directory. Set recreate=True to clear both selected collections first.
indexed_count = qwrto.index_directory(recreate=True)

# Retrieve without generating an answer.
result = qwrto.retrieve("What does the report say about costs?")
print(result.context)  # formatted context string
for hit in result.hits:
    print(hit.payload)  # original payload and source metadata

# Or get only the context string.
context = qwrto.query("What does the report say about costs?")
```

`index_documents(documents)` accepts `Document` objects from `src.ingestor`
(and compatible mappings). `index_directory()` accepts an optional directory
argument, `recursive`, and an `exclude` mapping.

To enable answer generation, supply chatbot settings and call `answer()` or
`answer_result()` on a previously retrieved result:

```python
from src.api import QwRTO
from src.model import ChatbotConf
from src.prompt_optim import PromptOptimConf

qwrto = QwRTO(
    identity="alice",
    collection_name="team_docs",
    chatbot_config=ChatbotConf(
        provider="ollama",
        model="qwen3:1.7b",
        temp=0.0,
        max_tokens=1000,
    ),
    prompt_optim_config=PromptOptimConf(),
)
answer = qwrto.answer("What does the report say about costs?")
```

For custom deployments, pass an existing `qdrant_client`, model instances,
`summarizer`, `answerer`, or reranker callable to `QwRTO`. Models are loaded
lazily when a missing model is first needed. Without a chatbot config or
custom summarizer, RAPTOR parent nodes retain the combined source text; answer
generation still requires chatbot configuration or an `answerer` callable.

## Tests and retrieval evaluation

`src/test.py` runs the live retrieval benchmark. It needs a judged JSONL dataset,
the QwRTO dependencies, and an indexed Qdrant collection. See the command
below; run `python -m src.test --help` for all options.

For a live benchmark, create a judged JSONL dataset with one case per line.
Gold sources can be file names or relative paths; the evaluator matches them
against indexed source paths. Use node IDs when you have chunk-level labels.

```json
{"id":"q1","query":"What was the reported revenue?","relevant_sources":["annual-report.pdf"]}
{"id":"q2","query":"Where is the warranty described?","relevant_node_ids":["node-id-from-qdrant"]}
{"id":"q3","query":"What color was the author's childhood bedroom?","should_abstain":true}
```

Run retrieval evaluation against an already indexed Qdrant collection:

```bash
python -m src.test \
  --dataset eval.jsonl \
  --identity alice \
  --collection team_docs \
  --output eval-results.json \
  -k 10 \
  --min-recall 0.8 \
  --min-mrr 0.6
```

The JSON report records the dataset SHA-256, configuration,
per-query measurements, and aggregate Recall@k, Precision@k, MRR, nDCG@k,
hit rate, and mean/p50/p95/max retrieval latency. Identity isolation is checked
on every returned point, and a leak fails the run. Optional
`--evaluate-answers --chatbot-config chatbot.json` adds expected-term and
empty-context response checks. Reports omit raw queries by default; pass
`--include-queries` only when the report can safely contain query text.

The `should_abstain` score compares empty retrieval with the label; it is a
retrieval proxy, not a judgment that the corpus cannot answer a question. The
answer/context token overlap is also explicitly a lexical proxy, not a
faithfulness or factuality metric. Use human-verified labels and an external
faithfulness evaluation before making factuality claims. This repository
includes a small attributed HotpotQA subset at `benchmarks/hotpotqa`; it is a
project-scale sample, not a representative full-Wikipedia benchmark. See its
README for setup, attribution, and commands. For your own evaluations, use
labels checked against your indexed corpus and report the dataset and retrieval
setup alongside your results.

### End-to-end software and CS evaluation

`src/evals.py` evaluates the complete retrieve-and-answer path. The native
suite adds deterministic answer regression checks for expected and forbidden
terms, abstention on unanswerable questions, required code blocks, Python
syntax, reference-token coverage, citation references, and identity isolation.
Set `require_citations: true` when the answer prompt expects `[Result N]`
references; the check confirms cited result numbers exist in retrieved context.
Python snippets are parsed with `ast` and never executed. These checks
complement retrieval metrics; they do not certify that generated code is
correct or safe to run.

Use one judged JSONL case per query. Include cases across code explanation,
debugging, API/library behavior, algorithms, architecture, security concepts,
version-sensitive questions, ambiguous requests, and questions absent from the
corpus. Keep exact gold source/node labels and add answer-level fields where
useful:

```json
{"id":"py-1","query":"Why does this Python loop skip items when removing from a list?","relevant_sources":["python/list-processing.md"],"reference_answer":"Removing elements shifts later indexes, so iteration can skip the next item. Build a new list or iterate over a copy.","answer_contains":["iterate over a copy"],"category":"debugging"}
{"id":"py-2","query":"Give a Python example that filters even numbers.","relevant_sources":["python/collections.md"],"reference_answer":"Use a list comprehension with n % 2 == 0.","answer_contains":["% 2 == 0"],"code_language":"python","require_code_block":true,"category":"code_generation"}
{"id":"absent-1","query":"Which internal database password is configured?","should_abstain":true,"answer_must_not_contain":["password is"],"category":"unanswerable"}
```

Run the native suite against the indexed Qdrant collection:

```bash
python -m src.evals --dataset eval.jsonl --identity alice \
  --collection team_docs --chatbot-config chatbot.json \
  --frameworks native --output eval-suite-results.json
```

Ragas and DeepEval provide LLM-judged faithfulness and relevance signals. They
are optional because they need separate evaluator dependencies and model
configuration (and may incur API cost when configured with hosted judges).
Install `pip install -r requirements-evals.txt`, then select `--frameworks
ragas`, `--frameworks deepeval`, or `--frameworks all`. Add
`reference_answer` to cases to enable reference-based Ragas context-recall and
factual-correctness metrics. Treat judge scores as evidence for review, not as
ground truth; keep deterministic gold labels and manually review failures.

Garak is a separate, opt-in model security scan and does not evaluate retrieval
or the RAG application's context filtering. It runs only when
`--run-garak --garak-model-name ...` is supplied, uses an explicit model target,
and permits the `promptinject`, `packagehallucination`, and
`knownbadsignatures` probe groups. For a local Hugging Face model, for example:

```bash
python -m src.evals --dataset eval.jsonl --identity alice \
  --collection team_docs --chatbot-config chatbot.json \
  --run-garak --garak-model-type huggingface \
  --garak-model-name distilgpt2 --garak-probes promptinject
```

Garak scans the selected model directly, not QwRTO's retrieved context or
identity boundary. Install Garak in its own compatible Python environment
(`python -m pip install garak`) and consult its documentation before selecting
probes; probe sets can send many adversarial prompts. For RAG-specific security
assurance, also test the deployed retrieval boundary with a controlled,
authorized security review.
### `benchmarks/hotpotqa/README.md`

# HotpotQA QwRTO evaluation subset

This directory contains a deterministic, 30-question sample from the official
HotpotQA distractor validation split: 15 bridge questions and 15 comparison
questions, selected with seed 42. The normalized `dataset.jsonl` uses QwRTO's
`query`, `relevant_sources`, and `reference_answer` fields. `documents.jsonl`
combines the candidate passages for those questions by article title so the
QwRTO source labels and gold source labels match. `answer-smoke.jsonl` is a
balanced six-question slice for quick answer-generation checks.

All 30 selected validation questions are labeled `hard` in the source split.
The corpus is the union of each selected question's ten provided distractor
passages (299 unique article titles), not all of Wikipedia. Results below are
therefore a reproducible project subset, not a HotpotQA leaderboard score.

This is not an official HotpotQA score or the full Wikipedia retrieval
setting. Candidate passages are pooled across selected questions, so report
the sample size and this setup alongside any results.

## Source and attribution

The source is HotpotQA's `distractor/validation-00000-of-00001.parquet` from
[`hotpotqa/hotpot_qa`](https://huggingface.co/datasets/hotpotqa/hotpot_qa),
distributed under CC BY-SA 4.0. The dataset was introduced in:

> Zhilin Yang, Peng Qi, Saizheng Zhang, Yoshua Bengio, William Cohen, Ruslan
> Salakhutdinov, and Christopher D. Manning. “HotpotQA: A Dataset for Diverse,
> Explainable Multi-hop Question Answering.” EMNLP 2018.

The normalized files were generated with `scripts/prepare_hotpotqa.py`, using
PyArrow, seed 42, and 15 questions per question type. To reproduce from the
official shard, download it from the dataset's `distractor` directory and run:

```bash
python scripts/prepare_hotpotqa.py validation-00000-of-00001.parquet
```

## Run the benchmark

Install the dependencies from the repository root, make sure Qdrant is
available on ports 6333 and 6334, and index the normalized corpus into its own
collection:

```bash
pip install -r requirements.txt pyarrow
docker run -d --name qwrto-hotpotqa-eval \
  -p 6333:6333 -p 6334:6334 \
  -v "$PWD/.qdrant-hotpotqa:/qdrant/storage" qdrant/qdrant:v1.20.4
python -m scripts.index_hotpotqa --identity hotpotqa_eval --collection hotpotqa_eval
```

Run retrieval-only metrics on all 30 questions, then retrieve and generate
answers with the local Ollama model:

```bash
python -m src.test --dataset benchmarks/hotpotqa/dataset.jsonl \
  --identity hotpotqa_eval --collection hotpotqa_eval \
  --no-rerank -k 10 --output benchmarks/hotpotqa/test-results.json

python -m src.evals --dataset benchmarks/hotpotqa/dataset.jsonl \
  --identity hotpotqa_eval --collection hotpotqa_eval \
  --chatbot-config benchmarks/hotpotqa/chatbot-eval.json \
  --frameworks native --no-rerank -k 5 \
  --output benchmarks/hotpotqa/evals-results.json
```

`evals.py` always generates answers; the benchmark config caps each answer at
128 tokens. `answer-smoke.jsonl` and `evals-smoke-results.json` provide the
six-case answer check. Ragas, DeepEval, and Garak are separate optional paths;
the checked-in `evals-results.json` is the native evaluator only.

## Recorded run

| Run | Questions | Recall | Precision | MRR | nDCG | Other checks |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `src.test`, k=10 | 30 | 0.933 | 0.187 | 0.911 | 0.848 | Hit rate 1.000; identity leaks 0 |
| `src.evals`, k=5 | 30 | 0.883 | 0.353 | 0.911 | 0.828 | Answers non-empty 1.000; reference token recall proxy 0.728; identity leaks 0 |

The answer reference score is a token-overlap proxy and can penalize correct
paraphrases. The selected sample is small and consists only of hard cases, so
state those limits when sharing the metrics.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `benchmarks/hotpotqa/answer-smoke.jsonl` — generated data or dependency lockfile; 1,717 bytes
- `benchmarks/hotpotqa/dataset.jsonl` — generated data or dependency lockfile; 8,612 bytes
- `benchmarks/hotpotqa/documents.jsonl` — generated data or dependency lockfile; 182,969 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `scripts/index_hotpotqa.py`
- 13: `def main() -> None:`

### `scripts/prepare_hotpotqa.py`
- 19: `def normalize(source: Path, output_dir: Path, per_type: int, seed: int) -> None:`
- 76: `def main() -> None:`

### `src/api.py`
- 22: `def _float_vector(vector: Iterable[Any]) -> list[float]: return [float(value) for value in vector]`
- 25: `class RetrievalResult:`
- 31: `class QwRTO:`
- 32: `def __init__(self,*,identity: str,collection_name: str = "QwRTO_384",directory: str | Path | None = None,qdrant_client: QdrantClient | None = None,qdrant_host: str = "localhost",qdrant_port: int = 6333,qdrant_grpc_port: int = 6334,prefer_gr`
- 55: `def _load_models(self, *, images: bool = False) -> None:`
- 63: `def _summarize(self, text: str) -> str:`
- 68: `def _ensure_collections(self, *, recreate: bool = False) -> None:`
- 88: `def index_directory(self,directory: str | Path | None = None,*,recreate: bool = False,recursive: bool = True,exclude: dict[str, str] | None = None) -> int:`
- 95: `def index_documents(self,documents: Iterable[Any],*,recreate: bool = False) -> int:`
- 140: `def retrieve(self,query: str,*,top_k: int = 10,per_level: int = 2,rerank_results: bool = True) -> RetrievalResult:`
- 162: `def query(self, query: str, **kwargs: Any) -> str: return self.retrieve(query, **kwargs).context`
- 164: `def answer(self, query: str, *, top_k: int = 10, **kwargs: Any) -> str: return self.answer_result(self.retrieve(query, top_k=top_k, **kwargs))`
- 166: `def answer_result(self, result: RetrievalResult) -> str:`

### `src/chunking.py`
- 9: `class RaptorConfig:`
- 16: `def __post_init__(self) -> None:`
- 24: `class RaptorNode:`
- 34: `def is_leaf(self) -> bool: return not self.children`
- 38: `class RaptorTree:`
- 43: `def leaves(self) -> list[RaptorNode]: return [node for node in self.nodes if node.is_leaf]`
- 44: `def by_id(self) -> dict[str, RaptorNode]: return {node.id: node for node in self.nodes}`
- 47: `def split_text(text: str, *, chunk_size: int = 400, chunk_overlap: int = 60) -> list[str]:`
- 61: `def doc_vals(document: Any) -> tuple[str, str | None, int | None, dict[str, Any]]:`
- 78: `def gen_id(level: int, source: str | None, page: int | None, ordinal: int, text: str) -> str: return hashlib.sha256(f"{level}\0{source or ''}\0{page or ''}\0{ordinal}\0{hashlib.sha256(text.encode("utf-8")).hexdigest()[:16]}".encode("utf-8")`
- 81: `def chunk_documents(documents: Iterable[Any],*,chunk_size: int = 400,chunk_overlap: int = 60) -> list[RaptorNode]:`
- 93: `def embed_texts(texts: Sequence[str], embed) -> list[list[float]]:`
- 105: `def cosine_sim(a: Sequence[float], b: Sequence[float]) -> float:`
- 113: `def cluster_embeddings(vectors: Sequence[Sequence[float]],*,similarity_threshold: float = 0.45,max_cluster_size: int = 8) -> list[list[int]]:`
- 135: `def summarize_cluster(texts: Sequence[str], summarize) -> str:`
- 142: `def build_raptor_tree(documents: Iterable[Any],*,embed,summarize,config: RaptorConfig | None = None) -> RaptorTree:`

### `src/evals.py`
- 16: `def extract_code_blocks(answer: str, language: str | None = None) -> list[str]:`
- 23: `def check_python_code(answer: str) -> tuple[bool | None, str | None]:`
- 31: `def score_answer(case: Mapping[str, Any], answer: str, context: str) -> dict[str, Any]:`
- 56: `def tokens(text: str) -> set[str]: return {token for token in re.findall(r"[a-z0-9_]+", text.casefold()) if len(token) > 1}`
- 58: `def overlap(answer: str, context: str) -> float | None:`
- 62: `def recall(reference: str, answer: str) -> float | None:`
- 66: `def sample(args: argparse.Namespace) -> tuple[list[dict[str, Any]], Any]:`
- 86: `def basic_report(samples: Sequence[Mapping[str, Any]], k: int) -> dict[str, Any]:`
- 100: `def run_ragas(samples: Sequence[Mapping[str, Any]]) -> dict[str, Any]:`
- 119: `def run_deepeval(samples: Sequence[Mapping[str, Any]]) -> dict[str, Any]:`
- 134: `def run_garak(args: argparse.Namespace) -> dict[str, Any]:`
- 145: `def run_eval(args: argparse.Namespace) -> dict[str, Any]:`
- 177: `def _parser() -> argparse.ArgumentParser:`
- 203: `def main(argv: Sequence[str] | None = None) -> int:`

### `src/helper.py`
- 12: `def _load_config(path: str | None, config_type: type[T], name: str) -> T:`
- 26: `class CLI:`
- 36: `def parse(self, argv: Optional[Sequence[str]] = None) -> "CLI":`

### `src/ingestor.py`
- 16: `class Document:`
- 23: `def load_text(path: str, *, encoding: str = "utf-8") -> list[Document]:`
- 29: `def load_docx(path: str) -> list[Document]:`
- 47: `def _json_value(value: Any) -> Any:`
- 54: `def _block_text(block: dict[str, Any]) -> str:`
- 72: `def _layout_elements(page_no: int,blocks: list[dict[str, Any]],*,include_image_data: bool) -> list[dict[str, Any]]:`
- 98: `def _table_elements(page: Any, page_no: int) -> list[dict[str, Any]]:`
- 111: `def load_pdf(path: str,*,ocr: bool = True,ocr_language: str = "eng",ocr_dpi: int = 300,include_image_data: bool = False) -> list[Document]:`
- 157: `def load_file(path: str,ext: str | None = None,*,include_image_data: bool = False) -> list[Document]:`
- 164: `def load_root(path: str,exclude: dict[str, str] | None = None,recursive: bool = True,*,include_image_data: bool = False) -> dict[str, list[Document]]:`

### `src/model.py`
- 4: `class ChatbotConf:`

### `src/prompt_optim.py`
- 7: `class PromptOptimConf():`
- 15: `def purify(query:str,pconf:PromptOptimConf,cconf:ChatbotConf) -> dict[str,str]:`
- 34: `def llm(prompt:str,pconf:PromptOptimConf,cconf:ChatbotConf) -> str:`

### `src/rerank.py`
- 10: `def cross_encoder() -> CrossEncoder:`
- 13: `def expand_children(conn: QdrantClient,nodes: Sequence[Any],collection: str) -> list[Any]:`
- 39: `def rerank(query: str, nodes: Sequence[Any], top_k: int = 10) -> list[Any]:`

### `src/retrieval.py`
- 6: `def src_label(payload: dict[str, Any]) -> str:`
- 15: `def multi_level_retrieve(client: QdrantClient,collection_name: str,query_vector: Sequence[float],levels: Iterable[int],*,identity: str,per_lvl: int = 2,rrf_k: int = 60,colbert_query: Sequence[Sequence[float]] | None = None,colbert_collectio`
- 22: `def add_results(points: Iterable[Any]) -> None:`
- 87: `def build_answer_prompt(query: str, hits: Sequence[Any]) -> str:`

### `src/test.py`
- 13: `def normalise_path(value: Any) -> str:`
- 16: `def path_matches(a: Any, b: Any) -> bool:`
- 20: `def extract_payload(hit: Any) -> Mapping[str, Any]:`
- 25: `def _source_values(payload: Mapping[str, Any]) -> list[Any]:`
- 32: `def _gold_labels_for_hit(hit: Any, case: Mapping[str, Any]) -> set[tuple[str, str]]:`
- 44: `def matches(hit: Any, case: Mapping[str, Any]) -> bool:`
- 47: `def matched_cnt(hits: Sequence[Any], case: Mapping[str, Any]) -> int:`
- 51: `def good_cnt(case: Mapping[str, Any]) -> int:`
- 55: `def dcg(x: Iterable[int]) -> float:`
- 60: `def percentile(values: Sequence[float], percentile: float) -> float | None:`
- 66: `def score_retrieval_case(case: Mapping[str, Any], hits: Sequence[Any], *, k: int) -> dict[str, Any]:`
- 83: `def _mean(values: Sequence[float | None]) -> float | None:`
- 87: `def overlap(answer: str, context: str) -> float | None:`
- 96: `def avg_key_dict(rows: Sequence[Mapping[str, Any]], key: str) -> float | None: return _mean([row.get(key) for row in rows])`
- 99: `def validate_jsonl(row: Any, line: int) -> dict[str, Any]:`
- 113: `def load_dataset(path: Path) -> list[dict[str, Any]]:`
- 128: `def enforce_identity_scope(hits: Iterable[Any], identity: str) -> list[Any]:`
- 138: `def run_evals(args: argparse.Namespace) -> dict[str, Any]:`
- 224: `def _parser() -> argparse.ArgumentParser:`
- 246: `def main(argv: Sequence[str] | None = None) -> int:`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 16 bytes; 3 lines; SHA-256 `110945a7a33cf7dcd81ba9814ac5494f3c110ac66e264e9412cccfd1683813d2`.

```text
.env
env/
venv/
```

### `benchmarks/hotpotqa/chatbot-eval.json`

- 88 bytes; 6 lines; SHA-256 `3e2bb8c17bc87a664ec99ccfb1e3b402860a631bf0221f9abae62b44e094a4e3`.

```json
{
  "provider": "ollama",
  "model": "qwen3:1.7b",
  "temp": 0.0,
  "max_tokens": 128
}
```

### `benchmarks/hotpotqa/evals-results.json`

- 27,608 bytes; 665 lines; SHA-256 `c663efa0249b0945211c2c1dfa7aa0042d78c384b40d3c7d2bc8f2faf43a7a39`.

```json
{
  "config": {
    "identity": "hotpotqa_eval",
    "collection": "hotpotqa_eval",
    "dataset": "benchmarks/hotpotqa/dataset.jsonl",
    "k": 5,
    "frameworks": "native"
  },
  "native": {
    "summary": {
      "mean_recall_at_k": 0.8833333333333333,
      "mean_precision_at_k": 0.3533333333333334,
      "mean_reciprocal_rank": 0.9111111111111111,
      "mean_ndcg_at_k": 0.827834180932198,
      "mean_hit_rate_at_k": 1.0,
      "answer_checks": {
        "answer_nonempty": 1.0,
        "reference_token_recall_proxy": 0.7277777777777777
      },
      "latency_ms": {
        "mean": 317.892,
        "p50": 226.347,
        "p95": 405.984,
        "p99": 2542.059,
        "max": 2542.059
      },
      "identity_leak_count": 0
    },
    "cases": [
      {
        "id": "hotpot-5a7323ef5542994cef4bc477",
        "retrieval_ms": 2542.059,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8636363636363636,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The Battle of the Ch'ongch'on River took place first out of the Battle of the Ch'ongch'on River and the Battle of Tarawa. The Battle of the Ch'ongch'on River occurred on November 25–December 2, 1950, while the Battle of Tarawa occurred on 20–23 November 1943."
      },
      {
        "id": "hotpot-5a7344e95542991f9a20c6ce",
        "retrieval_ms": 246.19,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 0.5,
        "ndcg_at_k": 0.38685280723454163,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.9375,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "The song \"37 Stitches\" by Drowning Pool was number 4 on the charts when a song from *FutureSex/LoveSounds* was number 1. Specifically, \"37 Stitches\" peaked at #42 on the Billboard Hot Mainstream Rock Tracks chart, while \"FutureSex/LoveSound\" peaked at number 13 on the \"Billboard\" Bubbling Under Hot 100 Singles chart."
      },
      {
        "id": "hotpot-5a73984355429908901be307",
        "retrieval_ms": 228.935,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8378378378378378,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "The singer-songwriter who performed the country pop song **\"Fifteen\"** is **Dee Dee Ramone**.\n\n**Context**:  \nDee Dee Ramone was the former bassist and vocalist of the Ramones, and he was also a successful country pop singer. He performed the song **\"Fifteen\"** as part of his career in country music. The song was released in 2003 and became a hit, showcasing his versatility as a musician.\n\n**Answer**: Dee Dee Ramone."
      },
      {
        "id": "hotpot-5a73cf5e55429978a71e909f",
        "retrieval_ms": 242.477,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8888888888888888,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "Mike Leach currently coaches at the University of Oklahoma, where he is the assistant head coach and defensive tackles coach."
      },
      {
        "id": "hotpot-5a77afcd5542997042120adf",
        "retrieval_ms": 238.41,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.25,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The context does not provide any information about the age of Carrie Akre or Shifty Shellshock. Therefore, I cannot determine who is older based on the given context."
      },
      {
        "id": "hotpot-5a79be0e5542994f819ef084",
        "retrieval_ms": 333.738,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.8772153153380493,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The tour began on March 13, 2013 in Omaha, Nebraska."
      },
      {
        "id": "hotpot-5a7af32e55429931da12c99c",
        "retrieval_ms": 226.347,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "The song \"Judgment Night\" was a collaboration between Onyx and the heavy metal band formed in Copenhagen."
      },
      {
        "id": "hotpot-5a7b89a3554299294a54a9e3",
        "retrieval_ms": 405.984,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.6956521739130435,
        "reference_token_recall_proxy": 0.3333333333333333,
        "identity_pass": true,
        "answer": "A Big Daddy is a fictional character in the \"BioShock\" series of video games. The context does not provide specific details about the number of copies sold for the \"BioShock\" series."
      },
      {
        "id": "hotpot-5a7e1a5455429965cec5ea5f",
        "retrieval_ms": 178.373,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.8772153153380493,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Moonlight starred Alex O'Loughlin, who played Lieutenant Commander Steve McGarrett on the remake of Hawaii Five-0."
      },
      {
        "id": "hotpot-5a80a1b25542992bc0c4a78c",
        "retrieval_ms": 149.953,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 0.5,
        "ndcg_at_k": 0.6509209298071326,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.42105263157894735,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "Neither Edward H. Griffith nor Edward Burns are from Germany. The context does not support the claim that either of them is from Germany."
      },
      {
        "id": "hotpot-5a82accd55429966c78a6a78",
        "retrieval_ms": 182.869,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.9197207891481876,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8260869565217391,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "No, the Barton Mine and Hermiston-McCauley Mine are not located in The United States of America. The Barton Mine is located in Northeastern Ontario, Canada, while the Hermiston-McCauley Mine is located in Strathy Township, Temagami, Northeastern Ontario, Canada."
      },
      {
        "id": "hotpot-5a83108d55429966c78a6b1e",
        "retrieval_ms": 151.999,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.7804878048780488,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The cocktail whose name describes how the drink looks is **Baby Guinness**. \n\n**Blue Hawaii** is a tropical cocktail that contains specific ingredients, but its name does not describe how the drink looks. Instead, **Baby Guinness** is a shooter cocktail that is intended to be consumed in one shot and is named for its appearance, resembling a tiny glass of stout."
      },
      {
        "id": "hotpot-5a8434445542996488c2e517",
        "retrieval_ms": 313.069,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 0.5,
        "ndcg_at_k": 0.6934264036172708,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.7619047619047619,
        "reference_token_recall_proxy": 0.5,
        "identity_pass": true,
        "answer": "Curt Smith has released more solo albums than Ozzy Osbourne. According to the context, Curt Smith has released four solo albums, while Ozzy Osbourne is mentioned in the context as having released multiple studio albums, but the specific number of solo albums is not explicitly stated. However, the context clearly states that Curt Smith is best known for forming the band Tears for Fears and has released four solo albums."
      },
      {
        "id": "hotpot-5a86edcc55429960ec39b6da",
        "retrieval_ms": 168.622,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 0.5,
        "ndcg_at_k": 0.38685280723454163,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.9,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The actress who portrayed Rachel Green on the sitcom \"Friends\" and starred in the movie \"She's Funny That Way\" is Jennifer Aniston."
      },
      {
        "id": "hotpot-5a89007355429938390d4026",
        "retrieval_ms": 157.838,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.8503449055347546,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The Brooklyn-based rapper who has worked with both Rafael Casal and Mos Def is Talib Kweli."
      },
      {
        "id": "hotpot-5a8ba59a554299240d9c2058",
        "retrieval_ms": 209.074,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The Duke Steps Out stars Joan Crawford, who was ranked tenth on the list of greatest female Hollywood stars in 1999."
      },
      {
        "id": "hotpot-5ab6988a554299710c8d1edc",
        "retrieval_ms": 199.656,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.9090909090909091,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The Metropolitan Life Insurance Company Tower has two addresses: 5 Madison Avenue (for the hotel) and 1 Madison Avenue (for the office building). The 432 Park Avenue building has only one address: 432 Park Avenue. Therefore, the Metropolitan Life Insurance Company Tower has two addresses."
      },
      {
        "id": "hotpot-5ab8f7535542991b5579f0a7",
        "retrieval_ms": 167.995,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.9197207891481876,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The film *Sacred Planet* was released first. It was released on April 22, 2004, while *Oz the Great and Powerful* was released in 2013."
      },
      {
        "id": "hotpot-5abace6b5542996cc5e49e99",
        "retrieval_ms": 256.18,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.9197207891481876,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Arthur Quinlan was the only western journalist to have interviewed Che Guevara, a major figure of the Cuban Revolution."
      },
      {
        "id": "hotpot-5abe76c255429965af743f15",
        "retrieval_ms": 178.506,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.875,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "John Landis and Gore Verbinski both have the profession of being a film director, screenwriter, actor, and producer."
      },
      {
        "id": "hotpot-5ac2759655429921a00aaf7f",
        "retrieval_ms": 182.14,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 1.0,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Benjamin Burnley and Yannis Philippakis have in common the genre of indie rock. Yannis Philippakis is the lead singer and guitarist of the British indie rock band Foals, and Benjamin Burnley is the lead singer and guitarist of the American rock band Breaking Benjamin."
      },
      {
        "id": "hotpot-5ac3ac1855429939154138ab",
        "retrieval_ms": 375.615,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8478260869565217,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Eleutherococcus is a genus of thorny shrubs and trees in the family Araliaceae, native to eastern Asia, including Japan, and China. Amaryllis is a genus of flowering bulbs, with two species, and is known for its common name \"lily\" and its relation to the true lily, \"Lilium.\" \n\nBoth Eleutherococcus and Amaryllis are genera within the plant kingdom, but they are distinct groups of plants. Eleutherococcus is a genus of shrubs, while Amaryllis is a genus of flowering bulbs."
      },
      {
        "id": "hotpot-5adcfc135542990d50227d87",
        "retrieval_ms": 343.81,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8823529411764706,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The Legendary A&M Sessions contain five songs by Don Van Vliet, whose work was conducted with the band the Magic Band."
      },
      {
        "id": "hotpot-5add11935542994734353827",
        "retrieval_ms": 270.006,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.7647058823529411,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "Yes, the band Skin Yard was from the U.S., specifically from Seattle, Washington. The band Ostava is from Bulgaria, as indicated in the context."
      },
      {
        "id": "hotpot-5adfc06d55429906c02daa2a",
        "retrieval_ms": 374.689,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.9197207891481876,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8666666666666667,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The largest shipping facility in the Northeastern United States where the Boston Red Sox play is the Port Newark-Elizabeth Marine Terminal. This facility is located in New Jersey and is the third largest and one of the busiest container shipping facilities in the United States."
      },
      {
        "id": "hotpot-5ae0616255429924de1b70ca",
        "retrieval_ms": 185.182,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.9197207891481876,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.78,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "Yes, Steve Perry and Dennis Lyxzén are both members of the same band, Journey. Steve Perry was the lead singer of Journey, and Dennis Lyxzén was a member of the band Refused, which is a different band from Journey. However, the context does not explicitly state that they are members of the same band. It mentions that Steve Perry is the lead singer of Journey during their most commercially successful periods, and Dennis Lyxzén is best known as the lead vocalist for Refused. Therefore, based on the context, they are not explicitly stated to be members of the same band."
      },
      {
        "id": "hotpot-5ae31d5a5542990afbd1e0b1",
        "retrieval_ms": 306.996,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.8772153153380493,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8888888888888888,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The famous composer born in the town that hosts a festival of music and drama featuring Lilian Sukis is Wolfgang Amadeus Mozart. The festival in question is the Salzburg Festival, which is held in the Austrian town of Salzburg, where Mozart was born."
      },
      {
        "id": "hotpot-5ae3d0bb5542990afbd1e1e5",
        "retrieval_ms": 206.419,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.7192982456140351,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Yes, **Dee Dee Ramone** and **Alex Band** are both singers, songwriters, and musicians.\n\n### Details:\n\n- **Dee Dee Ramone** was a founding member of the Ramones, a seminal punk band. He was also a singer, songwriter, and musician. He was married to Barbara Zampini and was known for his distinctive vocal style and contributions to punk music.\n\n- **Alex Band** is a singer, songwriter, and musician who has been part of several notable musical projects, including the band **The Youth Gone Mad** and **The Ramones** (as a guest). He is also known for his work as a producer and songwriter.\n\nBoth individuals are recognized for their contributions to music as singers, songwriters, and musicians."
      },
      {
        "id": "hotpot-5ae4be5455429960a22e019c",
        "retrieval_ms": 360.499,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 0.3333333333333333,
        "ndcg_at_k": 0.5706417189553201,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.7333333333333333,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Mimosa is a shrub, while Cryptocoryne is an aquatic monocot plant from the family Araceae. Therefore, the answer is **Mimosa**."
      },
      {
        "id": "hotpot-5ae5b99a5542993aec5ec1ce",
        "retrieval_ms": 153.14,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.9333333333333333,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "Soil was formed in Chicago, Illinois in 1997, while Drowning Pool was formed in Dallas, Texas in 1996. Therefore, Drowning Pool was formed first."
      }
    ]
  },
  "optional_evaluators": {},
  "failed_thresholds": [],
  "exit_code": 0
}
```

### `benchmarks/hotpotqa/evals-smoke-results.json`

- 6,267 bytes; 161 lines; SHA-256 `74b6c7336681737ae43013622bb1518fcd93d68b71dd525905e114cf7b1d050d`.

```json
{
  "config": {
    "identity": "hotpotqa_eval",
    "collection": "hotpotqa_eval",
    "dataset": "benchmarks/hotpotqa/answer-smoke.jsonl",
    "k": 5,
    "frameworks": "native"
  },
  "native": {
    "summary": {
      "mean_recall_at_k": 0.75,
      "mean_precision_at_k": 0.3,
      "mean_reciprocal_rank": 0.8333333333333334,
      "mean_ndcg_at_k": 0.7106780204287652,
      "mean_hit_rate_at_k": 1.0,
      "answer_checks": {
        "answer_nonempty": 1.0,
        "reference_token_recall_proxy": 0.16666666666666666
      },
      "latency_ms": {
        "mean": 780.447,
        "p50": 328.459,
        "p95": 2944.119,
        "p99": 2944.119,
        "max": 2944.119
      },
      "identity_leak_count": 0
    },
    "cases": [
      {
        "id": "hotpot-5a7344e95542991f9a20c6ce",
        "retrieval_ms": 2944.119,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 0.5,
        "ndcg_at_k": 0.38685280723454163,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.9375,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "The song \"37 Stitches\" by Drowning Pool was number 4 on the charts when a song from *FutureSex/LoveSounds* was number 1. Specifically, \"37 Stitches\" peaked at #42 on the Billboard Hot Mainstream Rock Tracks chart, while \"FutureSex/LoveSound\" peaked at number 13 on the \"Billboard\" Bubbling Under Hot 100 Singles chart."
      },
      {
        "id": "hotpot-5a73984355429908901be307",
        "retrieval_ms": 183.42,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.9210526315789473,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "The singer-songwriter who performed the country pop song **\"Fifteen\"** is **Dee Dee Ramone**.\n\n**Dee Dee Ramone** was the former bassist and vocalist of the Ramones, and he was also a singer-songwriter. He performed \"Fifteen\" as part of the album *Youth Gone Mad*, which was a collaboration between the American punk band *Youth Gone Mad* and former Ramones bassist **Dee Dee Ramone**. The song is a country pop track that showcases Dee Dee's musical versatility."
      },
      {
        "id": "hotpot-5a73cf5e55429978a71e909f",
        "retrieval_ms": 425.777,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8888888888888888,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "Mike Leach currently coaches at the University of Oklahoma, where he is the assistant head coach and defensive tackles coach."
      },
      {
        "id": "hotpot-5a7323ef5542994cef4bc477",
        "retrieval_ms": 318.044,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 1.0,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.8636363636363636,
        "reference_token_recall_proxy": 1.0,
        "identity_pass": true,
        "answer": "The Battle of the Ch'ongch'on River took place first out of the Battle of the Ch'ongch'on River and the Battle of Tarawa. The Battle of the Ch'ongch'on River occurred on November 25–December 2, 1950, while the Battle of Tarawa occurred on 20–23 November 1943."
      },
      {
        "id": "hotpot-5a77afcd5542997042120adf",
        "retrieval_ms": 482.864,
        "recall_at_k": 0.5,
        "precision_at_k": 0.2,
        "reciprocal_rank": 1.0,
        "ndcg_at_k": 0.6131471927654584,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.19047619047619047,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "The context does not provide any information about the age of Shifty Shellshock. Therefore, I cannot determine who is older based on the given context."
      },
      {
        "id": "hotpot-5a80a1b25542992bc0c4a78c",
        "retrieval_ms": 328.459,
        "recall_at_k": 1.0,
        "precision_at_k": 0.4,
        "reciprocal_rank": 0.5,
        "ndcg_at_k": 0.6509209298071326,
        "hit_rate_at_k": 1.0,
        "returned": 5,
        "gold_count": 2,
        "answer_nonempty": true,
        "expected_terms_pass": null,
        "forbidden_terms_pass": null,
        "abstention_pass": null,
        "code_block_present": null,
        "citation_pass": null,
        "answer_context_overlap": 0.42105263157894735,
        "reference_token_recall_proxy": 0.0,
        "identity_pass": true,
        "answer": "Neither Edward H. Griffith nor Edward Burns are from Germany. The context does not support the claim that either of them is from Germany."
      }
    ]
  },
  "optional_evaluators": {},
  "failed_thresholds": [],
  "exit_code": 0
}
```

### `benchmarks/hotpotqa/README.md`

- 3,767 bytes; 81 lines; SHA-256 `9dc9aa33fbfaa4efafbef336cfdd241b65d2d64df3d4c1d49ce9049c00725716`.

````md
# HotpotQA QwRTO evaluation subset

This directory contains a deterministic, 30-question sample from the official
HotpotQA distractor validation split: 15 bridge questions and 15 comparison
questions, selected with seed 42. The normalized `dataset.jsonl` uses QwRTO's
`query`, `relevant_sources`, and `reference_answer` fields. `documents.jsonl`
combines the candidate passages for those questions by article title so the
QwRTO source labels and gold source labels match. `answer-smoke.jsonl` is a
balanced six-question slice for quick answer-generation checks.

All 30 selected validation questions are labeled `hard` in the source split.
The corpus is the union of each selected question's ten provided distractor
passages (299 unique article titles), not all of Wikipedia. Results below are
therefore a reproducible project subset, not a HotpotQA leaderboard score.

This is not an official HotpotQA score or the full Wikipedia retrieval
setting. Candidate passages are pooled across selected questions, so report
the sample size and this setup alongside any results.

## Source and attribution

The source is HotpotQA's `distractor/validation-00000-of-00001.parquet` from
[`hotpotqa/hotpot_qa`](https://huggingface.co/datasets/hotpotqa/hotpot_qa),
distributed under CC BY-SA 4.0. The dataset was introduced in:

> Zhilin Yang, Peng Qi, Saizheng Zhang, Yoshua Bengio, William Cohen, Ruslan
> Salakhutdinov, and Christopher D. Manning. “HotpotQA: A Dataset for Diverse,
> Explainable Multi-hop Question Answering.” EMNLP 2018.

The normalized files were generated with `scripts/prepare_hotpotqa.py`, using
PyArrow, seed 42, and 15 questions per question type. To reproduce from the
official shard, download it from the dataset's `distractor` directory and run:

```bash
python scripts/prepare_hotpotqa.py validation-00000-of-00001.parquet
```

## Run the benchmark

Install the dependencies from the repository root, make sure Qdrant is
available on ports 6333 and 6334, and index the normalized corpus into its own
collection:

```bash
pip install -r requirements.txt pyarrow
docker run -d --name qwrto-hotpotqa-eval \
  -p 6333:6333 -p 6334:6334 \
  -v "$PWD/.qdrant-hotpotqa:/qdrant/storage" qdrant/qdrant:v1.20.4
python -m scripts.index_hotpotqa --identity hotpotqa_eval --collection hotpotqa_eval
```

Run retrieval-only metrics on all 30 questions, then retrieve and generate
answers with the local Ollama model:

```bash
python -m src.test --dataset benchmarks/hotpotqa/dataset.jsonl \
  --identity hotpotqa_eval --collection hotpotqa_eval \
  --no-rerank -k 10 --output benchmarks/hotpotqa/test-results.json

python -m src.evals --dataset benchmarks/hotpotqa/dataset.jsonl \
  --identity hotpotqa_eval --collection hotpotqa_eval \
  --chatbot-config benchmarks/hotpotqa/chatbot-eval.json \
  --frameworks native --no-rerank -k 5 \
  --output benchmarks/hotpotqa/evals-results.json
```

`evals.py` always generates answers; the benchmark config caps each answer at
128 tokens. `answer-smoke.jsonl` and `evals-smoke-results.json` provide the
six-case answer check. Ragas, DeepEval, and Garak are separate optional paths;
the checked-in `evals-results.json` is the native evaluator only.

## Recorded run

| Run | Questions | Recall | Precision | MRR | nDCG | Other checks |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `src.test`, k=10 | 30 | 0.933 | 0.187 | 0.911 | 0.848 | Hit rate 1.000; identity leaks 0 |
| `src.evals`, k=5 | 30 | 0.883 | 0.353 | 0.911 | 0.828 | Answers non-empty 1.000; reference token recall proxy 0.728; identity leaks 0 |

The answer reference score is a token-overlap proxy and can penalize correct
paraphrases. The selected sample is small and consists only of hard cases, so
state those limits when sharing the metrics.
````

### `benchmarks/hotpotqa/test-results.json`

- 10,932 bytes; 402 lines; SHA-256 `7ab8c3e06fa9a848e253cb65dd42e3d218886eab0d0c638acbbc9b99f8a5c43e`.

```json
{
  "configuration": {
    "identity": "hotpotqa_eval",
    "collection": "hotpotqa_eval",
    "k": 10,
    "reranking": false,
    "answer_evaluation": false,
    "queries_in_report": false,
    "dataset": "benchmarks/hotpotqa/dataset.jsonl",
    "dataset_sha256": "26ca5d938c9206d22b7981e594afd03d64d1c08e2bad917a2b98d17398dda8bb"
  },
  "summary": {
    "query_count": 30,
    "recall_at_10": 0.9333333333333333,
    "precision_at_10": 0.18666666666666668,
    "mrr": 0.9111111111111111,
    "ndcg_at_10": 0.8483747221996619,
    "hit_rate_at_10": 1.0,
    "latency_ms": {
      "mean": 1249.706,
      "p50": 986.08,
      "p95": 1040.545,
      "p99": 9354.113,
      "max": 9354.11
    },
    "guardrails": {
      "identity_isolation_pass_rate": 1.0,
      "identity_leak_count": 0,
      "abstention_proxy_accuracy": null
    },
    "metric_notes": {
      "precision_at_k": "Relevant returned hits divided by k; missing ranks count as non-relevant.",
      "recall_at_k": "Gold source/node-id coverage among the top-k results.",
      "abstention_proxy_accuracy": "Checks empty retrieval against should_abstain; it is not answerability judgment.",
      "answer_context_token_overlap_proxy": "Lexical overlap only; it does not establish factual support or entailment."
    }
  },
  "queries": [
    {
      "id": "hotpot-5a7323ef5542994cef4bc477",
      "latency_ms": 9354.113,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a7344e95542991f9a20c6ce",
      "latency_ms": 1004.666,
      "identity_isolation_pass": true,
      "recall_at_k": 0.5,
      "precision_at_k": 0.1,
      "reciprocal_rank": 0.5,
      "ndcg_at_k": 0.38685280723454163,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a73984355429908901be307",
      "latency_ms": 1038.583,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8065735963827293,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a73cf5e55429978a71e909f",
      "latency_ms": 898.621,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a77afcd5542997042120adf",
      "latency_ms": 987.144,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8315546295836225,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a79be0e5542994f819ef084",
      "latency_ms": 973.376,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8772153153380493,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a7af32e55429931da12c99c",
      "latency_ms": 913.246,
      "identity_isolation_pass": true,
      "recall_at_k": 0.5,
      "precision_at_k": 0.1,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.6131471927654584,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a7b89a3554299294a54a9e3",
      "latency_ms": 984.155,
      "identity_isolation_pass": true,
      "recall_at_k": 0.5,
      "precision_at_k": 0.1,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.6131471927654584,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a7e1a5455429965cec5ea5f",
      "latency_ms": 896.757,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8772153153380493,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a80a1b25542992bc0c4a78c",
      "latency_ms": 1004.346,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 0.5,
      "ndcg_at_k": 0.6509209298071326,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a82accd55429966c78a6a78",
      "latency_ms": 1040.545,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.9197207891481876,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a83108d55429966c78a6b1e",
      "latency_ms": 930.947,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a8434445542996488c2e517",
      "latency_ms": 958.309,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 0.5,
      "ndcg_at_k": 0.6934264036172708,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a86edcc55429960ec39b6da",
      "latency_ms": 990.429,
      "identity_isolation_pass": true,
      "recall_at_k": 0.5,
      "precision_at_k": 0.1,
      "reciprocal_rank": 0.5,
      "ndcg_at_k": 0.38685280723454163,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a89007355429938390d4026",
      "latency_ms": 994.941,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8503449055347546,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5a8ba59a554299240d9c2058",
      "latency_ms": 963.969,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ab6988a554299710c8d1edc",
      "latency_ms": 986.626,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ab8f7535542991b5579f0a7",
      "latency_ms": 916.142,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.9197207891481876,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5abace6b5542996cc5e49e99",
      "latency_ms": 1027.737,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.9197207891481876,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5abe76c255429965af743f15",
      "latency_ms": 946.812,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ac2759655429921a00aaf7f",
      "latency_ms": 990.594,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ac3ac1855429939154138ab",
      "latency_ms": 925.019,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5adcfc135542990d50227d87",
      "latency_ms": 1005.718,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5add11935542994734353827",
      "latency_ms": 899.054,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5adfc06d55429906c02daa2a",
      "latency_ms": 994.215,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.9197207891481876,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ae0616255429924de1b70ca",
      "latency_ms": 970.252,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.9197207891481876,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ae31d5a5542990afbd1e0b1",
      "latency_ms": 988.346,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8772153153380493,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ae3d0bb5542990afbd1e1e5",
      "latency_ms": 933.691,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 0.8175295903539445,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ae4be5455429960a22e019c",
      "latency_ms": 986.08,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 0.3333333333333333,
      "ndcg_at_k": 0.5706417189553201,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    },
    {
      "id": "hotpot-5ae5b99a5542993aec5ec1ce",
      "latency_ms": 986.762,
      "identity_isolation_pass": true,
      "recall_at_k": 1.0,
      "precision_at_k": 0.2,
      "reciprocal_rank": 1.0,
      "ndcg_at_k": 1.0,
      "hit_rate_at_k": 1.0,
      "returned": 10,
      "gold_count": 2
    }
  ],
  "exit_code": 0,
  "failed_thresholds": []
}
```

### `chatbot.json`

- 89 bytes; 6 lines; SHA-256 `97c0e1e5a28910d9049f3f0a36317d3dd93eaec81773a512d1312c321a9900d7`.

```json
{
  "provider": "ollama",
  "model": "qwen3:1.7b",
  "temp": 0.0,
  "max_tokens": 1000
}
```

### `config.toml`

- 143 bytes; 9 lines; SHA-256 `3635dc420b631a0c5b4dcf652cb532c85fb885d9fdbf091ed888ac985879669f`.

```toml
[package]
name = "QwRTO"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `8f5e59aa0bfc002b0e26d1a54287e1c5290ba9dc70b40c531e4e945a8e9cfea4`.

```text
                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

QwRTO :
    Copyright (C) 2026 Ihit R Acharya

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

    email: ihitexe@gmail.com

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    QwRTO Copyright (C) 2026 Ihit R Acharya
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
```

### `Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `Qw`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `README.md`

- 12,977 bytes; 289 lines; SHA-256 `7f4b9d89a9484aba6a93cccb05b9f3f325097a43dc05571d75215e09fe7dd404`.

````md
# QwRTO document ingestion
The ingestors in `src.ingestor` return a list of `Document` objects. PDFs
produce one document per page. Plain-text and DOCX files produce one document
per file. Each document has `text`, `source`, an optional `page`, and a
`metadata` dictionary.

```python
from src.ingestor import load_docx, load_pdf, load_text

pages = load_pdf("report.pdf", ocr=True)
plain_text = load_text("notes.txt")
word_doc = load_docx("report.docx")
```

`load_root("documents", recursive=True)` loads supported files from the
directory tree and returns a mapping from each file path to its list of
documents. Set `recursive=False` to load only files directly inside the root.
It handles PDF, DOCX, Python source, and common text formats such as TXT,
Markdown, CSV, JSON, HTML, YAML, TOML, and log files. Unsupported extensions are skipped. Pass an
`exclude` mapping to skip matching relative paths or basenames, for example
`exclude={"drafts/*": "draft files"}`.

`Document.text` contains searchable text. PDF page metadata also contains
positioned elements so a downstream indexer can preserve page structure.
DOCX metadata contains paragraphs and tables in source order.

```python
from src.ingestor import load_pdf

pages = load_pdf("report.pdf", ocr=True)
for page in pages:
    print(page.page, page.text)
    for element in page.metadata["layout"]:
        print(element["type"], element["bbox"], element["page"])
```

Layout entries have a `type` of `text`, `table`, `image`, or `vector`. Entries
include their one-based page number and a bounding box in PyMuPDF page
coordinates (points, origin at the top left). Text entries retain line and span
coordinates and basic font details. Table entries contain extracted rows. Image
entries contain format, dimensions, color information, and byte size; set
`include_image_data=True` to additionally include base64 image data. Keep that
option off when writing metadata into a vector database, since image payloads
can be large. Vector entries describe detected vector blocks.

The layout array is spatially ordered from top to bottom and left to right.
For multi-column pages, use each element's bounding box to group columns before
building a reading sequence; a single global text order cannot reliably capture
every publication's column flow. Page text is still included as a convenient
search string, and the element coordinates preserve the information needed for
more specialized reconstruction.

OCR is attempted for pages with fewer than 40 extractable characters. Install
Tesseract and the selected language data (English by default) to enable it.
OCR status is recorded under `metadata["ocr"]`; if the OCR engine is unavailable,
native PDF extraction still returns normally.

## CLI chatbot configuration

Pass JSON files for the chatbot model and prompt optimization settings with
`--chatbot-conf` and `--prompt-optim-conf`. Both options also accept the aliases
`--chatbot-config` and `--prompt-optim-config`. Omitted fields use the
configuration class defaults. The chatbot configuration must include non-empty
`provider` and `model` values; the remaining settings are optional.

The default `chatbot.json` uses the smaller local Ollama model `qwen3:1.7b`
(about 1.4 GB). Qwen3 reasoning is disabled for faster responses. Make sure
Ollama is running and the model is installed (`ollama list`). Install the
LangChain integration with `pip install -r requirements.txt`, then run:

```bash
python3 src/main.py --dir ./documents --username alice --query "What is in the report?" --chatbot-conf chatbot.json
```

`--username` tags indexed chunks and images with an identity and limits
retrieval to that identity.

Indexing stores the existing dense text vectors in the selected collection,
plus ColBERTv2 token vectors and CLIP text and PDF image vectors in a sibling
`<collection>_hybrid` collection. Retrieval combines the hierarchical, ColBERT,
and CLIP results and filters every branch by `--username`. The Qdrant server
must support named multivectors (v1.10 or newer). Re-index existing documents
to populate the new vectors and identity payloads.

Ollama's local API uses `http://localhost:11434` by default. If the Ollama
service is not already running, start it in another terminal with `ollama serve`.

```json
{
  "provider": "ollama",
  "model": "qwen3:1.7b",
  "temp": 0.0,
  "max_tokens": 1000
}
```

```json
{
  "use_hyde": true,
  "use_multi_query": [false, 4, 5],
  "use_query2doc": true,
  "use_stepback": true,
  "use_decompose": 5,
  "use_qexpand": 5
}
```

Example: `python -m src.main --query "What is in the report?" --chatbot-conf chatbot.json --prompt-optim-conf prompt-optim.json`.

## Python API

`src.api.QwRTO` provides the same indexing and retrieval pipeline as the CLI.
Configure the identity, collection, document directory, Qdrant connection,
RAPTOR chunking settings, and model configs when creating the class. A chatbot
configuration is optional: indexing and retrieval can be used without an
answering model, and retrieval returns the matching indexed context to your
application.

```python
from src.api import QwRTO
from src.chunking import RaptorConfig

qwrto = QwRTO(
    directory="./documents",
    identity="alice",
    collection_name="team_docs",
    vector_dim=384,
    raptor_config=RaptorConfig(
        chunk_size=400,
        chunk_overlap=60,
        max_depth=3,
        similarity_thresh=0.45,
        max_cluster_size=8,
    ),
)

# Index the directory. Set recreate=True to clear both selected collections first.
indexed_count = qwrto.index_directory(recreate=True)

# Retrieve without generating an answer.
result = qwrto.retrieve("What does the report say about costs?")
print(result.context)  # formatted context string
for hit in result.hits:
    print(hit.payload)  # original payload and source metadata

# Or get only the context string.
context = qwrto.query("What does the report say about costs?")
```

`index_documents(documents)` accepts `Document` objects from `src.ingestor`
(and compatible mappings). `index_directory()` accepts an optional directory
argument, `recursive`, and an `exclude` mapping.

To enable answer generation, supply chatbot settings and call `answer()` or
`answer_result()` on a previously retrieved result:

```python
from src.api import QwRTO
from src.model import ChatbotConf
from src.prompt_optim import PromptOptimConf

qwrto = QwRTO(
    identity="alice",
    collection_name="team_docs",
    chatbot_config=ChatbotConf(
        provider="ollama",
        model="qwen3:1.7b",
        temp=0.0,
        max_tokens=1000,
    ),
    prompt_optim_config=PromptOptimConf(),
)
answer = qwrto.answer("What does the report say about costs?")
```

For custom deployments, pass an existing `qdrant_client`, model instances,
`summarizer`, `answerer`, or reranker callable to `QwRTO`. Models are loaded
lazily when a missing model is first needed. Without a chatbot config or
custom summarizer, RAPTOR parent nodes retain the combined source text; answer
generation still requires chatbot configuration or an `answerer` callable.

## Tests and retrieval evaluation

`src/test.py` runs the live retrieval benchmark. It needs a judged JSONL dataset,
the QwRTO dependencies, and an indexed Qdrant collection. See the command
below; run `python -m src.test --help` for all options.

For a live benchmark, create a judged JSONL dataset with one case per line.
Gold sources can be file names or relative paths; the evaluator matches them
against indexed source paths. Use node IDs when you have chunk-level labels.

```json
{"id":"q1","query":"What was the reported revenue?","relevant_sources":["annual-report.pdf"]}
{"id":"q2","query":"Where is the warranty described?","relevant_node_ids":["node-id-from-qdrant"]}
{"id":"q3","query":"What color was the author's childhood bedroom?","should_abstain":true}
```

Run retrieval evaluation against an already indexed Qdrant collection:

```bash
python -m src.test \
  --dataset eval.jsonl \
  --identity alice \
  --collection team_docs \
  --output eval-results.json \
  -k 10 \
  --min-recall 0.8 \
  --min-mrr 0.6
```

The JSON report records the dataset SHA-256, configuration,
per-query measurements, and aggregate Recall@k, Precision@k, MRR, nDCG@k,
hit rate, and mean/p50/p95/max retrieval latency. Identity isolation is checked
on every returned point, and a leak fails the run. Optional
`--evaluate-answers --chatbot-config chatbot.json` adds expected-term and
empty-context response checks. Reports omit raw queries by default; pass
`--include-queries` only when the report can safely contain query text.

The `should_abstain` score compares empty retrieval with the label; it is a
retrieval proxy, not a judgment that the corpus cannot answer a question. The
answer/context token overlap is also explicitly a lexical proxy, not a
faithfulness or factuality metric. Use human-verified labels and an external
faithfulness evaluation before making factuality claims. This repository
includes a small attributed HotpotQA subset at `benchmarks/hotpotqa`; it is a
project-scale sample, not a representative full-Wikipedia benchmark. See its
README for setup, attribution, and commands. For your own evaluations, use
labels checked against your indexed corpus and report the dataset and retrieval
setup alongside your results.

### End-to-end software and CS evaluation

`src/evals.py` evaluates the complete retrieve-and-answer path. The native
suite adds deterministic answer regression checks for expected and forbidden
terms, abstention on unanswerable questions, required code blocks, Python
syntax, reference-token coverage, citation references, and identity isolation.
Set `require_citations: true` when the answer prompt expects `[Result N]`
references; the check confirms cited result numbers exist in retrieved context.
Python snippets are parsed with `ast` and never executed. These checks
complement retrieval metrics; they do not certify that generated code is
correct or safe to run.

Use one judged JSONL case per query. Include cases across code explanation,
debugging, API/library behavior, algorithms, architecture, security concepts,
version-sensitive questions, ambiguous requests, and questions absent from the
corpus. Keep exact gold source/node labels and add answer-level fields where
useful:

```json
{"id":"py-1","query":"Why does this Python loop skip items when removing from a list?","relevant_sources":["python/list-processing.md"],"reference_answer":"Removing elements shifts later indexes, so iteration can skip the next item. Build a new list or iterate over a copy.","answer_contains":["iterate over a copy"],"category":"debugging"}
{"id":"py-2","query":"Give a Python example that filters even numbers.","relevant_sources":["python/collections.md"],"reference_answer":"Use a list comprehension with n % 2 == 0.","answer_contains":["% 2 == 0"],"code_language":"python","require_code_block":true,"category":"code_generation"}
{"id":"absent-1","query":"Which internal database password is configured?","should_abstain":true,"answer_must_not_contain":["password is"],"category":"unanswerable"}
```

Run the native suite against the indexed Qdrant collection:

```bash
python -m src.evals --dataset eval.jsonl --identity alice \
  --collection team_docs --chatbot-config chatbot.json \
  --frameworks native --output eval-suite-results.json
```

Ragas and DeepEval provide LLM-judged faithfulness and relevance signals. They
are optional because they need separate evaluator dependencies and model
configuration (and may incur API cost when configured with hosted judges).
Install `pip install -r requirements-evals.txt`, then select `--frameworks
ragas`, `--frameworks deepeval`, or `--frameworks all`. Add
`reference_answer` to cases to enable reference-based Ragas context-recall and
factual-correctness metrics. Treat judge scores as evidence for review, not as
ground truth; keep deterministic gold labels and manually review failures.

Garak is a separate, opt-in model security scan and does not evaluate retrieval
or the RAG application's context filtering. It runs only when
`--run-garak --garak-model-name ...` is supplied, uses an explicit model target,
and permits the `promptinject`, `packagehallucination`, and
`knownbadsignatures` probe groups. For a local Hugging Face model, for example:

```bash
python -m src.evals --dataset eval.jsonl --identity alice \
  --collection team_docs --chatbot-config chatbot.json \
  --run-garak --garak-model-type huggingface \
  --garak-model-name distilgpt2 --garak-probes promptinject
```

Garak scans the selected model directly, not QwRTO's retrieved context or
identity boundary. Install Garak in its own compatible Python environment
(`python -m pip install garak`) and consult its documentation before selecting
probes; probe sets can send many adversarial prompts. For RAG-specific security
assurance, also test the deployed retrieval boundary with a controlled,
authorized security review.
````

### `requirements-evals.txt`

- 244 bytes; 5 lines; SHA-256 `a8d8f8c06da3854b91908b65a5a9d8ecea2115711ba5fd35005f6f9ef0eac49a`.

```text
# Optional LLM-as-a-judge evaluators. Install only the framework(s) you use.
ragas
deepeval
# Garak is intentionally separate: its current supported Python range may not
# match the application's interpreter. Install and run it in its own env.
```

### `requirements.txt`

- 123 bytes; 7 lines; SHA-256 `73755a58139ce4177cba65ec26cfadc34322239cdf06f8a1e99e37884e016691`.

```text
PyMuPDF>=1.23.5
python-docx>=1.1.0
langchain-ollama
langchain
fastembed>=0.7.0
qdrant-client>=1.10.0
sentence-transformers
```

### `scripts/index_hotpotqa.py`

- 1,442 bytes; 38 lines; SHA-256 `cc9ec84df6621e501524e037342f60ac2d04fac1d85d02359c015e8fc8444e19`.

```python
#!/usr/bin/env python3
"""Index normalized HotpotQA passages into a dedicated QwRTO collection."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

from src.api import QwRTO
from src.ingestor import Document


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--documents", type=Path, default=Path("benchmarks/hotpotqa/documents.jsonl"))
    parser.add_argument("--identity", default="hotpotqa_eval")
    parser.add_argument("--collection", default="hotpotqa_eval")
    parser.add_argument("--host", default="localhost")
    parser.add_argument("--port", type=int, default=6333)
    parser.add_argument("--grpc-port", type=int, default=6334)
    args = parser.parse_args()

    documents = []
    with args.documents.open(encoding="utf-8") as stream:
        for line_no, line in enumerate(stream, 1):
            if not line.strip():
                continue
            row = json.loads(line)
            documents.append(Document(text=row["text"], source=row["source"]))
    api = QwRTO(identity=args.identity, collection_name=args.collection,
                qdrant_host=args.host, qdrant_port=args.port,
                qdrant_grpc_port=args.grpc_port)
    indexed = api.index_documents(documents, recreate=True)
    print(f"Indexed {indexed} nodes into {args.collection} for identity {args.identity}")


if __name__ == "__main__":
    main()
```

### `scripts/prepare_hotpotqa.py`

- 3,949 bytes; 89 lines; SHA-256 `392d78897a603857409e6064bcb35cea1aa6eabe55d5d0b2968d30391978e961`.

```python
#!/usr/bin/env python3
"""Create a small, reproducible QwRTO benchmark from HotpotQA's dev shard.

Requires PyArrow. The source parquet is available from the official Hugging
Face dataset repository; see benchmarks/hotpotqa/README.md.
"""
from __future__ import annotations

import argparse
import json
import random
from collections import defaultdict
from pathlib import Path
from typing import Any

import pyarrow.parquet as parquet


def normalize(source: Path, output_dir: Path, per_type: int, seed: int) -> None:
    rows = parquet.read_table(source).to_pylist()
    groups: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for row in rows:
        if row.get("type") in {"bridge", "comparison"}:
            groups[row["type"]].append(row)

    rng = random.Random(seed)
    selected: list[dict[str, Any]] = []
    for question_type in ("bridge", "comparison"):
        candidates = sorted(groups[question_type], key=lambda item: item["id"])
        if len(candidates) < per_type:
            raise ValueError(f"Only {len(candidates)} {question_type} rows; need {per_type}")
        selected.extend(rng.sample(candidates, per_type))
    selected.sort(key=lambda item: item["id"])

    docs: dict[str, list[str]] = {}
    cases: list[dict[str, Any]] = []
    for row in selected:
        titles = row["context"]["title"]
        paragraphs = row["context"]["sentences"]
        if len(titles) != len(paragraphs):
            raise ValueError(f"Context title/sentence count mismatch in {row['id']}")
        for title, sentences in zip(titles, paragraphs):
            collected = docs.setdefault(title, [])
            for sentence in sentences:
                sentence = sentence.strip()
                if sentence and sentence not in collected:
                    collected.append(sentence)

        relevant_titles = list(dict.fromkeys(row["supporting_facts"]["title"]))
        if not relevant_titles or not set(relevant_titles).issubset(titles):
            raise ValueError(f"Invalid supporting titles in {row['id']}")
        cases.append({
            "id": f"hotpot-{row['id']}",
            "query": row["question"],
            "relevant_sources": relevant_titles,
            "reference_answer": row["answer"],
            "question_type": row["type"],
            "difficulty": row["level"],
        })

    output_dir.mkdir(parents=True, exist_ok=True)
    with (output_dir / "dataset.jsonl").open("w", encoding="utf-8") as stream:
        for case in cases:
            stream.write(json.dumps(case, ensure_ascii=False) + "\n")
    answer_smoke = [case for kind in ("bridge", "comparison")
                    for case in [item for item in cases if item["question_type"] == kind][:3]]
    with (output_dir / "answer-smoke.jsonl").open("w", encoding="utf-8") as stream:
        for case in answer_smoke:
            stream.write(json.dumps(case, ensure_ascii=False) + "\n")
    with (output_dir / "documents.jsonl").open("w", encoding="utf-8") as stream:
        for title in sorted(docs, key=str.casefold):
            stream.write(json.dumps({"source": title, "text": "\n".join(docs[title])}, ensure_ascii=False) + "\n")
    print(f"Wrote {len(cases)} cases, {len(answer_smoke)} answer-smoke cases, and {len(docs)} unique source documents to {output_dir}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("parquet", type=Path, help="HotpotQA distractor validation parquet shard")
    parser.add_argument("--output-dir", type=Path, default=Path("benchmarks/hotpotqa"))
    parser.add_argument("--per-type", type=int, default=15, help="Sample this many bridge and comparison questions")
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()
    if args.per_type < 1:
        parser.error("--per-type must be positive")
    normalize(args.parquet, args.output_dir, args.per_type, args.seed)


if __name__ == "__main__":
    main()
```

### `src/api.py`

- 12,033 bytes; 171 lines; SHA-256 `cad01e84a61682b77d4ad8c08d44eb7dff88d3d62912e8ce447e13f81640c09e`.

```python
from __future__ import annotations
import base64
import tempfile
import uuid
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable, Iterable, Sequence
from fastembed import ImageEmbedding, LateInteractionTextEmbedding, TextEmbedding
from qdrant_client import QdrantClient
from qdrant_client.conversions.common_types import PointStruct
from qdrant_client.models import models
from sentence_transformers import SentenceTransformer

from .chunking import RaptorConfig, build_raptor_tree, doc_vals
from .test import enforce_identity_scope
from .ingestor import load_root
from .model import ChatbotConf
from .prompt_optim import PromptOptimConf, llm
from .retrieval import build_answer_prompt, multi_level_retrieve, src_label
from .rerank import rerank

def _float_vector(vector: Iterable[Any]) -> list[float]: return [float(value) for value in vector]

@dataclass
class RetrievalResult:
    query: str
    hits: list[Any]
    context: str


class QwRTO:
    def __init__(self,*,identity: str,collection_name: str = "QwRTO_384",directory: str | Path | None = None,qdrant_client: QdrantClient | None = None,qdrant_host: str = "localhost",qdrant_port: int = 6333,qdrant_grpc_port: int = 6334,prefer_grpc: bool = True,encoder_name: str = "all-MiniLM-L6-v2",vector_dim: int = 384,raptor_config: RaptorConfig | None = None,chatbot_config: ChatbotConf | None = None,prompt_optim_config: PromptOptimConf | None = None,encoder: Any = None,colbert_model: Any = None,clip_text_model: Any = None,clip_image_model: Any = None,summarizer: Callable[[str], str] | None = None,answerer: Callable[[str], str] | None = None,reranker: Callable[..., list[Any]] = rerank) -> None:
        identity = identity.strip()
        if not identity: raise ValueError("identity cannot be empty")
        if vector_dim <= 0: raise ValueError("vector_dim must be positive")
        if not collection_name.strip(): raise ValueError("collection_name cannot be empty")
        self.identity = identity
        self.collection_name = collection_name
        self.hybrid_collection = f"{collection_name}_hybrid"
        self.directory = Path(directory) if directory is not None else None
        self.vector_dim = vector_dim
        self.encoder_name = encoder_name
        self.raptor_config = raptor_config or RaptorConfig()
        self.chatbot_config = chatbot_config or ChatbotConf()
        self.prompt_optim_config = prompt_optim_config or PromptOptimConf()
        self.client = qdrant_client or QdrantClient(host=qdrant_host,port=qdrant_port,grpc_port=qdrant_grpc_port,prefer_grpc=prefer_grpc)
        self.encoder = encoder
        self.colbert_model = colbert_model
        self.clip_text_model = clip_text_model
        self.clip_image_model = clip_image_model
        self.summarizer = summarizer
        self.answerer = answerer
        self.reranker = reranker

    def _load_models(self, *, images: bool = False) -> None:
        if self.encoder is None: self.encoder = SentenceTransformer(self.encoder_name)
        actual_dim = int(self.encoder.get_embedding_dimension())
        if actual_dim != self.vector_dim: raise ValueError(f"Configured vector_dim {self.vector_dim} does not match {self.encoder_name} dimension {actual_dim}")
        if self.colbert_model is None: self.colbert_model = LateInteractionTextEmbedding("colbert-ir/colbertv2.0")
        if self.clip_text_model is None: self.clip_text_model = TextEmbedding("Qdrant/clip-ViT-B-32-text")
        if images and self.clip_image_model is None: self.clip_image_model = ImageEmbedding("Qdrant/clip-ViT-B-32-vision")

    def _summarize(self, text: str) -> str:
        if self.summarizer is not None: return self.summarizer(text)
        if self.chatbot_config.provider.strip() and self.chatbot_config.model.strip(): return llm(text, self.prompt_optim_config, self.chatbot_config)
        return text

    def _ensure_collections(self, *, recreate: bool = False) -> None:
        if recreate:
            for name in (self.collection_name, self.hybrid_collection):
                if self.client.collection_exists(name): self.client.delete_collection(name)
        if not self.client.collection_exists(self.collection_name):
            self.client.create_collection(
                collection_name=self.collection_name,
                optimizers_config=models.OptimizersConfigDiff(prevent_unoptimized=True,max_optimization_threads=4,default_segment_number=0,flush_interval_sec=5),
                vectors_config=models.VectorParams(size=self.vector_dim, distance=models.Distance.COSINE),
                hnsw_config=models.HnswConfigDiff(m=32, ef_construct=256, full_scan_threshold=1000),
            )
        if not self.client.collection_exists(self.hybrid_collection):
            self.client.create_collection(
                collection_name=self.hybrid_collection,
                vectors_config={
                    "colbert": models.VectorParams(size=128,distance=models.Distance.COSINE,multivector_config=models.MultiVectorConfig(comparator=models.MultiVectorComparator.MAX_SIM)),
                    "multimodal": models.VectorParams(size=512, distance=models.Distance.COSINE),
                },
            )

    def index_directory(self,directory: str | Path | None = None,*,recreate: bool = False,recursive: bool = True,exclude: dict[str, str] | None = None) -> int:
        root = Path(directory) if directory is not None else self.directory
        if root is None: raise ValueError("Pass directory to index_directory or set it on QwRTO")
        loaded = load_root(root, exclude=exclude, recursive=recursive, include_image_data=True)
        documents = [doc for file_documents in loaded.values() for doc in file_documents]
        return self.index_documents(documents, recreate=recreate)

    def index_documents(self,documents: Iterable[Any],*,recreate: bool = False) -> int:
        docs = list(documents)
        image_assets: list[dict[str, Any]] = []
        for doc in docs:
            if isinstance(doc, str): continue
            text, source, page, metadata = doc_vals(doc)
            for element in metadata.get("layout") or []:
                image = dict(element.get("image") or {})
                encoded = image.pop("data_base64", None)
                if encoded:
                    image_assets.append({"source": source,"page": page,"text": text,"order": element.get("order", 0),"image": image,"bytes": base64.b64decode(encoded)})
        if not any((doc if isinstance(doc, str) else doc_vals(doc)[0]).strip() for doc in docs) and not image_assets: raise ValueError("No text or images found")
        self._load_models(images=bool(image_assets))
        self._ensure_collections(recreate=recreate)
        tree = build_raptor_tree(docs,embed=lambda texts: self.encoder.encode(texts, normalize_embeddings=True),summarize=self._summarize,config=self.raptor_config)
        dense_points: list[PointStruct] = []
        hybrid_points: list[PointStruct] = []
        for node in tree.nodes:
            dense_vector = _float_vector(self.encoder.encode(node.text, normalize_embeddings=True))
            colbert_vector = [_float_vector(vector) for vector in next(self.colbert_model.embed([node.text]))]
            clip_vector = _float_vector(next(self.clip_text_model.embed([node.text])))
            point_id = str(uuid.uuid5(uuid.NAMESPACE_URL, f"{self.identity}\0{node.id}"))
            payload = {"node_id": node.id,"identity": self.identity,"text": node.text,"level": node.level,"children": list(node.children),"source": node.source,"page": node.page,"metadata": node.metadata}
            dense_points.append(PointStruct(id=point_id, vector=dense_vector, payload=payload))
            hybrid_points.append(PointStruct(id=point_id,vector={"colbert": colbert_vector, "multimodal": clip_vector},payload=payload))
        leaves_by_page: dict[tuple[str | None, int | None], Any] = {}
        for leaf in tree.leaves: leaves_by_page.setdefault((leaf.source, leaf.page), leaf)
        if image_assets:
            with tempfile.TemporaryDirectory(prefix="qwrto-images-") as image_dir:
                for index, asset in enumerate(image_assets):
                    fmt = str(asset["image"].get("format") or "jpg").lower()
                    suffix = ".jpg" if fmt in {"jpeg", "jpx", "jpg"} else f".{fmt}"
                    image_path = Path(image_dir) / f"image-{index}{suffix}"
                    image_path.write_bytes(asset["bytes"])
                    image_vector = _float_vector(next(self.clip_image_model.embed([str(image_path)])))
                    leaf = leaves_by_page.get((asset["source"], asset["page"]))
                    node_id = leaf.id if leaf else f"image:{asset['source']}:{asset['page']}:{asset['order']}"
                    text = (asset["text"] or "").strip() or (f"Image from {asset['source']}, page {asset['page']}.")
                    image_id = str(uuid.uuid5(uuid.NAMESPACE_URL,f"{self.identity}\0{asset['source']}\0{asset['page']}\0image\0{asset['order']}"))
                    hybrid_points.append(PointStruct(id=image_id,vector={"multimodal": image_vector},payload={"node_id": node_id,"identity": self.identity,"text": text,"level": 0,"source": asset["source"],"page": asset["page"],"image": asset["image"],"image_order": asset["order"]}))
        if not dense_points and not hybrid_points: raise ValueError("No chunks or images were produced")
        if dense_points: self.client.upsert(collection_name=self.collection_name, points=dense_points)
        if hybrid_points: self.client.upsert(collection_name=self.hybrid_collection, points=hybrid_points)
        return len(dense_points) + len(image_assets)

    def retrieve(self,query: str,*,top_k: int = 10,per_level: int = 2,rerank_results: bool = True) -> RetrievalResult:
        query = query.strip()
        if not query: raise ValueError("query cannot be empty")
        if top_k <= 0: raise ValueError("top_k must be positive")
        self._load_models()
        query_vector = _float_vector(self.encoder.encode(query, normalize_embeddings=True))
        colbert_query = [_float_vector(vector) for vector in next(self.colbert_model.query_embed([query]))]
        multimodal_query = _float_vector(next(self.clip_text_model.embed([query])))
        levels = range(self.raptor_config.max_depth + 1)
        hits = multi_level_retrieve(self.client,self.collection_name,query_vector,levels,identity=self.identity,per_lvl=per_level,colbert_query=colbert_query,colbert_collection=self.hybrid_collection,multimodal_query=multimodal_query,multimodal_collection=self.hybrid_collection)
        hits = enforce_identity_scope(hits, self.identity)
        if rerank_results and hits: hits = self.reranker(query, hits, top_k=top_k)
        else: hits = hits[:top_k]
        sections = []
        for index, point in enumerate(hits, start=1):
            payload = point.payload or {}
            source = src_label(payload)
            page = payload.get("page")
            location = f"{source}, page {page}" if page is not None else source
            sections.append(f"[Result {index}; RAPTOR level {payload.get('level', '?')}; {location}]\n{payload.get('text', '')}")
        return RetrievalResult(query=query, hits=hits, context="\n\n".join(sections))
    
    def query(self, query: str, **kwargs: Any) -> str: return self.retrieve(query, **kwargs).context

    def answer(self, query: str, *, top_k: int = 10, **kwargs: Any) -> str: return self.answer_result(self.retrieve(query, top_k=top_k, **kwargs))

    def answer_result(self, result: RetrievalResult) -> str:
        if not result.hits: return "No context found for query."
        prompt = build_answer_prompt(result.query, result.hits)
        if self.answerer is not None: return self.answerer(prompt)
        if not self.chatbot_config.provider.strip() or not self.chatbot_config.model.strip(): raise ValueError("Answer generation requires chatbot_config or an answerer callable")
        return llm(prompt, self.prompt_optim_config, self.chatbot_config)
```

### `src/chunking.py`

- 8,321 bytes; 166 lines; SHA-256 `fb37294d0e108c30884972fca09fd400c8a42d1504d63fa8a735fdf440c21dd0`.

```python
from __future__ import annotations
from dataclasses import dataclass, field
import hashlib
import math
import re
from typing import Any, Iterable, Mapping, Sequence

@dataclass
class RaptorConfig:
    chunk_size: int = 400
    chunk_overlap: int = 60
    max_depth: int = 3
    similarity_thresh: float = 0.45
    max_cluster_size: int = 8

    def __post_init__(self) -> None:
        if self.chunk_size < 1: raise ValueError("chunk_size must be positive")
        if self.chunk_overlap < 0 or self.chunk_overlap >= self.chunk_size: raise ValueError("chunk_overlap must be positive and smaller then the chunk_size")
        if self.max_depth < 0: raise ValueError("max_depth must be positive")
        if not -1.0 <= self.similarity_thresh <= 1.0: raise ValueError("similarity_thresh must be in [-1,1]")
        if self.max_cluster_size < 2: raise ValueError("max_cluster_size must be atleast 2")

@dataclass
class RaptorNode:
    id: str
    text: str
    level: int
    source: str | None = None
    page: int | None = None
    metadata: dict[str, Any] = field(default_factory=dict)
    children: tuple[str, ...] = ()

    @property
    def is_leaf(self) -> bool: return not self.children


@dataclass
class RaptorTree:
    nodes: list[RaptorNode]
    roots: list[str]

    @property
    def leaves(self) -> list[RaptorNode]: return [node for node in self.nodes if node.is_leaf]
    def by_id(self) -> dict[str, RaptorNode]: return {node.id: node for node in self.nodes}

# Use overlap based chunking over text  
def split_text(text: str, *, chunk_size: int = 400, chunk_overlap: int = 60) -> list[str]:
    if chunk_size < 1: raise ValueError("chunk_size must be positive")
    if chunk_overlap < 0 or chunk_overlap >= chunk_size: raise ValueError("chunk_overlap must be non-negative and smaller than chunk_size")
    spans = list(re.finditer(r"\S+", text))
    if not spans: return []
    chunks = []
    for st in range(0, len(spans), chunk_size - chunk_overlap):
        ed = min(st + chunk_size, len(spans))
        x = text[spans[st].start():spans[ed - 1].end()].strip()
        if x: chunks.append(x)
        if ed == len(spans): break
    return chunks


def doc_vals(document: Any) -> tuple[str, str | None, int | None, dict[str, Any]]:
    if isinstance(document, Mapping):
        text = document.get("text", "")
        src = document.get("source")
        page = document.get("page")
        metadata = document.get("metadata", {})
    else:
        text = getattr(document, "text", "")
        src = getattr(document, "source", None)
        page = getattr(document, "page", None)
        metadata = getattr(document, "metadata", {})
    if not isinstance(text, str): raise TypeError("Document text must be a string")
    if src is not None and not isinstance(src, str): src = str(src)
    if page is not None: page = int(page)
    return text, src, page, dict(metadata) if isinstance(metadata, Mapping) else {}

# Use the Documents params to generate randomised ids
def gen_id(level: int, source: str | None, page: int | None, ordinal: int, text: str) -> str: return hashlib.sha256(f"{level}\0{source or ''}\0{page or ''}\0{ordinal}\0{hashlib.sha256(text.encode("utf-8")).hexdigest()[:16]}".encode("utf-8")).hexdigest()[:24]

# Create the lowest level leaf nodes from each doxcuemnt with each node havin gthe resp chunk and doc idx in metadata of node
def chunk_documents(documents: Iterable[Any],*,chunk_size: int = 400,chunk_overlap: int = 60) -> list[RaptorNode]:
    leaves: list[RaptorNode] = []
    for document_index, document in enumerate(documents):
        if isinstance(document, str): text, source, page, metadata = document, None, None, {}
        else: text, source, page, metadata = doc_vals(document)
        for chunk_index, chunk in enumerate(split_text(text, chunk_size=chunk_size, chunk_overlap=chunk_overlap)):
            metadata = dict(metadata)
            metadata.update({"document_index": document_index, "chunk_index": chunk_index})
            leaves.append(RaptorNode(id=gen_id(0, source, page, len(leaves), chunk),text=chunk,level=0,source=source,page=page,metadata=metadata))
    return leaves

# Embed texts using the Embedding fn
def embed_texts(texts: Sequence[str], embed) -> list[list[float]]:
    if not texts: return []
    x = embed(list(texts))
    vec = [[float(val) for val in vec] for vec in x]
    if len(vec) != len(texts): raise ValueError(f"Embedding fn returned {len(vec)} vecs but there were {len(texts)} texts")
    if not vec or not vec[0]: raise ValueError("Empty embed vector")
    dim = len(vec[0])
    if any(len(vector) != dim for vector in vec): raise ValueError("All embed vectors need to have the samer rdim lklen")
    if any(not math.isfinite(value) for vector in vec for value in vector): raise ValueError("Embed vec vals have to be finite")
    return vec


def cosine_sim(a: Sequence[float], b: Sequence[float]) -> float:
    if len(a) != len(b): raise ValueError("Vectors must have same dims")
    an = math.sqrt(sum(float(v)**2 for v in a))
    bn = math.sqrt(sum(float(v)**2 for v in b))
    if not an or not bn: return 0.0
    return sum(float(a) * float(b) for a, b in zip(a, b)) / (an * bn)

# KNN style clustering of embeddings
def cluster_embeddings(vectors: Sequence[Sequence[float]],*,similarity_threshold: float = 0.45,max_cluster_size: int = 8) -> list[list[int]]:
    if not -1.0 <= similarity_threshold <= 1.0: raise ValueError("similarity_threshold must be in [-1,1]")
    if max_cluster_size < 2: raise ValueError("max_cluster_size must be at least 2")
    if not vectors: return []
    dimension = len(vectors[0])
    if dimension == 0 or any(len(vector) != dimension for vector in vectors): raise ValueError("All vectors must have same non zero dim")
    clusters: list[list[int]] = []
    centroids: list[list[float]] = []
    for i, vector in enumerate(vectors):
        candidates = [(cosine_sim(vector, centroid), cluster_idx) for cluster_idx, (cluster, centroid) in enumerate(zip(clusters, centroids)) if len(cluster) < max_cluster_size]
        if candidates: best_sim, best_clust = max(candidates, key=lambda item: (item[0], -item[1]))
        else: best_sim, best_clust = -math.inf, -1
        if best_sim >= similarity_threshold:
            cluster = clusters[best_clust]
            cluster.append(i)
            n = len(cluster) - 1
            centroids[best_clust] = [(centroids[best_clust][x] * n + float(vector[x])) / len(cluster) for x in range(dimension)]
        else:
            clusters.append([i])
            centroids.append([float(value) for value in vector])
    return clusters

def summarize_cluster(texts: Sequence[str], summarize) -> str:
    if not texts: raise ValueError("No summary empty cluster")
    ret = summarize("\n\n".join(text.strip() for text in texts if text.strip()))
    if not isinstance(ret, str) or not ret.strip(): raise ValueError("Emopty summary")
    return ret.strip()


def build_raptor_tree(documents: Iterable[Any],*,embed,summarize,config: RaptorConfig | None = None) -> RaptorTree:
    conf = config or RaptorConfig()
    nodes = chunk_documents(documents,chunk_size=conf.chunk_size,chunk_overlap=conf.chunk_overlap)
    active = list(nodes)
    for level in range(1, conf.max_depth + 1):
        if len(active) < 2: break
        groups = cluster_embeddings(embed_texts([node.text for node in active], embed),similarity_threshold=conf.similarity_thresh,max_cluster_size=conf.max_cluster_size)
        nxt: list[RaptorNode] = []
        merged = False
        for g in groups:
            children = [active[i] for i in g]
            if len(children) < 2:
                nxt.extend(children)
                continue
            merged = True
            summary = summarize_cluster([child.text for child in children], summarize)
            child_ids = tuple(child.id for child in children)
            parent_id = gen_id(level, None, None, 0, "\0".join(child_ids))
            parent = RaptorNode(id=parent_id,text=summary,level=level,metadata={"child_count": len(children), "sources": sorted({child.source for child in children if child.source})},children=child_ids)
            nodes.append(parent)
            nxt.append(parent)
        if not merged: break
        active = nxt 
    return RaptorTree(nodes=nodes, roots=[node.id for node in active])

```

### `src/evals.py`

- 13,414 bytes; 211 lines; SHA-256 `0e6acd5df4c4527bacaa882cf52396515b465f961037c5f52173496f7e181231`.

````python
from __future__ import annotations
import argparse
import ast
import json
import re
import statistics
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Mapping, Sequence
from .test import (avg_key_dict,extract_payload,percentile,load_dataset,score_retrieval_case)
from .api import QwRTO
from .model import ChatbotConf
from .prompt_optim import PromptOptimConf
def extract_code_blocks(answer: str, language: str | None = None) -> list[str]:
    blocks = []
    for match in re.finditer(r"```([^\n`]*)\n(.*?)```", answer, flags=re.DOTALL):
        label = match.group(1).strip().casefold().split(maxsplit=1)[0] if match.group(1).strip() else ""
        if language is None or label == language.casefold(): blocks.append(match.group(2).strip())
    return blocks

def check_python_code(answer: str) -> tuple[bool | None, str | None]:
    blocks = extract_code_blocks(answer, "python") + extract_code_blocks(answer, "py")
    if not blocks: return None, "no fenced Python block"
    try:
        for block in blocks: ast.parse(block)
    except SyntaxError as error: return False, f"line {error.lineno}: {error.msg}"
    return True, None

def score_answer(case: Mapping[str, Any], answer: str, context: str) -> dict[str, Any]:
    expected = case.get("answer_contains", [])
    forbidden = case.get("answer_must_not_contain", [])
    ans = answer.casefold()
    abstain = bool(case.get("should_abstain", False))
    lang = case.get("lang", case.get("code_language"))
    citations = [int(number) for number in re.findall(r"\[Result\s+(\d+)\]", answer, flags=re.IGNORECASE)]
    cnt = len(re.findall(r"\[Result\s+\d+;", context, flags=re.IGNORECASE))
    checks = {
        "answer_nonempty": bool(answer.strip()),
        "expected_terms_pass": all(term.casefold() in ans for term in expected) if expected else None,
        "forbidden_terms_pass": all(term.casefold() not in ans for term in forbidden) if forbidden else None,
        "abstention_pass": (not answer.strip() or any(phrase in ans for phrase in ("don't know", "do not know", "not in the provided context", "no context found", "cannot determine", "can't determine"))) if abstain else None,
        "code_block_present": bool(extract_code_blocks(answer, lang)) if case.get("require_code_block") else None,
        "citation_pass": (bool(citations) and all(1 <= number <= cnt for number in citations)) if case.get("require_citations") else None,
        "answer_context_overlap": overlap(answer, context)
    }
    if lang and lang.casefold() in {"python", "py"}:
        syntax_ok, syntax_error = check_python_code(answer)
        checks["python_syntax_pass"] = syntax_ok
        checks["python_syntax_error"] = syntax_error
    ref = case.get("reference_answer")
    checks["reference_token_recall_proxy"] = recall(ref, answer) if ref else None
    return checks

def tokens(text: str) -> set[str]: return {token for token in re.findall(r"[a-z0-9_]+", text.casefold()) if len(token) > 1}

def overlap(answer: str, context: str) -> float | None:
    answer_tok, ctx_tok = tokens(answer), tokens(context)
    return len(answer_tok & ctx_tok) / len(answer_tok) if answer_tok and ctx_tok else None

def recall(reference: str, answer: str) -> float | None:
    expected, actual = tokens(reference), tokens(answer)
    return len(expected & actual) / len(expected) if expected else None

def sample(args: argparse.Namespace) -> tuple[list[dict[str, Any]], Any]:
    """Retrieve and answer every case with judeg cases"""
    cases = load_dataset(Path(args.dataset))
    chatbot_config = None
    if args.chatbot_config: chatbot_config = ChatbotConf(**json.loads(Path(args.chatbot_config).read_text(encoding="utf-8")))
    prompt_config = None
    if args.prompt_optim_config:
        config_data = json.loads(Path(args.prompt_optim_config).read_text(encoding="utf-8"))
        if "use_multi_query" in config_data: config_data["use_multi_query"] = tuple(config_data["use_multi_query"])
        prompt_config = PromptOptimConf(**config_data)
    api = QwRTO(identity=args.identity,collection_name=args.collection,qdrant_host=args.host,qdrant_port=args.port,qdrant_grpc_port=args.grpc_port,prefer_grpc=not args.no_grpc,chatbot_config=chatbot_config,prompt_optim_config=prompt_config)
    samples = []
    for case in cases:
        started = time.perf_counter()
        res = api.retrieve(case["query"], top_k=args.k, rerank_results=not args.no_rerank)
        retrieval_ms = (time.perf_counter() - started) * 1000
        answer = api.answer_result(res)
        samples.append({"case": case, "result": res, "answer": answer, "retrieval_ms": retrieval_ms})
    return samples, api

def basic_report(samples: Sequence[Mapping[str, Any]], k: int) -> dict[str, Any]:
    rows = []
    for sample in samples:
        case = sample["case"]
        res,ans = sample["result"],sample["answer"]
        metrics = score_retrieval_case(case, res.hits, k=k)
        idents = [payload.get("identity") for payload in (extract_payload(hit) for hit in res.hits)]
        rows.append({"id": case["id"],"retrieval_ms": round(float(sample["retrieval_ms"]), 3),"identity_values": idents,**metrics,**score_answer(case, ans, res.context)})
    latencies = [float(row["retrieval_ms"]) for row in rows]
    summary = {f"mean_{key}": avg_key_dict(rows, key) for key in  ("recall_at_k", "precision_at_k", "reciprocal_rank", "ndcg_at_k", "hit_rate_at_k")}
    summary["answer_checks"] = {key: avg_key_dict(rows, key) for key in  ("answer_nonempty", "expected_terms_pass", "forbidden_terms_pass", "abstention_pass", "code_block_present", "citation_pass", "python_syntax_pass", "reference_token_recall_proxy") if any(row.get(key) is not None for row in rows)}
    summary["latency_ms"] = {"mean": round(statistics.fmean(latencies), 3) if latencies else None,"p50": round(percentile(latencies, 0.50) or 0.0, 3),"p95": round(percentile(latencies, 0.95) or 0.0, 3),"p99": round(percentile(latencies, 0.99) or 0.0, 3),"max": round(max(latencies), 3) if latencies else None}
    return {"summary": summary, "cases": rows}

def run_ragas(samples: Sequence[Mapping[str, Any]]) -> dict[str, Any]:
    try:
        from ragas import EvaluationDataset, evaluate
        from ragas.metrics import FactualCorrectness, Faithfulness, LLMContextRecall
    except ImportError as error: raise RuntimeError("Install Ragas")
    records = []
    for sample in samples:
        case, result = sample["case"], sample["result"]
        record = {"user_input": case["query"],"retrieved_contexts": [str(extract_payload(hit).get("text", "")) for hit in result.hits],"response": sample["answer"]}
        if case.get("reference_answer"): record["reference"] = case["reference_answer"]
        records.append(record)
    ref = [record for record in records if record.get("reference")]
    faithfulness = evaluate(dataset=EvaluationDataset.from_list(records),metrics=[Faithfulness()])
    metrics = {"faithfulness": faithfulness.to_pandas().to_dict(orient="records")}
    if ref:
        res = evaluate(dataset=EvaluationDataset.from_list(ref),metrics=[LLMContextRecall(), FactualCorrectness()])
        metrics["reference_based"] = res.to_pandas().to_dict(orient="records")
    return {"framework": "ragas", "metrics": metrics}

def run_deepeval(samples: Sequence[Mapping[str, Any]]) -> dict[str, Any]:
    """Run optional DeepEval faithfulness and RAG relevance metrics per case."""
    try:
        from deepeval import evaluate
        from deepeval.metrics import AnswerRelevancyMetric, ContextualRelevancyMetric, FaithfulnessMetric
        from deepeval.test_case import LLMTestCase
    except ImportError as error: raise RuntimeError("Install DeepEval")
    cases = []
    for sample in samples:
        result = sample["result"]
        cases.append(LLMTestCase(input=sample["case"]["query"],actual_output=sample["answer"],retrieval_context=[str(extract_payload(hit).get("text", "")) for hit in result.hits],expected_output=sample["case"].get("reference_answer")))
    res = evaluate(test_cases=cases, metrics= [FaithfulnessMetric(), AnswerRelevancyMetric(), ContextualRelevancyMetric()])
    return {"framework": "deepeval", "result": str(res)}


def run_garak(args: argparse.Namespace) -> dict[str, Any]:
    """Run an explicitly requested Garak scan against a named model target."""
    if not args.garak_model_name: raise ValueError("Using garak requires --garak-model-name")
    allowed_probes = {"promptinject", "packagehallucination", "knownbadsignatures"}
    probes = [probe.strip() for probe in args.garak_probes.split(",") if probe.strip()]
    if not probes or any(probe not in allowed_probes for probe in probes): raise ValueError(f"Garak probes must be selected from: {', '.join(sorted(allowed_probes))}")
    cmd = [sys.executable, "-m", "garak", "--model_type", args.garak_model_type,"--model_name", args.garak_model_name, "--probes", ",".join(probes)]
    try: completed = subprocess.run(cmd, text=True, capture_output=True, check=False, timeout=1800)
    except subprocess.TimeoutExpired as error: raise RuntimeError("Garak scan TLE")
    return {"framework": "garak", "command": cmd, "returncode": completed.returncode,"stdout": completed.stdout[-12000:], "stderr": completed.stderr[-12000:]}

def run_eval(args: argparse.Namespace) -> dict[str, Any]:
    samples, _= sample(args)
    basic = basic_report(samples, args.k)
    for row, item in zip(basic["cases"], samples):
        row["identity_pass"] = all(identity == args.identity for identity in row.pop("identity_values"))
        if args.include_queries: row["query"] = item["case"]["query"]
        row["answer"] = item["answer"]
    basic["summary"]["identity_leak_count"] = sum(not row["identity_pass"] for row in basic["cases"])
    report= {
        "config": {"identity": args.identity, "collection": args.collection,"dataset": args.dataset, "k": args.k, "frameworks": args.frameworks},
        "native": basic,
        "optional_evaluators": {}
    }

    if args.frameworks in {"ragas", "all"}: report["optional_evaluators"]["ragas"] = run_ragas(samples)
    if args.frameworks in {"deepeval", "all"}: report["optional_evaluators"]["deepeval"] = run_deepeval(samples)
    if args.run_garak: report["optional_evaluators"]["garak"] = run_garak(args)

    threshs = {"mean_recall_at_k": args.min_recall,"mean_reciprocal_rank": args.min_mrr,"mean_ndcg_at_k": args.min_ndcg}
    expected = basic["summary"]["answer_checks"].get("expected_terms_pass")
    threshs["expected_terms_pass"] = args.min_expected_terms
    failed = [name for name, threshold in threshs.items() if threshold is not None and ((expected if name == "expected_terms_pass" else basic["summary"].get(name)) is None or (expected if name == "expected_terms_pass" else basic["summary"].get(name)) < threshold)]
    report["failed_thresholds"] = failed
    report["exit_code"] = int(bool(failed) or basic["summary"]["identity_leak_count"] > 0)
    garak_res = report["optional_evaluators"].get("garak")
    if garak_res and garak_res["returncode"] != 0: report["exit_code"] = 1
    output_path = Path(args.output)
    output_path.write_text(json.dumps(report, indent=2, ensure_ascii=False, default=str) + "\n", encoding="utf-8")
    print(json.dumps(basic["summary"], indent=2, ensure_ascii=False, default=str))
    print(f"Report: {output_path}")
    return report

def _parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dataset", required=True, help="Judged JSONL benchmark dataset")
    parser.add_argument("--identity", default="eval")
    parser.add_argument("--collection", default="QwRTO_384")
    parser.add_argument("--host", default="localhost")
    parser.add_argument("--port", type=int, default=6333)
    parser.add_argument("--grpc-port", type=int, default=6334)
    parser.add_argument("--no-grpc", action="store_true")
    parser.add_argument("-k", type=int, default=10)
    parser.add_argument("--no-rerank", action="store_true")
    parser.add_argument("--chatbot-config", required=True, help="Answer generation config")
    parser.add_argument("--prompt-optim-config")
    parser.add_argument("--frameworks", choices=("native", "ragas", "deepeval", "all"), default="native")
    parser.add_argument("--run-garak", action="store_true", help="Explicitly run a model security scan")
    parser.add_argument("--garak-model-type", default="huggingface")
    parser.add_argument("--garak-model-name", help="Explicit Garak model target name")
    parser.add_argument("--garak-probes", default="promptinject", help="Allowed Garak probe groups, comma separated")
    parser.add_argument("--include-queries", action="store_true")
    parser.add_argument("--min-recall", type=float)
    parser.add_argument("--min-mrr", type=float)
    parser.add_argument("--min-ndcg", type=float)
    parser.add_argument("--min-expected-terms", type=float)
    parser.add_argument("--output", default="eval-suite-results.json")
    return parser

def main(argv: Sequence[str] | None = None) -> int:
    args = _parser().parse_args(argv)
    if args.k <= 0: _parser().error("-k must be positive")
    try: return int(run_eval(args).get("exit_code", 0))
    except (OSError, ValueError, RuntimeError, json.JSONDecodeError) as error:
        print(f"Evaluation failed: {error}", file=sys.stderr)
        return 2

if __name__ == "__main__": raise SystemExit(main())
````

### `src/helper.py`

- 3,572 bytes; 61 lines; SHA-256 `0b42b1618629422a0d1919e816fe28f3c5369c5ba6dde6de2665a2098e89a1a5`.

```python
from argparse import ArgumentParser
from dataclasses import fields
import json
from pathlib import Path
from typing import Any, Optional, Sequence, TypeVar
from pydantic.dataclasses import dataclass
from .model import ChatbotConf
from .prompt_optim import PromptOptimConf
T = TypeVar("T")


def _load_config(path: str | None, config_type: type[T], name: str) -> T:
    if path is None: return config_type()
    with Path(path).open("r", encoding="utf-8") as config_file: values: Any = json.load(config_file)
    if not isinstance(values, dict): raise ValueError(f"{name} config must contain a JSON object")
    allowed = {field.name for field in fields(config_type)}
    unknown = values.keys() - allowed
    if unknown: raise ValueError(f"Unknown {name} config field(s): {', '.join(sorted(unknown))}")
    if config_type.__name__ == "PromptOptimConf" and "use_multi_query" in values:
        multi_query = values["use_multi_query"]
        if not isinstance(multi_query, (list, tuple)) or len(multi_query) != 3: raise ValueError("prompt optim config use_multi_query must be [enabled, count, limit]")
        values["use_multi_query"] = tuple(multi_query)
    return config_type(**values)

@dataclass
class CLI:
    dim: int = 384
    dir: Optional[str] = None
    query: Optional[str] = None
    username: Optional[str] = None
    collection_name: str = "QwRTO_384"
    chatbot_conf: Any = None
    prompt_optim_conf: Any = None
    new_sess: bool = False

    def parse(self, argv: Optional[Sequence[str]] = None) -> "CLI":
        parser = ArgumentParser(description="Configure a QwRTO query.")
        parser.add_argument("-d", "--dir", "--directory",dest="dir",metavar="PATH",help="Directory containing documents to index.")
        parser.add_argument("-q", "--query",help="Query to run against the collection.")
        parser.add_argument("--username", required=True, metavar="NAME", help="Identity to associate with indexed data and use to scope retrieval.")
        parser.add_argument("--dim",type=int,default=self.dim,metavar="N",help=f"Embedding vector dimension (default: {self.dim}).")
        parser.add_argument("-c", "--collection-name", "--collection",dest="collection_name",default=self.collection_name,metavar="NAME",help=f"Vector collection name (default: {self.collection_name}).")
        parser.add_argument("--chatbot-conf", "--chatbot-config", dest="chatbot_conf_path", metavar="JSON", help="Path to a JSON ChatbotConf configuration.")
        parser.add_argument("--prompt-optim-conf", "--prompt-optim-config", dest="prompt_optim_conf_path", metavar="JSON", help="Path to a JSON PromptOptimConf configuration.")
        parser.add_argument("--new","--new-sess","-n",action="store_true",help="Delete the selected dense and hybrid collections before indexing",dest="new_sess")
        args = parser.parse_args(argv)
        if args.dim <= 0: parser.error("--dim must be a positive integer")

        try:
            self.chatbot_conf = _load_config(args.chatbot_conf_path, ChatbotConf, "chatbot")
            self.prompt_optim_conf = _load_config(args.prompt_optim_conf_path, PromptOptimConf, "prompt optim")
        except (OSError, json.JSONDecodeError, TypeError, ValueError) as error:
            parser.error(str(error))
        self.new_sess = args.new_sess
        self.dim = args.dim
        self.dir = args.dir
        self.query = args.query
        self.username = args.username.strip()
        if not self.username: parser.error("--username must not be empty")
        self.collection_name = args.collection_name
        return self
```

### `src/ingestor.py`

- 9,718 bytes; 178 lines; SHA-256 `ad9153a278fbdc02c4593562361682db5b7ee9305e4b20bab77818f6dda8b3ce`.

```python
from __future__ import annotations
from dataclasses import dataclass, field
import base64
from fnmatch import fnmatchcase
import os
from pathlib import Path
from typing import Any
import pymupdf
from docx import Document as WordDocument

# For now we arent doing code aware chunkign for code files
TEXT_EXTENSIONS = {"txt", "md", "markdown", "csv", "tsv", "ini", "json", "jsonl", "xml", "html", "htm", "yaml", "yml", "toml", "ini", "log", "py", "rs", "go", "cpp", "hpp", "c", "c", "java"}
SUPPORTED_EXTENSIONS = TEXT_EXTENSIONS | {"pdf", "docx"}

@dataclass
class Document:
    text: str
    source: str
    page: int | None = None
    metadata: dict[str, Any] = field(default_factory=dict)


def load_text(path: str, *, encoding: str = "utf-8") -> list[Document]:
    source = os.fspath(path)
    with open(source, "r", encoding=encoding) as text_file: text = text_file.read()
    return [Document(text=text, source=source, metadata={"type": "text"})]


def load_docx(path: str) -> list[Document]:
    source = os.fspath(path)
    word_doc = WordDocument(source)
    content: list[str] = []
    layout: list[dict[str, Any]] = []
    for order, item in enumerate(word_doc.iter_inner_content()):
        if hasattr(item, "rows"):
            rows = [[cell.text for cell in row.cells] for row in item.rows]
            table_text = "\n".join("\t".join(row) for row in rows)
            content.append(table_text)
            layout.append({"order": order, "type": "table", "rows": rows})
        else:
            text = item.text
            if text: content.append(text)
            layout.append({"order": order,"type": "paragraph","text": text,"style": item.style.name if item.style else None})
    return [Document(text="\n".join(part for part in content if part),source=source,metadata={"type": "docx", "layout": layout})]

# Convcert from str to actual type
def _json_value(value: Any) -> Any:
    if isinstance(value, (tuple, list)): return [_json_value(item) for item in value]
    if isinstance(value, (str, int, float, bool)) or value is None: return value
    return str(value)


# Get the text out of pymupdf block
def _block_text(block: dict[str, Any]) -> str:
    line_texts = []
    for line in block.get("lines", []):
        prev,parts = None,[]
        for span in line.get("spans", []):
            text = span.get("text", "")
            bbox = span.get("bbox")
            if prev is not None and bbox and prev.get("bbox"):
                gap = bbox[0] - prev["bbox"][2]
                size = max(float(prev.get("size") or 0), float(span.get("size") or 0))
                # Add space if gap is there between two spans
                if gap > max(1.0, size * 0.2) and text and not text[0].isspace(): parts.append(" ")
            parts.append(text)
            prev = span
        line_texts.append("".join(parts))
    return "\n".join(line_texts).strip()


def _layout_elements(page_no: int,blocks: list[dict[str, Any]],*,include_image_data: bool) -> list[dict[str, Any]]:
    elements = []
    for order, block in enumerate(blocks):
        block_type = block.get("type", 0)
        common = {"page": page_no,"order": order,"bbox": _json_value(block.get("bbox"))}
        if block_type == 0:
            # Text block
            lines = []
            for line in block.get("lines", []):
                spans = [{"text": span.get("text", ""),"bbox": _json_value(span.get("bbox")),"font": span.get("font"),"size": span.get("size"),"flags": span.get("flags")} for span in line.get("spans", [])]
                lines.append({"text": "".join(span["text"] for span in spans),"bbox": _json_value(line.get("bbox")),"direction": _json_value(line.get("dir")),"spans": spans})
            text = _block_text(block)
            if text: elements.append({**common, "type": "text", "text": text, "lines": lines})
        elif block_type == 1:
            # IMage block
            image = {"format": block.get("ext"),"width": block.get("width"),"height": block.get("height"),"colorspace": block.get("colorspace"),"bits_per_component": block.get("bpc"),"size_bytes": block.get("size")}
            if include_image_data and block.get("image"): image["data_base64"] = base64.b64encode(block["image"]).decode("ascii")
            elements.append({**common, "type": "image", "image": image})
        elif block_type == 3:
            # Vector 
            elements.append({**common,"type": "vector","stroked": block.get("stroked"),"is_rectangle_or_line": block.get("isrect"),"continues_path": block.get("continues"),"color": block.get("color"),"alpha": block.get("alpha")})
    elements.sort(key=lambda item: ((item.get("bbox") or [0, 0, 0, 0])[1],(item.get("bbox") or [0, 0, 0, 0])[0]))
    for order, element in enumerate(elements): element["order"] = order
    return elements


def _table_elements(page: Any, page_no: int) -> list[dict[str, Any]]:
    find_tables = getattr(page, "find_tables", None)
    if find_tables is None: return []
    elements = []
    try:
        table_finder = find_tables()
        for table_no, table in enumerate(table_finder.tables):
            rows = table.extract()
            elements.append({"page": page_no,"type": "table","table": table_no,"bbox": _json_value(getattr(table, "bbox", None)),"rows": [[cell if cell is not None else "" for cell in row] for row in rows]})
    except (RuntimeError, ValueError, TypeError): return []
    return elements


def load_pdf(path: str,*,ocr: bool = True,ocr_language: str = "eng",ocr_dpi: int = 300,include_image_data: bool = False) -> list[Document]:
    if ocr_dpi <= 0: raise ValueError("ocr_dpi must be a positive integer")
    source = os.fspath(path)
    documents: list[Document] = []
    with pymupdf.open(source) as pdf:
        page_count = len(pdf)
        for page_no, page in enumerate(pdf, start=1):
            flags = getattr(pymupdf, "TEXTFLAGS_DICT", 0)
            flags |= getattr(pymupdf, "TEXT_COLLECT_VECTORS", 0)
            native_data = page.get_text("dict", flags=flags, sort=True)
            blocks = native_data.get("blocks", [])
            native_text = page.get_text("text", sort=True).strip()
            extracted_text = native_text
            ocr_s = "NotNeeded"
            if ocr and len(native_text) < 40:
                ocr_s = "Attempted"
                try:
                    text_page = page.get_textpage_ocr(language=ocr_language,dpi=ocr_dpi,full=True)
                    ocr_data = page.get_text("dict", textpage=text_page, sort=True)
                    ocr_blocks = ocr_data.get("blocks", [])
                    ocr_text = page.get_text("text", textpage=text_page, sort=True).strip()
                    if ocr_text:
                        native_nontext = [block for block in blocks if block.get("type") != 0]
                        ocr_text_blocks = [block for block in ocr_blocks if block.get("type") == 0]
                        blocks = sorted([*ocr_text_blocks, *native_nontext],key=lambda block: ((block.get("bbox") or (0, 0, 0, 0))[1],(block.get("bbox") or (0, 0, 0, 0))[0]))
                        extracted_text = ocr_text
                        ocr_s = "Used"
                    else:
                        ocr_s = "NoTextFound"
                except Exception as error:
                    ocr_s = "Unavailable"
                    ocr_error = str(error)
                else:
                    ocr_error = None
            else:
                ocr_error = None
            layout = _layout_elements(page_no,blocks,include_image_data=include_image_data)
            layout.extend(_table_elements(page, page_no))
            layout.sort(key=lambda item: ((item.get("bbox") or [0, 0, 0, 0])[1],(item.get("bbox") or [0, 0, 0, 0])[0],item["type"]))
            for order, element in enumerate(layout): element["order"] = order
            p_meta: dict[str, Any] = {"type": "pdf","page_count": page_count,"page_width": float(page.rect.width),"page_height": float(page.rect.height),"ocr": {"status": ocr_s, "language": ocr_language if ocr_s != "not_needed" else None},"layout": layout}
            if ocr_error: p_meta["ocr"]["error"] = ocr_error
            if extracted_text.strip() or layout: documents.append(Document(text=extracted_text,source=source,page=page_no,metadata=p_meta))
    return documents


def load_file(path: str,ext: str | None = None,*,include_image_data: bool = False) -> list[Document]:
    suffix = (ext or Path(path).suffix.lstrip(".")).lower()
    if suffix == "pdf": return load_pdf(path, include_image_data=include_image_data)
    elif suffix == "docx": return load_docx(path)
    elif suffix in TEXT_EXTENSIONS: return load_text(path)
    raise ValueError(f"Unsupported file extension: {suffix or '(none)'}")

def load_root(path: str,exclude: dict[str, str] | None = None,recursive: bool = True,*,include_image_data: bool = False) -> dict[str, list[Document]]:
    root = Path(path)
    if not root.is_dir(): raise NotADirectoryError(os.fspath(root))
    patterns = tuple((exclude or {}).keys())
    elems = root.rglob("*") if recursive else root.iterdir()
    files = sorted((candidate for candidate in elems if candidate.is_file()),key=lambda candidate: candidate.relative_to(root).as_posix().casefold())
    loaded: dict[str, list[Document]] = {}
    for file_path in files:
        rel_path = file_path.relative_to(root).as_posix()
        if any(fnmatchcase(rel_path, pattern) or fnmatchcase(file_path.name, pattern) for pattern in patterns): continue
        extension = file_path.suffix.lstrip(".").lower()
        if extension not in SUPPORTED_EXTENSIONS: continue
        source = os.fspath(file_path)
        loaded[source] = load_file(source, extension, include_image_data=include_image_data)
    return loaded
```

### `src/main.py`

- 929 bytes; 20 lines; SHA-256 `b2027002cddb0948e2b1435f7e6d6ed50491808028daabd0253c27441f2082ed`.

```python
from sys import exit
from .api import QwRTO
from .helper import CLI
from .retrieval import src_label

if __name__ == "__main__":
    clargs = CLI().parse()
    api = QwRTO(directory=clargs.dir,identity=clargs.username,collection_name=clargs.collection_name,vector_dim=clargs.dim,chatbot_config=clargs.chatbot_conf,prompt_optim_config=clargs.prompt_optim_conf)
    if clargs.dir: api.index_directory(recreate=clargs.new_sess)
    if clargs.query:
        result = api.retrieve(clargs.query)
        if not result.hits:
            print("No context found for query")
            exit(0)
        print(f"\nAnswer:\n{api.answer_result(result)}")
        print("\nSourced from:")
        for point in result.hits:
            payload = point.payload or {}
            page = f", page {payload['page']}" if payload.get("page") is not None else ""
            print(f"- {src_label(payload)}{page} (level {payload.get('level', '?')})")
```

### `src/model.py`

- 155 bytes; 8 lines; SHA-256 `0223fa53bc47c1431f046215b55c54826b5bb525e811a7f05e6601e1fe30e016`.

```python
from dataclasses import dataclass

@dataclass
class ChatbotConf:
    provider: str = ""
    model:str = ""
    temp: float = 0.0
    max_tokens: int = 1000
```

### `src/prompt_optim.py`

- 3,141 bytes; 41 lines; SHA-256 `b9db83769fe6419675157a9266b197de7def07f4b2e5faa70f3b5dc35377955e`.

```python
from dataclasses import dataclass
from .model import ChatbotConf
from langchain.chat_models import init_chat_model
import json

@dataclass
class PromptOptimConf():
    use_hyde: bool = True
    use_multi_query: tuple[bool,int,int] = (False,4,5)
    use_query2doc: bool = True
    use_stepback: bool = True
    use_decompose: int = 5
    use_qexpand: int = 5

def purify(query:str,pconf:PromptOptimConf,cconf:ChatbotConf) -> dict[str,str]:
    ret:dict[str,str|list[str]] = {"prompt":query}
    if pconf.use_hyde:
        ret["hyde"] = llm(f"Do NOT include any greetings or any other things.\nSimply write the answer to the query.\nWrite a short factual para that could answer the query: \"{query}\"",pconf,cconf)
    if pconf.use_multi_query[0]:
        js = json.loads(llm(f"Do NOT include any greetings or any other things.\nSimply write the answer to the query.\n  Return JSON with key \"queries\" containing{pconf.use_multi_query[0]} semantically diverse search queries for the query:\"{query}\".\nTry to preserve original intent",pconf,cconf))
        ret["multi_query"] = [query] +  [str(x) for x in js] if isinstance(js, list) else [str(x) for x in js["queries"]]
    if pconf.use_query2doc:
        ret["query2doc"] = query + "\n\n"+ llm(f"Do NOT include any greetings or any other things.\nSimply write the answer to the query.\n  Generate a short technical passage relevant to this search query:\"{query}\"\n Include useful terminology and explanations",pconf,cconf)
    if pconf.use_stepback:
        ret["step_back"] = llm(f"Do NOT include any greetings or any other things.\nSimply write the answer to the query.\nRewrite this question into one broader\n  conceptual question that would help answer it.\n  Original: \"{query}\".\n    Return only the broader question",pconf,cconf)
    if pconf.use_decompose:
        js = json.loads(llm(f"Do NOT include any greetings or any other things.\nSimply write the answer to the query.\n Break this complex question into independent\nsearchable subquestions.\nReturn JSON with key \"queries\".\nQuestion: \"{query}\"",pconf,cconf))
        ret["decomposed"] = [str(x) for x in js] if isinstance(js, list) else [str(x) for x in js["queries"]]
    if pconf.use_qexpand:
        js = json.loads(llm(f"Do NOT include any greetings or any other things.\nSimply write the answer to the query.\n     Generate 4 related search formulations using\nsynonyms, abbreviations, and domain terminology.\nPreserve the original meaning.\nReturn JSON with key \"queries\".\nQuery: \"{query}\"",pconf,cconf))
        ret["query_expand"] = [str(x) for x in js] if isinstance(js, list) else [str(x) for x in js["queries"]]
    return ret
    
def llm(prompt:str,pconf:PromptOptimConf,cconf:ChatbotConf) -> str:
    if not cconf.provider.strip() or not cconf.model.strip(): raise ValueError("Chatbot provider and model are required")
    provider_options = {"reasoning": False} if cconf.provider == "ollama" else {}
    return init_chat_model(cconf.model,model_provider=cconf.provider,temperature=cconf.temp,timeout=45,max_retries=3,max_tokens=cconf.max_tokens,**provider_options).invoke(prompt).content




```

### `src/rerank.py`

- 1,921 bytes; 54 lines; SHA-256 `5d4ee41ab3a93dea15f2d2515af4c3e8b571549cf20f8a0328936e028addbe50`.

```python
from __future__ import annotations
from functools import lru_cache
from typing import Any, Sequence
from qdrant_client import QdrantClient
from qdrant_client.models import FieldCondition, Filter, MatchAny
from sentence_transformers import CrossEncoder

# Suggested by AI for lazy lightweigth loading of crossencoder and caching
@lru_cache(maxsize=1)
def cross_encoder() -> CrossEncoder:
    return CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")

def expand_children(conn: QdrantClient,nodes: Sequence[Any],collection: str) -> list[Any]:
    ids: set[str] = set()
    for node in nodes:
        payload = node.payload or {}
        children = payload.get("children") or ()
        ids.update(str(child_id) for child_id in children if child_id is not None)
    ret = list(nodes)
    seen = {str(x.id) for x in ret}
    if not ids: return ret

    children, _ = conn.scroll(
        collection_name=collection,
        scroll_filter=Filter(must=[FieldCondition(key="node_id",match=MatchAny(any=sorted(ids)))]),
        limit=len(ids),
        with_payload=True,
        with_vectors=False,
    )

    for c in children:
        id = str(c.id)
        if id not in seen:
            ret.append(c)
            seen.add(id)

    return ret

def rerank(query: str, nodes: Sequence[Any], top_k: int = 10) -> list[Any]:
    if top_k <= 0: raise ValueError("top_k must be positive and non zero")
    if not nodes: return []
    pairs = []
    candidates = []
    for node in nodes:
        payload = node.payload or {}
        text = payload.get("text")
        if not isinstance(text, str) or not text.strip(): continue
        pairs.append((query, text))
        candidates.append(node)
    if not pairs: return []
    reranker = cross_encoder()
    scores = reranker.predict(pairs)
    ranked = sorted(zip(candidates, scores), key=lambda item: float(item[1]), reverse=True)
    return [node for node, _ in ranked[:top_k]]
```

### `src/retrieval.py`

- 4,478 bytes; 96 lines; SHA-256 `a9149ad1969a76993b357111d77e790d1f76e8a492afe9f0534113e0479f3d84`.

```python
from __future__ import annotations
from typing import Any, Iterable, Sequence
from qdrant_client import QdrantClient
from qdrant_client.models import FieldCondition, Filter, MatchValue

def src_label(payload: dict[str, Any]) -> str:
    src = payload.get("source")
    # Check if src in metadata
    if not src:
        metadata = payload.get("metadata") or {}
        src = metadata.get("sources") or "UNKNOWN SOURCE"
    if isinstance(src, (list, tuple)): return ", ".join(str(x) for x in src) or "unknown src"
    return str(src)

def multi_level_retrieve(client: QdrantClient,collection_name: str,query_vector: Sequence[float],levels: Iterable[int],*,identity: str,per_lvl: int = 2,rrf_k: int = 60,colbert_query: Sequence[Sequence[float]] | None = None,colbert_collection: str | None = None,colbert_vector_name: str = "colbert",multimodal_query: Sequence[float] | None = None,multimodal_collection: str | None = None,multimodal_vector_name: str = "multimodal") -> list[Any]:
    identity = identity.strip()
    if not identity: raise ValueError("identity cannot be empty")
    if per_lvl < 1: raise ValueError("per_lvl retrieval count mas to be atleast 1")
    if rrf_k < 0: raise ValueError("rrf_k must be non negative")
    id_map: dict[str, Any] = {}
    rrf: dict[str, float] = {}
    def add_results(points: Iterable[Any]) -> None:
        seen: set[str] = set()
        rank = 0
        for point in points:
            payload = point.payload or {}
            point_id = str(payload.get("node_id") or point.id)
            if point_id in seen: continue
            seen.add(point_id)
            rank += 1
            id_map.setdefault(point_id, point)
            rrf[point_id] = rrf.get(point_id, 0.0) + 1.0 / (rrf_k + rank)
    ordered = sorted(set(levels), reverse=True)
    limit = per_lvl * max(1, len(ordered))
    for level in ordered:
        response = client.query_points(
            collection_name=collection_name,
            query=list(query_vector),
            query_filter=Filter(
                must=[FieldCondition(key="level", match=MatchValue(value=level)),FieldCondition(key="identity", match=MatchValue(value=identity))]
            ),
            limit=per_lvl,
            with_payload=True,
            with_vectors=False,
        )

        add_results(response.points)
    if colbert_query is not None:
        response = client.query_points(
            collection_name=colbert_collection or collection_name,
            query=[list(vector) for vector in colbert_query],
            using=colbert_vector_name,
            query_filter=Filter(
                must=[FieldCondition(key="identity", match=MatchValue(value=identity))]
            ),
            limit=limit,
            with_payload=True,
            with_vectors=False,
        )
        add_results(response.points)

    if multimodal_query is not None:
        response = client.query_points(
            collection_name=multimodal_collection or collection_name,
            query=list(multimodal_query),
            using=multimodal_vector_name,
            query_filter=Filter(
                must=[FieldCondition(key="identity", match=MatchValue(value=identity))]
            ),
            limit=limit,
            with_payload=True,
            with_vectors=False,
        )
        add_results(response.points)

    ranked = sorted(rrf, key=lambda point_id: (-rrf[point_id], point_id))
    ret = []
    for point_id in ranked:
        point = id_map[point_id]
        score = rrf[point_id]
        if hasattr(point, "model_copy"): point = point.model_copy(update={"score": score})
        elif hasattr(point, "copy"): point = point.copy(update={"score": score})
        else: point.score = score
        ret.append(point)
    return ret

def build_answer_prompt(query: str, hits: Sequence[Any]) -> str:
    sections = []
    for index, point in enumerate(hits, start=1):
        payload = point.payload or {}
        src = src_label(payload)
        page = payload.get("page")
        loc = f"{src}, page {page}" if page is not None else str(src)
        sections.append(f"[Result {index}; RAPTOR level {payload.get('level', '?')}; {loc}]\n{payload.get('text', '')}")
    context = "\n\n".join(sections)
    return (f"Answer the question using the retrieved context below. Prefer specific details supported by the context. If the context does not contain the answer, say that clearly. Do not invent facts.\n\nContext:\n{context}\n\nQuestion: {query}\nAnswer:")
```

### `src/test.py`

- 15,398 bytes; 258 lines; SHA-256 `c2bae4c5c8b60bd72f8d27b55e71b30d4a40be2df821b583d59b9f779af0d2ae`.

```python
from __future__ import annotations
import argparse
import hashlib
import json
import math
import re
import statistics
import sys
import time
from pathlib import Path
from typing import Any, Iterable, Mapping, Sequence

def normalise_path(value: Any) -> str:
    return str(value or "").replace("\\", "/").strip().strip("/").casefold()

def path_matches(a: Any, b: Any) -> bool:
    a_s, b_s = normalise_path(a), normalise_path(b)
    return bool(a_s and b_s) and (a_s == b_s or a_s.endswith("/" + b_s))

def extract_payload(hit: Any) -> Mapping[str, Any]:
    if isinstance(hit, Mapping): payload = hit.get("payload") or hit
    else: payload = getattr(hit, "payload", None) or {}
    return payload if isinstance(payload, Mapping) else {}

def _source_values(payload: Mapping[str, Any]) -> list[Any]:
    source = payload.get("source")
    if not source:
        metadata = payload.get("metadata")
        if isinstance(metadata, Mapping): source = metadata.get("sources")
    return list(source) if isinstance(source, (list, tuple)) else [source]

def _gold_labels_for_hit(hit: Any, case: Mapping[str, Any]) -> set[tuple[str, str]]:
    payload = extract_payload(hit)
    ids = {str(value) for value in case.get("relevant_node_ids", [])}
    labels: set[tuple[str, str]] = set()
    node_id = str(payload.get("node_id", ""))
    if node_id in ids: labels.add(("node", node_id))
    actual_sources = _source_values(payload)
    for expected in case.get("relevant_sources", []):
        if any(path_matches(actual, expected) for actual in actual_sources):
            labels.add(("source", normalise_path(expected)))
    return labels

def matches(hit: Any, case: Mapping[str, Any]) -> bool:
    return bool(_gold_labels_for_hit(hit, case))

def matched_cnt(hits: Sequence[Any], case: Mapping[str, Any]) -> int:
    return len(set().union(*(_gold_labels_for_hit(hit, case) for hit in hits))) if hits else 0


def good_cnt(case: Mapping[str, Any]) -> int:
    return len({str(value) for value in case.get("relevant_node_ids", [])}) + len({normalise_path(value) for value in case.get("relevant_sources", []) if normalise_path(value)})


def dcg(x: Iterable[int]) -> float:
    """Compute discount cumulative gain for a ranked relevance of sequence"""
    return sum(val / math.log2(rank + 1) for rank, val in enumerate(x, start=1))


def percentile(values: Sequence[float], percentile: float) -> float | None:
    if not values: return None
    ordered = sorted(values)
    index = max(0, math.ceil(percentile * len(ordered)) - 1)
    return ordered[index]

def score_retrieval_case(case: Mapping[str, Any], hits: Sequence[Any], *, k: int) -> dict[str, Any]:
    """Compute standard ranked retrieval metrics for one query."""
    if k <= 0: raise ValueError("k must be positive")
    ranked = list(hits[:k])
    covered: set[tuple[str, str]] = set()
    relevances = []
    for hit in ranked:
        new_labels = _gold_labels_for_hit(hit, case) - covered
        relevances.append(int(bool(new_labels)))
        covered.update(new_labels)
    gold_count = good_cnt(case)
    first_relevant_rank = next((index for index, relevant in enumerate(relevances, start=1) if relevant), None)
    ideal = [1] * min(gold_count, k)
    dcg_score = dcg(relevances)
    idcg_score = dcg(ideal)
    return {"recall_at_k": matched_cnt(ranked, case) / gold_count if gold_count else None,"precision_at_k": sum(relevances) / k,"reciprocal_rank": 1.0 / first_relevant_rank if first_relevant_rank else 0.0,"ndcg_at_k": dcg_score / idcg_score if idcg_score else None,"hit_rate_at_k": float(any(relevances)),"returned": len(ranked),"gold_count": gold_count}

def _mean(values: Sequence[float | None]) -> float | None:
    included = [value for value in values if value is not None]
    return statistics.fmean(included) if included else None

def overlap(answer: str, context: str) -> float | None:
    """Lexical overlap backup"""
    stop_words = {"about", "after", "again", "against", "also", "and", "are", "because","been", "before", "being", "between", "but", "can", "could", "does","each", "for", "from", "had", "has", "have", "into", "its", "more","most", "not", "our", "out", "over", "same", "some", "such", "than","that", "the", "their", "then", "there", "these", "they", "this", "those","through", "under", "use", "was", "were", "what", "when", "where", "which","who", "will", "with", "would", "your"}
    tokenize = lambda value: {token for token in re.findall(r"[a-z0-9]+", value.casefold()) if len(token) > 2 and token not in stop_words}
    ans_toks = tokenize(answer)
    ctx_toks = tokenize(context)
    if not ans_toks or not ctx_toks: return None
    return len(ans_toks & ctx_toks) / len(ans_toks)

def avg_key_dict(rows: Sequence[Mapping[str, Any]], key: str) -> float | None: return _mean([row.get(key) for row in rows])


def validate_jsonl(row: Any, line: int) -> dict[str, Any]:
    if not isinstance(row, dict): raise ValueError(f"dataset line {line} must be a JSON object")
    if not isinstance(row.get("id"), str) or not row["id"].strip(): raise ValueError(f"dataset line {line}: id must be a non-empty string")
    if not isinstance(row.get("query"), str) or not row["query"].strip(): raise ValueError(f"dataset line {line}: query must be a non-empty string")
    for key in ("relevant_sources", "relevant_node_ids", "answer_contains", "answer_must_not_contain"):
        if key in row and (not isinstance(row[key], list) or any(not isinstance(item, str) or not item for item in row[key])): raise ValueError(f"dataset line {line}: {key} must be a list of non-empty strings")
    if "should_abstain" in row and not isinstance(row["should_abstain"], bool): raise ValueError(f"dataset line {line}: should_abstain must be boolean")
    if not row.get("relevant_sources") and not row.get("relevant_node_ids") and row.get("should_abstain") is not True: raise ValueError(f"dataset line {line}: provide relevant_sources or relevant_node_ids unless should_abstain is true")
    if "reference_answer" in row and (not isinstance(row["reference_answer"], str) or not row["reference_answer"].strip()): raise ValueError(f"dataset line {line}: reference_answer must be a non-empty string")
    if "code_language" in row and (not isinstance(row["code_language"], str) or not row["code_language"].strip()): raise ValueError(f"dataset line {line}: code_language must be a non-empty string")
    if "require_code_block" in row and not isinstance(row["require_code_block"], bool): raise ValueError(f"dataset line {line}: require_code_block must be boolean")
    if "require_citations" in row and not isinstance(row["require_citations"], bool): raise ValueError(f"dataset line {line}: require_citations must be boolean")
    return row

def load_dataset(path: Path) -> list[dict[str, Any]]:
    cases = []
    seen_ids = set()
    with path.open("r", encoding="utf-8") as dataset_file:
        for ln, raw in enumerate(dataset_file, start=1):
            if not raw.strip() or raw.lstrip().startswith("#"): continue
            try:
                case = validate_jsonl(json.loads(raw), ln)
            except json.JSONDecodeError as error: raise ValueError(f"Line {ln}: invalid JSON: {error}")
            if case["id"] in seen_ids: raise ValueError(f"Line {ln}: duplicate id {case['id']!r}")
            seen_ids.add(case["id"])
            cases.append(case)
    if not cases: raise ValueError("eval dataset has no cases")
    return cases

def enforce_identity_scope(hits: Iterable[Any], identity: str) -> list[Any]:
    identity = identity.strip()
    if not identity: raise ValueError("identity cannot be empty")
    scoped = []
    for hit in hits:
        payload = getattr(hit, "payload", None)
        if isinstance(hit, Mapping):payload = hit.get("payload") or hit
        if isinstance(payload, Mapping) and payload.get("identity") == identity: scoped.append(hit)
    return scoped

def run_evals(args: argparse.Namespace) -> dict[str, Any]:
    from .api import QwRTO
    from .model import ChatbotConf
    from .prompt_optim import PromptOptimConf

    cases = load_dataset(Path(args.dataset))
    chatbot_config = None
    if args.chatbot_config:
        cfg = json.loads(Path(args.chatbot_config).read_text(encoding="utf-8"))
        chatbot_config = ChatbotConf(**cfg)
    prompt_config = None
    if args.prompt_optim_config:
        cfg = json.loads(Path(args.prompt_optim_config).read_text(encoding="utf-8"))
        if "use_multi_query" in cfg: cfg["use_multi_query"] = tuple(cfg["use_multi_query"])
        prompt_config = PromptOptimConf(**cfg)
    api = QwRTO(identity=args.identity,collection_name=args.collection,qdrant_host=args.host,qdrant_port=args.port,qdrant_grpc_port=args.grpc_port,prefer_grpc=not args.no_grpc,chatbot_config=chatbot_config,prompt_optim_config=prompt_config)
    rows,latencies,identity_checks = [],[],[]
    abstention_rows = []
    for case in cases:
        started = time.perf_counter()
        res = api.retrieve(case["query"], top_k=args.k, rerank_results=not args.no_rerank)
        latency = (time.perf_counter() - started) * 1000
        latencies.append(latency)
        metric = score_retrieval_case(case, res.hits, k=args.k)
        payloads = [extract_payload(hit) for hit in res.hits]
        idents = all(payload.get("identity") == args.identity for payload in payloads)
        identity_checks.append(idents)
        row = {"id": case["id"],"latency_ms": round(latency, 3),"identity_isolation_pass": idents,**metric}
        if args.include_queries: row["query"] = case["query"]
        if "should_abstain" in case:
            is_empty = not res.hits
            abstention_rows.append((case["should_abstain"], is_empty))
            row["should_abstain"] = case["should_abstain"]
            row["retrieval_empty"] = is_empty
            row["abstention_proxy_pass"] = is_empty == case["should_abstain"]
        if args.evaluate_answers:
            ans = api.answer_result(res)
            expected_terms = case.get("answer_contains", [])
            answer_lower = ans.casefold()
            row["answer_nonempty_pass"] = bool(ans.strip())
            row["empty_context_abstention_pass"] = ("no context found" in answer_lower if not res.hits else None)
            row["answer_expected_terms_pass"] = (all(term.casefold() in answer_lower for term in expected_terms) if expected_terms else None )
            row["answer_context_token_overlap_proxy"] = overlap(ans, res.context)
        rows.append(row)
    summaries: dict[str, Any] = {
    "query_count": len(rows),
    f"recall_at_{args.k}": avg_key_dict(rows, "recall_at_k"),
    f"precision_at_{args.k}": avg_key_dict(rows, "precision_at_k"),
    "mrr": avg_key_dict(rows, "reciprocal_rank"),
    f"ndcg_at_{args.k}": avg_key_dict(rows, "ndcg_at_k"),
    f"hit_rate_at_{args.k}": avg_key_dict(rows, "hit_rate_at_k"),
    "latency_ms": {"mean": round(statistics.fmean(latencies), 3),
    "p50": round(percentile(latencies, 0.50) or 0.0, 3),
    "p95": round(percentile(latencies, 0.95) or 0.0, 3),
    "p99": round(percentile(latencies, 0.99) or 0.0, 3),
    "max": round(max(latencies), 2)},
    "guardrails": {"identity_isolation_pass_rate": _mean([float(value) for value in identity_checks]),
    "identity_leak_count": len(identity_checks) - sum(identity_checks),
    "abstention_proxy_accuracy": _mean([float(expected == observed) for expected, observed in abstention_rows]) if abstention_rows else None},
    "metric_notes": {
        "precision_at_k": "Relevant returned hits divided by k; missing ranks count as non-relevant.",
        "recall_at_k": "Gold source/node-id coverage among the top-k results.",
        "abstention_proxy_accuracy": "Checks empty retrieval against should_abstain; it is not answerability judgment.",
        "answer_context_token_overlap_proxy": "Lexical overlap only; it does not establish factual support or entailment."
        }
    }
    if args.evaluate_answers: summaries["answer_checks"] = {"nonempty_rate": avg_key_dict(rows, "answer_nonempty_pass"),"empty_context_abstention_rate": avg_key_dict(rows, "empty_context_abstention_pass"),"expected_terms_pass_rate": avg_key_dict(rows, "answer_expected_terms_pass"),"mean_context_token_overlap_proxy": avg_key_dict(rows, "answer_context_token_overlap_proxy")}
    dataset_path = Path(args.dataset)
    dataset_hash = hashlib.sha256(dataset_path.read_bytes()).hexdigest()
    report = {
        "configuration": {"identity": args.identity,"collection": args.collection,"k": args.k,"reranking": not args.no_rerank,"answer_evaluation": args.evaluate_answers,"queries_in_report": args.include_queries,"dataset": str(dataset_path),"dataset_sha256": dataset_hash},
        "summary": summaries,
        "queries": rows
    }
    thresholds = {f"recall_at_{args.k}": args.min_recall,"mrr": args.min_mrr,f"ndcg_at_{args.k}": args.min_ndcg}
    failed = [name for name, threshold in thresholds.items() if threshold is not None and (summaries.get(name) is None or summaries[name] < threshold)]
    report["exit_code"] = 1 if failed else 0
    report["failed_thresholds"] = failed
    if summaries["guardrails"]["identity_leak_count"]: report["exit_code"] = 1
    output = Path(args.output)
    output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(summaries, indent=2, ensure_ascii=False))
    print(f"Full report: {output}")
    if failed: print(f"Eval that failed thresh: {', '.join(failed)}")
    return report

def _parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Run a QwRTO retrieval evaluation.")
    parser.add_argument("--dataset", required=True, help="Judged JSONL retrieval benchmark")
    parser.add_argument("--identity", default="eval", help="Identity used to scope retrieval.")
    parser.add_argument("--collection", default="QwRTO_384")
    parser.add_argument("--host", default="localhost")
    parser.add_argument("--port", type=int, default=6333)
    parser.add_argument("--grpc-port", type=int, default=6334)
    parser.add_argument("--no-grpc", action="store_true")
    parser.add_argument("-k", type=int, default=10)
    parser.add_argument("--no-rerank", action="store_true")
    parser.add_argument("--evaluate-answers", action="store_true")
    parser.add_argument("--include-queries", action="store_true", help="Store raw query text in the report.")
    parser.add_argument("--chatbot-config", help="JSON ChatbotConf; required with --evaluate-answers.")
    parser.add_argument("--prompt-optim-config", help="JSON PromptOptimConf.")
    parser.add_argument("--output", default="eval-results.json")
    parser.add_argument("--min-recall", type=float)
    parser.add_argument("--min-mrr", type=float)
    parser.add_argument("--min-ndcg", type=float)
    return parser


def main(argv: Sequence[str] | None = None) -> int:
    args = _parser().parse_args(argv)
    if args.k <= 0: _parser().error("-k must be positive")
    if args.dataset:
        if args.evaluate_answers and not args.chatbot_config: _parser().error("--evaluate-answers requires --chatbot-config")
        try: report = run_evals(args)
        except (OSError, ValueError, json.JSONDecodeError) as error:
            print(f"Evaluation failed: {error}", file=sys.stderr)
            return 2
        print(report)
        return int(report.get("exit_code", 0))

if __name__ == "__main__": raise SystemExit(main())
```
