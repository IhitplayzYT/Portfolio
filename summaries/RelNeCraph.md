# RelNeCraph — Project context archive

> Generated 2026-12-18 from `Projects/RelNeCraph`. Complete included text files are embedded below.

## Project metadata

- Name: `RelNeCraph`
- Greek sin: mu
- Era: II — The Sins of Eternity and Decay
- Sin: Mu
- Subtitle: A Python project for routing queries among MySQL, Neo4j, and ChromaDB with a local Ollama model.
- Description: RelNeCraph brings relational records, graph relationships, and vector similarity search together with a query classifier and local language-model agent. It includes MySQL/SQLAlchemy, Neo4j, and ChromaDB connectors; vector create, search, update, and delete operations; Ollama generate/chat requests; readers for tabular documents and common text formats; optional NLTK preprocessing; and a Pygame force-directed graph demo.
- GitHub repository: https://github.com/IhitplayzYT/RelNeCraph
- Technology stack: Python, Ollama, MySQL, SQLAlchemy, Neo4j, ChromaDB, Pandas, NLTK, Pygame
- Source directory: `Projects/RelNeCraph/`
- Included readable files: 17 (108,726 bytes)
- Excluded paths/assets: 1 (425 bytes)

## Directory and file inventory

```text
RelNeCraph/
  .env.example [excluded; 425 bytes]
  .gitignore
  LICENSE
  Makefile
  pyproject.toml
  README.md
  requirements.txt
  src/
  src/agent.py
  src/connect.py
  src/consts.py
  src/dbs.py
  src/errors.py
  src/file.py
  src/helper.py
  src/imports.py
  src/main.py
  src/stopwords.py
  src/visualizer.py
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 103,952 bytes across files.
- `src/__pycache__/` — pruned directory; 44,644 bytes across files.

## Dependency and build files

- `Makefile`
- `pyproject.toml`
- `requirements.txt`

## README documentation and usage

### `README.md`

# RelNeCraph - Agentic Knowledge Graph Builder

An intelligent knowledge graph builder that uses local LLM (Ollama) to automatically decide query types and manage multi-database operations across Relational (MySQL), Graph (Neo4j), and Vector (ChromaDB) databases.

## Features

- **Agentic Query Classification**: Uses local Ollama LLM to automatically classify queries into REL, GRAPH, or VECTOR types
- **Multi-Database Support**: 
  - Relational Database (MySQL via SQLAlchemy)
  - Graph Database (Neo4j)
  - Vector Database (ChromaDB)
- **File Processing**: Supports multiple file formats (CSV, XLS, XLSX, PDF, TXT, HTML, DOCX, DOC, LOG, SQL)
- **Text Preprocessing**: Stopword removal, stemming, and tokenization options
- **ChromaDB Integration**: Replaced FAISS with ChromaDB for vector operations
- **Local LLM Integration**: Uses Ollama for intelligent query decision-making

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RelNeCraph
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Ensure Ollama is running locally:
```bash
# Install Ollama if not already installed
# Pull a model (e.g., gemma3:4b)
ollama pull gemma3:4b
```

## Configuration

Edit the `.env` file with your database credentials:

```env
# Relational Database (MySQL)
RDB_USER=your_mysql_username
RDB_PASS=your_mysql_password
RDB_HOST=localhost
RDB_PORT=3306

# Graph Database (Neo4j)
GDB_USER=your_neo4j_username
GDB_PASS=your_neo4j_password
GDB_HOST=localhost
GDB_PORT=7687

# Ollama Configuration
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=gemma3:4b
OLLAMA_TIMEOUT=120

# Vector Database
VECTOR_DIMENSION=128
```

## Usage

### Basic Usage

```bash
python3 src/main.py [OPTIONS] [FILES...]
```

### Options

- `-d, --DEBUG`: Enable debug mode
- `-nr=<name>`: Relational database name
- `-ng=<name>`: Graph database name
- `-vdim=<int>`: Vector dimension size (default: 128)
- `-O0 | -O1 | -O2`: Optimization levels (O0=no optimization, O1=basic, O2=aggressive)
- `-r=<string>, --raw=<string>`: Add raw input string
- `-p, --preproc`: Apply stopword removal and stemming
- `-pl, --preproclinewise`: Apply stopword removal and stemming line-wise
- `-l, --linesplit`: Apply line-wise tokenization
- `-h, --help`: Show help message

### File Type Options

- `--csv=<string>`: Add a CSV file
- `--xls=<string>`: Add an XLS file
- `--xlsx=<string>`: Add an XLSX file
- `--pdf=<string>`: Add a PDF file
- `--txt=<string>`: Add a TXT file
- `--html=<string>`: Add an HTML file
- `--doc=<string>`: Add a DOC file
- `--docx=<string>`: Add a DOCX file
- `--log=<string>`: Add a LOG file
- `--sql=<string>`: Add a SQL file (will be executed)
- `--link=<string>`: Add a link to a valid page

### Examples

#### Process a text file with agentic mode:
```bash
python3 src/main.py -O1 document.txt
```

#### Process raw input with preprocessing:
```bash
python3 src/main.py -r="Your text here" -p
```

#### Execute SQL queries:
```bash
python3 src/main.py --sql=queries.sql
```

#### Process multiple files with debug mode:
```bash
python3 src/main.py -d -O2 data.csv document.pdf
```

## Agentic Knowledge Graph Builder

The `AgenticKnowledgeGraph` class in `src/agent.py` provides an intelligent interface for building and querying knowledge graphs:

### Python API Usage

```python
from agent import AgenticKnowledgeGraph

# Initialize the agent
agent = AgenticKnowledgeGraph(
    model="gemma3:4b",
    host="http://localhost:11434",
    rdb="RelNeCraph",
    gdb="RelNeCraph",
    vdim=128
)

# Process natural language queries
response = agent.chat("Find similar documents about machine learning")
print(response)

# Direct vector operations
agent.insert_vectors(
    vectors=[[0.1, 0.2, ...], [0.3, 0.4, ...]],
    ids=[1, 2],
    metadata=[{"topic": "ML"}, {"topic": "AI"}]
)

results = agent.search_vectors(query_vector=[0.1, 0.2, ...], k=5)
```

### Vector Operations

ChromaDB vector operations use the following format:
- **Insert**: `insert|[vectors]|[ids]|[]|0|[metadata]`
- **Search**: `search|[]|[]|[query_vector]|k|[]`
- **Update**: `update|[vectors]|[ids]|[]|0|[metadata]`
- **Delete**: `delete|[]|[ids]|[]|0|[]`

## Architecture

- **src/main.py**: Entry point and command-line interface
- **src/agent.py**: Agentic knowledge graph builder with LLM integration
- **src/dbs.py**: Database operations (Relational, Graph, Vector)
- **src/connect.py**: Ollama LLM connection handler
- **src/file.py**: File processing and parsing
- **src/helper.py**: Command-line argument parsing
- **src/stopwords.py**: Text preprocessing utilities
- **src/consts.py**: Constants and configuration
- **src/errors.py**: Error handling

## Database Requirements

- **MySQL**: For relational data storage
- **Neo4j**: For graph data and relationships
- **ChromaDB**: For vector similarity search (local, no setup required)

## Supported File Formats

- `.csv` - CSV files
- `.xls`, `.xlsx` - Excel files
- `.pdf` - PDF documents
- `.txt` - Plain text files
- `.html` - HTML files
- `.doc`, `.docx` - Word documents
- `.log` - Log files
- `.sql` - SQL queries (executed directly)
- HTTP/HTTPS links (web content extraction)

## License

See LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env.example` — sensitive configuration; 425 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/agent.py`
- 9: `class AgenticKnowledgeGraph:`
- 10: `def __init__(`
- 25: `def init_databases(self):`
- 30: `def decide_query_type(self, user_query: str) -> str:`
- 55: `def generate_vector_query(`
- 84: `def execute_query(self, query: str, query_type: Optional[str] = None) -> str:`
- 99: `def insert_vectors(`
- 109: `def search_vectors(`
- 118: `def update_vectors(`
- 128: `def delete_vectors(self, ids: List[int]) -> str:`
- 133: `def process_natural_language(self, user_input: str) -> str:`
- 185: `def chat(self, user_message: str) -> str:`

### `src/connect.py`
- 5: `class ModelSocket:`
- 6: `def __init__(`
- 16: `def generate(`
- 44: `def stream(self, prompt: str):`
- 69: `def chat(`

### `src/dbs.py`
- 18: `class SQL_VAR(Enum):`
- 25: `def classify_sql(query:str) -> SQL_VAR:`
- 36: `def Init_DB(rdb,dim):`
- 49: `def Init_Rel_DB(u,p,h,po,db):`
- 55: `def Init_Vec_DB(dim):`
- 64: `def Init_Graph_DB(u,p,h,po):`
- 71: `def exec_rquery(query:str) -> Optional[str]:`
- 92: `def exec_gquery(query: str):`
- 109: `def exec_vquery(op,vectors_s,ids_s,query_vec_s,k,meta):`
- 162: `def exec_vquery(query:str):`
- 224: `def eval_shortform(expr):`
- 233: `def safe_eval(expr):`
- 245: `def get_vec_param(query: str) -> []:`
- 259: `def Exec_Queries(clargs:helper.CLARGS,queries: [str]) -> [[int,str]]:`
- 279: `def execute_query(query:str,type_query:SQL_VAR) -> str:`
- 310: `class QueryMode(Enum):`
- 317: `def std_query(mode: QueryMode,*,term: str,top_n: int = 20,embedding: list[float] | None = None,k_vec: int = 5,) -> str:`

### `src/errors.py`
- 4: `class ERRNO(Enum):`
- 16: `class RelNeException(Exception):`
- 17: `def __init__(self,message: Optional[str],errorcode: ERRNO):`

### `src/file.py`
- 13: `class FMT(Enum):`
- 27: `def read_specfile(path: str,fmt: FMT) -> tuple[str | None, None | Exception]:`
- 118: `def read_file(path: str) -> tuple[str | None, None | Exception, FMT]:`

### `src/helper.py`
- 9: `class CLARGS:`
- 10: `def __init__(self):`
- 21: `def Parse(self):`
- 85: `def show(self):`
- 88: `def help():`

### `src/stopwords.py`
- 13: `def init_nltk():`
- 19: `def preproc_tok_lines(doc:str) -> str:`
- 22: `def tok_lines(doc:str) -> str:`
- 27: `def preproc(doc: str) -> str:`

### `src/visualizer.py`
- 9: `class NodeType(Enum):`
- 17: `class Node:`
- 32: `class Edge:`
- 40: `class ForceDirectedGraph:`
- 41: `def __init__(`
- 76: `def add_node(`
- 100: `def add_edge(`
- 110: `def calculate_forces(self):`
- 181: `def update_positions(self):`
- 198: `def step(self):`
- 203: `class GraphVisualizer:`
- 204: `def __init__(`
- 224: `def handle_events(self):`
- 264: `def find_node_at(self, x: float, y: float) -> Optional[str]:`
- 272: `def draw_edge(self, edge: Edge):`
- 297: `def draw_node(self, node: Node):`
- 325: `def draw_ui(self):`
- 349: `def render(self):`
- 365: `def run(self, fps: int = 60):`
- 374: `def run_interactive(self, fps: int = 60, auto_layout_steps: int = 100):`
- 383: `def create_sample_graph() -> ForceDirectedGraph:`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 5 bytes; 1 lines; SHA-256 `69aa73cf5bc3377a7d97f2e8d2bb773195815efe225af7f1be6f5b9306bbe14f`.

```text
.env
```

### `LICENSE`

- 35,106 bytes; 674 lines; SHA-256 `611a34025a554fe70acf9eb520c4de7e8e214ae7265958b60d0e59a7055f4a75`.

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

RelNeCraph: A python based visual info net for modelling complex high dimensional data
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

    RelNeCraph Copyright (C) 2026 Ihit R Acharya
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

- 178 bytes; 15 lines; SHA-256 `b43c658569806d716ff58df8c9c2d29c2e615723542a8df9074b961da8ad6e31`.

```text
files := errors.py file.py helper.py imports.py main.py 
PWD := {{$PWD}}


all: files
	python3 $@

clean:
	rm -rf build/*

run: 
	python3 $@


.PHONY: all clean install uninstall
```

### `pyproject.toml`

- 91 bytes; 6 lines; SHA-256 `da5f41e121068b2a9dbe308348623351ceb89e0e0e89f181e157069624a08225`.

```toml
[package]
name = "RelNeCraph"
version = "0.1.0"
edition = "2026"
license = "GPL-3.0-only"

```

### `README.md`

- 5,395 bytes; 202 lines; SHA-256 `7510ad5e3ca3c316ea43623001f35cb59cfc31e8073991eb1c2316daf2c1fb24`.

````md
# RelNeCraph - Agentic Knowledge Graph Builder

An intelligent knowledge graph builder that uses local LLM (Ollama) to automatically decide query types and manage multi-database operations across Relational (MySQL), Graph (Neo4j), and Vector (ChromaDB) databases.

## Features

- **Agentic Query Classification**: Uses local Ollama LLM to automatically classify queries into REL, GRAPH, or VECTOR types
- **Multi-Database Support**: 
  - Relational Database (MySQL via SQLAlchemy)
  - Graph Database (Neo4j)
  - Vector Database (ChromaDB)
- **File Processing**: Supports multiple file formats (CSV, XLS, XLSX, PDF, TXT, HTML, DOCX, DOC, LOG, SQL)
- **Text Preprocessing**: Stopword removal, stemming, and tokenization options
- **ChromaDB Integration**: Replaced FAISS with ChromaDB for vector operations
- **Local LLM Integration**: Uses Ollama for intelligent query decision-making

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RelNeCraph
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Ensure Ollama is running locally:
```bash
# Install Ollama if not already installed
# Pull a model (e.g., gemma3:4b)
ollama pull gemma3:4b
```

## Configuration

Edit the `.env` file with your database credentials:

```env
# Relational Database (MySQL)
RDB_USER=your_mysql_username
RDB_PASS=your_mysql_password
RDB_HOST=localhost
RDB_PORT=3306

# Graph Database (Neo4j)
GDB_USER=your_neo4j_username
GDB_PASS=your_neo4j_password
GDB_HOST=localhost
GDB_PORT=7687

# Ollama Configuration
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=gemma3:4b
OLLAMA_TIMEOUT=120

# Vector Database
VECTOR_DIMENSION=128
```

## Usage

### Basic Usage

```bash
python3 src/main.py [OPTIONS] [FILES...]
```

### Options

- `-d, --DEBUG`: Enable debug mode
- `-nr=<name>`: Relational database name
- `-ng=<name>`: Graph database name
- `-vdim=<int>`: Vector dimension size (default: 128)
- `-O0 | -O1 | -O2`: Optimization levels (O0=no optimization, O1=basic, O2=aggressive)
- `-r=<string>, --raw=<string>`: Add raw input string
- `-p, --preproc`: Apply stopword removal and stemming
- `-pl, --preproclinewise`: Apply stopword removal and stemming line-wise
- `-l, --linesplit`: Apply line-wise tokenization
- `-h, --help`: Show help message

### File Type Options

- `--csv=<string>`: Add a CSV file
- `--xls=<string>`: Add an XLS file
- `--xlsx=<string>`: Add an XLSX file
- `--pdf=<string>`: Add a PDF file
- `--txt=<string>`: Add a TXT file
- `--html=<string>`: Add an HTML file
- `--doc=<string>`: Add a DOC file
- `--docx=<string>`: Add a DOCX file
- `--log=<string>`: Add a LOG file
- `--sql=<string>`: Add a SQL file (will be executed)
- `--link=<string>`: Add a link to a valid page

### Examples

#### Process a text file with agentic mode:
```bash
python3 src/main.py -O1 document.txt
```

#### Process raw input with preprocessing:
```bash
python3 src/main.py -r="Your text here" -p
```

#### Execute SQL queries:
```bash
python3 src/main.py --sql=queries.sql
```

#### Process multiple files with debug mode:
```bash
python3 src/main.py -d -O2 data.csv document.pdf
```

## Agentic Knowledge Graph Builder

The `AgenticKnowledgeGraph` class in `src/agent.py` provides an intelligent interface for building and querying knowledge graphs:

### Python API Usage

```python
from agent import AgenticKnowledgeGraph

# Initialize the agent
agent = AgenticKnowledgeGraph(
    model="gemma3:4b",
    host="http://localhost:11434",
    rdb="RelNeCraph",
    gdb="RelNeCraph",
    vdim=128
)

# Process natural language queries
response = agent.chat("Find similar documents about machine learning")
print(response)

# Direct vector operations
agent.insert_vectors(
    vectors=[[0.1, 0.2, ...], [0.3, 0.4, ...]],
    ids=[1, 2],
    metadata=[{"topic": "ML"}, {"topic": "AI"}]
)

results = agent.search_vectors(query_vector=[0.1, 0.2, ...], k=5)
```

### Vector Operations

ChromaDB vector operations use the following format:
- **Insert**: `insert|[vectors]|[ids]|[]|0|[metadata]`
- **Search**: `search|[]|[]|[query_vector]|k|[]`
- **Update**: `update|[vectors]|[ids]|[]|0|[metadata]`
- **Delete**: `delete|[]|[ids]|[]|0|[]`

## Architecture

- **src/main.py**: Entry point and command-line interface
- **src/agent.py**: Agentic knowledge graph builder with LLM integration
- **src/dbs.py**: Database operations (Relational, Graph, Vector)
- **src/connect.py**: Ollama LLM connection handler
- **src/file.py**: File processing and parsing
- **src/helper.py**: Command-line argument parsing
- **src/stopwords.py**: Text preprocessing utilities
- **src/consts.py**: Constants and configuration
- **src/errors.py**: Error handling

## Database Requirements

- **MySQL**: For relational data storage
- **Neo4j**: For graph data and relationships
- **ChromaDB**: For vector similarity search (local, no setup required)

## Supported File Formats

- `.csv` - CSV files
- `.xls`, `.xlsx` - Excel files
- `.pdf` - PDF documents
- `.txt` - Plain text files
- `.html` - HTML files
- `.doc`, `.docx` - Word documents
- `.log` - Log files
- `.sql` - SQL queries (executed directly)
- HTTP/HTTPS links (web content extraction)

## License

See LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
````

### `requirements.txt`

- 122 bytes; 13 lines; SHA-256 `f81ea831590377788f053fef4d9efc080211461a86b2cd08ac3e875417b23aab`.

```text
sqlalchemy
pymysql
neo4j
chromadb
requests
python-dotenv
pandas
pdfplumber
beautifulsoup4
python-docx
nltk
pygame
networkx
```

### `src/agent.py`

- 6,857 bytes; 186 lines; SHA-256 `bb2bfd4a25f17b4b5fa803e2f008c25c7d72fe6289e55a073560d9e0d425ef22`.

```python
from typing import Optional, List, Dict, Any
import json
from connect import ModelSocket
from consts import DEFAULT_MODEL, DEFAULT_ENDPOINT, DEFAULT_TIMEOUT
import dbs
import errors


class AgenticKnowledgeGraph:
    def __init__(
        self,
        model: str = DEFAULT_MODEL,
        host: str = DEFAULT_ENDPOINT,
        timeout: float = DEFAULT_TIMEOUT,
        rdb: str = "RelNeCraph",
        gdb: str = "RelNeCraph",
        vdim: int = 128
    ):
        self.model = ModelSocket(model=model, host=host, timeout=timeout)
        self.rdb = rdb
        self.gdb = gdb
        self.vdim = vdim
        self._initialized = False

    def init_databases(self):
        if not self._initialized:
            dbs.Init_DB(self.rdb, self.vdim)
            self._initialized = True

    def decide_query_type(self, user_query: str) -> str:
        system_prompt = """You are a query classifier for a multi-database system. 
Classify the user's query into one of these types:
- REL: For relational database queries (SQL SELECT, INSERT, UPDATE, DELETE)
- GRAPH: For graph database queries (Neo4j Cypher with MATCH, CREATE, etc.)
- VEC: For vector similarity search queries

Respond with only the type name (REL, GRAPH, or VEC)."""

        try:
            response = self.model.chat(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_query}
                ],
                temperature=0.3
            )
            response = response.strip().upper()
            if response in ["REL", "GRAPH", "VEC"]:
                return response
            return "REL"  # default fallback
        except Exception as e:
            print(f"Error classifying query: {e}")
            return "REL"  # default fallback

    def generate_vector_query(
        self,
        operation: str,
        vectors: Optional[List[List[float]]] = None,
        ids: Optional[List[int]] = None,
        query_vector: Optional[List[float]] = None,
        k: int = 5,
        metadata: Optional[List[Dict[str, Any]]] = None
    ) -> str:
        op = operation.lower()
        if op == "search":
            if query_vector is None:
                raise ValueError("Query vector required for search operation")
            return f"search|[]|[]|{query_vector}|{k}|[]"
        elif op == "insert":
            if vectors is None or ids is None:
                raise ValueError("Vectors and IDs required for insert operation")
            return f"insert|{vectors}|{ids}|[]|0|{metadata if metadata else []}"
        elif op == "delete":
            if ids is None:
                raise ValueError("IDs required for delete operation")
            return f"delete|[]|{ids}|[]|0|[]"
        elif op == "update":
            if vectors is None or ids is None:
                raise ValueError("Vectors and IDs required for update operation")
            return f"update|{vectors}|{ids}|[]|0|{metadata if metadata else []}"
        else:
            raise ValueError(f"Unknown operation: {operation}")

    def execute_query(self, query: str, query_type: Optional[str] = None) -> str:
        self.init_databases()
        
        if query_type is None:
            query_type = self.decide_query_type(query)

        if query_type == "REL":
            return dbs.execute_query(query, dbs.SQL_VAR.REL)
        elif query_type == "GRAPH":
            return dbs.execute_query(query, dbs.SQL_VAR.GRAPH)
        elif query_type == "VEC":
            return dbs.execute_query(query, dbs.SQL_VAR.VEC)
        else:
            return "Err: Unknown query type"

    def insert_vectors(
        self,
        vectors: List[List[float]],
        ids: List[int],
        metadata: Optional[List[Dict[str, Any]]] = None
    ) -> str:
        self.init_databases()
        query = self.generate_vector_query("insert", vectors=vectors, ids=ids, metadata=metadata)
        return self.execute_query(query, "VEC")

    def search_vectors(
        self,
        query_vector: List[float],
        k: int = 5
    ) -> str:
        self.init_databases()
        query = self.generate_vector_query("search", query_vector=query_vector, k=k)
        return self.execute_query(query, "VEC")

    def update_vectors(
        self,
        vectors: List[List[float]],
        ids: List[int],
        metadata: Optional[List[Dict[str, Any]]] = None
    ) -> str:
        self.init_databases()
        query = self.generate_vector_query("update", vectors=vectors, ids=ids, metadata=metadata)
        return self.execute_query(query, "VEC")

    def delete_vectors(self, ids: List[int]) -> str:
        self.init_databases()
        query = self.generate_vector_query("delete", ids=ids)
        return self.execute_query(query, "VEC")

    def process_natural_language(self, user_input: str) -> str:
        system_prompt = """You are a knowledgegraph builder assistant. 
Analyze the user's input and determine:
1. What type of operation they want to perform (search, insert, update, delete, or general query)
2. What database type to use (REL, GRAPH, or VEC)
3. Generate the appropriate query

For vector operations, you'll need to format the query as:
- search|[]|[]|[query_vector]|k|[]
- insert|[vectors]|[ids]|[]|0|[metadata]
- update|[vectors]|[ids]|[]|0|[metadata]
- delete|[]|[ids]|[]|0|[]

Respond with a JSON object containing:
{
    "operation": "search|insert|update|delete|query",
    "query_type": "REL|GRAPH|VEC",
    "query": "the actual query string",
    "explanation": "brief explanation of what you're doing"
}

If you need vectors or embeddings that aren't provided, ask for them in the explanation."""

        try:
            response = self.model.chat(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_input}
                ],
                temperature=0.5
            )
            
            # Try to parse JSON response
            try:
                result = json.loads(response)
                if isinstance(result, dict) and "query" in result:
                    query_type = result.get("query_type", "REL")
                    query = result["query"]
                    explanation = result.get("explanation", "")
                    
                    if explanation:
                        print(f"Agent: {explanation}")
                    
                    return self.execute_query(query, query_type)
            except json.JSONDecodeError:
                # If not JSON, treat as direct query
                return self.execute_query(response)
            
            return response
        except Exception as e:
            return f"Err: {str(e)}"

    def chat(self, user_message: str) -> str:
        return self.process_natural_language(user_message)
```

### `src/connect.py`

- 2,264 bytes; 90 lines; SHA-256 `abcd20302457b5223267ade2704df4f9d85cb1aae3cb95068aa371a6a222235a`.

```python
from typing import Optional
import requests
from consts import DEFAULT_ENDPOINT,DEFAULT_MODEL,DEFAULT_TIMEOUT

class ModelSocket:
    def __init__(
        self,
        model: str = DEFAULT_MODEL,
        host: str = DEFAULT_ENDPOINT,
        timeout: float = DEFAULT_TIMEOUT,
    ) -> None:
        self.model = model
        self.host = host.rstrip("/")
        self.timeout = timeout

    def generate(
        self,
        prompt: str,
        system: Optional[str] = None,
        temperature: float = 0.7,
        stream: bool = False,
    ) -> str:
        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": stream,
            "options": {
                "temperature": temperature,
            },
        }

        if system is not None:
            payload["system"] = system

        response = requests.post(
            f"{self.host}/api/generate",
            json=payload,
            timeout=self.timeout,
        )
        response.raise_for_status()
        data = response.json()
        return data["response"]

    def stream(self, prompt: str):
        response = requests.post(
            f"{self.host}/api/generate",
            json={
                "model": self.model,
                "prompt": prompt,
                "stream": True,
            },
            stream=True,
        )

        response.raise_for_status()

        for line in response.iter_lines():
            if not line:
                continue

            chunk = json.loads(line)

            yield chunk["response"]

            if chunk.get("done", False):
                break

# Manual index into ["content"] returned value for getting response text
    def chat(
        self,
        messages: list[dict],
        temperature: float = 0.7,
    ) -> str:
        payload = {
            "model": self.model,
            "messages": messages,
            "stream": False,
            "options": {
                "temperature": temperature,
            },
        }

        response = requests.post(
            f"{self.host}/api/chat",
            json=payload,
            timeout=self.timeout,
        )
        response.raise_for_status()
        data = response.json()
        return data["message"] 
```

### `src/consts.py`

- 16,860 bytes; 200 lines; SHA-256 `7a1bc4c795780b86faa1994f265cfdb4055c700a1d62e144a4a08b67c410f4b5`.

```python
# Used for classifying which type of SQL
GRAPH_PATTERNS = [
    r"\bMATCH\s*\(",          # graph match clause
    r"\bcypher\s*\(",         # Apache AGE
    r"\bCREATE\s+GRAPH\b",
    r"\bEDGE\b|\bVERTEX\b",
]


VECTOR_PATTERNS = [
    r"<->|<#>|<=>",           # distance operators
    r"\bcosine_distance\b",
    r"\bl2_distance\b",
    r"\bembedding\b",
    r"\bvector\b",
]

supported_fmts = [".csv",".xls",".xlsx",".pdf",".txt",".html",".docx",".doc",".log",".sql",".com"]
seperator = "<| . |>"

ERR_STR = ["Show Help","Error occured in OS","IO error occured","File Operation Error Occured","Library Not Found",
           "Config file not Found","Format is Unsuppported","Login Failed","Query Failed"]

DBG_STR = """Usage: python3 RelNeCraph [OPTIONS] [FILES...]\n
Options:\n-d, --DEBUG\nEnable debug mode\n
-nr=<name>\nRelational database name / identifier\n
-ng=<name>\nGraph database name / identifier\n
-vdim=<int>\nVector dimension size (integer)\n
-O0 | -O1 | -O2\nOptimization levels:\nO0 → no optimization\nO1 → basic optimization\nO2 → aggressive optimization\n
-r=<string>, --raw=<string>\nAdd raw input string \n
--csv=<string>\nAdd a csv file\n
--xls=<string>\nAdd a xls file\n
--xlsx=<string>\nAdd a xlsx file\n
--pdf=<string>\nAdd a pdf file\n
--txt=<string>\nAdd a txt file\n
--html=<string>\nAdd a html file\n
--doc=<string>\nAdd a doc file\n
--docx=<string>\nAdd a docx file\n
--log=<string>\nAdd a log file\n
--sql=<string>\nAdd a sql file\n
--link=<string>\nAdd a link to a valid page\n
-h, --help\nShow help message and exit\n
-p,--preproc\nApplies stopword removal and stemming
-pl,--prepoclinewise\nApplies stopword removal and stemming line wise retaining sentenc context
-l,--linesplit\nApplies line wise tokenisation
Arguments:\nFILES...\nInput files (must match supported formats)\n
Notes:
* Unknown flags or unsupported file formats will trigger this help.
* Multiple -r/--raw entries are appended in order.
* Supported File Formats: .csv, .xls, .xlsx, .pdf, .txt, .html, .docx, .doc, .log, .sql(Will be executed), LINKS.
* Using --fmt type of options assumes that you are responsible for providing the correct type of file, failure might lead to tokens wastage or malicious queries.\n"""

headers = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br",
    "Cache-Control": "no-cache",
    "Pragma": "no-cache",
    "Connection": "keep-alive",
    "Upgrade-Insecure-Requests": "1",
    # Fetch metadata (many CDNs/WAFs look at these)
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    # Client hints (optional; some sites check)
    "sec-ch-ua": '"Chromium";v="122", "Not(A:Brand";v="99"',
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": '"Linux"',
    # Contextual
    "Referer": "https://www.google.com/",
    "DNT": "1",
}

DEFAULT_VDIM = 128
STD_DB = "RelNeCraph"

STOPWORDS = set({
    "a","an","the",
    "me","my","we","your"
    "it","them","their",
    "be","been","being",
    "do","does",
    "of","to","in","for","with","on","from",
    "and","or","but","if","as",
    "such","own","so","than","too",
    "a", "an", "the",
    # Pronouns
    "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your",
    "yours", "yourself", "yourselves", "he", "him", "his", "himself", "she",
    "her", "hers", "herself", "it", "its", "itself", "they", "them", "their",
    "theirs", "themselves", "what", "which", "who", "whom", "this", "that",
    "these", "those",
    # Auxiliary verbs
    "am", "is", "are", "was", "were", "be", "been", "being", "have", "has",
    "had", "having", "do", "does", "did", "doing", "would", "should", "could",
    "ought", "can", "may", "might", "must", "shall", "will",
    # Prepositions
    "of", "at", "by", "for", "with", "about", "against", "between", "into",
    "through", "during", "before", "after", "above", "below", "to", "from",
    "up", "down", "in", "out", "on", "off", "over", "under", "again", "further",
    "then", "once", "here", "there", "when", "where", "why", "how", "all",
    "both", "each", "few", "more", "most", "other", "some", "such", "than",
    "too", "very",
    # Conjunctions
    "and", "but", "if", "or", "because", "as", "until", "while", "nor", "so",
    "yet", "though", "although", "since", "unless", "whereas", "whether",
    # Negations
    "no", "not", "nor", "none", "never", "neither", "nobody", "nothing",
    "nowhere", "hardly", "scarcely",
    # Common verbs
    "get", "got", "gets", "getting", "give", "gave", "given", "giving", "go",
    "goes", "going", "gone", "went", "make", "makes", "made", "making", "put",
    "puts", "putting", "take", "takes", "took", "taken", "taking", "come",
    "comes", "came", "coming", "see", "sees", "saw", "seen", "seeing", "know",
    "knows", "knew", "known", "knowing", "think", "thinks", "thought",
    "thinking", "say", "says", "said", "saying", "tell", "tells", "told",
    "telling", "become", "becomes", "became", "becoming", "leave", "leaves",
    "left", "leaving", "find", "finds", "found", "finding", "seem", "seems",
    "seemed", "seeming", "ask", "asks", "asked", "asking", "work", "works",
    "worked", "working", "feel", "feels", "felt", "feeling", "try", "tries",
    "tried", "trying", "use", "uses", "used", "using", "keep", "keeps", "kept",
    "keeping", "let", "lets", "letting", "begin", "begins", "began", "begun",
    "beginning", "show", "shows", "showed", "shown", "showing", "hear", "hears",
    "heard", "hearing", "play", "plays", "played", "playing", "run", "runs",
    "ran", "running", "move", "moves", "moved", "moving", "like", "likes",
    "liked", "liking", "live", "lives", "lived", "living", "believe",
    "believes", "believed", "believing", "hold", "holds", "held", "holding",
    "bring", "brings", "brought", "bringing", "happen", "happens", "happened",
    "happening", "write", "writes", "wrote", "written", "writing", "sit",
    "sits", "sat", "sitting", "stand", "stands", "stood", "standing", "lose",
    "loses", "lost", "losing", "pay", "pays", "paid", "paying", "meet", "meets",
    "met", "meeting", "include", "includes", "included", "including",
    "continue", "continues", "continued", "continuing", "set", "sets",
    "setting", "learn", "learns", "learned", "learning", "change", "changes",
    "changed", "changing", "lead", "leads", "led", "leading", "understand",
    "understands", "understood", "understanding", "watch", "watches", "watched",
    "watching", "follow", "follows", "followed", "following", "stop", "stops",
    "stopped", "stopping", "create", "creates", "created", "creating", "speak",
    "speaks", "spoke", "spoken", "speaking", "read", "reads", "reading",
    "allow", "allows", "allowed", "allowing", "add", "adds", "added", "adding",
    "spend", "spends", "spent", "spending", "grow", "grows", "grew", "grown",
    "growing", "open", "opens", "opened", "opening", "walk", "walks", "walked",
    "walking", "win", "wins", "won", "winning", "offer", "offers", "offered",
    "offering", "remember", "remembers", "remembered", "remembering", "love",
    "loves", "loved", "loving", "consider", "considers", "considered",
    "considering", "appear", "appears", "appeared", "appearing", "buy", "buys",
    "bought", "buying", "wait", "waits", "waited", "waiting", "serve", "serves",
    "served", "serving", "die", "dies", "died", "dying", "send", "sends",
    "sent", "sending", "expect", "expects", "expected", "expecting", "build",
    "builds", "built", "building", "stay", "stays", "stayed", "staying", "fall",
    "falls", "fell", "fallen", "falling", "cut", "cuts", "cutting", "reach",
    "reaches", "reached", "reaching", "kill", "kills", "killed", "killing",
    "remain", "remains", "remained", "remaining", "suggest", "suggests",
    "suggested", "suggesting", "raise", "raises", "raised", "raising", "pass",
    "passes", "passed", "passing", "sell", "sells", "sold", "selling",
    "require", "requires", "required", "requiring", "report", "reports",
    "reported", "reporting", "decide", "decides", "decided", "deciding", "pull",
    "pulls", "pulled", "pulling",
    # Quantifiers and determiners
    "any", "many", "much", "several", "enough", "little", "less", "least",
    "own", "same", "only", "just", "even", "ever", "also", "either", "neither",
    # Time-related
    "now", "today", "yesterday", "tomorrow", "tonight", "always", "often",
    "sometimes", "usually", "seldom", "rarely", "ever", "never", "already",
    "still", "yet",
    # Contractions (expanded)
    "ain", "aren", "couldn", "didn", "doesn", "hadn", "hasn", "haven", "isn",
    "mightn", "mustn", "needn", "shan", "shouldn", "wasn", "weren", "won",
    "wouldn", "don", "won't", "can't", "couldn't", "didn't", "doesn't",
    "hadn't", "hasn't", "haven't", "isn't", "mightn't", "mustn't", "needn't",
    "shan't", "shouldn't", "wasn't", "weren't", "wouldn't", "don't", "aren't",
    "i'm", "i've", "i'll", "i'd", "you're", "you've", "you'll", "you'd", "he's",
    "he'll", "he'd", "she's", "she'll", "she'd", "it's", "it'll", "we're",
    "we've", "we'll", "we'd", "they're", "they've", "they'll", "they'd",
    "that's", "that'll", "who's", "who'll", "what's", "what'll", "where's",
    "where'll", "when's", "when'll", "why's", "why'll", "how's", "how'll",
    # Miscellaneous common words
    "yes", "okay", "ok", "um", "hmm", "ah", "oh", "well", "please", "thanks",
    "thank", "hello", "hi", "hey", "bye", "goodbye", "sorry",
    # Additional common words
    "became", "become", "becomes", "becoming", "via", "re", "per", "onto",
    "towards", "upon", "within", "without", "throughout", "hereby", "therein",
    "thereof", "thereon", "thereto", "therefore", "thus", "hence", "however",
    "moreover", "furthermore", "nevertheless", "nonetheless", "meanwhile",
    "otherwise", "instead", "besides", "aside", "apart", "across", "along",
    "among", "amongst", "around", "beyond", "behind", "beside", "besides",
    "concerning", "considering", "despite", "except", "following", "inside",
    "near", "outside", "regarding", "toward", "underneath", "unlike", "onto",
    "about","above","after","again","against","all","am","an","and","any","are","aren't","as","at","be","because","been","before","being","below","between","both","but","by","can","cannot","could","couldn't","did","didn't","do","does","doesn't","doing","don't","down","during","each","few","for","from","further","had","hadn't","has","hasn't","have","haven't","having","he","he'd","he'll","he's","her","here","here's","hers","herself","him","himself","his","how","how's","i","i'd","i'll","i'm","i've","if","in","into","is","isn't","it","it's","its","itself","let's","me","more","most","mustn't","my","myself","no","nor","not","of","off","on","once","only","or","other","ought","our","ours","ourselves","out","over","own","same","shan't","she","she'd","she'll","she's","should","shouldn't","so","some","such","than","that","that's","the","their","theirs","them","themselves","then","there","there's","these","they","they'd","they'll","they're","they've","this","those","through","to","too","under","until","up","very","was","wasn't","we","we'd","we'll","we're","we've","were","weren't","what","what's","when","when's","where","where's","which","while","who","who's","whom","why","why's","with","won't","would","wouldn't","you","you'd","you'll","you're","you've","your","yours","yourself","yourselves"
    ,"able","about","above","according","accordingly","across","actually","afterwards","again","against","ain't","all","allow","allows","almost","alone","along","already","also","although","always","among","amongst","an","and","another","any","anybody","anyhow","anyone","anything","anyway","anyways","anywhere","apart","appear","appreciate","appropriate","are","around","aside","ask","asking","associated","available","away","awfully","back","be","became","because","become","becomes","becoming","been","before","beforehand","behind","being","believe","below","beside","besides","best","better","between","beyond","both","brief","but","by","came","can","cannot","cant","cause","causes","certain","certainly","changes","clearly","co","com","come","comes","concerning","consequently","consider","considering","contain","containing","contains","corresponding","could","couldnt","course","currently","definitely","described","despite","did","didnt","different","do","does","doesnt","doing","done","down","downwards","during","each","edu","eg","eight","either","else","elsewhere","enough","entirely","especially","et","etc","even","ever","every","everybody","everyone","everything","everywhere","ex","example","except","far","few","fifth","first","five","followed","following","follows","former","formerly","forth","four","from","further","furthermore","get","gets","getting","given","gives","go","goes","going","gone","got","gotten","greetings","had","happens","hardly","has","hasnt","have","havent","having","he","hello","help","hence","her","here","hereafter","hereby","herein","hereupon","hers","herself","hi","him","himself","his","hither","hopefully","how","howbeit","however","ie","if","ignored","immediate","in","inasmuch","inc","indeed","indicate","indicated","indicates","inner","insofar","instead","into","inward","is","isnt","it","its","itself","just","keep","keeps","kept","know","knows","known","last","lately","later","latter","latterly","least","less","lest","let","like","liked","likely","little","look","looking","looks","ltd","mainly","many","may","maybe","me","mean","meanwhile","merely","might","more","moreover","most","mostly","much","must","my","myself","name","namely","nd","near","nearly","necessary","need","needs","neither","never","nevertheless","new","next","nine","no","nobody","non","none","noone","nor","normally","not","nothing","novel","now","nowhere","obviously","of","off","often","oh","ok","okay","old","on","once","one","ones","only","onto","or","other","others","otherwise","ought","our","ours","ourselves","out","outside","over","overall","own","particular","particularly","per","perhaps","placed","please","plus","possible","presumably","probably","provides","que","quite","qv","rather","rd","re","really","reasonably","regarding","regardless","regards","relatively","respectively","right","said","same","saw","say","saying","says","second","secondly","see","seeing","seem","seemed","seeming","seems","seen","self","selves","sensible","sent","serious","seriously","seven","several","shall","she","should","since","six","so","some","somebody","somehow","someone","something","sometime","sometimes","somewhat","somewhere","soon","sorry","specified","specify","specifying","still","sub","such","sup","sure","take","taken","tell","tends","th","than","thank","thanks","thanx","that","thats","the","their","theirs","them","themselves","then","thence","there","thereafter","thereby","therefore","therein","theres","thereupon","these","they","think","third","this","thorough","thoroughly","those","though","three","through","throughout","thru","thus","to","together","too","took","toward","towards","tried","tries","truly","try","trying","twice","two","un","under","unfortunately","unless","unlikely","until","unto","up","upon","us","use","used","useful","uses","using","usually","value","various","very","via","viz","vs","want","wants","was","way","we","welcome","well","went","were","what","whatever","when","whence","whenever","where","whereafter","whereas","whereby","wherein","whereupon","wherever","whether","which","while","whither","who","whoever","whole","whom","whose","why","will","willing","wish","with","within","without","wonder","would","yes","yet","your","yours","yourself","yourselves"
    ,"http","https","www","com","org","net","html","htm","php","amp","utm","ref","src","id","class","div","span","img","href","click","link","page","home","index","login","signup","account","user","admin","data","info","content","read","share","like","comment","subscribe","follow","terms","privacy","cookie","policy","contact","aboutus","services","product","products","company","team","career","careers","help","support","faq","download","uploads","file","files","image","images","video","videos","audio","media","feed","rss","json","xml","api","version","v1","v2","test","testing","debug","temp","tmp","sample","example","demo","default","option","options","param","params","value","values","key","keys","name","names","type","types","message","messages","session","token","tokens","auth","loginid","password","pass","username","email","phone"
    })



DEFAULT_TIMEOUT = 120
DEFAULT_MODEL = "gemma3:4b"
DEFAULT_ENDPOINT = "http://localhost:11434"
```

### `src/dbs.py`

- 12,008 bytes; 380 lines; SHA-256 `14b85a6715dfd982495ff8e74e880900986ceeaac30a4081111ee08143f7c19a`.

```python
from sqlalchemy import create_engine,text
from sqlalchemy.exc import SQLAlchemyError
from neo4j import GraphDatabase
import chromadb
from dotenv import load_dotenv
import errors
import os
import helper
import errors
import re
import ast
from enum import Enum,auto
from typing import Optional
RELATIONALDB,VECTORDB,GRAPHDB = None,None,None
from consts import GRAPH_PATTERNS,VECTOR_PATTERNS

# Enum representing SQL type
class SQL_VAR(Enum):
    ERR=0
    REL=1
    GRAPH=2
    VEC=3

# Function to determine SQL type
def classify_sql(query:str) -> SQL_VAR:
    q = query.lower()
    for p in GRAPH_PATTERNS:
        if re.search(p, q):
            return SQL_VAR.GRAPH
    for p in VECTOR_PATTERNS:
        if re.search(p, q):
            return SQL_VAR.VEC
    return SQL_VAR.REL

# Inits all the DBS
def Init_DB(rdb,dim):
    load_dotenv()
    ru,rp,rh,rpo =  os.getenv("RDB_USER"),os.getenv("RDB_PASS"), os.getenv("RDB_HOST"),os.getenv("RDB_PORT")
    if not ru or not rp:
        raise errors.RelNeException(errors.ERRNO.E_LOGIN,"Username and Password not provided for RelationalDB!")
    r_conn = Init_Rel_DB(ru,rp,rh,rpo,rdb)
    v_conn = Init_Vec_DB(dim)
    gu,gp,gh,gpo =  os.getenv("GDB_USER"),os.getenv("GDB_PASS"), os.getenv("GDB_HOST"),os.getenv("GDB_PORT")  
    if not gu or not gp:
        raise errors.RelNeException(errors.ERRNO.E_LOGIN,"Username and Password not provided for GraphDB!")
    g_conn = Init_Graph_DB(gu,gp,gh,gpo)
    RELATIONALDB,VECTORDB,GRAPHDB = r_conn,v_conn,g_conn 

def Init_Rel_DB(u,p,h,po,db):
    h = "localhost" if not h else h
    po = "3306" if not po else po
    engine = create_engine(f"mysql+pymysql://{u}:{p}@{h}:{po}/{db}")
    return engine

def Init_Vec_DB(dim):
    dim = 128 if not dim else dim
    client = chromadb.Client()
    collection = client.get_or_create_collection(
        name="knowledge_graph",
        metadata={"hnsw:space": "l2", "dimension": str(dim)}
    )
    return collection

def Init_Graph_DB(u,p,h,po):
    h = "localhost" if not h else h
    po = "7687" if not po else po
    driver = GraphDatabase.driver(f"bolt://{h}:{po}",auth=(u,p))
    return driver


def exec_rquery(query:str) -> Optional[str]:
    qtype = query.strip().split()[0].lower()
    try:
        with RELATIONALDB.connect() as conn:
            ret = conn.execute(text(query))
            if qtype == "select":
                rows = ret.mappings().all() 
                return "Ok" + "\n".join(rows)
            elif qtype == "insert":
                if ret.inserted_primary_key:
                    return f"Ok: {ret.inserted_primary_key[0]}"
                return "Ok" if ret.rowcount > 0 else "Err"
            elif qtype in ("update", "delete"):
                return "Ok" if ret.rowcount > 0 else "Err"
            else:
                return "Ok"

    except SQLAlchemyError as e:
        return f"Err:{e}"


def exec_gquery(query: str):
    qtype = query.strip().split()[0].lower()
    try:
        with GRAPHDB.session() as session:
            ret = session.run(query)
            if qtype in ("match", "return"):
                data = [record.data() for record in ret]
                return "Ok" + "\n".join(data)
            else:
                summary = ret.consume()
                counters = summary.counters
                changed = counters.nodes_created+counters.nodes_deleted+counters.relationships_created+counters.relationships_deleted+counters.properties_set
                return "Ok" if changed > 0 else "Err"

    except Neo4jError as e:
        return f"Err:{e}"

def exec_vquery(op,vectors_s,ids_s,query_vec_s,k,meta):
    if op == None:
        return "Err" 
    if op == "search":
        if query_vec_s is None:
            return "Err"
        results = []
        query_vec = safe_eval(query_vec_s) if isinstance(query_vec_s, str) else query_vec_s
        k_val = safe_eval(k) if isinstance(k, str) else k
        results_data = VECTORDB.query(
            query_embeddings=[query_vec],
            n_results=k_val if k_val else 5
        )
        for dist, idx, metadata in zip(results_data['distances'][0], results_data['ids'][0], results_data['metadatas'][0]):
            results.append(f"idx={idx} dist={dist} meta={metadata}")
        return "\n".join(results)
    elif op == "insert":
        if vectors_s is None or ids_s is None:
            return "Err"
        vectors = safe_eval(vectors_s) if isinstance(vectors_s, str) else vectors_s
        ids = safe_eval(ids_s) if isinstance(ids_s, str) else ids_s
        metadata_list = safe_eval(meta) if isinstance(meta, str) else meta
        ids_str = [str(i) for i in ids]
        VECTORDB.add(
            embeddings=vectors,
            ids=ids_str,
            metadatas=metadata_list if metadata_list else None
        )
        return "Ok"
    elif op == "delete":
        if ids_s is None:
            return "Err"
        ids = safe_eval(ids_s) if isinstance(ids_s, str) else ids_s
        ids_str = [str(i) for i in ids]
        VECTORDB.delete(ids=ids_str)
        return "Ok"
    elif op == "update":
        if vectors_s is None or ids_s is None:
            return "Err"
        vectors = safe_eval(vectors_s) if isinstance(vectors_s, str) else vectors_s
        ids = safe_eval(ids_s) if isinstance(ids_s, str) else ids_s
        metadata_list = safe_eval(meta) if isinstance(meta, str) else meta
        ids_str = [str(i) for i in ids]
        VECTORDB.update(
            ids=ids_str,
            embeddings=vectors,
            metadatas=metadata_list if metadata_list else None
        )
        return "Ok"
    else:
        return "Err"


def exec_vquery(query:str):
    """  Please change the params to work with the entire detail encoded as a string"""
    query = "".join(filter(lambda x: x != ' ' and x != '\n',query.strip()))
# Sample: insert|[[0.1]*128,[0.2]*128]|[1,2]|[0.1]*128|3|[{"name":"a"},{"name":"b"}]
    results = []
    try:
        op,vectors_s,ids_s,query_vec_s,k,meta = get_vec_param(query)
        if op == None:
            return "Err" 
        if op == "search":
            if query_vec_s is None:
                return "Err"
            query_vec = safe_eval(query_vec_s) if isinstance(query_vec_s, str) else query_vec_s
            k_val = safe_eval(k) if isinstance(k, str) else k
            results_data = VECTORDB.query(
                query_embeddings=[query_vec],
                n_results=k_val if k_val else 5
            )
            for dist, idx, metadata in zip(results_data['distances'][0], results_data['ids'][0], results_data['metadatas'][0]):
                results.append(f"idx={idx} dist={dist} meta={metadata}")
            return "\n".join(results)
        elif op == "insert":
            if vectors_s is None or ids_s is None:
                return "Err"
            vectors = safe_eval(vectors_s) if isinstance(vectors_s, str) else vectors_s
            ids = safe_eval(ids_s) if isinstance(ids_s, str) else ids_s
            metadata_list = safe_eval(meta) if isinstance(meta, str) else meta
            ids_str = [str(i) for i in ids]
            VECTORDB.add(
                embeddings=vectors,
                ids=ids_str,
                metadatas=metadata_list if metadata_list else None
            )
            return "Ok"
        elif op == "delete":
            if ids_s is None:
                return "Err"
            ids = safe_eval(ids_s) if isinstance(ids_s, str) else ids_s
            ids_str = [str(i) for i in ids]
            VECTORDB.delete(ids=ids_str)
            return "Ok"
        elif op == "update":
            if vectors_s is None or ids_s is None:
                return "Err"
            vectors = safe_eval(vectors_s) if isinstance(vectors_s, str) else vectors_s
            ids = safe_eval(ids_s) if isinstance(ids_s, str) else ids_s
            metadata_list = safe_eval(meta) if isinstance(meta, str) else meta
            ids_str = [str(i) for i in ids]
            VECTORDB.update(
                ids=ids_str,
                embeddings=vectors,
                metadatas=metadata_list if metadata_list else None
            )
            return "Ok"
        else:
            return "Err"

    except Exception as e:
        return f"Err:{e}"


# Used by safe eval
def eval_shortform(expr):
    m = re.match(r"\[(.+)\]\*(\d+)", expr)
    if not m:
        return None
    val = float(m.group(1))
    count = int(m.group(2))
    return [val] * count

# Used by get_vec_params
def safe_eval(expr):
    try:
        return ast.literal_eval(expr)
    except:
        try:
            repeat = eval_shortform(expr)
            if repeat is not None:
                return repeat
            return None
        except:
            return None

def get_vec_param(query: str) -> []:
    parts = query.split("|")
    if len(parts) < 6:
        return [None]*6
    op = parts[0].lower()
    vectors = safe_eval(parts[1])
    ids = safe_eval(parts[2])
    query_vec = safe_eval(parts[3])
    k = safe_eval(parts[4])
    meta = safe_eval(parts[5])
    return [op,vectors,ids,query_vec,k,meta]



def Exec_Queries(clargs:helper.CLARGS,queries: [str]) -> [[int,str]]:
    ret = []
    if not RELATIONALDB or not VECTORDB or not GRAPHDB:
        Init_DB(clargs.RDB,clargs.vdim)
    for i,query in enumerate(queries):
        qtype = classify_sql(query)

        res = exec_rquery(query=query) if qtype == SQL_VAR.REL else exec_gquery(query=query) if qtype == SQL_VAR.GRAPH else exec_vquery(query=query) 
        if res.startswith("Err"):
            errors.RelNeException(res if res != "Err" else None,E_QUERY)
        else:
            if len(res) == 2 and res == "Ok":
                continue
            else:
                ret.append([i+1,res[2:]])

    
    return ret


def execute_query(query:str,type_query:SQL_VAR) -> str:
    if type_query == SQL_VAR.REL:
       return exec_rquery(query=query)
    elif type_query == SQL_VAR.GRAPH:
        return exec_gquery(query=query)
    elif type_query == SQL_VAR.VEC:
        return exec_vquery(query=query)
    else:
        return "Err"


# // A: exact match
# MATCH (root:Node {text: $term})
# 
# // B: local expansion
# OPTIONAL MATCH p = (root)-[*1..2]-(local)
# WITH root, collect(DISTINCT local) AS local_nodes
# 
# // C: vector search
# CALL db.index.vector.queryNodes("node_vec", $topN, $embedding)
# YIELD node AS candidate, score
# 
# // D: filter out connected
# WHERE NOT (root)-[*1..2]-(candidate)
#   AND candidate <> root
# 
# WITH root, local_nodes,
#      collect(candidate)[0..$k_vec] AS global_nodes
# 
# RETURN root, local_nodes, global_nodes; 

class QueryMode(Enum):
    G_EXACT = auto()
    G_LOCAL = auto()
    V_TOPN = auto()
    G_FULL = auto()


def std_query(mode: QueryMode,*,term: str,top_n: int = 20,embedding: list[float] | None = None,k_vec: int = 5,) -> str:

    embedding_str = str(embedding) if embedding is not None else "[]"

    match mode:
        case QueryMode.G_EXACT:
            return f"""
MATCH (root:Node {{text: "{term}"}})
RETURN root
"""

        case QueryMode.G_LOCAL:
            return f"""
MATCH (root:Node {{text: "{term}"}})

OPTIONAL MATCH p = (root)-[*1..2]-(local)

WITH root,
     collect(DISTINCT local) AS local_nodes

RETURN root, local_nodes
"""

        case QueryMode.V_TOPN:
            return f"""
MATCH (root:Node {{text: "{term}"}})

CALL db.index.vector.queryNodes(
    "node_vec",
    {top_n},
    {embedding_str}
)
YIELD node AS candidate, score

RETURN root, candidate, score
"""

        case QueryMode.V_FULL:
            return f"""
MATCH (root:Node {{text: "{term}"}})

OPTIONAL MATCH p = (root)-[*1..2]-(local)

WITH root,
     collect(DISTINCT local) AS local_nodes

CALL db.index.vector.queryNodes(
    "node_vec",
    {top_n},
    {embedding_str}
)
YIELD node AS candidate, score

WHERE NOT (root)-[*1..2]-(candidate)
  AND candidate <> root

WITH root,
     local_nodes,
     collect(candidate)[0..{k_vec}] AS global_nodes

RETURN root, local_nodes, global_nodes
"""

    raise ValueError(f"Unknown mode: {mode}")
```

### `src/errors.py`

- 470 bytes; 21 lines; SHA-256 `2d2451e4188c7ed6a2131fb3e3df1e53b64ab10e837630d3e4f191441e445bbd`.

```python
from enum import Enum
from typing import Optional
from consts import ERR_STR
class ERRNO(Enum):
   E_HELP = 0
   E_OS = 1
   E_IO = 2
   E_FOP = 3
   E_LIB = 4
   E_FLOAD = 5
   E_FMT = 6
   E_LOGIN = 7
   E_QUERY = 8
   E_HTTP = 9

class RelNeException(Exception):
    def __init__(self,message: Optional[str],errorcode: ERRNO):
        super().__init__(f"Error Code[{errorcode}] -> {message if message else ERR_STR[errorcode]}\n")
        self.errorcode = errorcode


```

### `src/file.py`

- 7,435 bytes; 217 lines; SHA-256 `39036360b6d4e83c3e5e13118ba26bc3976ea292c16c397f280312419df41e83`.

```python
import errors
import pandas as pd
from pathlib import Path
import sys
import os
from io import StringIO
from docx import Document
import pdfplumber
from bs4 import BeautifulSoup
from enum import Enum
from consts import seperator,supported_fmts,headers
import requests
class FMT(Enum):
    NULL=0
    CSV=1
    XLS=2
    PDF=3
    TXT=4
    HTML=5
    DOCS=6
    LOG=7
    SQL=8
    RAW=9
    COM=10


def read_specfile(path: str,fmt: FMT) -> tuple[str | None, None | Exception]:
    if fmt == FMT.COM:
        res = requests.get(path, timeout=5, headers=headers)
        if res.status_code == 200:
            html = res.text
        else:
            return ("",errors.RelNeException(str(res),errors.ERRNO.E_HTTP))
        soup = BeautifulSoup(html, "html.parser")
        for tag in soup(["script", "style", "nav", "footer"]):
            tag.decompose()
        ret = soup.get_text()
        return (ret,None) 

    ret = ""
    os_p = Path(path)
    if not os_p.exists():
        return (None,errors.RelNeException(f"Unable to parse {path} as a valid file of type {fmt}",errors.ERRNO.E_OS)) 
    
    if fmt == FMT.CSV:
        ret = pd.read_csv(path,delim=",")
        if ret is None or ret.empty:
            return (None,errors.RelNeException(f"Unable to parse as {fmt.name} file",errors.ERRNO.E_FMT)) 
        buf = StringIO()
        ret.to_csv(buf, index=False)
        return (buf.getvalue(),None,FMT.CSV)
    elif fmt == FMT.XLS: 
        data = pd.ExcelFile(path)
        if data is None:
            return (None,errors.RelNeException(f"Unable to parse as {fmt.name} file",errors.ERRNO.E_FMT)) 
        buf = StringIO()
        ret = ""
        for sheet in data.sheet_names:
            df = data.parse(sheet)
            buf = StringIO()
            df.to_csv(buf, index=False)
            ret += f"{{Sheet{sheet}{seperator}" + buf.getvalue() + f"}},"
        ret=ret[:-1]
        ret += "}"
        return (ret,None)
    elif fmt == FMT.PDF:
        with pdfplumber.open(path) as pdf:
            for i,page in enumerate(pdf.pages):
                ret += f"Page{i}: "+page.extract_text() + seperator
        return (ret,None)
    elif fmt == FMT.TXT:
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                ret += line.strip()
        return (ret,None)
    elif fmt == FMT.HTML:
        with open(path, "r", encoding="utf-8") as f:
            html = f.read()
        soup = BeautifulSoup(html, "html.parser")
        ret = soup.get_text(separator="\n", strip=True)
        return (ret,None)
    elif fmt == FMT.DOCS:
        doc = Document(path)
        for x in doc.paragraphs:
            if x.text.strip():
                ret += f"Para:{x}{seperator}"
        if ret.endswith(seperator):
            ret = ret[:-len(seperator)]
        for table in doc.tables:
            ret += "{"
            for row in table.rows:       
                ret += "{" + f"{row}:"
                for cell in row.cells:
                    ret += f"{cell.text}{seperator}"
                if ret.endswith(seperator):
                    ret = ret[:-len(seperator)]
                ret += "},"
            if ret.endswith(","): ret[:-1]
            ret += "}" 
        return (ret,None)
       
    elif fmt == FMT.LOG:
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                ret += line.strip() + "\n"
        return (ret,None) 

    elif fmt == FMT.SQL:
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                if not line.startswith("//"):
                    ret += line.strip()+seperator 
        return (ret[:-6] if ret.endswith(seperator) else ret,None) 
    else:
        return (None,errors.RelNeException(f"Unable to parse as {fmt.name} file",errors.ERRNO.E_FMT)) 


def read_file(path: str) -> tuple[str | None, None | Exception, FMT]:
    if "http" in path:
        html = requests.get(path).text
        soup = BeautifulSoup(html, "html.parser")
        for tag in soup(["script", "style", "nav", "footer"]):
            tag.decompose()
        ret = soup.get_text()
        return (ret,None,FMT.COM) 

    fmt = path.split(".")[-1]
    known = False
    ret = ""
    for i in supported_fmts:
        if not path.endswith(i):
            continue
        else:
            fmt = i 
            known = True
            break

    if not known:
        os_p = Path(path)
        if os_p.exists():
            return (path,None,FMT.RAW)
        else:
            return (None,errors.RelNeException(f"Unable to parse {path} as a valid file of type {fmt}",errors.ERRNO.E_OS),FMT.NULL) 
    
    
    if fmt == ".csv":
        ret = pd.read_csv(path,delim=",")
        if ret is None or ret.empty:
            return (None,errors.RelNeException(f"Unable to parse as {fmt[1:]} file",errors.ERRNO.E_FMT),FMT.NULL) 
        buf = StringIO()
        ret.to_csv(buf, index=False)
        return (buf.getvalue(),None,FMT.CSV)
    elif fmt == ".xls" or fmt == ".xlsx": 
        data = pd.ExcelFile(path)
        if data is None:
            return (None,errors.RelNeException(f"Unable to parse as {fmt[1:]} file",errors.ERRNO.E_FMT),FMT.NULL) 
        buf = StringIO()
        ret = ""
        for sheet in data.sheet_names:
            df = data.parse(sheet)
            buf = StringIO()
            df.to_csv(buf, index=False)
            ret += f"{{Sheet{sheet}{seperator}" + buf.getvalue() + f"}},"
        ret=ret[:-1]
        ret += "}"
        return (ret,None,FMT.XLS)
    elif fmt == ".pdf":
        with pdfplumber.open(path) as pdf:
            for i,page in enumerate(pdf.pages):
                ret += f"Page{i}: "+page.extract_text() + seperator
        return (ret,None,FMT.PDF)
    elif fmt == ".txt":
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                ret += line.strip()
        return (ret,None,FMT.TXT)
    elif fmt == ".html":
        with open(path, "r", encoding="utf-8") as f:
            html = f.read()
        soup = BeautifulSoup(html, "html.parser")
        ret = soup.get_text(separator="\n", strip=True)
        return (ret,None,FMT.HTML)

    elif fmt == ".docx" or fmt == ".doc":
        doc = Document(path)
        for x in doc.paragraphs:
            if x.text.strip():
                ret += f"Para:{x}{seperator}"
        if ret.endswith(seperator):
            ret = ret[:-len(seperator)]
        for table in doc.tables:
            ret += "{"
            for row in table.rows:       
                ret += "{" + f"{row}:"
                for cell in row.cells:
                    ret += f"{cell.text}{seperator}"
                if ret.endswith(seperator):
                    ret = ret[:-len(seperator)]
                ret += "},"
            if ret.endswith(","): ret[:-1]
            ret += "}" 
        return (ret,None,FMT.DOCS)
       
    elif fmt == ".log":
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                ret += line.strip() + "\n"
        return (ret,None,FMT.LOG) 

    elif fmt == ".sql":
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                if not line.startswith("//"):
                    ret += line.strip()+seperator 
        return (ret[:-6] if ret.endswith(seperator) else ret,None,FMT.SQL) 
    else:
        return (None,errors.RelNeException(f"Unable to parse as {fmt} file",errors.ERRNO.E_FMT),FMT.NULL) 
```

### `src/helper.py`

- 3,166 bytes; 94 lines; SHA-256 `ff82c61677945e8cecaa3e692ebac8f84080d0eb45462f765b948a8024b4b2a2`.

```python
import sys
import os
from file import supported_fmts
import re
from enum import Enum
from errors import ERRNO
from consts import DBG_STR,DEFAULT_VDIM,STD_DB 
from file import FMT
class CLARGS:
    def __init__(self):
       self.dbg = False
       self.files = []
       self.MODE = 0
       self.raw = []
       self.RDB = STD_DB
       self.GDB = STD_DB
       self.vdim = DEFAULT_VDIM
       self.specfs = []
       self.preprocmode = 0

    def Parse(self):
        args = sys.argv[1:] 
        if len(args) < 2:
            help()
            sys.exit(ERRNO.E_HELP)
        for i in args:
            if i == "--DEBUG" or i == "-d":
                self.dbg = True
            elif i.startswith("-nr="):
                self.RDB = i[4:]
            elif i.startswith("-vdim="):
                self.vdim = int(i[7:])
            elif i.startswith("-ng="):
                self.GDB = i[4:]
            elif i == "-O0" or i == "-O1" or i == "-O2":
                self.MODE = i[2] 
            elif i == "-h" or i == "--help":
                help()
                sys.exit(ERRNO.E_HELP)

            elif i == "-p" or i == "--preproc":
                self.preprocmode = 1
            elif i == "-pl" or i == "--preproclinewise":
                self.preprocmode = 3
            elif i == "-l" or i == "--linesplit":
                self.preprocmode = 2
            elif i.startswith("-r="):
                i = i[3:]
                self.raw.append(i)
            elif i.startswith("--raw="):
                i = i[5:]
                self.raw.append(i)
            elif "http" in i:
                self.files.append(i)
            elif i.startswith("--csv="):
                self.specfs.append([FMT.CSV,i[6:]])
            elif i.startswith("--xls="):
                self.specfs.append([FMT.XLS,i[6:]])
            elif i.startswith("--xlxs="):
                self.specfs.append([FMT.XLS,i[7:]])
            elif i.startswith("--pdf="):
                self.specfs.append([FMT.PDF,i[6:]])
            elif i.startswith("--txt="):
                self.specfs.append([FMT.TXT,i[6:]])
            elif i.startswith("--html="):
                self.specfs.append([FMT.HTML,i[7:]])
            elif i.startswith("--doc="):
                self.specfs.append([FMT.DOCS,i[6:]])
            elif i.startswith("--docx="):
                self.specfs.append([FMT.DOCS,i[7:]])
            elif i.startswith("--log="):
                self.specfs.append([FMT.LOG,i[6:]])
            elif i.startswith("--sql="):
                self.specfs.append([FMT.SQL,i[6:]])
            elif i.startswith("--link="):
                self.specfs.append([FMT.COM,i[7:]])
            else:
                if any(i.endswith(k) for k in supported_fmts):
                    self.files.append(i)
                else:
                    print([i.endswith(k) for k in supported_fmts])
                    help()
                    sys.exit(ERRNO.E_HELP)

    def show(self):
        print(f"CLARGS: {{\nDEBUG: {self.dbg}\nOP_MODE: {self.MODE}\nDB: Rel={self.RDB} VecDim={self.vdim} Gra={self.GDB}\nFILES: {self.files}\nRAW: {self.raw}\n}}")

def help():
    print(DBG_STR)



    

```

### `src/imports.py`

- 89 bytes; 5 lines; SHA-256 `a6ff6dd27a4922f0a3758ce1f62f02f0b853bd9ec67fdca9e911bf650030d4fc`.

```python
import numpy as np
import pandas as pd
import functools
import file
from enum import Enum
```

### `src/main.py`

- 3,604 bytes; 115 lines; SHA-256 `7a823a13f98e2a627b257bb54cc3cab76832bccab36370753a467b10dcaaa905`.

```python
import errors
import file
import helper
import sys
import dbs
import stopwords
from file import FMT
from agent import AgenticKnowledgeGraph


if __name__ == "__main__":
    clargs = helper.CLARGS()
    clargs.Parse()
    if not clargs:
        sys.exit(-1)
    if clargs.dbg:
        clargs.show()
    
    # Initialize agentic knowledge graph builder
    agent = AgenticKnowledgeGraph(
        rdb=clargs.RDB,
        gdb=clargs.GDB,
        vdim=clargs.vdim
    )
    
    to_update = []
    to_exec = []
    for x in clargs.raw:
        if clargs.preprocmode == 1:
            processed = stopwords.preproc(x)
        elif clargs.preprocmode == 2:
            processed = stopwords.tok_lines(x)
        elif clargs.preprocmode == 3:
            processed = stopwords.preproc_tok_lines(x)
        else:
            processed = x
        to_update.append({"filename": "USERINPUT", "filetype": FMT.RAW, "filecontent": processed})
    for fname in clargs.files:
        content,err,ftype = file.read_file(fname)
        if err:
            raise err
        if not content:
            continue
        if ftype != FMT.SQL:
            if clargs.preprocmode == 1:
                processed = stopwords.preproc(content)
            elif clargs.preprocmode == 2:
                processed = stopwords.tok_lines(content)
            elif clargs.preprocmode == 3:
                processed = stopwords.preproc_tok_lines(content)
            else:
                processed = content
            to_update.append({"filename": fname,"filetype": ftype, "filecontent": processed})
        else:
            to_exec.extend(x for x in content.split(";"))

    for i in clargs.specfs:
        ftype,fname = i[0],i[1]
        content,err = file.read_specfile(fname,ftype)
        if err:
            raise err
        if not content:
            continue
        if ftype != FMT.SQL:
            if clargs.preprocmode == 1:
                processed = stopwords.preproc(content)
            elif clargs.preprocmode == 2:
                processed = stopwords.tok_lines(content)
            elif clargs.preprocmode == 3:
                processed = stopwords.preproc_tok_lines(content)
            else:
                processed = content
            to_update.append({"filename": fname,"filetype": ftype, "filecontent": processed})
        else:
            to_exec.extend(x for x in content.split(";"))

    ret = dbs.Exec_Queries(clargs,to_exec)
    
    # Process files with agent if in agentic mode
    if clargs.MODE > 0 and to_update:
        print("Processing files with agentic knowledge graph builder...")
        for item in to_update:
            filename = item.get("filename", "unknown")
            content = item.get("filecontent", "")
            ftype = item.get("filetype", FMT.RAW)
            
            if content:
                print(f"Processing {filename}...")
                # Use agent to process content
                response = agent.chat(f"Process this content and add to knowledge graph: {content[:500]}...")
                print(f"Agent response for {filename}: {response}")
    
    # If no files but raw input provided, use agent directly
    if clargs.raw and not clargs.files and not clargs.specfs:
        print("Agentic mode: Processing raw input...")
        for raw_input in clargs.raw:
            response = agent.chat(raw_input)
            print(f"Response: {response}")
    
    print("Processing complete.")
    if ret:
        print("Query results:")
        for idx, result in ret:
            print(f"Query {idx}: {result}") 
    






    
        

        
```

### `src/stopwords.py`

- 1,108 bytes; 45 lines; SHA-256 `7b0800a57651f7c5627e479a14bf9c39fadd2c02c5e2e1c36decc4f3ebdf8569`.

```python
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
from consts import STOPWORDS
from helper import help
from errors import ERRNO
import sys


stop_words,stemmer = None,None

def init_nltk():
    global stop_words,stemmer
    nltk.download('stopwords')
    stop_words = set(stopwords.words('english'))
    stemmer = PorterStemmer()

def preproc_tok_lines(doc:str) -> str:
    return [preproc(x) for x in tok_lines(doc)]

def tok_lines(doc:str) -> str:
    doc = doc.lower()
    return doc.split(".")


def preproc(doc: str) -> str:
    doc = doc.lower() 
    if not stop_words or not stemmer:
        init_nltk() 
    
    text = re.sub(r'[^a-z0-9\s\.,:;\?]','', doc)
    tokens = text.split()
    if not stop_words:
        print("Depenedency NLTK not found: Stopwords Not Found")
        sys.exit(ERRNO.E_HELP)
    tokens = [t for t in tokens if t not in stop_words]
    if not stemmer:
        print("Depenedency NLTK not found: Stemmer Not Found")
        sys.exit(ERRNO.E_HELP)
       
    tokens = [stemmer.stem(t) for t in tokens]

    return " ".join(tokens)

```

### `src/visualizer.py`

- 13,968 bytes; 419 lines; SHA-256 `84615c1cdb92201d357cb7831c11123a8c13780f0b44ad339fe72be73eb9dad2`.

```python
import pygame
import math
import random
from typing import Dict, List, Tuple, Optional, Set
from dataclasses import dataclass
from enum import Enum


class NodeType(Enum):
    ENTITY = 0
    CONCEPT = 1
    RELATIONSHIP = 2
    ATTRIBUTE = 3


@dataclass
class Node:
    id: str
    label: str
    node_type: NodeType
    x: float
    y: float
    vx: float = 0.0
    vy: float = 0.0
    radius: float = 20.0
    mass: float = 1.0
    color: Tuple[int, int, int] = (100, 150, 255)
    metadata: Optional[Dict] = None


@dataclass
class Edge:
    source: str
    target: str
    weight: float = 1.0
    color: Tuple[int, int, int] = (150, 150, 150)
    label: Optional[str] = None


class ForceDirectedGraph:
    def __init__(
        self,
        width: int = 1200,
        height: int = 800,
        attraction_strength: float = 0.01,
        repulsion_strength: float = 1000.0,
        damping: float = 0.85,
        center_gravity: float = 0.005
    ):
        self.width = width
        self.height = height
        self.nodes: Dict[str, Node] = {}
        self.edges: List[Edge] = []
        
        # Physics parameters
        self.attraction_strength = attraction_strength
        self.repulsion_strength = repulsion_strength
        self.damping = damping
        self.center_gravity = center_gravity
        
        # Interaction state
        self.selected_node: Optional[str] = None
        self.dragging: bool = False
        self.offset_x = 0
        self.offset_y = 0
        self.zoom = 1.0
        
        # Colors for different node types
        self.type_colors = {
            NodeType.ENTITY: (100, 150, 255),
            NodeType.CONCEPT: (255, 150, 100),
            NodeType.RELATIONSHIP: (150, 255, 100),
            NodeType.ATTRIBUTE: (255, 100, 150)
        }

    def add_node(
        self,
        node_id: str,
        label: str,
        node_type: NodeType = NodeType.ENTITY,
        x: Optional[float] = None,
        y: Optional[float] = None,
        metadata: Optional[Dict] = None
    ):
        if x is None:
            x = random.uniform(100, self.width - 100)
        if y is None:
            y = random.uniform(100, self.height - 100)
        
        self.nodes[node_id] = Node(
            id=node_id,
            label=label,
            node_type=node_type,
            x=x,
            y=y,
            color=self.type_colors[node_type],
            metadata=metadata
        )

    def add_edge(
        self,
        source: str,
        target: str,
        weight: float = 1.0,
        label: Optional[str] = None
    ):
        if source in self.nodes and target in self.nodes:
            self.edges.append(Edge(source, target, weight, label=label))

    def calculate_forces(self):
        # Reset forces
        for node in self.nodes.values():
            node.vx = 0
            node.vy = 0
        
        # Repulsion between all pairs of nodes
        node_list = list(self.nodes.values())
        for i, node1 in enumerate(node_list):
            for j, node2 in enumerate(node_list):
                if i >= j:
                    continue
                
                dx = node1.x - node2.x
                dy = node1.y - node2.y
                dist_sq = dx * dx + dy * dy
                dist = math.sqrt(dist_sq)
                
                if dist < 1:
                    dist = 1
                
                # Repulsion force (inverse square law)
                force = self.repulsion_strength / dist_sq
                
                # Like nodes have less repulsion, unlike nodes have more
                if node1.node_type == node2.node_type:
                    force *= 0.5  # Less repulsion for like nodes
                else:
                    force *= 1.5  # More repulsion for unlike nodes
                
                fx = (dx / dist) * force
                fy = (dy / dist) * force
                
                node1.vx += fx / node1.mass
                node1.vy += fy / node1.mass
                node2.vx -= fx / node2.mass
                node2.vy -= fy / node2.mass
        
        # Attraction along edges
        for edge in self.edges:
            node1 = self.nodes[edge.source]
            node2 = self.nodes[edge.target]
            
            dx = node2.x - node1.x
            dy = node2.y - node1.y
            dist = math.sqrt(dx * dx + dy * dy)
            
            if dist < 1:
                dist = 1
            
            # Attraction force (spring-like)
            force = self.attraction_strength * (dist - 100) * edge.weight
            
            fx = (dx / dist) * force
            fy = (dy / dist) * force
            
            node1.vx += fx / node1.mass
            node1.vy += fy / node1.mass
            node2.vx -= fx / node2.mass
            node2.vy -= fy / node2.mass
        
        # Center gravity (pull nodes toward center)
        center_x = self.width / 2
        center_y = self.height / 2
        
        for node in self.nodes.values():
            dx = center_x - node.x
            dy = center_y - node.y
            node.vx += dx * self.center_gravity
            node.vy += dy * self.center_gravity

    def update_positions(self):
        for node_id, node in self.nodes.items():
            # Skip dragged node
            if self.selected_node == node_id and self.dragging:
                continue
            
            # Apply velocity with damping
            node.x += node.vx
            node.y += node.vy
            node.vx *= self.damping
            node.vy *= self.damping
            
            # Boundary constraints
            margin = node.radius
            node.x = max(margin, min(self.width - margin, node.x))
            node.y = max(margin, min(self.height - margin, node.y))

    def step(self):
        self.calculate_forces()
        self.update_positions()


class GraphVisualizer:
    def __init__(
        self,
        graph: ForceDirectedGraph,
        title: str = "Knowledge Graph Visualization"
    ):
        pygame.init()
        self.graph = graph
        self.title = title
        self.screen = pygame.display.set_mode((graph.width, graph.height))
        pygame.display.set_caption(title)
        self.clock = pygame.time.Clock()
        self.running = True
        self.font = pygame.font.Font(None, 24)
        self.small_font = pygame.font.Font(None, 18)
        
        # UI colors
        self.bg_color = (30, 30, 40)
        self.text_color = (255, 255, 255)
        self.highlight_color = (255, 255, 0)

    def handle_events(self):
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                self.running = False
            
            elif event.type == pygame.MOUSEBUTTONDOWN:
                if event.button == 1:  # Left click
                    mouse_x, mouse_y = pygame.mouse.get_pos()
                    clicked_node = self.find_node_at(mouse_x, mouse_y)
                    
                    if clicked_node:
                        self.graph.selected_node = clicked_node
                        self.graph.dragging = True
                        self.graph.offset_x = mouse_x - self.graph.nodes[clicked_node].x
                        self.graph.offset_y = mouse_y - self.graph.nodes[clicked_node].y
            
            elif event.type == pygame.MOUSEBUTTONUP:
                if event.button == 1:
                    self.graph.dragging = False
            
            elif event.type == pygame.MOUSEMOTION:
                if self.graph.dragging and self.graph.selected_node:
                    mouse_x, mouse_y = pygame.mouse.get_pos()
                    node = self.graph.nodes[self.graph.selected_node]
                    node.x = mouse_x - self.graph.offset_x
                    node.y = mouse_y - self.graph.offset_y
                    node.vx = 0
                    node.vy = 0
            
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    self.running = False
                elif event.key == pygame.K_SPACE:
                    # Reset layout
                    for node in self.graph.nodes.values():
                        node.x = random.uniform(100, self.graph.width - 100)
                        node.y = random.uniform(100, self.graph.height - 100)
                        node.vx = 0
                        node.vy = 0

    def find_node_at(self, x: float, y: float) -> Optional[str]:
        for node_id, node in self.graph.nodes.items():
            dx = node.x - x
            dy = node.y - y
            if dx * dx + dy * dy <= node.radius * node.radius:
                return node_id
        return None

    def draw_edge(self, edge: Edge):
        source = self.graph.nodes[edge.source]
        target = self.graph.nodes[edge.target]
        
        # Calculate edge color based on weight
        intensity = min(255, max(50, int(edge.weight * 100)))
        color = (intensity, intensity, intensity)
        
        # Draw line
        pygame.draw.line(
            self.screen,
            color,
            (source.x, source.y),
            (target.x, target.y),
            max(1, int(edge.weight * 2))
        )
        
        # Draw label if present
        if edge.label:
            mid_x = (source.x + target.x) / 2
            mid_y = (source.y + target.y) / 2
            text = self.small_font.render(edge.label, True, (200, 200, 200))
            text_rect = text.get_rect(center=(mid_x, mid_y))
            self.screen.blit(text, text_rect)

    def draw_node(self, node: Node):
        # Determine color (highlight if selected)
        color = self.graph.highlight_color if self.graph.selected_node == node.id else node.color
        
        # Draw node circle
        pygame.draw.circle(
            self.screen,
            color,
            (int(node.x), int(node.y)),
            int(node.radius)
        )
        
        # Draw border
        border_color = (255, 255, 255) if self.graph.selected_node == node.id else (200, 200, 200)
        pygame.draw.circle(
            self.screen,
            border_color,
            (int(node.x), int(node.y)),
            int(node.radius),
            2
        )
        
        # Draw label
        label = node.label[:15] + "..." if len(node.label) > 15 else node.label
        text = self.font.render(label, True, self.text_color)
        text_rect = text.get_rect(center=(node.x, node.y - node.radius - 15))
        self.screen.blit(text, text_rect)

    def draw_ui(self):
        # Draw info panel
        info_lines = [
            f"Nodes: {len(self.graph.nodes)}",
            f"Edges: {len(self.graph.edges)}",
            "Controls:",
            "  Drag nodes to reposition",
            "  SPACE: Reset layout",
            "  ESC: Quit"
        ]
        
        y_offset = 10
        for line in info_lines:
            text = self.small_font.render(line, True, self.text_color)
            self.screen.blit(text, (10, y_offset))
            y_offset += 20
        
        # Draw selected node info
        if self.graph.selected_node:
            node = self.graph.nodes[self.graph.selected_node]
            info = f"Selected: {node.label} ({node.node_type.name})"
            text = self.small_font.render(info, True, self.graph.highlight_color)
            self.screen.blit(text, (10, self.graph.height - 30))

    def render(self):
        self.screen.fill(self.bg_color)
        
        # Draw edges first (behind nodes)
        for edge in self.graph.edges:
            self.draw_edge(edge)
        
        # Draw nodes
        for node in self.graph.nodes.values():
            self.draw_node(node)
        
        # Draw UI
        self.draw_ui()
        
        pygame.display.flip()

    def run(self, fps: int = 60):
        while self.running:
            self.handle_events()
            self.graph.step()
            self.render()
            self.clock.tick(fps)
        
        pygame.quit()

    def run_interactive(self, fps: int = 60, auto_layout_steps: int = 100):
        # Run auto-layout for initial positioning
        for _ in range(auto_layout_steps):
            self.graph.step()
        
        # Then run interactive loop
        self.run(fps)


def create_sample_graph() -> ForceDirectedGraph:
    """Create a sample knowledge graph for demonstration"""
    graph = ForceDirectedGraph(width=1200, height=800)
    
    # Add nodes
    graph.add_node("1", "Machine Learning", NodeType.CONCEPT)
    graph.add_node("2", "Neural Networks", NodeType.CONCEPT)
    graph.add_node("3", "Deep Learning", NodeType.CONCEPT)
    graph.add_node("4", "Python", NodeType.ENTITY)
    graph.add_node("5", "TensorFlow", NodeType.ENTITY)
    graph.add_node("6", "PyTorch", NodeType.ENTITY)
    graph.add_node("7", "Data", NodeType.ATTRIBUTE)
    graph.add_node("8", "Model", NodeType.ATTRIBUTE)
    graph.add_node("9", "Training", NodeType.RELATIONSHIP)
    graph.add_node("10", "Inference", NodeType.RELATIONSHIP)
    
    # Add edges
    graph.add_edge("1", "2", weight=1.5, label="includes")
    graph.add_edge("2", "3", weight=1.2, label="extends")
    graph.add_edge("4", "5", weight=1.0, label="used with")
    graph.add_edge("4", "6", weight=1.0, label="used with")
    graph.add_edge("2", "5", weight=0.8, label="implemented in")
    graph.add_edge("2", "6", weight=0.8, label="implemented in")
    graph.add_edge("7", "9", weight=1.0, label="used for")
    graph.add_edge("8", "9", weight=1.0, label="created in")
    graph.add_edge("8", "10", weight=1.0, label="used in")
    graph.add_edge("1", "9", weight=0.9, label="requires")
    graph.add_edge("3", "10", weight=0.9, label="enables")
    
    return graph


if __name__ == "__main__":
    # Create and run sample visualization
    graph = create_sample_graph()
    visualizer = GraphVisualizer(graph, "Sample Knowledge Graph")
    visualizer.run_interactive(fps=60, auto_layout_steps=200)
```
