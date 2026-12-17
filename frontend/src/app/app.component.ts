import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, filter, map, of, startWith } from 'rxjs';
import { NavigationEnd } from '@angular/router';
import { LibraryDocsComponent, LibraryProjectPage } from './library-docs.component';

interface Sin { number: number; name: string; letter: string; title: string; description: string; origin: string; slug: string; }
interface Category { numeral: string; slug: string; title: string; subtitle: string; range: string; emblem: string; sins: Sin[]; }
interface ArchiveEntry { kind: 'era' | 'sin' | 'project'; name: string; subtitle: string; path: string; href: string[]; searchable: string; accent: string; }
interface ProjectStep { title: string; text: string; }
interface ProjectCommand { label: string; code: string; }
interface ProjectHighlight { title: string; text: string; }
interface PortfolioProject extends LibraryProjectPage {
  overviewHeading?: string; videoUrl?: string; videoCaption?: string; steps?: ProjectStep[]; highlights?: ProjectHighlight[];
  projectImages?: { src: string; alt: string; caption: string }[];
  kind?: 'project' | 'library';
  installation?: { intro: string; commands: ProjectCommand[]; note?: string };
  usage?: { heading: string; intro: string; commandLabel: string; command: string; after: string };
  templates?: string[];
  uninstall?: { intro: string; command: string };
}

@Component({
  selector: 'app-root', standalone: true, imports: [RouterLink, LibraryDocsComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private http = inject(HttpClient);
  private router = inject(Router);
  private categoriesSignal = toSignal(this.http.get<Category[]>('http://localhost:3000/api/categories').pipe(catchError(() => of([]))), { initialValue: [] as Category[] });
  private url = toSignal(this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd), map((event) => event.urlAfterRedirects), startWith(this.router.url)), { initialValue: this.router.url });
  categories = this.categoriesSignal;
  menuOpen = signal(false);
  expandedEra = signal('');
  expandedSin = signal('');
  searchQuery = signal('');
  sortOrder = signal<'asc' | 'desc'>('asc');
  private slug = computed(() => this.url().split('?')[0].split('/').filter(Boolean).at(-1) ?? '');
  category = computed(() => this.categories().find((item) => item.slug === this.slug()));
  sin = computed(() => this.categories().flatMap((item) => item.sins).find((item) => item.slug === this.slug()));
  view = computed(() => {
    const path = this.url().split('?')[0];
    if (path.startsWith('/category/')) return 'category';
    if (path.startsWith('/sin/')) return 'sin';
    if (path === '/projects') return 'projects';
    if (path.startsWith('/project/')) return 'project';
    if (['/about', '/socials', '/skills'].includes(path)) return path.slice(1);
    return 'home';
  });
  projects: PortfolioProject[] = [{
    name: 'BuildSystem',
    slug: 'build-system',
    sinSlug: 'alpha',
    subtitle: 'A command line boilerplate generator for starting clean, organized projects.',
    description: 'BuildSystem creates ready-to-use project structures from language templates, so repetitive setup gives way to the work itself. The repository includes templates for C, C++, Rust, Go, Python, web projects, and x86 assembly.',
    stack: ['Rust', 'Shell', 'Make'],
    repository: 'https://github.com/IhitplayzYT/BuildSystem',
    overviewHeading: 'A clean beginning for every new build.',
    videoUrl: '/assets/media/buildsystem-overview.mp4',
    steps: [{ title: 'Name the project', text: 'Run buildsys with the directory name you want to create.' },
      { title: 'Choose a template', text: 'Select a language or starter from the interactive list presented in your terminal.' },
      { title: 'Start building', text: 'Enter the new directory. BuildSystem copies the template and replaces PROJ_NAME placeholders with your project name.' }],
    installation: {
      intro: 'Clone the repository, enter its directory, then install the command and templates. The Makefile installs the buildsys command under /usr/bin and copies templates to ~/buildsystemplates. Installation uses sudo to write to the system command directory.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/BuildSystem.git\ncd BuildSystem' },
        { label: '02 / INSTALL THE COMMAND AND TEMPLATES', code: 'sudo make install' },
        { label: '03 / REFRESH YOUR SHELL', code: 'source "$HOME/.bashrc"' }
      ],
      note: ''
    },
    usage: {
      heading: 'Make a new project.',
      intro: 'From the directory where you want your new workspace, run the command with a project name. Select the desired template when prompted, then move into the generated directory.',
      commandLabel: 'CREATE AND ENTER A PROJECT',
      command: 'buildsys my-project\ncd my-project',
      after: 'BuildSystem creates the project folder, copies the selected template into it, and renames any template paths and file contents that use the PROJ_NAME placeholder.'
    },
    templates: ['C', 'C++', 'Rust', 'Go', 'Python', 'Web', 'Assembly (16-bit)', 'Assembly (32-bit)', 'Assembly (64-bit)'],
    uninstall: { intro: 'The Makefile removes the installed command and the user template directory.', command: 'sudo make uninstall' }
  }, {
    name: 'SynthRF',
    slug: 'synthrf',
    sinSlug: 'lambda',
    status: 'WIP',
    subtitle: 'SynthRF project',
    description: 'SynthRF’s README proposes a generative RF waveform system: learn from real IQ recordings, generate plausible signal variations, and eventually model residual differences between a physics simulator and real channels.',
    stack: ['Python', 'PyTorch', 'Polars', 'KaggleHub', 'Generative Modeling', 'RF / IQ Concepts'],
    repository: 'https://github.com/IhitplayzYT/SynthRF',
    overviewHeading: 'Learn a waveform from the shape of a real channel.',
    steps: [],
    highlights: [{ title: 'Lambda: a place for spectral experiments', text: 'It also sits beside the portfolio’s audio and communications experiments.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / INSPECT THE PROJECT CLI', code: 'python src/main.py --help' },
        { label: '02 / TRAIN MODE SHAPE', code: 'python src/main.py --train' },
        { label: '03 / INFERENCE MODE SHAPE', code: 'python src/main.py --inference' }
      ],
      note: ''
    },
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'PROJECT FLOW',
      command: 'measured transmitter and channel recordings\n    → validated IQ dataset and preprocessing\n    → conditional generative model or learned residual\n    → training objective, optimizer, and checkpoints\n    → sample plausible IQ waveforms for parameter settings',
      after: 'The next concrete steps are to select an RF dataset and define its schema, implement preprocessing and an actual model/training loop, pass CLI settings into training, add a defined inference input/output format, and declare reproducible dependencies.'
    }
  }, {
    name: 'Embedder',
    slug: 'embedder',
    sinSlug: 'alpha',
    subtitle: 'A lightweight C utility for turning binary input into source-ready C arrays or Assembly data.',
    description: 'Embedder reads bytes from standard input and writes a hexadecimal representation to standard output.',
    stack: ['C', 'Make', 'GCC', 'x86 assembly'],
    repository: 'https://github.com/IhitplayzYT/Embedder',
    overviewHeading: 'Give raw bytes a place in your source.',
    videoUrl: '/assets/media/embedder-demo.mp4',
    steps: [{ title: 'Pipe in binary data', text: 'Send a file or stream to Embedder through standard input.' },
      { title: 'Choose a representation', text: 'Generate a C byte array by default, or use -a for Assembly db directives.' },
      { title: 'Use the generated data', text: 'Redirect the formatted output into a header or Assembly source and reference it from your project.' }],
    highlights: [{ title: 'Two output formats', text: 'Emit a C unsigned char array or an Assembly label with db byte directives.' },
      { title: 'Readable formatting', text: 'Wrap generated data after every 16 input bytes to keep long resources manageable.' },
      { title: 'Plain hexadecimal', text: 'Represent each byte as a hexadecimal escape sequence in C or a 0x-prefixed value in Assembly.' }],
    installation: {
      intro: 'Build Embedder with GCC, Make, and the standard C library. Run make from the repository directory to compile the utility and create the Embedder executable.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Embedder.git\ncd Embedder' },
        { label: '02 / BUILD THE UTILITY', code: 'make' },
        { label: '03 / CLEAN BUILD ARTIFACTS', code: 'make clean' }
      ],
      note: 'The default Makefile target compiles Embedder.c with the configured optimization and warning flags.'
    },
    usage: {
      heading: 'Turn a stream into source.',
      intro: 'The basic form is ./Embedder [OPTIONS] <identifier>. Input is read from standard input, and the generated declaration is written to standard output. C output is the default; pass -a to generate Assembly output. Use -h or --help to print the command usage.',
      commandLabel: 'EXAMPLES / C AND ASSEMBLY OUTPUT',
      command: 'echo "Hello World" | ./Embedder greeting\ncat image.png | ./Embedder image_data\ncat /bin/ls | ./Embedder -a ls_binary',
      after: 'C output declares an unsigned char array and wraps adjacent hexadecimal string literals every 16 bytes. Assembly output writes a label followed by comma-separated 0x byte values in db directives, also wrapped every 16 bytes.'
    }
  }, {
    name: 'VGrender',
    slug: 'vgrender',
    sinSlug: 'gamma',
    subtitle: 'An DOS graphics demo built with C and 16-bit x86 assembly.',
    description: 'VGrender loads a Windows BMP through DOS file services, converts its pixels to the 16-color VGA palette, and draws the result with BIOS video services. Alongside the image loader, it includes small helpers for pixels, horizontal and vertical lines, rectangle outlines, and palette entries.',
    stack: ['C', '16-bit x86 Assembly', 'DOS', 'BIOS', 'Make'],
    repository: 'https://github.com/IhitplayzYT/VGrender',
    overviewHeading: 'A bitmap, drawn one BIOS call at a time.',
    videoUrl: '/assets/media/vgrender-demo.mp4',
    steps: [{ title: 'Build the DOS program', text: 'Use Make with GCC configured for -m16, GNU binutils targeting elf_i386, and NASM to produce gui.com.' },
      { title: 'Launch in an emulator', text: 'Mount the project directory in DOSBox or DOSBox-X and run gui.com in the mounted DOS drive.' },
      { title: 'Decode and draw the bitmap', text: 'The demo opens output.bmp, switches to 640×480 VGA mode 0x12, and draws from position (50, 50).' }],
    highlights: [{ title: 'Gamma: light rendered into color', text: 'It joins PixCu++ as a graphics-focused project under Gamma.' },
      { title: 'BMP decoding', text: 'Reads uncompressed indexed and true-color BMPs, including padded rows and both top-down and bottom-up images.' },
      { title: '16-color VGA output', text: 'Maps decoded colors to the nearest entry in VGA mode 0x12.' },
      { title: 'C and assembly together', text: 'Makes DOS and BIOS operations visible while C code calls the low-level 16-bit assembly routines.' },
      { title: 'Shape helpers', text: 'Includes pixel plotting, horizontal and vertical lines, rectangle outlines, and palette helpers.' },
      { title: 'Streaming BMP reads', text: 'Reads pixel data through a small buffer rather than loading the entire bitmap into memory.' }],
    installation: {
      intro: 'Build from a Linux-like environment with GNU Make, GCC with -m16 support, GNU binutils with elf_i386 support, and NASM. To run the resulting DOS program, use an emulator with BIOS video support such as DOSBox or DOSBox-X.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/VGrender.git\ncd VGrender' },
        { label: '02 / BUILD GUI.COM', code: 'make' }
      ],
      note: 'The Makefile compiles the C modules, assembles xgfx.asm, links gui.com, and removes intermediate object files.'
    },
    usage: {
      heading: 'Run the DOS demo.',
      intro: 'Mount the project directory as a DOSBox drive, switch to it, and launch the executable. The current demo looks for output.bmp in the mounted working directory.',
      commandLabel: 'DOSBOX / MOUNT AND RUN',
      command: 'mount c /path/to/VGrender\nc:\ngui.com',
      after: 'The filename is currently set in main.c. Replace the included output.bmp to display another image, or edit the parse_bmp call to change the base filename or draw position, then rebuild. The BMP API also exposes parse_bmp, bmp_show, and draw_bmp for use from C.'
    }
  }, {
    name: 'Compiler',
    slug: 'ihit-compiler',
    sinSlug: 'chi',
    status: 'WIP',
    subtitle: 'A Rust compiler project for the .ihit language, with a growing lexer, parser, and semantic-analysis frontend.',
    description: 'The current source contains a tokenizer, recursive-descent parser, AST, and semantic analyzer for a Rust-like language with functions, typed and mutable bindings, structs, enums, expressions, and control flow. The compiler frontend includes a tokenizer, parser, AST, and semantic analysis.',
    stack: ['Rust', 'Compiler Design', 'Lexer', 'Parser', 'Semantic Analysis', 'Cranelift'],
    repository: 'https://github.com/IhitplayzYT/Compiler',
    overviewHeading: 'Build a language from its first tokens.',
    steps: [{ title: 'Recognize source text', text: 'The tokenizer maps language keywords, literals, identifiers, punctuation, and operators into a typed token stream.' },
      { title: 'Shape declarations and expressions', text: 'The parser builds an AST for functions, structs, enums, declarations, assignments, conditionals, loops, calls, and compound expressions.' },
      { title: 'Check meaning', text: 'The semantic analyzer tracks scopes and checks names, mutability, types, function calls, and control-flow rules before later compiler stages can be connected.' }],
    highlights: [{ title: 'A language taking shape', text: 'The AST and parser cover functions, custom types, enums, field access and initialization, typed values, and several forms of control flow.' },
      { title: 'Chi: judgment before execution', text: 'The compiler frontend is grouped with Chi’s semantic judgment theme: it aims to compare source declarations and expressions with language rules before any backend work can run.' },
      { title: 'Semantic checks', text: 'The analyzer maintains nested scopes and reports errors such as undefined names, incompatible types, immutable reassignment, invalid break or continue use, and function argument mismatches.' },
      { title: 'Readable frontend diagnostics', text: 'Debug flags in the frontend are designed to print tokens and parsed AST data, with an optional pretty printer for inspecting structure.' }],
    installation: {
      intro: 'Build the current Rust source with a toolchain that supports the Rust 2024 edition.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Compiler.git\ncd Compiler' },
        { label: '02 / BUILD THE CURRENT CHECKOUT', code: 'cargo build --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Follow the frontend as it grows.',
      intro: '',
      commandLabel: 'DOCUMENTED COMMAND SHAPE',
      command: 'compiler example.ihit',
      after: 'Explore the tokenizer, parser, AST, and semantic-analysis frontend.'
    }
  }, {
    name: 'PreRustC',
    slug: 'pre-rust-c',
    sinSlug: 'alpha',
    subtitle: 'A Rust source transformer that experiments with C extensions for cleanup, null handling, allocation, loops, and generic structs.',
    description: 'PreRustC reads a C source file and its same-base header, then tokenizes each by splitting on ASCII whitespace. The Rust modules contain these transformation routines, and the repository includes a sample input plus a short demonstration video.',
    stack: ['Rust', 'C', 'Source Transformation', 'C Generics Experiment', 'Cargo'],
    repository: 'https://github.com/IhitplayzYT/PreRustC',
    overviewHeading: 'Give C a few new turns of phrase.',
    videoUrl: '/assets/media/prerustc-demo.mp4',
    videoCaption: 'A demonstration clip bundled with the PreRustC repository.',
    steps: [{ title: 'Read a source and matching header', text: 'The command accepts one C source path and derives its header path by replacing the final filename character with h.' },
      { title: 'Rewrite extension tokens', text: 'The transformer searches for extension spellings and emits C-like text: defer/deferc cleanup, null-coalescing and null-safe access, @Autowired allocation, for-in string iteration, comma assignment expansion, and header struct specializations.' },
      { title: 'Format generated text', text: 'The formatter joins tokens and inserts newlines based on their final character.' },
      { title: 'Swap generated files into hidden names', text: 'The build step saves copies, writes transformed C and header content at the original paths, then the swap step restores the originals and leaves transformed outputs under dot-prefixed filenames.' }],
    highlights: [{ title: 'Alpha: extend the language at its beginning', text: 'PreRustC, the .ihit compiler, and BuildSystem all explore how source projects and languages take shape. Embedder complements them by preparing raw assets for inclusion in low-level code.' },
      { title: 'Resource cleanup sketches', text: 'defer <name> inserts a free call around the tracked closing scope and before tokens containing return. deferc inserts a command fragment in similar positions. Scope handling depends on whitespace tokens and brace matching.' },
      { title: 'Expression and declaration rewrites', text: '??= expands to a conditional expression, ?. builds a NULL-checked pointer chain, and @Autowired emits malloc plus a null check. The foreach-like form iterates a char pointer; generic declarations are copied from header templates and specialized by textual substitution.' },
      { title: 'Preserve originals and reveal transformed output', text: 'The build step saves copies of the supplied source and header, then swap() restores the originals and leaves transformed files under dot-prefixed names.' }],
    installation: {
      intro: 'The repository is a Rust 2024 binary project with Cargo and one lazy_static dependency.',
      commands: [
        { label: '01 / CLONE THE PROJECT', code: 'git clone https://github.com/IhitplayzYT/PreRustC.git\ncd PreRustC' },
        { label: '02 / BUILD THE TOOL', code: 'cargo build --release' },
        { label: '03 / PREPARE A PAIRED INPUT', code: 'sample.c\nsample.h' }
      ],
      note: 'Use a backed-up sample directory.'
    },
    usage: {
      heading: 'Trace an extension from sample to output.',
      intro: '',
      commandLabel: 'SAMPLE EXTENSION SHAPES',
      command: 'defer resource;\nvalue ??= fallback;\nresult = pointer?.member?.value;\nfor character in "text" { ... }\n@Autowired struct Record * record;\nstruct Vector<int> item;',
      after: 'The accepted forms are spacing-sensitive because input is split by whitespace.'
    }
  }, {
    name: 'CStaM',
    slug: 'cstam',
    sinSlug: 'zeta',
    subtitle: 'CStaM project',
    description: 'CStaM generates explicit state structures and polling routines for C functions marked async.',
    stack: ['Rust', 'C', 'Code Generation', 'State Machines', 'Async'],
    repository: 'https://github.com/IhitplayzYT/CStaM',
    overviewHeading: 'Turn async calls into explicit state.',
    steps: [{ title: 'Mark asynchronous functions', text: 'Write C function declarations with the async marker so the current scanner can identify the function names and bodies.' },
      { title: 'Find the call sequence', text: 'The project looks for calls to other marked async functions and derives waiting states and persistent values from the function body.' }],
    highlights: [{ title: 'Zeta: make state transitions explicit', text: 'It now sits beside YFSpectex, which parses state invariants and operation contracts.' }],
    installation: {
      intro: 'CStaM is a Rust 2024 command-line project. Use a compatible Rust toolchain to build it from the repository.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/CStaM.git\ncd CStaM' },
        { label: '02 / BUILD THE TOOL', code: 'cargo build --release' },
        { label: '03 / SCAN THE EXAMPLE', code: 'cargo run --release -- test.c' }
      ],
      note: 'The example demonstrates the async-function shape the project is exploring.'
    },
    usage: {
      heading: 'Explore the generated polling structure.',
      intro: 'Pass a C source file containing async-marked functions. Use debug mode to print the parsed command-line target list as well as the generated declarations and poll routines.',
      commandLabel: 'PRINT GENERATOR DETAILS',
      command: 'cargo run --release -- --debug test.c',
      after: ''
    }
  }, {
    name: 'Consensmones',
    slug: 'consensmones',
    sinSlug: 'xi',
    subtitle: 'A seeded Rust simulation of distributed consensus through proposal diffusion and local reinforcement.',
    description: 'Consensmones models each node as a cell carrying concentrations for competing proposals. Neighbor messages spread those concentrations while positive feedback, inhibition, and decay shape local decisions. The simulation supports ring, fully connected mesh, and branching snowflake topologies, configurable acceptance and withdrawal thresholds, stale-message expiry, and optional cell aging.',
    stack: ['Rust', 'Distributed Systems', 'Network Simulation', 'Diffusion Model'],
    repository: 'https://github.com/IhitplayzYT/Consensmones',
    overviewHeading: 'Watch local signals form a shared decision.',
    steps: [{ title: 'Seed a network', text: 'Choose the number of cells, a reproducible random seed, and a ring, mesh, or snowflake topology. Each cell starts with a proposal and its own concentration map.' },
      { title: 'Spread and update signals', text: 'On each tick, cells share their latest state with neighbors and combine the neighbor mean with self-reinforcement, competition inhibition, and signal decay.' },
      { title: 'Read the outcome', text: 'A cell accepts a proposal above the acceptance threshold and can withdraw it below a separate lower threshold.' }],
    highlights: [{ title: 'Three network shapes', text: 'Compare a ring, a fully connected mesh, and a branching snowflake tree with configurable depth.' },
      { title: 'Tunable concentration dynamics', text: 'Adjust diffusion, reinforcement, inhibition, decay, acceptance and drop thresholds, and how long cached neighbor states remain valid.' },
      { title: 'Order-independent tick updates', text: 'Each simulation step takes a snapshot of cell states before updating, so a node does not observe a neighbor’s partially updated value from the same tick.' },
      { title: 'Repeatable and failure-aware runs', text: 'A seed controls proposal assignment and optional cell lifetimes. Enable cell death to explore how aging nodes affect the remaining consensus process.' }],
    installation: {
      intro: 'Build it with a Rust toolchain that supports the 2024 edition.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Consensmones.git\ncd Consensmones' },
        { label: '02 / BUILD THE SIMULATOR', code: 'cargo build --release' },
        { label: '03 / RUN A SEEDED NETWORK', code: 'cargo run --release -- --nodes 30 --ticks 200 --topology ring --seed 1' }
      ],
      note: 'Use --help to see all simulation parameters and their default values.'
    },
    usage: {
      heading: 'Compare a different network shape.',
      intro: 'Choose the topology and experiment with its size and diffusion settings. The program reports its tick count, living and decided cells, consensus status, and counts by accepted proposal.',
      commandLabel: 'RUN A SNOWFLAKE WITH AGING CELLS',
      command: 'cargo run --release -- \\\n  --nodes 4 --depth 3 --ticks 300 \\\n  --topology snowflake --seed 7 --death',
      after: 'For a snowflake, --nodes is the branching factor and --depth determines the number of levels. The random seed makes the initial proposal assignment and cell lifetimes repeatable.'
    }
  }, {
    name: 'DBit',
    slug: 'dbit',
    sinSlug: 'rho',
    subtitle: 'A Rust database snapshot and branching project inspired by Git.',
    description: 'DBit connects to SQLite, MySQL, and PostgreSQL containers and stages selected schema, table data, user metadata, and index information into local snapshots. It records those snapshots in trees and parent-linked commits, with commands for initialization, staging, committing, branching, status, diff, and checkout.',
    stack: ['Rust', 'SQLite', 'MySQL', 'PostgreSQL', 'Database Snapshots', 'Version Control'],
    repository: 'https://github.com/IhitplayzYT/DBit',
    overviewHeading: 'Give database changes a branching history.',
    steps: [{ title: 'Describe database containers', text: 'Create a config.dbio file that names supported database connections and lists the schemas or tables you plan to initialize and monitor.' },
      { title: 'Stage database entities', text: 'Use add to capture selected table schemas, rows, user metadata, indexes, or whole tables for a configured container.' },
      { title: 'Commit a snapshot', text: 'Commit groups staged entities into per-container database snapshots, records them in a tree, and advances the current branch to a new commit object.' }],
    highlights: [{ title: 'Several database adapters', text: 'The source includes connection and query adapters for SQLite, MySQL, and PostgreSQL.' },
      { title: 'Entity-level staging', text: 'Select schema, data, user metadata, indexes, or complete tables; choose a container when a configuration defines more than one.' },
      { title: 'Local repository objects', text: 'The object model includes file blobs, database snapshots, tree objects, commits, and branch references stored under a local .DBit directory.' }],
    installation: {
      intro: 'DBit is a Rust 2024 command-line application. Build it with a compatible Rust toolchain and configure database credentials in your own config.dbio file before staging live entities.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/DBit.git\ncd DBit' },
        { label: '02 / BUILD THE COMMAND', code: 'cargo build --release' },
        { label: '03 / INITIALIZE A LOCAL REPOSITORY', code: 'cargo run --release -- init --config=config.dbio --author="Your Name"' }
      ],
      note: 'The checked-in config.dbio is an example. Replace its connection settings with values for databases you control before using database staging commands.'
    },
    usage: {
      heading: 'Stage, then commit a database change.',
      intro: 'After initializing a DBit repository from a valid config.dbio, choose a configured container, stage the entities to capture, and create a commit with a short message.',
      commandLabel: 'CAPTURE A SCHEMA SNAPSHOT',
      command: 'cargo run --release -- add --container=local_cache SCHEMA=.\ncargo run --release -- commit "Record current schema"\ncargo run --release -- status',
      after: 'The local_cache container name must match your configuration.'
    }
  }, {
    name: 'Quboid',
    slug: 'quboid',
    sinSlug: 'rho',
    kind: 'library',
    language: 'Rust',
    collectionLabel: 'SOURCE MODULES',
    apiItemLabel: 'DECLARED SOURCE ITEMS',
    subtitle: 'A Rust data-management library project combining a task scheduler, MySQL wrapper, HTTP cache connector, file-backed object store, and Axum routes.',
    description: 'Its source declares a root Qube orchestrator plus scheduler, metadata, format parser, Rustis-compatible cache, MySQL wrapper, DataLake, and HTTP route types. The searchable reference catalogs the source-declared items and marks the module visibility boundary.',
    stack: ['Rust', 'Tokio', 'Axum', 'MySQL', 'reqwest', 'Rustis-compatible Cache', 'Object Storage'],
    repository: 'https://github.com/IhitplayzYT/Quboid',
    dependencyLabel: 'CARGO PACKAGE',
    dependencySnippet: '[package]\nname = "Quboid"\nedition = "2024"\n\n[dependencies]\nuuid = { version = "1", features = ["v4", "v7", "serde"] }\nmysql = { version = "27", features = ["chrono"] }\nchrono = { version = "0.4", features = ["serde"] }\nserde = { version = "1", features = ["derive"] }\nserde_json = "1"\nrand = "0.10.2"\nregex = "1"\naxum = "0.8"\ntokio = { version = "1", features = ["full"] }\nreqwest = { version = "0.12", features = ["json"] }\nasync-trait = "0.1"',
    gettingStartedHeading: 'Understand the crate boundary first.',
    gettingStartedDescription: 'The source contains 108 declared public items indexed across Qube, scheduling and metadata types, database and cache helpers, object storage, and Axum handlers.',
    quickstartLabel: 'CREATE AND SUBMIT A QUBE',
    quickstartDescription: 'This commented sketch follows the source signature’s argument order.',
    quickstartSnippet: 'use Quboid::Qube;\nuse std::path::PathBuf;\n\n// Configure metadata, batch size, database, blob threshold, and object store.\nlet mut qube = Qube::new(\n    None,\n    100,\n    database_url,\n    1_048_576,\n    Some(PathBuf::from("./object_store")),\n);\n\n// Submit a payload and finalize the queued work.\nqube.submit(payload, None, None, None);\nqube.finalise().await;',
    apiDocPath: '/assets/docs/quboid-api.json',
    projectUpdate: {
      title: 'Submit work through the scheduler',
      text: 'Qube accepts tasks with priorities and format metadata, then coordinates their processing through PrioScheduler and the configured storage integrations.',
      code: '// Submit a task with its priority and data format.\ntask_cr.insert(\n    id, data, Some(CacheLayer::L1), priority, format\n);'
    }
  }, {
    name: 'QwRTO',
    slug: 'qwrto',
    sinSlug: 'rho',
    kind: 'library',
    language: 'Python',
    collectionLabel: 'SOURCE MODULES',
    apiItemLabel: 'PUBLIC SOURCE ITEMS',
    subtitle: 'A Python retrieval-augmented search library for ingesting documents, building RAPTOR hierarchies, and combining dense, late-interaction, and image-text retrieval.',
    description: 'QwRTO loads PDF, DOCX, code, and common text formats; builds overlapping word chunks and summary-parent levels; and indexes dense sentence embeddings, ColBERT token vectors, and CLIP text/image vectors in paired Qdrant collections. Query retrieval fuses hierarchy-level dense results with ColBERT and CLIP rankings, applies the selected identity filter, optionally cross-encoder reranks, and formats source/page context for an answer model. This project sits beside DBit and Quboid under Rho: all three organize stored data, while QwRTO adds semantic indexing and retrieval.',
    stack: ['Python', 'Qdrant', 'RAPTOR', 'Sentence Transformers', 'ColBERTv2', 'CLIP', 'FastEmbed', 'LangChain'],
    repository: 'https://github.com/IhitplayzYT/QwRTO',
    dependencyLabel: 'PYTHON REQUIREMENTS',
    dependencySnippet: 'PyMuPDF>=1.23.5\npython-docx>=1.1.0\nlangchain-ollama\nlangchain\nfastembed>=0.7.0\nqdrant-client>=1.10.0\nsentence-transformers',
    gettingStartedHeading: 'Index first, then retrieve cited context.',
    gettingStartedDescription: 'The source API exposes QwRTO for indexing and retrieval, Document loaders for PDF/DOCX/text, RAPTOR configuration and nodes, model settings, reranking, and evaluation helpers. The live search catalog groups 129 source-level APIs by module and class, with fields and methods kept together. Recreating a collection deletes its current indexed data.',
    quickstartLabel: 'INDEX AND SEARCH WITHOUT ANSWER GENERATION',
    quickstartDescription: 'This source-aligned flow creates the local Qdrant collections, loads a document directory, and returns a context string with source labels.',
    quickstartSnippet: 'from src.api import QwRTO\n\n# Identity is written into every point and used to scope retrieval.\nqwrto = QwRTO(\n    identity="team-reader",\n    collection_name="team_docs",\n    directory="./documents",\n    vector_dim=384,\n)\n\n# Index supported PDF, DOCX, and text/code files in the directory.\nindexed = qwrto.index_directory(recursive=True)\nprint(f"Indexed {indexed} nodes and images")\n\nresult = qwrto.retrieve("What does the report say about costs?", top_k=8)\nprint(result.context)  # includes source and page labels\n',
    apiDocPath: '/assets/docs/qwrto-api.json',
    projectUpdate: {
      title: 'A small, scoped retrieval evaluation is included',
      text: 'The repository records a deterministic 30-question HotpotQA subset containing 15 bridge and 15 comparison questions over 299 pooled article titles.',
      code: '30 selected hard questions  /  299 pooled source titles\nRetrieval-only: Recall@10 0.933 · MRR 0.911 · nDCG@10 0.848\nRecorded identity leaks: 0'
    }
  }, {
    name: 'DfPr',
    slug: 'dfpr',
    sinSlug: 'mu',
    kind: 'library',
    subtitle: 'A Rust dataframe library that brings Polars loading, typed columns, preprocessing, and tensor conversion into one API.',
    description: 'DfPr wraps Polars with an owned DataValue and DataColumn interface, CSV and first-worksheet Excel loading, dataframe transforms, joins, grouping, category encoding, scaling, train/test splitting, and conversion to the sibling TZoR tensor crate.',
    stack: ['Rust', 'Polars', 'Calamine', 'TZoR', 'DataFrames', 'Tensor Conversion'],
    repository: 'https://github.com/IhitplayzYT/DfPr',
    language: 'Rust',
    dependencyLabel: 'LOCAL CRATE DEPENDENCIES',
    gettingStartedHeading: 'Start with a typed frame.',
    gettingStartedDescription: 'Add the DfPr checkout and its sibling TZoR dependency to your workspace.',
    dependencySnippet: '[dependencies]\nDfPr = { path = "../DfPr" }\nTensors = { path = "../TZoR" }\n\n# DfPr itself expects TZoR beside its checkout.',
    quickstartLabel: 'Create a dataframe from columns',
    quickstartDescription: 'Build two typed columns, construct the frame, then inspect its dimensions and column names.',
    projectUpdate: {
      title: 'The reference now follows the source API.',
      text: 'The searchable reference groups 146 public items across the dataframe, conversion, I/O, types, preprocessing, and error modules.'
    },
    apiDocPath: '/assets/docs/dfpr-api.json',
    quickstartSnippet: 'use DfPr::dataframe::DataFrame;\nuse DfPr::types::{DataColumn, DataValue};\n\nfn main() -> Result<(), Box<dyn std::error::Error>> {\n    let frame = DataFrame::from_columns(vec![\n        DataColumn::new("name", vec![\n            DataValue::String("Ada".into()),\n            DataValue::String("Linus".into()),\n        ]),\n        DataColumn::new("score", vec![\n            DataValue::Float64(98.0),\n            DataValue::Float64(91.0),\n        ]),\n    ])?;\n\n    println!("shape: {:?}", frame.shape());\n    println!("columns: {:?}", frame.cols());\n    Ok(())\n}'
  }, {
    name: 'Ratatoskr',
    slug: 'ratatoskr',
    sinSlug: 'mu',
    subtitle: 'A Rust terminal workspace for journals, notes, tasks, calendar events, personal finance, and focus sessions.',
    description: 'Ratatoskr brings several personal workflows into one Ratatui application, with MySQL persistence for journals, notes, todos, calendars, ledger entries, and shared tags. Its models cover moods, priorities, due dates, recurrence, pinned notes, transaction categories, color themes, keyboard editing, and a Pomodoro timer.',
    stack: ['Rust', 'Ratatui', 'Crossterm', 'MySQL', 'Tokio', 'Ropey', 'rust_decimal', 'Frankfurter API'],
    repository: 'https://github.com/IhitplayzYT/Ratatoskr',
    overviewHeading: 'Bring the day into one terminal workspace.',
    steps: [{ title: 'Open the eight-page workspace', text: 'The navigation model includes Home, Journal, Note, Todo, Calendar, Finance, Pomodoro, and Settings. The terminal loop routes key and mouse events into page-specific editors and list or calendar interactions.' },
      { title: 'Organize personal records', text: 'Journal entries carry mood, member, topic, timestamps, and tags. Notes add pinned and favorite states; todos add completion, priority, due dates, and tags; calendar events carry duration, recurrence, and color.' },
      { title: 'Track a ledger with decimal amounts', text: 'The finance model stores credit, debit, and blocked transactions using rust_decimal, computes a balance, and supports recurring entries. Currency conversion obtains a USD-based rate table from Frankfurter and maps supported currency codes.' },
      { title: 'Persist the workspace in MySQL', text: 'Startup initializes tables and loads tags, journals, notes, todos, calendar entries, and ledger transactions into application state.' }],
    highlights: [{ title: 'Mu: many records, one view', text: 'Mu’s association with reducing many things to a single view matches Ratatoskr’s central idea: journals, notes, tasks, events, finance, and focus sessions share one terminal workspace.' },
      { title: 'Shared tags across record types', text: 'Journal, note, and todo models can carry colored tags; the schema stores tag definitions and join tables so those records can refer to a common tag set.' },
      { title: 'Keyboard-driven editing and navigation', text: 'The app includes page navigation, mouse handling, a Rope-based text buffer, normal and Vim editor modes, and dedicated input state for its task, calendar, finance, journal, and note views.' },
      { title: 'Database setup and reset', text: 'The CLI can initialize the application tables and clear them before a fresh setup.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / BUILD THE RUST APPLICATION', code: 'cargo build --release' },
        { label: '02 / CONFIGURE A LOCAL MYSQL CONNECTION', code: 'export DB_USER="your-local-user"\nexport DB_PASSWD="your-local-password"\nexport DB_NAME="your-local-database"' },
        { label: '03 / START THE TERMINAL WORKSPACE', code: 'cargo run --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Move between personal records and recurring routines.',
      intro: '',
      commandLabel: 'WORKSPACE MAP',
      command: 'Journal  /  mood, topic, member, tags\nNotes    /  long-form text, pinned, favorite\nTodos    /  priority, due date, completion\nCalendar /  dated events, duration, recurrence\nFinance  /  credit, debit, blocked, recurrence\nPomodoro /  in-memory focus timer\nSettings /  theme, editor mode, display preferences',
      after: ''
    }
  }, {
    name: 'DNS_Resolver',
    slug: 'dns-resolver',
    sinSlug: 'tau',
    subtitle: 'A small C program that builds DNS packets over UDP and prints parsed resource records with their TTLs.',
    description: 'DNS_Resolver encodes a domain into DNS wire-format labels, constructs a recursive A-record question, sends it over a POSIX UDP socket, and parses the response packet. Its answer parser can display A, AAAA, MX, TXT, CNAME, and GPOS records when present.',
    stack: ['C', 'POSIX Sockets', 'UDP', 'DNS', 'RFC 1035'],
    repository: 'https://github.com/IhitplayzYT/DNS_Resolver',
    overviewHeading: 'Follow a lookup from labels to records.',
    steps: [{ title: 'Encode a domain name', text: 'The program splits a hostname into DNS labels, prefixes each label with its byte length, and terminates the encoded question name.' },
      { title: 'Send a recursive A query', text: 'It fills the DNS header and IN-class A question, then sends the packet through a UDP socket to 8.8.8.8 on port 53.' },
      { title: 'Walk the response', text: 'The parser reads question and answer counts, follows compressed-name pointers, and formats supported resource-record data with its TTL.' }],
    highlights: [{ title: 'Packet-level implementation', text: 'Builds the DNS header and question structures directly and sets the recursion-desired flag.' },
      { title: 'Compressed-name decoding', text: 'Handles DNS name pointers while reading question names and names embedded in records such as MX and CNAME.' },
      { title: 'Several answer formats', text: 'Formats IPv4 and IPv6 addresses, mail exchanges, text, canonical-name aliases, and geographic-position records from the answer section.' },
      { title: 'A-record lookup over UDP', text: 'The resolver builds an IN-class A question and sends it to a DNS server over a POSIX UDP socket.' }],
    installation: {
      intro: 'Build on Linux or another POSIX-like system with GCC and Make.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/DNS_Resolver.git\ncd DNS_Resolver' },
        { label: '02 / BUILD THE RESOLVER', code: 'make' },
        { label: '03 / REMOVE BUILD OUTPUTS', code: 'make clean' }
      ],
      note: 'The Makefile targets C2x and produces the DNS_Resolver executable.'
    },
    usage: {
      heading: 'Trace a single domain lookup.',
      intro: 'Pass one hostname as the program argument. Each execution sends a single UDP query and prints the question name followed by the supported answer records received.',
      commandLabel: 'QUERY A DOMAIN',
      command: './DNS_Resolver example.org',
      after: 'The current implementation always sends an A-record query to 8.8.8.8:53.'
    }
  }, {
    name: 'EzpeR',
    slug: 'ezper',
    sinSlug: 'eta',
    subtitle: 'ESP32 firmware for a low-power e-ink reader that fetches rendered EPUB pages from a Raspberry Pi server.',
    description: 'EzpeR drives a 296 × 128 monochrome e-paper display and reads pages rendered by a companion Raspberry Pi service. The firmware discovers the host over mDNS, downloads fixed-size bitmap pages over HTTP, resumes the last-read book, and accepts navigation from a joystick, two rotary encoders, and a slider. EPUB parsing and page rendering happen on the server; this repository is the ESP32 display and input client.',
    stack: ['C++', 'ESP32', 'PlatformIO', 'Arduino', 'GxEPD2', 'Wi-Fi', 'mDNS'],
    repository: 'https://github.com/IhitplayzYT/EzpeR',
    overviewHeading: 'A book page, sent straight to e-paper.',
    steps: [{ title: 'Find the companion server', text: 'The ESP32 joins a 2.4 GHz Wi-Fi network, starts mDNS as esp32reader, and looks up the configured ebookserver hostname.' },
      { title: 'Restore or browse', text: 'On startup, the client requests the saved book and page.' },
      { title: 'Fetch and display pages', text: 'The firmware requests 296 × 128, 1-bit bitmap data over HTTP, checks for the expected 4,736 bytes, then refreshes the e-paper display.' }],
    highlights: [{ title: 'Hardware input options', text: 'Debounced push buttons and rotary encoders are handled through interrupt flags; joystick axes and the slider are sampled in the main loop.' },
      { title: 'Reader and settings modes', text: 'Navigate pages, open a book browser, enter settings, and send dither-threshold changes to the server.' }],
    installation: {
      intro: 'Build with PlatformIO for an ESP32 DOIT DevKit V1 or compatible board and the 2.9-inch GxEPD2_290_T94_V2 display. A compatible Raspberry Pi reader service must be available on the same network.',
      commands: [
        { label: '01 / CLONE THE FIRMWARE', code: 'git clone https://github.com/IhitplayzYT/EzpeR.git\ncd EzpeR' },
        { label: '02 / CONFIGURE DEVICE CREDENTIALS', code: 'edit lib/credentials.hpp with your Wi-Fi SSID and password' },
        { label: '03 / BUILD AND FLASH', code: 'pio run\npio run --target upload' },
        { label: '04 / OPEN SERIAL OUTPUT', code: 'pio device monitor' }
      ],
      note: 'Check lib/consts.hpp against your wiring. The default backend hostname is ebookserver.local, and the Pi service must implement the documented bitmap and navigation endpoints.'
    },
    usage: {
      heading: 'Read through the server-backed display.',
      intro: 'After flashing, the device connects to Wi-Fi and tries to restore the last-read page. Use the joystick or encoder controls to turn pages, open the book list, and navigate the server-rendered settings menu.',
      commandLabel: 'BACKEND REQUESTS USED BY THE CLIENT',
      command: 'GET  /last_read\nGET  /books\nGET  /books/{id}/page/{page}\nGET  /books/{id}/page/{page}/next\nGET  /books/{id}/page/{page}/prev\nPOST /menu/settings/nav\nPOST /settings/dither_threshold_delta',
      after: 'The device expects HTTP over the local Wi-Fi network and raw 4,736-byte page bitmaps.'
    }
  }, {
    name: 'PieZo',
    slug: 'piezo',
    sinSlug: 'eta',
    subtitle: 'A Raspberry Pi ebook server that paginates EPUB content into fixed-size monochrome bitmaps for an ESP32 e-paper reader.',
    description: 'PieZo is the server-side companion to EzpeR. It reads EPUB spine documents, extracts headings, paragraphs, styled text runs, and images, lays them out onto 296 × 128 grayscale pages, applies Floyd–Steinberg dithering, and packs each page as a 4,736-byte one-bit bitmap. Flask routes expose book discovery, page navigation, last-read state, bookmarks, and a rendered settings menu. The server advertises ebookserver.local with mDNS and caches rendered pages on disk.',
    stack: ['Python', 'Flask', 'Pillow', 'EbookLib', 'BeautifulSoup', 'Zeroconf', 'EPUB', 'E-paper'],
    repository: 'https://github.com/IhitplayzYT/PieZo',
    overviewHeading: 'Render a book for a smaller page.',
    steps: [{ title: 'Discover books on the server', text: 'The service scans its books directory for EPUB files and returns each filename with the title and author metadata when available.' },
      { title: 'Read the EPUB spine', text: 'EbookLib loads document items in spine order. BeautifulSoup extracts heading and paragraph text, bold and italic runs, and image references into an ordered block list.' },
      { title: 'Lay out one e-paper page', text: 'The paginator measures word runs against a 296 × 128 canvas and current font and margin settings. Text and scaled images become drawing operations; the rendered grayscale page is dithered and packed into 4,736 bytes.' },
      { title: 'Navigate and adjust the reader', text: 'HTTP routes provide book lists, page/next/previous access, last-read state, bookmarks, and a bitmap settings menu. A Zeroconf advertisement makes the service discoverable to the companion ESP32 client.' }],
    highlights: [{ title: 'Eta: one reader across device and server', text: 'PieZo and EzpeR form the two halves of the same e-book reader: PieZo parses and renders EPUB on a Raspberry Pi, while EzpeR fetches the compact pages and displays them on ESP32 e-paper. Keeping them together makes the architecture easy to follow.' },
      { title: 'Fixed-format monochrome output', text: 'Every page is 296 × 128 pixels, one bit per pixel, for exactly 4,736 bytes. Floyd–Steinberg dithering converts the grayscale text and images into a compact display buffer.' },
      { title: 'Lazy pagination and render cache', text: 'The server parses a book on first access, lays out pages as requested, and stores rendered bitmap files. Cache names include render-affecting settings so updated typography can produce a distinct page image.' },
      { title: 'Reader controls and persistence', text: 'The settings tree covers body font size, brightness through a dithering threshold offset, margins, and default bold. Config JSON also stores button mappings, bookmarks, and the last-read position.' },
      { title: 'Rendering scope', text: 'The parser handles spine documents and extracts headings, paragraphs, inline bold/italic styling, and images.' }],
    installation: {
      intro: 'Run the Python service with Flask, EbookLib, BeautifulSoup, Pillow, Zeroconf, and the DejaVu fonts referenced by the renderer.',
      commands: [
        { label: '01 / PREPARE A PYTHON ENVIRONMENT', code: 'python3 -m venv .venv\nsource .venv/bin/activate' },
        { label: '02 / INSTALL PYTHON REQUIREMENTS', code: 'pip install -r requirements.txt' },
        { label: '03 / ADD EPUB BOOKS', code: 'books/\n  your-book.epub' }
      ],
      note: 'The service exposes its reader routes over HTTP and advertises ebookserver.local with mDNS.'
    },
    usage: {
      heading: 'Let the display client request pages.',
      intro: 'EzpeR discovers the server over mDNS, lists the available books, fetches the last-read position, and requests a raw page bitmap as the reader advances.',
      commandLabel: 'CLIENT AND SERVER CONTRACT',
      command: 'Raspberry Pi / PieZo\n  EPUB spine + text + images\n       ↓ paginate, render, dither\n  296 × 128 one-bit page (4,736 bytes)\n       ↓ local-network HTTP\nESP32 / EzpeR\n  fetch, decode, display on e-paper',
      after: 'The repository includes a sample EPUB and a matching 4,736-byte bitmap cache artifact.'
    }
  }, {
    name: 'FFsynTh',
    slug: 'ffsynth',
    sinSlug: 'omega',
    subtitle: 'A Rust terminal spectrum visualizer with live input selection, stereo display, and adjustable frequency bars.',
    description: 'FFsynTh captures samples from a selected CPAL audio input, feeds them through lock-protected ring buffers, and computes 1,024-point FFT frames with a Hann window. A Ratatui interface draws a smoothed spectrum, with optional left/right channels, interpolated bar colors, and controls for bar count, amplification, and rise/fall response.',
    stack: ['Rust', 'CPAL', 'rustfft', 'ringbuf', 'Ratatui', 'Crossterm'],
    repository: 'https://github.com/IhitplayzYT/FFsynTh',
    overviewHeading: 'Listen for the shape inside the sound.',
    steps: [{ title: 'Choose an audio input', text: 'The terminal presents available CPAL hosts, followed by input devices exposed by the chosen host. Select a device to start its input stream.' },
      { title: 'Turn samples into a spectrum', text: 'Audio is placed into mono or separate left/right ring buffers. A worker drains sample batches, applies a Hann window, and runs a forward FFT before updating smoothed bar values.' },
      { title: 'Tune the live display', text: 'The TUI renders mono or split stereo bars and lets you adjust bar count, amplification, and rise/fall speeds while it runs.' }],
    highlights: [{ title: 'Frequency-focused identity', text: 'Omega’s angular-frequency meaning directly matches the FFT spectrum this tool visualizes.' },
      { title: 'Stereo and mono paths', text: 'Separate processing functions consume stereo channels independently or average paired samples for a mono spectrum.' },
      { title: 'Interactive controls', text: 'Tab and BackTab select control groups; arrow keys change bar count, amplification, and response speeds, while T toggles stereo and Q exits.' },
      { title: 'Host audio sources', text: 'CPAL input devices provide the live samples; a host loopback device can expose system playback as an input source.' }],
    installation: {
      intro: 'Build the Rust binary with Cargo on a system that has a supported CPAL audio backend and an input or loopback device available.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/FFsynTh.git\ncd FFsynTh' },
        { label: '02 / BUILD', code: 'cargo build --release' },
        { label: '03 / RUN', code: 'cargo run --release -- --help' }
      ],
      note: 'The project enables CPAL’s PipeWire feature. Availability of other hosts depends on the target system and installed audio libraries.'
    },
    usage: {
      heading: 'Shape a live spectrum from an input stream.',
      intro: 'The current parser accepts equals-form options. Choose the audio host and device in the TUI, then adjust the display from the keyboard.',
      commandLabel: 'START WITH A STEREO SPECTRUM',
      command: 'cargo run --release -- --n_bars=24 --amplification=0.8 --stereo',
      after: 'Use Tab or BackTab to change the active control group, Left/Right to adjust bars or fall speed, Up/Down to adjust amplification or rise speed, T to switch stereo mode, and Q to quit.'
    }
  }, {
    name: 'FMaT',
    slug: 'fmat',
    sinSlug: 'delta',
    subtitle: 'A keyboard-driven Python workbench for finding, correcting, tagging, and renaming MP3 files.',
    description: 'FMaT reads current title and artist tags, builds a search query from tags or the filename, and searches iTunes and MusicBrainz. You can compare results, edit metadata, choose version identifiers, and preview the output filename before applying the changes. The app writes ID3 title and artist fields, then renames the MP3 while avoiding an existing destination name.',
    stack: ['Python', 'Textual', 'Mutagen', 'iTunes Search API', 'MusicBrainz', 'ID3'],
    repository: 'https://github.com/IhitplayzYT/FMaT',
    overviewHeading: 'Bring order to an unruly music folder.',
    steps: [{ title: 'Compare catalog matches', text: 'Search iTunes and MusicBrainz together. Results are combined and deduplicated, with requests handled asynchronously; upcoming file searches and available cover art are prefetched.' }],
    highlights: [{ title: 'Two catalog sources', text: 'Searches the iTunes song catalog and MusicBrainz recordings, showing title, artist, album, and source for each match.' },
      { title: 'Keyboard-first Textual interface', text: 'Separate panes organize files, search, results, title, artist, identifiers, custom identifiers, and apply/skip controls.' },
      { title: 'Consistent names', text: 'Builds a filename from normalized title, artist, and selected identifiers, joining multiple artists with + and identifiers with _. A numeric suffix avoids overwriting an existing file.' },
      { title: 'MP3-focused and local', text: 'Edits MP3 ID3 title and artist fields.' },
      { title: 'Optional cover art', text: 'Pillow and textual-image can render artwork from search results inside the terminal interface.' }],
    installation: {
      intro: 'Use Python 3.10 or newer in a terminal that supports Textual. The dependency list includes the optional cover-art packages.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/FMaT.git\ncd FMaT' },
        { label: '02 / CREATE AN ENVIRONMENT', code: 'python -m venv .venv\nsource .venv/bin/activate' },
        { label: '03 / INSTALL DEPENDENCIES', code: 'python -m pip install -r requirements.txt' }
      ],
      note: 'Tag writing and renaming are applied to the selected local MP3 files.'
    },
    usage: {
      heading: '',
      intro: 'Start with a directory, or pass one MP3 path.',
      commandLabel: 'OPEN A MUSIC FOLDER',
      command: 'python mp3tagger.py ~/Music/Unsorted --recursive',
      after: 'Use the search field or F5 to fetch matches, edit the title and artist, select identifiers, and inspect the filename preview. Ctrl+S or F2 applies the current change and advances; Ctrl+N or F3 skips it.'
    }
  }, {
    name: 'FineGiT',
    slug: 'finegit',
    sinSlug: 'sigma',
    subtitle: 'A Rust command-line Git workflow experiment with a Ratatui commit-history browser.',
    description: 'FineGiT combines an Git command workflow with a terminal commit graph. Its history view reads commits, branch labels, authors, dates, and parent hashes, then lets you move through a colored graph and inspect the selected commit.',
    stack: ['Rust', 'Git', 'Ratatui', 'Crossterm'],
    repository: 'https://github.com/IhitplayzYT/FineGiT',
    overviewHeading: 'Follow the accumulation of a repository’s history.',
    steps: [{ title: 'Read the commit graph', text: 'FineGiT asks Git for all commit records, then looks up branch containment and parent hashes to assign graph columns and branch colors.' },
      { title: 'Inspect a selected commit', text: 'The TUI places the history beside a details pane showing the selected commit hash, author, date, message, and branch names.' },
      { title: 'Move through history', text: 'Use Up and Down to change the selected commit and Q to leave the graph view.' }],
    highlights: [{ title: 'Sigma: accumulated history', text: 'Sigma’s archive mythology centers on accumulation, which fits FineGiT’s view of commits collected across repository history.' },
      { title: 'Branch-aware graph view', text: 'Branch names receive stable colors during rendering, while parent hashes guide each commit’s graph column.' },
      { title: 'Workflow experiments', text: 'The command path includes Git initialization, direct Git argument forwarding, optional remote and commit setup, conditional path handling, and a content-slice workflow.' }],
    installation: {
      intro: 'Build with Rust and Cargo.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/FineGiT.git\ncd FineGiT' },
        { label: '02 / BUILD', code: 'cargo build --release' },
        { label: '03 / OPEN THE HISTORY VIEW', code: 'cargo run --release -- --graph' }
      ],
      note: 'The graph view provides an interactive entry point for exploring the network.'
    },
    usage: {
      heading: 'Browse commits from the current repository.',
      intro: 'Run the read-oriented graph mode inside a Git repository to inspect its available commit history.',
      commandLabel: 'OPEN THE COMMIT GRAPH',
      command: 'cargo run --release -- --graph',
      after: 'Move with Up and Down and press Q to exit.'
    }
  }, {
    name: 'FuZzle',
    slug: 'fuzzle',
    sinSlug: 'xi',
    subtitle: 'A Rust project for modeling strategic payoffs with deterministic and triangular fuzzy values.',
    description: 'FuZzle is a command-line game-theory tool with player and strategy profiles, deterministic payoffs, triangular-distribution sampling, and a unilateral-deviation Nash check. Its parser recognizes [PLAYERS] and [STRATEGIES] sections, and the CLI accepts a specification path.',
    stack: ['Rust', 'Game Theory', 'Triangular Distributions', 'CLI'],
    repository: 'https://github.com/IhitplayzYT/FuZzle',
    overviewHeading: 'Explore decisions under uncertain payoffs.',
    steps: [{ title: 'Describe a game', text: 'The project reads a text file with [PLAYERS] and [STRATEGIES] sections and parses player names alongside scalar or parenthesized payoff values.' },
      { title: 'Represent uncertain rewards', text: 'Strategy includes deterministic values and fuzzy minimum/average/maximum triples; fuzzy rewards use a triangular sampler.' },
      { title: 'Check strategic stability', text: 'The model contains strategy-profile generation and a Nash check that compares each player’s payoff against unilateral alternatives.' }],
    highlights: [{ title: 'Xi: uncertain outcomes', text: 'Xi represents stochastic quantities in the portfolio mythology, matching FuZzle’s triangular sampling of uncertain payoffs.' },
      { title: 'Deterministic and fuzzy values', text: 'A Strategy enum represents either a fixed payoff or a triangular distribution, including a two-bound form whose midpoint becomes the mode.' }],
    installation: {
      intro: 'Build with the Rust 2021 toolchain and Cargo.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/FuZzle.git\ncd FuZzle' },
        { label: '02 / BUILD', code: 'cargo build --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Pass a game specification to the project.',
      intro: 'The current CLI accepts a path using an equals-form option and can print parsed arguments in debug mode.',
      commandLabel: 'RUN AGAINST A SPECIFICATION FILE',
      command: 'cargo run --release -- --path=game.txt --debug',
      after: ''
    }
  }, {
    name: 'GradiCulaR',
    slug: 'gradicular',
    sinSlug: 'phi',
    highlights: [{ title: 'Phi: gradients as a mathematical structure', text: 'It joins TZoR and NieR as a numerical-computing library project.' }],
    kind: 'library',
    subtitle: 'A Rust autograd and tensor library with vector operations and seeded random sampling.',
    description: 'GradiCulaR stores one-dimensional f64 tensors in a process-global graph map, records elementwise addition nodes, and transfers gradients to immediate parents. It also contains a small Xoshiro256** generator with uniform and Box–Muller normal sampling.',
    stack: ['Rust', 'Autograd', 'Tensors', 'Xoshiro256**', 'Numerical Computing'],
    repository: 'https://github.com/IhitplayzYT/GradiCulaR',
    language: 'Rust',
    dependencyLabel: 'CARGOTOML',
    gettingStartedHeading: 'Explore the internal tensor operations.',
    gettingStartedDescription: '',
    dependencySnippet: '[package]\nname = "GradiCulaR"\nedition = "2024"\n\n[dependencies]\n# This crate uses the Rust standard library.',
    quickstartLabel: 'One-step addition gradient',
    quickstartDescription: 'Create two equal-length vectors, mark them for gradients, add them, and request the current single-edge backward pass.',
    apiDocPath: '/assets/docs/gradicular-api.json',
    quickstartSnippet: 'let x = Tensor::new(&[1.0, 2.0]);\nlet y = Tensor::new(&[3.0, 4.0]);\nx.requires_grad(true);\ny.requires_grad(true);\n\nlet sum = x.add(&y);\nsum.backward(); // Transfers gradients to the immediate inputs only.\n\nassert_eq!(sum.data(), vec![4.0, 6.0]);\nassert_eq!(x.grad(), Some(vec![1.0, 1.0]));'
  }, {
    name: 'GaniPy',
    slug: 'ganipy',
    sinSlug: 'xi',
    subtitle: 'A Python NLP experiment combining GPT-2 generation, sentence embeddings, and a transformer classifier.',
    description: 'GaniPy connects three model components: GPT-2 samples continuations, a MiniLM encoder mean-pools and normalizes text embeddings, and a custom TransformerEncoder classifier returns a binary score. Its CLI can train and save the classifier or pass generated text through a repeated generation-and-scoring loop.',
    stack: ['Python', 'PyTorch', 'Transformers', 'GPT-2', 'MiniLM', 'Polars', 'Hugging Face Datasets'],
    repository: 'https://github.com/IhitplayzYT/GaniPy',
    overviewHeading: 'Connect generation, embeddings, and classification.',
    steps: [{ title: 'Generate a continuation', text: 'The generator wraps GPT-2 with sampled decoding and carries the current text forward between iterations.' },
      { title: 'Build a text representation', text: 'The embedder uses a transformer encoder, attention-mask mean pooling, and L2 normalization to produce one vector for the input text.' },
      { title: 'Score and repeat', text: 'A custom transformer encoder and binary head score the embedding. The loop stores iteration history and can stop when the classifier’s human label exceeds its confidence threshold.' }],
    highlights: [{ title: 'Xi: sampled text and uncertain classification', text: 'Xi’s random-variable theme fits the project’s sampled GPT-2 continuations and confidence-based classifier loop.' },
      { title: 'Model composition', text: 'Keeps generation, embedding, classification, data preparation, and CLI handling in separate Python modules.' },
      { title: 'Trainable classifier', text: 'The training path embeds prepared examples, trains a transformer classifier with binary cross-entropy, and saves its state dictionary under models/.' }],
    installation: {
      intro: 'Use Python with the packages listed in requirements.txt. The first run may download GPT-2, MiniLM, and dataset artifacts from Hugging Face.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/GaniPy.git\ncd GaniPy' },
        { label: '02 / CREATE AN ENVIRONMENT', code: 'python3 -m venv .venv\nsource .venv/bin/activate' },
        { label: '03 / INSTALL DEPENDENCIES', code: 'python -m pip install -r requirements.txt' }
      ],
      note: 'PyTorch selects CUDA when available and otherwise uses CPU.'
    },
    usage: {
      heading: 'Run the project loop on sample text.',
      intro: 'The positional text argument starts inference; --max_iters controls the maximum number of generation-and-score rounds. The training mode accepts epoch, batch-size, and learning-rate options.',
      commandLabel: 'RUN A SHORT INFERENCE EXPERIMENT',
      command: 'python src/main.py "A short sample paragraph." --max_iters=3 --debug',
      after: 'Debug mode prints each generated iteration and the classifier score.'
    }
  }, {
    name: 'Generic_DS',
    slug: 'generic-ds',
    sinSlug: 'sigma',
    kind: 'library',
    subtitle: 'Generic_DS project',
    description: 'Generic_DS collects singly and doubly linked lists, a queue, stack, binary tree, integer binary search tree, hash-set project, and integer-array utilities. Several containers dispatch on a small set of runtime type flags.',
    stack: ['C', 'Header-only Library', 'Data Structures', 'Memory Management'],
    repository: 'https://github.com/IhitplayzYT/Generics_Data_Structure',
    language: 'C',
    collectionLabel: 'HEADERS',
    dependencyLabel: 'INCLUDE ONE HEADER',
    gettingStartedHeading: 'Choose one data structure header.',
    gettingStartedDescription: 'Values passed to list and queue nodes are generally stored as pointers, so keep the original values alive.',
    dependencySnippet: '#include "Singly_Linked_List.h"',
    quickstartLabel: 'Singly linked list',
    quickstartDescription: 'Create a list of caller-owned integers, inspect its length, reverse its links, and release the nodes.',
    apiDocPath: '/assets/docs/generic-ds-api.json',
    quickstartSnippet: '#include "Singly_Linked_List.h"\n\nint main(void) {\n    Node *head = NULL;\n    int first = 10, second = 20;\n\n    // The type argument is a zero-based index: 0 means int.\n    add_beggining(&head, &first, 0);\n    add_end(&head, &second, 0);\n\n    printf("length: %d\\n", list_length(head));\n    printlist(head);\n    reverse_list(&head);\n    dealloc_list(&head); // Frees nodes, not first or second.\n    return 0;\n}'
  }, {
    name: 'Godownloader',
    slug: 'godownloader',
    sinSlug: 'sigma',
    subtitle: 'A standard-library Go CLI for collecting HTTP(S) resources and base64 data URIs into local folders.',
    description: 'Godownloader accepts URL and destination-directory pairs, creates the destination directory, and writes each response to a filename derived from Content-Disposition or the URL path. It also decodes base64 data URIs and names those files from a SHA-256 digest.',
    stack: ['Go', 'net/http', 'Data URIs', 'SHA-256'],
    repository: 'https://github.com/IhitplayzYT/Godownloader',
    overviewHeading: 'Gather remote files into a local archive.',
    steps: [{ title: 'Pair a source with a folder', text: 'The CLI accepts one or more URL and destination-directory pairs and dispatches each pair to the download routine.' },
      { title: 'Resolve a filename', text: 'For HTTP responses it prefers a parsed Content-Disposition filename and falls back to the final URL path segment.' },
      { title: 'Write the resource', text: 'It creates the destination directory, checks for HTTP 200 responses, and streams the body into a local file. Base64 data URIs are decoded and assigned an extension from a small image MIME list.' }],
    highlights: [{ title: 'Sigma: gather and collect', text: 'Godownloader gathers remote files into local directories, fitting Sigma’s archive and accumulation theme.' },
      { title: 'Two input forms', text: 'Handles ordinary HTTP(S) URLs and base64 data URIs. Data-URI filenames are based on a SHA-256 hash of the encoded payload.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Godownloader.git\ncd Godownloader' },
        { label: '02 / BUILD', code: 'go build -o godownloader main.go helper.go' }
      ],
      note: 'The built binary writes downloaded files into the directory you pass as each destination.'
    },
    usage: {
      heading: 'Download a resource to a chosen folder.',
      intro: 'Pass each source URL followed by a destination directory. The filename is selected from the response metadata or URL path.',
      commandLabel: 'SAVE ONE RESOURCE',
      command: './godownloader https://example.org/report.pdf ./downloads',
      after: 'The destination folder keeps downloaded resources together for later use.'
    }
  }, {
    name: 'Goplet',
    slug: 'goplet',
    sinSlug: 'nu',
    subtitle: 'A Go terminal autocomplete tool that suggests dictionary words from a rune-based Trie.',
    description: 'Goplet loads words from one or more files or recursively from directories, inserts them into a Trie, and opens a Bubble Tea interface for prefix suggestions. The UI shows up to ten matches and supports arrow navigation, Tab completion, and Enter selection.',
    stack: ['Go', 'Bubble Tea', 'Bubbles', 'Trie', 'Autocomplete'],
    repository: 'https://github.com/IhitplayzYT/Goplet',
    overviewHeading: 'Find a word by the path of its first letters.',
    steps: [{ title: 'Load vocabulary', text: 'Pass a dictionary file or directory path. Directory loading recurses through its contents, and multiple paths can be supplied.' },
      { title: 'Search by prefix', text: 'The Trie follows rune-keyed edges for the typed prefix, then collects matching words and ranks them by their stored frequency.' },
      { title: 'Choose a suggestion', text: 'Use Up and Down to move through the list, Tab to complete the input with the selected word, Enter to select it, and Ctrl+C to quit.' }],
    highlights: [{ title: 'Frequency as a ranking signal', text: 'The Trie stores a frequency on each word and can return the top N suggestions. Selecting an existing word increments its counter for the current run.' },
      { title: 'Trie operations', text: 'The implementation includes exact lookup, prefix lookup, deletion, batch insertion, word and prefix counts, longest-prefix matching, and suggestion collection.' },
      { title: 'Prefix ranking and session frequency', text: 'Top-N suggestions are ranked by each word’s stored frequency, which updates as words are selected during a session.' }],
    installation: {
      intro: 'Build with Go 1.24.2 or newer, matching the version declared in go.mod. The Bubble Tea interface uses the project’s Go modules.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Goplet.git\ncd Goplet' },
        { label: '02 / BUILD', code: 'go build -o goplet .' }
      ],
      note: 'The repository includes a small English dictionary at dict/en.dict; additional file or directory paths can be supplied at launch.'
    },
    usage: {
      heading: 'Open the interactive prefix search.',
      intro: 'Start the app with a vocabulary file. As you type, the suggestion list updates from words sharing that prefix.',
      commandLabel: 'LOAD THE INCLUDED WORD LIST',
      command: './goplet dict/en.dict',
      after: 'Use the arrow keys to choose a suggestion, Tab to fill it into the input, Enter to select, and Ctrl+C to exit.'
    }
  }, {
    name: 'Goscrapper',
    slug: 'goscrapper',
    sinSlug: 'kappa',
    subtitle: 'Goscrapper combines a Go worker queue, HTML parsing, exact and fuzzy keyword modes, a robots.txt parser, and media-file handling',
    description: 'Goscrapper combines a Go worker queue, HTML parsing, exact and fuzzy keyword modes, a robots.txt parser, and media-file handling. In download modes it delegates supported media to the separate Godownloader binary and stores local HTML snapshots.',
    stack: ['Go', 'goquery', 'Concurrency', 'robots.txt', 'Rust', 'Axum'],
    repository: 'https://github.com/IhitplayzYT/Goscrapper',
    overviewHeading: 'Trace a branching path through web pages.',
    steps: [{ title: 'Seed a keyword search', text: 'The Go entry point combines a keyword and mode with a built-in list of initial sites and generated search-page paths.' },
      { title: 'Traverse and inspect pages', text: 'A worker queue fetches HTML, resolves links, checks robots rules, and extracts page text and media references for matching.' },
      { title: 'Organize selected output', text: 'Download modes delegate supported images, audio, and video to an external Godownloader binary and write HTML snapshots under the user’s home directory.' }],
    highlights: [{ title: 'Kappa: branching paths', text: 'The project follows branching hyperlink paths through pages, connecting its crawler graph to Kappa’s path and curvature imagery.' },
      { title: 'Crawler and downloader workflow', text: 'The worker queue explores pages while download modes connect selected media to the Godownloader utility and save HTML snapshots.' }],
    installation: {
      intro: 'The Go crawler uses modules declared in go.mod.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Goscrapper.git\ncd Goscrapper' },
        { label: '02 / BUILD THE GO BINARY', code: 'go build -o Goscrapper .' },
        { label: 'PROJECT STEP', code: 'cd Backend\ncargo build --release' }
      ],
      note: 'Download mode also expects the separate Godownloader executable at ~/Godownloader/main.'
    },
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'PROJECT FLOW',
      command: 'go build -o Goscrapper .',
      after: ''
    }
  }, {
    name: 'File_Modifier',
    slug: 'file-modifier',
    sinSlug: 'delta',
    subtitle: 'An C utility exploring file attribute and metadata changes on POSIX systems.',
    description: 'It groups under Delta for its focus on transforming file state.',
    stack: ['C', 'POSIX', 'Make', 'ExifTool'],
    repository: 'https://github.com/IhitplayzYT/File_Modifier',
    overviewHeading: 'A small experiment in changing file state.',
    steps: [],
    highlights: [{ title: 'Delta: transformation', text: 'Delta represents change in the portfolio mythology, fitting a project centered on changing file state.' },
      { title: 'C and POSIX interfaces', text: 'The source uses filesystem calls, process creation, and standard C string handling in a compact command-line program.' }],
    installation: {
      intro: 'The Makefile builds the C program with GCC on a POSIX-like environment. ExifTool is referenced at runtime by the source.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/File_Modifier.git\ncd File_Modifier' },
        { label: 'PROJECT STEP', code: 'make' },
        { label: '03 / CLEAN BUILD OUTPUTS', code: 'make clean' }
      ],
      note: 'The repository includes compiled artifacts. Rebuild from source to inspect the current C implementation.'
    },
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'PROJECT FLOW',
      command: 'make',
      after: ''
    }
  }, {
    name: 'AiuWlz',
    slug: 'aiuwlz',
    sinSlug: 'theta',
    kind: 'library',
    subtitle: 'A Rust workspace for tensors, neural networks, machine learning, data handling, and the utilities around them.',
    description: 'AiuWlz brings focused Rust crates together for tensors, autograd, neural networks, classical machine learning, data loading, metrics, transforms, serving, and supporting utilities. Recent work adds a GPT-style decoder forward-pass project alongside a new reverse-KL loss API.',
    stack: ['Rust', 'Tensors', 'Autograd', 'Neural Networks', 'Machine Learning', 'CUDA'],
    repository: 'https://github.com/IhitplayzYT/AiuWlz',
    language: 'Rust',
    dependencyLabel: 'Cargo.toml',
    gettingStartedHeading: 'Choose the crate you need.',
    gettingStartedDescription: 'AiuWlz is a Cargo workspace whose root is an application package.',
    dependencySnippet: '[dependencies]\nTensors = { path = "src/crates/Tensors" }\nNeuralNets = { path = "src/crates/NeuralNets" }\nDataloader = { path = "src/crates/Dataloader" }',
    quickstartLabel: 'Tensor quickstart',
    quickstartDescription: 'Build a 2 × 2 tensor, create a same-shaped tensor of ones, then add them elementwise.',
    projectUpdate: {
      title: 'A GPT-style decoder project joins the workspace.',
      text: 'The root executable now assembles token embeddings, causal transformer blocks, rotary positional encoding, final normalization, and a tied embedding output projection. Its default configuration is a small forward-pass example; a larger preset is available with --gpt3-125m.'
    },
    apiDocPath: '/assets/docs/aiuwlz-api.json',
    quickstartSnippet: 'use Tensors::tensor::Tensor;\n\nlet input = Tensor::<f32>::from_vec(\n    vec![1.0, 2.0, 3.0, 4.0],\n    &[2, 2],\n).expect("valid shape");\nlet bias = Tensor::<f32>::ones(&[2, 2]);\nlet output = input.add(&bias).expect("matching shapes");'
  }, {
    name: 'ArgParse',
    slug: 'argparse',
    sinSlug: 'theta',
    kind: 'library',
    subtitle: 'A flexible Rust command-line parser with a typed builder API and a legacy hook-based interface.',
    description: 'ArgParse lets applications register flags and typed options at runtime, parse real or supplied arguments, retrieve values by type, and generate usage text. Its recommended Parser API owns defaults and parsed values; the original CLI API remains available for existing projects.',
    stack: ['Rust', 'CLI', 'Typed Options', 'Builder Pattern'],
    repository: 'https://github.com/IhitplayzYT/ArgParse',
    language: 'Rust',
    dependencyLabel: 'Cargo.toml',
    gettingStartedHeading: 'Register options as you need them.',
    gettingStartedDescription: 'Add ArgParse as a dependency, build a parser with flags and typed options, parse arguments, then retrieve each value by its type.',
    dependencySnippet: '[dependencies]\nArgParse = { path = "../ArgParse" }',
    quickstartLabel: 'Typed parser example',
    quickstartDescription: 'Register a boolean flag and a numeric option, parse the process arguments, then read the resulting values.',
    apiDocPath: '/assets/docs/argparse-api.json',
    quickstartSnippet: 'use ArgParse::Helper::Parser;\n\nfn main() -> Result<(), Box<dyn std::error::Error>> {\n    let mut cli = Parser::new();\n    cli.flag("verbose", ["-v", "--verbose"])?\n        .option("port", ["-p", "--port"], 8080u16)?;\n\n    cli.parse()?;\n    let verbose = cli.get::<bool>("verbose").unwrap_or(&false);\n    let port = cli.get::<u16>("port").expect("registered option");\n    println!("port={port}, verbose={verbose}");\n    Ok(())\n}'
  }, {
    name: 'ArguZ',
    slug: 'arguz',
    sinSlug: 'phi',
    subtitle: 'A local-first Rust coding agent that connects an Ollama model to a controlled set of workspace tools.',
    description: 'ArguZ runs an interactive coding assistant against a locally hosted Ollama model. The agent can inspect and edit files, search a workspace, and invoke development tools through a registry. It keeps conversation memory in structured messages, supports model and token settings, and asks before running shell commands.',
    stack: ['Rust', 'Ollama', 'Local LLM', 'Tool Calling', 'Serde'],
    repository: 'https://github.com/IhitplayzYT/ArguZ',
    overviewHeading: 'A private coding partner, close to the code.',
    steps: [{ title: 'Describe the task', text: 'ArguZ sends the conversation and available tool guide to the local model, which can answer or request a named tool with JSON arguments.' }],
    highlights: [{ title: 'Local model connection', text: 'Uses Ollama’s local HTTP endpoint, with configurable model name, temperature, step count, and token limits.' },
      { title: 'Workspace tools', text: 'Registers file, directory, grep, find, Cargo, and command tools behind a shared agent context.' },
      { title: 'Conversation memory', text: 'Stores system, user, assistant, and tool messages in a structured form and accepts a memory JSON file as input.' }],
    installation: {
      intro: 'Install Ollama, start its local service, and pull a model before building the Rust application.',
      commands: [
        { label: '01 / START OLLAMA', code: 'ollama serve' },
        { label: '02 / GET A MODEL', code: 'ollama pull llama3.2' },
        { label: '03 / BUILD ARGUZ', code: 'git clone https://github.com/IhitplayzYT/ArguZ.git\ncd ArguZ\ncargo build --release' }
      ],
      note: 'The executable is produced at target/release/ArguZ. Ollama must be reachable at its configured endpoint when the agent runs.'
    },
    usage: {
      heading: 'Start a focused session.',
      intro: '',
      commandLabel: 'RUN FROM THE REPOSITORY',
      command: 'cargo run -- \\\n  --sysprompt="You are a careful Rust coding assistant" \\\n  --root="/path/to/workspace" \\\n  --model=llama3.2 \\\n  --steps=20',
      after: 'The CLI also accepts --url, --temp, --min, --max, --maxout, --memory, and --debug. Use --help to display the built-in option guide.'
    }
  }, {
    name: 'BalET',
    slug: 'balet',
    sinSlug: 'eta',
    kind: 'library',
    subtitle: 'A Go load-balancer package for backend selection, health checks, and buffered request logging.',
    description: 'BalET distributes HTTP requests across backend servers using round-robin, least-connections, and weighted-connections strategies. It also includes health checks and a synchronized lazy logger.',
    stack: ['Go', 'HTTP', 'Concurrency', 'Load Balancing', 'B-tree'],
    repository: 'https://github.com/IhitplayzYT/BalET',
    language: 'Go',
    dependencyLabel: 'Install the module',
    gettingStartedHeading: 'Explore the load-balancer package.',
    gettingStartedDescription: 'Import the lib package to work with its load-balancing strategies, request logging, and backend selection types.',
    dependencySnippet: 'go get github.com/IhitplayzYT/BalET',
    quickstartLabel: 'Request logging example',
    quickstartDescription: 'Create the exported LogManager and append a request/response entry with its public lazy logging method.',
    apiDocPath: '/assets/docs/balet-api.json',
    quickstartSnippet: 'package main\n\nimport "github.com/IhitplayzYT/BalET/lib"\n\nfunc main() {\n    logger := lib.NewLogManager("requests.log", 100, 4096)\n    logger.LazyLog("GET /health", "200 OK")\n}'
  }, {
    name: 'AutoRcT',
    slug: 'autorc-t',
    sinSlug: 'delta',
    subtitle: 'A Linux file watcher that runs project commands when configured files change.',
    description: 'AutoRcT reads a project’s .RCTconf file, recursively watches configured directories with inotify, and matches file extensions and event types to optional conditions and clean, build, or run commands. It is designed to take repetitive rebuild steps out of a development loop.',
    stack: ['Rust', 'Linux', 'inotify', 'Cargo', '.RCTconf'],
    repository: 'https://github.com/IhitplayzYT/AutoRcT',
    overviewHeading: 'Let file changes start the next build.',
    steps: [{ title: 'Describe the mapping', text: 'In .RCTconf, map a file extension to its command directory, optional condition, build/run/clean commands, event codes, and monitored directory.' },
      { title: 'Watch the project', text: 'AutoRcT registers inotify watches recursively, filters events by extension and configured event type, and adds watches for new directories.' },
      { title: 'Run the configured actions', text: 'When a matching change passes its optional condition, AutoRcT runs clean, build, then run commands. Press Ctrl+C to stop the watcher.' }],
    highlights: [{ title: 'Per-project rules', text: 'Configure extension mappings, event selection, ignored paths, command directories, and optional command conditions in .RCTconf.' },
      { title: 'Simple development loop', text: 'The checked-in example runs cargo check when a Rust source file is modified.' }],
    installation: {
      intro: 'Build the release binary from the repository, then point it at a project directory containing .RCTconf.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/AutoRcT.git\ncd AutoRcT' },
        { label: '02 / BUILD THE WATCHER', code: 'cargo build --release' },
        { label: '03 / START WATCHING A PROJECT', code: './target/release/AutoRcT --root=/path/to/project' }
      ],
      note: 'If --root is omitted, AutoRcT uses the current directory. The selected root must contain a .RCTconf file.'
    },
    usage: {
      heading: 'Configure the edit-to-build loop.',
      intro: 'Each @FMAP entry contains seven fields in order: command directory, condition, build, run, clean, event codes, and monitor directory.',
      commandLabel: '.RCTCONF / WATCH RUST SOURCE FILES',
      command: '// Run cargo check when a Rust source file is modified.\n@FMAP{\n    ".rs" -> [".",,"cargo check",,,"mo","."]\n}',
      after: 'Supported event codes include created, deleted, modified, moved, opened, closed after writing, accessed, and attribute changes. Ignored paths can be listed under @IGNORE. Conditions and configured actions run through the system shell.'
    }
  }, {
    name: 'AtZuU',
    slug: 'atzuu',
    sinSlug: 'eta',
    subtitle: 'An ASUS laptop control center for Linux, built as an interactive Rust terminal interface.',
    description: 'AtZuU connects to the asusd system service over D-Bus to inspect and adjust supported ASUS laptop settings. The project organizes platform and battery information, fan curves, Aura lighting, and device controls into separate views.',
    stack: ['Rust', 'Ratatui', 'Tokio', 'D-Bus', 'asusd', 'Linux'],
    repository: 'https://github.com/IhitplayzYT/AtZuU',
    overviewHeading: 'A terminal cockpit for ASUS hardware.',
    steps: [{ title: 'Connect to asusd', text: 'AtZuU opens the system D-Bus connection and introspects the configured service and object path to discover available interfaces.' },
      { title: 'Inspect the device', text: 'The Info view reads platform profile, battery charge threshold, power settings, fan-curve data, and Aura device state when those interfaces are available.' },
      { title: 'Adjust supported controls', text: 'Use the Fan Curves, RGB, and Controls tabs to edit cooling curves, preview or apply lighting settings, switch performance profiles, and change supported charge or power options.' }],
    highlights: [{ title: 'Fan curve editor', text: 'Visualizes temperature against fan duty and lets you select a fan and curve point, adjust values, switch profiles, and restore defaults through D-Bus.' },
      { title: 'Aura lighting preview', text: 'Renders a keyboard preview for lighting effects, cycles available presets, and exposes controls for brightness, mode, and color.' },
      { title: 'Platform and battery controls', text: 'Displays profile and charge information, with controls for profile selection, charge limits, one-shot charging, PPT settings, and AC or battery profile switching.' }],
    installation: {
      intro: 'AtZuU targets Linux systems with an ASUS laptop supported by asusd. Install the Rust toolchain and ensure the asusd service is running before launching the TUI.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/AtZuU.git\ncd AtZuU' },
        { label: '02 / BUILD THE APPLICATION', code: 'cargo build --release' },
        { label: '03 / LAUNCH THE TUI', code: 'cargo run --release' }
      ],
      note: 'D-Bus access, asusd availability, and hardware support determine which values and controls can be read or changed.'
    },
    usage: {
      heading: 'Move between status and controls.',
      intro: 'Launch AtZuU in a terminal and move through the Info, Fan Curves, RGB, and Controls tabs. Use debug mode to print discovered D-Bus interfaces and diagnostic messages.',
      commandLabel: 'LAUNCH WITH DIAGNOSTICS',
      command: 'cargo run --release -- --debug',
      after: 'Tab and Shift+Tab move between views. The fan-curve and RGB views show their own key hints; press q to quit. The CLI also accepts --interface=<service> and --obj_root=<object-path> to select a D-Bus service and introspection root.'
    }
  }, {
    name: 'BeZieR',
    slug: 'bezier',
    sinSlug: 'kappa',
    subtitle: 'An interactive terminal editor for points, lines, and quadratic or cubic Bezier curves.',
    description: 'BeZieR turns a terminal into a small geometric drawing surface. Place and select points with the mouse, group control points into splines, and see the shapes rendered in a Ratatui interface. The curve implementations evaluate points using De Casteljau interpolation.',
    stack: ['Rust', 'Ratatui', 'Crossterm', 'Terminal UI', 'Bezier Curves'],
    repository: 'https://github.com/IhitplayzYT/BeZieR',
    overviewHeading: 'Shape a curve, point by point.',
    steps: [{ title: 'Place control points', text: 'Choose the add-point tool and click the canvas to place the points that define a shape.' },
      { title: 'Choose a spline group', text: 'Select a point, line, quadratic, or cubic group with keys 1–4. The selected group type determines how many recent points are used.' },
      { title: 'Create and refine', text: 'Press G to create a group, select points to move or remove them, and redraw the canvas as the geometry changes.' }],
    highlights: [{ title: 'Four spline forms', text: 'Create standalone points, straight lines, quadratic curves, and cubic curves.' },
      { title: 'Interactive controls', text: 'Combine keyboard shortcuts with mouse placement, selection, and deletion in a terminal canvas.' },
      { title: 'Curve evaluation', text: 'Quadratic and cubic curves are evaluated with recursive linear interpolation using De Casteljau’s algorithm.' }],
    installation: {
      intro: 'BeZieR is a Rust 2024 application built with Ratatui and Crossterm. Build and launch it from the repository with Cargo.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/BeZieR.git\ncd BeZieR' },
        { label: '02 / BUILD AND RUN', code: 'cargo run --release' }
      ],
      note: 'Use a terminal large enough to show the drawing canvas; the README recommends at least 80 × 40 characters.'
    },
    usage: {
      heading: 'A small set of keys, a whole canvas.',
      intro: 'Add points, choose the spline group type, then create a group from the most recently placed points. Use the mouse to select or delete points according to the active tool.',
      commandLabel: 'KEYBOARD CONTROLS',
      command: 'A       Add point tool\nS       Select point tool\nD       Delete point tool\n1–4     Point / line / quadratic / cubic group\nG       Create group from recent points\nR       Remove selected group\nX       Delete selected point\nC       Clear canvas\nQ       Quit',
      after: 'A line uses two points, a quadratic curve uses three, and a cubic curve uses four. The terminal must support mouse events for canvas interaction.'
    }
  }, {
    name: 'BM_25-indexer',
    slug: 'bm-25-indexer',
    sinSlug: 'zeta',
    subtitle: 'A C++20 terminal search tool that ranks files with BM25 and updates results as you type.',
    description: 'BM_25-indexer recursively scans a directory of supported text and source files, preprocesses their contents, and ranks documents against a live query using BM25. Choose stopword and stemming modes to trade preprocessing speed for normalization, then navigate the ranked matches in its terminal interface.',
    stack: ['C++20', 'BM25', 'Snowball', 'Lancaster', 'Terminal UI'],
    repository: 'https://github.com/IhitplayzYT/BM_25-indexer',
    overviewHeading: 'Search a corpus, ranked by relevance.',
    steps: [{ title: 'Index a directory', text: 'The program walks the selected directory tree and reads files with supported extensions into its search corpus.' },
      { title: 'Prepare the query', text: 'Normalize text and optionally remove stopwords or stem words using Snowball or Lancaster modes.' },
      { title: 'Explore ranked results', text: 'BM25 scoring ranks matching documents. Type to update results, move with the arrow keys, and press Enter to print the selected path.' }],
    highlights: [{ title: 'Zeta: ranking through document-frequency math', text: 'Zeta’s mathematical theme fits BM25’s term-frequency, inverse-document-frequency, and length-normalization formula. Its logarithmic relevance score places this search project beside formal expression and state-transition work.' },
      { title: 'BM25 ranking', text: 'Scores results using term frequency, document frequency, and document-length normalization.' },
      { title: 'Preprocessing choices', text: 'Select between stopword filtering, Snowball stemming, Lancaster stemming, or raw text matching.' },
      { title: 'Live terminal search', text: 'Search results refresh as the query changes, with keyboard navigation through ranked files.' }],
    installation: {
      intro: 'Build the C++20 application with Make and a compatible compiler. CMake is also provided as an alternative build path.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/BM_25-indexer.git\ncd BM_25-indexer' },
        { label: '02 / BUILD LOCALLY', code: 'make' },
        { label: '03 / OPEN THE HELP', code: './BM25_indexer -h' }
      ],
      note: 'The README also documents make install and make uninstall for system-wide installation.'
    },
    usage: {
      heading: 'Tune search before you type.',
      intro: 'Pass a directory and an optional optimization mode. The default mode combines non-aggressive stopword removal with Snowball stemming.',
      commandLabel: 'SEARCH WITH LANCASTER STEMMING',
      command: './BM25_indexer -O1 /path/to/search',
      after: 'Modes 0–3 combine aggressive or non-aggressive stopword removal with Snowball or Lancaster stemming. In the TUI, type a query, use ↑/↓ to move, Enter to print the selected path, and Esc to exit.'
    }
  }, {
    name: 'Grub_Bootloader',
    slug: 'grub-bootloader',
    sinSlug: 'alpha',
    subtitle: 'An educational 16-bit x86 boot-sector experiment exploring MBR layout, BIOS calls, and partition handoff.',
    description: 'Grub_Bootloader assembles a 512-byte MBR-shaped image with a boot signature, a reserved 64-byte partition-table region, and 16-bit startup code.',
    stack: ['NASM', '16-bit x86', 'BIOS', 'MBR', 'GNU binutils', 'Make', 'QEMU'],
    repository: 'https://github.com/IhitplayzYT/Grub_Bootloader',
    overviewHeading: 'A first step from firmware into a boot sector.',
    steps: [{ title: 'Lay out a sector', text: 'The linker script places real-mode code at 0x7C00, reserves the standard 64-byte partition-table area at 0x7DBE, and puts the 0xAA55 signature at the end of the 512-byte sector.' },
      { title: 'Explore the BIOS interface', text: 'The assembly includes text output through INT 0x10, a keyboard wait through INT 0x16, and a one-sector read routine using INT 0x13.' }],
    highlights: [{ title: 'Alpha: the first handoff', text: 'Alpha begins the machine’s execution path. This boot-sector experiment explores the first transition from firmware into the boot code that will hand control to an operating system.' },
      { title: 'Visible memory map', text: 'The linker script makes the conventional 0x7C00 load address, 0x7DBE partition-table boundary, and final signature address explicit.' },
      { title: 'Real-mode building blocks', text: 'The source demonstrates 16-bit register setup, a stack, string output, keyboard input, a memory copy, partition-entry iteration, and BIOS interrupt calls.' }],
    installation: {
      intro: 'The Makefile assembles the NASM source, links it with the custom i386 linker script, and converts the result into a sector-sized binary.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Grub_Bootloader.git\ncd Grub_Bootloader' },
        { label: '02 / ASSEMBLE THE CURRENT EXPERIMENT', code: 'make' }
      ],
      note: ''
    },
    usage: {
      heading: 'Study the boot-sector layout.',
      intro: 'Start with bootloader.asm for the real-mode routines and bootloader.ld for the sector map.',
      commandLabel: 'BUILD THE EDUCATIONAL IMAGE',
      command: 'make',
      after: 'The build assembles and links a raw sector image.'
    }
  }, {
    name: 'HashViz',
    slug: 'hash-viz',
    sinSlug: 'xi',
    subtitle: 'A Rust terminal visualizer that turns a text seed into a repeatable, frequency-shaped character field.',
    description: 'HashViz counts the characters in its input, hashes that text with xxHash64 to seed a Xoshiro256** generator, then draws a configurable character grid. The current implementation redistributes the estimated character occupancy across a seeded field of Gaussian-like clusters, while choosing visible characters according to their source frequencies. The same input and options produce the same pattern.',
    stack: ['Rust', 'xxHash64', 'Xoshiro256**', 'Procedural Generation', 'Terminal Graphics'],
    repository: 'https://github.com/IhitplayzYT/HashViz',
    overviewHeading: 'Let a string take shape as a seeded field.',
    steps: [{ title: 'Choose the seed text', text: 'A positional string is used as the deterministic seed. By default, its byte characters also provide the frequency distribution for the marks in the grid.' },
      { title: 'Shape the character field', text: 'The current source creates several seeded spatial peaks and adjusts local occupancy around them. It uses the input character histogram to choose which non-space character appears in each occupied cell.' },
      { title: 'Render a repeatable grid', text: 'HashViz writes a bordered text grid to standard output. Repeating the same seed and dimensions repeats the random stream and resulting arrangement.' }],
    highlights: [{ title: 'Xi: controlled uncertainty', text: 'The pattern looks stochastic, while its seed makes each result repeatable. That balance between randomness and a defined input fits Xi’s portfolio grouping.' },
      { title: 'Frequency-aware marks', text: 'Input bytes are counted and sampled through a cumulative frequency table, so common characters appear more often than rare ones.' }],
    installation: {
      intro: 'HashViz is a Rust 2024 binary that depends on xxhash-rust with its xxh64 feature enabled. Build it with Cargo from the repository root.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/HashViz.git\ncd HashViz' },
        { label: '02 / BUILD THE CURRENT CHECKOUT', code: 'cargo build --release' }
      ],
      note: 'The command examples here reflect the argument parsing in src/helper.rs.'
    },
    usage: {
      heading: 'Render a seeded character map.',
      intro: 'Pass seed text as a positional argument. Optional dimensions change the grid size; --str supplies a separate character-frequency source while leaving the positional seed responsible for repeatability.',
      commandLabel: 'SET A SEED, SIZE, AND CHARACTER SOURCE',
      command: 'cargo run --release -- "aurora" --dimx=60 --dimy=20 --str="a starry night"',
      after: 'The grid is printed directly to the terminal. Use --debug to print parsed settings before the grid.'
    }
  }, {
    name: 'Hotcode-Reloader',
    slug: 'hotcode-reloader',
    sinSlug: 'delta',
    kind: 'library',
    highlights: [{ title: 'Delta: replace the code behind a running process', text: 'Delta’s theme of change fits Hotcode-Reloader’s goal of replacing a loaded shared object while an application remains active.' }],
    subtitle: 'A C experiment in replacing a shared object during a running program.',
    description: 'The repository also contains a demo executable that prints a value from a sample shared object on a timed loop.',
    stack: ['C', 'POSIX Dynamic Loading', 'dlopen', 'dlsym', 'GCC', 'Make'],
    repository: 'https://github.com/IhitplayzYT/Hotcode-Reloader',
    language: 'C',
    collectionLabel: 'HEADER',
    dependencyLabel: 'LINUX / DYNAMIC LOADING',
    gettingStartedHeading: 'Inspect the header and demo separately.',
    gettingStartedDescription: 'Hotreload.c also defines main, and the Makefile builds it as a standalone demo.',
    dependencySnippet: '#include "Hotreload.h"\n\n/* Demo executable and sample shared object. */',
    quickstartLabel: 'SHARED-OBJECT LIFECYCLE',
    quickstartDescription: 'Initialize a handle, update the loaded object, then close the handle when the application is finished.',
    quickstartSnippet: 'init_handle("./shared.so");\nupdate_handle();\nclean_handle();',
    apiDocPath: '/assets/docs/hotcode-reloader-api.json'
  }, {
    name: 'Http_server',
    slug: 'http-server',
    sinSlug: 'tau',
    subtitle: 'A small C socket server that serves a few fixed static-file routes on the local machine.',
    description: 'Http_server opens an IPv4 TCP listener on 127.0.0.1, reads index.html, styles.css, script.js, and favicon.ico from a supplied directory, then forks a child for each accepted connection. Its route table serves those files at /app/webpage, /app/styles.css, /app/script.js, and /favicon.ico, with basic content types and connection-close responses.',
    stack: ['C', 'POSIX Sockets', 'HTTP', 'fork', 'GCC', 'Make'],
    repository: 'https://github.com/IhitplayzYT/Http_Server',
    overviewHeading: 'A local socket becomes a small web server.',
    steps: [{ title: 'Load the static files', text: 'At startup, the program reads index.html, styles.css, script.js, and favicon.ico from the directory argument into fixed global buffers.' },
      { title: 'Listen on loopback', text: 'The server binds an IPv4 TCP socket to 127.0.0.1 at the requested port and listens with a backlog of ten connections.' },
      { title: 'Handle a route in a child process', text: 'For each accepted connection, the parent forks a child that reads one request and selects one of four fixed GET routes before closing the client socket.' }],
    highlights: [{ title: 'Tau: request and response cycles', text: 'Tau’s portfolio theme centers on time and repeated cycles. This project explores the short request, response, and connection-close lifecycle, alongside the DNS resolver grouped here.' },
      { title: 'A narrow route table', text: 'The implemented paths are /app/webpage, /app/styles.css, /app/script.js, and /favicon.ico. The web-page route maps to index.html in the selected local content directory.' },
      { title: 'Basic process concurrency', text: 'The server forks after accept, allowing the parent to continue accepting clients while a child handles a request.' },
      { title: 'A compact local server architecture', text: 'The project brings static-file loading, a POSIX socket listener, a fixed route table, and fork-based request handling into one small C example.' }],
    installation: {
      intro: 'Build on Linux with GCC, Make, and the standard POSIX socket headers. The repository’s Makefile compiles Server.c into a standalone executable.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Http_Server.git\ncd Http_Server' },
        { label: '02 / BUILD THE SERVER', code: 'make' }
      ],
      note: 'Use a small local directory with the four expected filenames.'
    },
    usage: {
      heading: 'Serve a local example directory.',
      intro: 'Provide a port and a directory containing index.html, styles.css, script.js, and favicon.ico.',
      commandLabel: 'PROJECT FLOW',
      command: './Server 8080 ./web',
      after: 'Open http://127.0.0.1:8080/app/webpage for the HTML, with sibling routes /app/styles.css and /app/script.js.'
    }
  }, {
    name: 'IfriT-x_x',
    slug: 'ifrit-x-x',
    sinSlug: 'upsilon',
    status: 'WIP',
    subtitle: 'A KiCad schematic concept for a compact IoT controller built around two microcontrollers and physical controls.',
    description: 'IfriT-x_x currently contains a hierarchical KiCad schematic with separate MCU, power, controls, and peripheral sheets. The design selects an STM32F411CCU and an ESP32-S3-WROOM-1, includes a USB-C 2.0 connector, microSD sockets, rotary encoders, potentiometers, and several switches and buttons.',
    stack: ['KiCad', 'PCB Design', 'Embedded Systems', 'STM32F411', 'ESP32-S3', 'USB-C', 'microSD'],
    repository: 'https://github.com/IhitplayzYT/IfriT-x_x',
    overviewHeading: 'Give an embedded concept its first circuit.',
    steps: [{ title: 'Separate the circuit by purpose', text: 'The project is organized into hierarchical sheets for power, MCU connections, user controls, and peripheral sockets, making the design easier to inspect as it develops.' },
      { title: 'Select the controller pair', text: 'The MCU sheet places an STM32F411CCU alongside an ESP32-S3-WROOM-1 module.' },
      { title: 'Sketch storage, power, and inputs', text: 'The schematic includes a USB-C 2.0 connector, microSD card sockets, rotary encoders, potentiometers, push buttons, and SPDT switches.' }],
    highlights: [{ title: 'Upsilon: hardware made of bound parts', text: 'Upsilon’s physical-matter motif fits this project’s focus on bringing controllers, storage, power, and user inputs together as an embedded device.' },
      { title: 'A dual-MCU schematic', text: 'The current design names an STM32F411CCU and an ESP32-S3-WROOM-1.' },
      { title: 'Hands-on controls and storage', text: 'The controls sheet includes push buttons, slide switches, two rotary encoders, and potentiometers; the peripheral sheet includes microSD sockets.' }],
    installation: {
      intro: 'Open the project with KiCad to inspect the hierarchical schematic.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/IfriT-x_x.git\ncd IfriT-x_x' },
        { label: '02 / OPEN THE KICAD PROJECT', code: 'Ifrit_PCB/Ifrit_PCB.kicad_pro' }
      ],
      note: ''
    },
    usage: {
      heading: 'Explore the schematic before the board.',
      intro: 'Start with the MCU sheet to see the selected controllers, then follow the power, control, and peripheral sheets.',
      commandLabel: 'PROJECT ENTRY POINT',
      command: 'Ifrit_PCB/Ifrit_PCB.kicad_pro',
      after: ''
    }
  }, {
    name: 'JFsAuto',
    slug: 'jfsauto',
    sinSlug: 'beta',
    subtitle: 'A local-first job discovery and application workspace that ranks opportunities against a verified candidate profile.',
    description: 'JFsAuto turns a natural-language job search into a durable workflow: it searches public aggregators and employer career boards, canonicalizes duplicate listings, applies deterministic eligibility checks, and can use an OpenAI-compatible model to score fit against verified profile facts. Candidate profile data and documents are encrypted at rest.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'SQLAlchemy', 'PostgreSQL', 'Playwright', 'Ollama / OpenAI-compatible models', 'Docker'],
    repository: 'https://github.com/IhitplayzYT/JFsAuto',
    overviewHeading: 'Turn a search into a reviewable career workflow.',
    steps: [{ title: 'Describe the opportunity', text: 'Write a natural-language search and set location, remote-work, seniority, employment, skill, and education constraints. A preview shows the parsed filters before a search starts.' },
      { title: 'Discover and rank listings', text: 'The workflow searches supported public aggregators and employer boards concurrently, merges duplicate postings, checks explicit requirements deterministically, then ranks qualified matches with keyword or configured model scoring.' }],
    highlights: [{ title: 'Beta: a measured fit score', text: 'Beta’s mathematical origin is tied to coefficients and effects. JFsAuto uses that scoring motif to compare job requirements with verified profile evidence and rank the resulting matches.' },
      { title: 'Broad discovery, provider-aware limits', text: 'Connectors cover public job aggregators and employer boards such as Greenhouse, Lever, Ashby, SmartRecruiters, Workable, and Recruitee, alongside bounded same-host discovery for recognized career portals.' },
      { title: 'Deterministic hard gates plus model ranking', text: 'Optional OpenAI-compatible endpoints include local Ollama as well as configured hosted providers.' },
      { title: 'Durable workflows and career watches', text: 'LangGraph checkpoints, database-backed job identity, event history, queue leases, retries, cancellation, and persistent low-frequency watches preserve workflow state across restarts and coordinate multiple PostgreSQL-backed workers.' },
      { title: 'Candidate-data care and observability', text: 'Sensitive profile fields, documents, and application artifacts use configured encryption at rest. API-key-protected dashboard routes, redacted service logs, health checks, run traces, Prometheus metrics, backups, and key rotation support local and multi-replica operation.' }],
    installation: {
      intro: 'The reproducible runtime is Python 3.12, with Python 3.11+ supported by the project dependency ranges. SQLite supports local evaluation; PostgreSQL, Docker Compose, and a configured model endpoint are available for the fuller worker deployment.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/JFsAuto.git\ncd JFsAuto' },
        { label: '02 / INSTALL THE LOCKED DEPENDENCIES', code: 'python -m pip install -r requirements.lock -r requirements-dev.lock\npython -m pip install --no-deps --no-build-isolation -e .' },
        { label: '03 / CREATE LOCAL CONFIGURATION', code: 'cp .env.example .env' }
      ],
      note: 'Configure distinct local secrets and a model provider before using profile or application features.'
    },
    usage: {
      heading: '',
      intro: 'Use the doctor command to check configuration, migrations, artifact storage, and browser availability.',
      commandLabel: 'CHECK THE LOCAL SETUP',
      command: 'job-agent doctor\njob-agent --host 127.0.0.1 --port 8000',
      after: ''
    }
  }, {
    name: 'JQyr0',
    slug: 'jqyr0',
    sinSlug: 'lambda',
    subtitle: 'A Rust client for describing file bundles, checking their SHA-256 state, and restoring requested files from a configured service.',
    description: 'JQyr0 stores bundle settings in JQyr0.toml: a destination root, service URL, check and pull endpoints, ordinary relative paths, and optional base64-embedded files. Its check command hashes sorted paths and file contents, then asks the configured endpoint whether an update is available. Recreate writes embedded files and requests the configured ordinary files as a JSON path list, validating that returned paths were requested and are unique before writing them.',
    stack: ['Rust', 'SHA-256', 'Base64', 'TOML', 'Serde', 'Reqwest'],
    repository: 'https://github.com/IhitplayzYT/JQyr0',
    overviewHeading: 'Compare a bundle, then reconstruct its files.',
    steps: [{ title: 'Describe the bundle', text: 'The init command writes a TOML config with the destination root, service URL, update-check route, pull route, and ordinary or embedded files.' },
      { title: 'Check the local snapshot', text: 'JQyr0 sorts the configured paths and hashes each path and byte sequence with SHA-256. It sends that digest to the configured check endpoint and reads a boolean update result.' },
      { title: 'Request and validate files', text: 'Recreate embeds raw files from the TOML and sends the ordinary file paths to the pull endpoint. Returned records must contain requested, nonduplicate relative paths before their base64 content is written beneath the configured root.' }],
    highlights: [{ title: 'Lambda: move a file bundle through a channel', text: 'Lambda’s wave and transmission theme fits JQyr0’s client role: it checks a local bundle and requests file content from a remote service endpoint.' },
      { title: 'Ordinary and embedded bundle members', text: 'Regular files are named by relative path and fetched from the external service; raw files can be stored directly in TOML as base64 data.' },
      { title: 'A small, explicit command set', text: 'The Rust CLI provides init, packer, check, and recreate commands, with a config-path override and validation for nonempty paths, absolute paths, and parent-directory components.' },
      { title: 'External service integration', text: 'JQyr0 connects checksum checks and file retrieval to service endpoints that exchange paths and base64 content.' }],
    installation: {
      intro: 'Build the Rust 2024 command-line client with Cargo. The dependency set includes Reqwest for blocking HTTP requests, Serde/TOML for configuration, Base64 for embedded and returned bytes, and SHA-256 for bundle checksums.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/JQyr0.git\ncd JQyr0' },
        { label: '02 / BUILD THE CLIENT', code: 'cargo build --release' }
      ],
      note: 'The client integrates with check and pull endpoints that exchange checksums, paths, and base64 file content.'
    },
    usage: {
      heading: 'Define a bundle against a trusted service.',
      intro: 'From an existing, dedicated bundle directory, create a config with its destination root and endpoint routes. Check compares the listed local files; recreate asks the configured service to provide those paths. Use a service you control over HTTPS.',
      commandLabel: 'CONFIGURE, CHECK, AND RECREATE',
      command: '# Run inside a dedicated bundle directory that already contains assets/theme.css.\njqyr0 init --working-dir=. --source=https://your-bundle-service --file=assets/theme.css\njqyr0 check\njqyr0 recreate',
      after: 'The configured service must implement the pull response documented by the project.'
    }
  }, {
    name: 'keyboard',
    slug: 'keyboard',
    sinSlug: 'upsilon',
    status: 'WIP',
    subtitle: 'An ergonomic split keyboard explored through versioned keymaps, generated case geometry, and KiCad electronics.',
    description: 'The keyboard project develops a split, staggered layout with a dedicated thumb cluster and an arrow cluster on the right half. Its versions include JSON keymaps, Ergogen 4.1 YAML geometry, PNG previews, and separate left/right DXF outlines. The layout notes move from a 73-key design to 77 keys, including four 1.5U keys. The KiCad files add a key matrix, per-key diode positions, OLED and controller concepts, and separate STM32G474 reference sheets.',
    stack: ['Ergogen 4.1', 'KiCad', 'DXF', 'JSON Keymaps', 'STM32', 'OLED', 'Choc Layout'],
    repository: 'https://github.com/IhitplayzYT/keyboard',
    overviewHeading: 'Shape a keyboard around two hands.',
    steps: [{ title: 'Compare the layout iterations', text: 'Version 1 stores separate left and right keymaps. Versions 2 and 3 develop a 77-key split arrangement with staggered alpha columns, four wider 1.5U keys, and expanded thumb and navigation areas.' },
      { title: 'Generate the physical outline', text: 'The V3 left.yaml and right.yaml files describe independent halves, thumb clusters, and an arrow-key group. The repository includes corresponding DXF outlines and PNG keymap previews.' }],
    highlights: [{ title: 'Upsilon: a physical assembly', text: 'Upsilon’s bound-matter theme fits this project’s focus on assembling switches, controllers, display, power, and case geometry into a physical input device.' },
      { title: 'Split and staggered ergonomics', text: 'The generated previews show separate hands, column staggering, angled thumb keys, and a dedicated arrow/navigation area on the right half.' },
      { title: 'Three traceable design generations', text: 'Versioned JSON keymaps and PNG previews make the layout changes visible; the latest YAML sources and DXF files describe the mechanical geometry.' },
      { title: 'Electronics have several candidate sheets', text: 'The KiCad project includes a 68-position switch-and-diode matrix, a 128 × 64 OLED sheet, controller references including STM32F411, Pro Micro, and STM32G474 variants, plus USB-C and power circuitry.' }],
    installation: {
      intro: 'Use Ergogen 4.1 to inspect the V3 geometry sources and KiCad to inspect the schematic project.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/keyboard.git\ncd keyboard' },
        { label: '02 / OPEN THE KICAD PROJECT', code: 'PCB/PCB.kicad_pro' },
        { label: 'PROJECT STEP', code: 'v3/left.yaml\nv3/right.yaml' }
      ],
      note: 'The DXF case outlines and PNG previews are already included.'
    },
    usage: {
      heading: 'Move from keymap to circuit.',
      intro: 'Compare the versioned layout previews first, then inspect the V3 left and right geometry and the KiCad switch-matrix and electronics sheets. Use the keymap-to-matrix comparison as a checklist while the design is brought into alignment.',
      commandLabel: 'LATEST GEOMETRY SOURCES',
      command: 'v3/left.yaml\nv3/right.yaml',
      after: 'The latest layout specifies 77 keys, while the current electrical matrix lists 68 switch/diode positions. Reconcile that difference, complete the PCB placement and routing, and add firmware before treating the keyboard as a buildable device.'
    }
  }, {
    name: 'KubeRPC',
    slug: 'kuberpc',
    sinSlug: 'tau',
    subtitle: 'A Kubernetes-inspired cluster control-plane experiment with a Rust gRPC server and a Go command-line client.',
    description: 'KubeRPC pairs KubeR, a Rust/Tonic service, with GoRPC, a Go CLI backed by a parallel Protocol Buffers definition. The implemented API stores pod and node records in MySQL, exposes basic create/get/list/delete and status calls, accepts node registration and heartbeats, and assigns pending pods to the first ready node whose advertised CPU and memory fit.',
    stack: ['Rust', 'Go', 'Tonic', 'gRPC', 'Protocol Buffers', 'Tokio', 'MySQL'],
    repository: 'https://github.com/IhitplayzYT/KuberRPC',
    overviewHeading: 'Coordinate node heartbeats and workload state.',
    steps: [{ title: 'Define cluster records', text: 'The protobuf contract describes nodes, resource capacity, pod specifications, container status, and RPCs for registering nodes, reporting heartbeats, and managing pod records.' },
      { title: 'Persist control-plane state', text: 'The Rust service uses a MySQL-backed state store for node and pod data. The Go client contains matching generated RPC bindings and basic pod/node commands.' },
      { title: 'Try a first-fit placement decision', text: 'When a pod record is created, the scheduler scans ready nodes and selects the first whose advertised free CPU and memory meet the aggregate request. It records the selected node and moves the pod to Scheduled.' }],
    highlights: [{ title: 'Two-language control-plane shape', text: 'KubeR implements the Rust gRPC server and persistence layer; GoRPC provides a separate Go CLI and generated protobuf client.' },
      { title: 'Current RPC surface', text: 'The Rust server implements pod create/get/list/delete, node register/get/list, heartbeat updates, and pod-status reporting.' },
      { title: 'Scheduling is a first sketch', text: 'Placement is first-fit over Ready nodes and checks CPU and memory against the last reported availability.' }],
    installation: {
      intro: 'The repository has two parts: KubeR uses Rust, Tonic, Protocol Buffers, Tokio, and MySQL; GoRPC uses Go and gRPC. The Rust build generates its service bindings from the KubeR proto file.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/KuberRPC.git\ncd KuberRPC' },
        { label: '02 / BUILD THE RUST SERVICE', code: 'cd KubeR\ncargo build --release' },
        { label: '03 / BUILD THE GO CLIENT', code: 'cd GoRPC\ngo build -o kuberctl cmd/*' }
      ],
      note: 'The Rust service expects a MySQL database and generated protobuf bindings.'
    },
    usage: {
      heading: 'Read the control-plane contract first.',
      intro: 'The paired protobuf files are the clearest map of the implemented surface.',
      commandLabel: 'IMPLEMENTED RPC FAMILIES',
      command: 'Pod records     Create · Get · List · Delete\nNode records    Register · Get · List · Heartbeat\nStatus          ReportPodStatus',
      after: ''
    }
  }, {
    name: 'LangCompose',
    slug: 'langcompose',
    sinSlug: 'nu',
    subtitle: 'A Rust project for finding text in JavaScript projects and generating localization-ready wrappers and locale files.',
    description: 'It reads target locale names from a LangCompose file, uses .LangIgnore paths to skip selected files, scans source text for string-like literals, asks a local Ollama model for translations, generates an i18n.js helper and locale JSON, then wraps extracted strings with t(...) calls.',
    stack: ['Rust', 'JavaScript', 'Internationalization', 'Regex', 'Ollama', 'Serde JSON'],
    repository: 'https://github.com/IhitplayzYT/LangCompose',
    overviewHeading: 'Carry interface text across locales.',
    steps: [{ title: 'List the target languages', text: 'A LangCompose text file in the project root supplies locale names such as fr, de, ja, or hi.' },
      { title: 'Extract candidate strings', text: 'The Rust scanner walks project files and uses a regular expression to find quoted text and template literals with alphabetic characters.' },
      { title: 'Generate translation assets', text: 'For configured locales, the translator sends batches to the local Ollama generate endpoint. The tool writes a dynamic-import i18n.js helper, locale JSON, and source edits that wrap strings with t(...); template placeholders are appended as .replace(...) calls.' }],
    highlights: [{ title: 'Nu: the same message in a new register', text: 'Nu’s resonance theme fits the project’s goal of carrying interface text across different language locales, alongside other communication and text projects in this era.' },
      { title: 'A small generated runtime helper', text: 'The generated i18n.js exports setLanguage, t, and getLanguage.' },
      { title: 'Local model translation path', text: 'The current source calls Ollama at localhost:11434/api/generate and defaults to llama3.2. Translation output is parsed as a JSON array; the helper also logs the extracted source strings and model response.' },
      { title: 'Translation helper and locale files', text: 'Generated locale JSON works with an i18n.js helper that exports setLanguage, t, and getLanguage.' }],
    installation: {
      intro: 'Build the Rust 2024 command-line tool with Cargo.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/LangCompose.git\ncd LangCompose' },
        { label: '02 / BUILD THE TOOL', code: 'cargo build --release' }
      ],
      note: 'Keep all experiments on a backed-up project copy.'
    },
    usage: {
      heading: 'Describe locales and exclusions first.',
      intro: 'The project format uses two separate root-level text files: LangCompose lists target locale codes, while .LangIgnore lists files or directories to skip.',
      commandLabel: 'LANGUAGE AND IGNORE CONFIGURATION',
      command: 'LangCompose\nfr\nde\nja\n\n.LangIgnore\ndist/\nvendor/',
      after: 'A migration modifies source files, writes locale data, and creates i18n.js.'
    }
  }, {
    name: 'McRs',
    slug: 'mcrs',
    sinSlug: 'gamma',
    kind: 'library',
    language: 'Rust',
    collectionLabel: 'CRATES',
    subtitle: 'A Rust procedural-macro crate exploring compile-time type metadata and generated struct accessors.',
    description: 'A Rust procedural-macro crate exploring compile-time type metadata and generated struct accessors.',
    stack: ['Rust', 'Procedural Macros', 'syn', 'quote', 'proc-macro2'],
    repository: 'https://github.com/IhitplayzYT/McRs',
    dependencyLabel: 'CARGO PACKAGE',
    dependencySnippet: '[package]\nname = "McRs"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\nsyn = { version = "2", features = ["full"] }\nquote = "1"\nproc-macro2 = "1"',
    gettingStartedHeading: 'Three macro entry points are declared.',
    gettingStartedDescription: 'The source declares a derive macro, a function-like type parser, and a struct attribute macro.',
    quickstartLabel: 'INTENDED MACRO SHAPES',
    quickstartDescription: 'These examples summarize how the declared macros appear at a call site.',
    quickstartSnippet: 'use McRs::{generate_getter_setters, StructMetaData, TYPE};\n\n#[derive(StructMetaData)]\nstruct Record { id: u64 }\n\ntype RecordId = TYPE!("u64");\n\n#[generate_getter_setters]\nstruct Settings { enabled: bool }',
    apiDocPath: '/assets/docs/mcrs-api.json',
    projectUpdate: {
      title: '',
      text: 'The crate manifest names a Rust 2024 proc-macro library using syn, quote, and proc-macro2.'
    }
  }, {
    name: 'PixCu++',
    slug: 'pixcu-plus-plus',
    sinSlug: 'gamma',
    status: 'WIP',
    subtitle: 'A C++ and CUDA image-processing project exploring Gaussian blur on image buffers.',
    description: 'PixCu++ loads images with stb_image and organizes CPU and GPU processing paths around a separable Gaussian blur. The CPU implementation applies horizontal and vertical passes with a normalized kernel, intermediate floating-point buffers, and clamped edge sampling.',
    stack: ['C++23', 'CUDA C++', 'stb_image', 'Gaussian Blur', 'Image Processing'],
    repository: 'https://github.com/IhitplayzYT/PixCu++',
    overviewHeading: 'The first blur in a larger image pipeline.',
    steps: [{ title: 'Select a source image', text: 'The CLI defines image filename extensions along with debug and acceleration options for choosing a processing path.' },
      { title: 'Decode an image buffer', text: 'stb_image loads the file and requests four output channels.' },
      { title: 'Apply the implemented CPU pass', text: 'The CPU path builds a normalized one-dimensional Gaussian kernel, applies horizontal and vertical passes into temporary float buffers, and copies the result back into the image bytes. The configured radius is five and the float sigma value is converted to an integer parameter.' }],
    highlights: [{ title: 'Gamma: shaping light and image', text: 'Gamma’s imagery of radiant energy pairs naturally with a project about transforming image pixels and colors. PixCu++ is the graphics-oriented experiment in this group.' },
      { title: 'A separable Gaussian pass exists', text: 'The CPU implementation uses an 11-sample kernel across rows and columns, clamped edge sampling, normalized weights, and intermediate floating-point buffers to smooth the loaded pixels.' }],
    installation: {
      intro: '',
      commands: [
        { label: 'PROJECT STEP', code: 'C++23 compiler\nCUDA Toolkit with nvcc\nGNU Make\nNVIDIA CUDA headers and runtime' },
        { label: '02 / BUILD THE CURRENT EXPERIMENT', code: 'make' }
      ],
      note: ''
    },
    usage: {
      heading: 'Follow an image through the blur pipeline.',
      intro: '',
      commandLabel: 'CURRENT SOURCE PATH',
      command: 'image path\n  → stb_image decode (RGBA)\n  → CPU route: horizontal + vertical Gaussian blur\n  → processed image buffer\n\nGPU route: CUDA processing path',
      after: 'The project brings image decoding and CPU/CUDA processing into one C++ workflow.'
    }
  }, {
    name: 'Nestle',
    slug: 'nestle',
    sinSlug: 'nu',
    status: 'WIP',
    subtitle: 'Nestle project',
    description: 'The GitHub repository description outlines a smart file browser that uses embeddings to return multimodal search results for text queries across images, videos, audio, and text.',
    stack: ['Python', 'Embeddings', 'Multimodal Search'],
    repository: 'https://github.com/IhitplayzYT/Nestle',
    overviewHeading: 'Search a file library by meaning.',
    steps: [{ title: 'Query across modalities', text: 'The stated goal is to use text queries with embeddings to find relevant items across those media types.' },
      { title: 'Browse the matches', text: 'A file-browser interface is part of the project description.' }],
    highlights: [{ title: 'Nu: search as resonance', text: 'Nu’s frequency and resonance theme fits the project’s stated aim of matching a text query with related content across different media forms.' },
      { title: 'Cross-media intent', text: 'The repository description names image, video, audio, and text search through text queries.' }]
  }, {
    name: 'Network',
    slug: 'network',
    sinSlug: 'kappa',
    kind: 'library',
    language: 'C',
    subtitle: 'A Linux C networking experiment with packet models, serializers, address helpers, and raw-socket routines.',
    description: 'Network contains a C header and three source files for representing Ethernet, IPv4, and ICMP data, converting several structures to byte buffers, displaying fields, and opening Linux raw sockets. The repository also builds a command-line Ethernet demo.',
    stack: ['C', 'Linux', 'Raw Sockets', 'Ethernet', 'IPv4', 'ICMP'],
    repository: 'https://github.com/IhitplayzYT/Network',
    collectionLabel: 'HEADERS',
    dependencyLabel: 'SOURCE REQUIREMENTS',
    dependencySnippet: 'Linux socket headers\nGCC with C2x support\nStandard C library\n\nmake',
    gettingStartedHeading: 'Models, serializers, and helpers.',
    gettingStartedDescription: 'Networks.h declares packet data structures, conversion helpers, diagnostic printers, and socket routines.',
    quickstartLabel: 'DECLARED DATA MODEL',
    quickstartDescription: '',
    quickstartSnippet: '// Create Ethernet and ICMP data structures.\nMac *source = to_macs((i8 *)"02:00:00:00:00:01");\nIp *packet = init_ip(ICMP,\n    (i8 *)"192.0.2.10", (i8 *)"192.0.2.20", 0);',
    apiDocPath: '/assets/docs/network-api.json',
    projectUpdate: {
      title: '',
      text: 'The repository exposes packet structures, parsing/formatting helpers, checksums, serializers, socket setup, send/receive calls, and diagnostic output.'
    }
  }, {
    name: 'NieR',
    slug: 'nier',
    sinSlug: 'phi',
    highlights: [{ title: 'Phi: neural layers built on mathematical operations', text: 'Phi’s mathematical theme fits NieR’s tensor layers, loss functions, and optimization interfaces. It now sits beside TZoR and GradiCulaR as a numerical-computing library.' }],
    kind: 'library',
    language: 'Rust',
    collectionLabel: 'CRATES',
    subtitle: 'A Rust neural-network library for composing tensor layers, losses, optimizers, and sequential training flows.',
    description: 'NieR exposes the NeuralNets crate, a generic Rust API built on the sibling Tensors, Utilities, and Metrics crates. Its layers include dense, convolutional and transposed convolution, normalization, pooling, recurrent, attention, transformer, token embedding, and positional encoding components. Sequential combines these into models with inference, batch updates, epoch fitting, class-index helpers, evaluation, and learning-rate schedules. The repository has detailed source guides and shape notes.',
    stack: ['Rust', 'Neural Networks', 'Autograd', 'Tensor Layers', 'Optimization'],
    repository: 'https://github.com/IhitplayzYT/NieR',
    dependencyLabel: 'LOCAL WORKSPACE DEPENDENCIES',
    dependencySnippet: '[dependencies]\nNeuralNets = { path = "../NieR" }\n\n# NieR itself expects these sibling crates:\nTensors = { path = "../Tensors" }\nUtilities = { path = "../Utilities" }\nMetrics = { path = "../Metrics" }',
    gettingStartedHeading: 'Compose, predict, and train.',
    gettingStartedDescription: 'The public root re-exports Sequential, core layer families, optimizer types, activations, initializers, loss selectors, and training result types. Attention and token embedding are available through the layers modules. The searchable reference indexes 635 source-level API items across public types, variants, fields, methods, and functions.',
    quickstartLabel: 'ONE BATCH TRAINING FLOW',
    quickstartDescription: 'This guide-style example follows the repository README: construct a sequential model, prepare batch tensors, choose an optimizer, and apply one update. Tensor, device, and RNG definitions come from sibling crates.',
    quickstartSnippet: '// Import the model API and its optimizer.\nuse NeuralNets::{Activation, Initializer, Loss, Sequential};\nuse NeuralNets::optim::Optimizer;\nuse Tensors::{dtype::F32, tensor::Tensor};\nuse Utilities::{device::Device::Device, random::Random::Rng};\n\n// Create a reproducible two-layer classifier.\nlet mut rng = Rng::seed(7);\nlet mut model = Sequential::<F32>::new_on(Device::Cpu);\nmodel.emplace_dense(2, 8, Activation::Relu, Initializer::He, &mut rng)?\n     .emplace_dense(8, 1, Activation::Sigmoid, Initializer::Xavier, &mut rng)?;\n\n// Inputs and targets use matching batch dimensions.\nlet x = Tensor::<F32>::from_vec(vec![0.0, 1.0, 1.0, 0.0], &[2, 2])?;\nlet y = Tensor::<F32>::from_vec(vec![1.0, 0.0], &[2, 1])?;\n\n// Compute the loss and update parameters for this batch.\nlet mut optimizer = Optimizer::adam(F32::from_f32(0.001))?;\nlet loss = model.train_on_batch(&x, &y, Loss::BinaryCrossEntropy, &mut optimizer)?;\nprintln!("batch loss: {loss:?}");',
    apiDocPath: '/assets/docs/nier-api.json',
    projectUpdate: {
      title: 'Shape-aware layers with explicit training helpers',
      text: 'The guides describe feature-last dense and normalization layers, channel-first convolution and pooling, batch-first recurrent/attention/transformer inputs, and token-ID embedding. Sequential includes fit options, epoch metrics, class-index convenience paths, and optional learning-rate scheduling.'
    }
  }, {
    name: 'Options_Pricing',
    slug: 'options-pricing',
    sinSlug: 'beta',
    subtitle: 'A Rust command-line calculator for European option prices and Black–Scholes sensitivity measures.',
    description: 'The project separates the Greek formulas into Greeks.rs and uses libm for error-function and related operations.',
    stack: ['Rust', 'Black–Scholes', 'Options Greeks', 'libm'],
    repository: 'https://github.com/IhitplayzYT/Options_Pricing',
    overviewHeading: 'A model price, with its sensitivities beside it.',
    steps: [{ title: 'Evaluate the European call and put', text: 'The code derives d1 and d2, evaluates the normal cumulative distribution with libm’s complementary error function, and applies the Black–Scholes call and put expressions.' },
      { title: 'Display the Greeks', text: 'The output pairs call and put Delta, Theta, and Rho, and shows shared Gamma and Vega values in a colorized terminal table.' }],
    highlights: [{ title: 'CLI and interactive input', text: 'Exactly five numeric values can be supplied on the command line. If the argument count differs from the expected shape, the program falls back to reading five lines interactively.' },
      { title: 'Formula modules are separated', text: 'main.rs calculates d1, d2, normal CDF values, and call/put prices. Greeks.rs contains the Delta, Gamma, Vega, Theta, and Rho helpers.' },
      { title: 'Educational model scope', text: 'The README describes standard Black–Scholes assumptions for European-style options.' }],
    installation: {
      intro: 'The manifest has one dependency, libm 0.2.',
      commands: [
        { label: '01 / CLONE THE REPOSITORY', code: 'git clone https://github.com/IhitplayzYT/Options_Pricing.git\ncd Options_Pricing' },
        { label: '02 / BUILD THE EXECUTABLE', code: 'cargo build --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Run a model calculation.',
      intro: 'Provide the five documented inputs in order. Time is expressed in years; rates and volatility are decimal values.',
      commandLabel: 'COMMAND SHAPE',
      command: 'cargo run -- <spot> <strike> <time_years> <risk_free_rate> <volatility>',
      after: ''
    }
  }, {
    name: 'OS_from_scratch',
    slug: 'os-from-scratch',
    sinSlug: 'upsilon',
    subtitle: 'OS_from_scratch project',
    description: 'OS_from_scratch collects several low-level experiments: a Linux C API and inode filesystem over virtual disk images, a command-line target, custom utility routines, and a real-mode DOS graphics program. The filesystem models 512-byte blocks, a superblock, bitmap allocation, 8.3 names, eight direct inode pointers, and a single indirect block. The GUI subtree’s own README identifies it as VGrender, a separate DOS graphics demo.',
    stack: ['C', '16-bit x86 Assembly', 'Linux', 'Virtual Disks', 'Inode Filesystem', 'DOS/VGA'],
    repository: 'https://github.com/IhitplayzYT/OS_from_scratch',
    overviewHeading: 'Explore the pieces beneath a system.',
    videoUrl: '/assets/media/vgrender-demo.mp4',
    videoCaption: '',
    steps: [{ title: 'Model block devices', text: 'The disk layer opens numbered virtual disk images and reads or writes fixed 512-byte blocks.' },
      { title: 'Track filesystem metadata', text: 'The filesystem defines a superblock, inode bitmap, packed inode records, 8.3 filenames, eight direct block pointers, and one indirect pointer block.' },
      { title: 'Run the separate graphics experiment', text: 'The GUI folder builds a 16-bit DOS program that uses BIOS video services to draw BMP pixels and simple shapes.' }],
    highlights: [{ title: 'Upsilon: hardware and bound matter', text: 'Upsilon’s physical-matter theme suits this project’s experiments with block devices, packed disk structures, real-mode graphics, and low-level C/assembly boundaries.' },
      { title: 'A concrete on-disk model', text: 'The source defines 512-byte blocks, 32-byte inodes, 16 inodes per block, an 8.3 filename format, a bitmap, and direct plus single-indirect inode addressing.' },
      { title: 'Filesystem APIs remain internal', text: 'The filesystem header marks mount, inode, path, directory, and bitmap functions as hidden.' },
      { title: 'Formatting can modify disk images', text: 'A separate utility contains filesystem-formatting code that writes directly to the configured virtual disk image.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / BUILD THE API AND UTILITY', code: 'cd OS_DEV/api\nmake' },
        { label: 'PROJECT STEP', code: 'cd ../cmnd\nmake' },
        { label: '03 / BUILD THE DOS GRAPHICS DEMO', code: 'cd ../Gui\nmake' }
      ],
      note: ''
    }
  }, {
    name: 'PiAck',
    slug: 'piack',
    sinSlug: 'pi',
    subtitle: 'A FastAPI mailbox project for brokering small files and chunked transfers between named users.',
    description: 'The Python project has FastAPI route declarations, in-memory chunk assembly, a disk-backed mailbox layout, cache metadata, and command-line configuration.',
    stack: ['Python', 'FastAPI', 'Uvicorn (declared)', 'HTTP', 'Multipart Files', 'Chunked Transfer'],
    repository: 'https://github.com/IhitplayzYT/PiAck',
    overviewHeading: 'A mailbox between sender and receiver.',
    steps: [{ title: 'Accept a transfer', text: 'The route layer supports two upload shapes: a multipart request for a complete small file and a raw-body route for indexed chunks of a larger file. Sender, recipient, file identifier, and relative path are carried as route or form data.' },
      { title: 'Assemble and store', text: 'The core keeps chunks in an in-memory sender/file map, joins them in index order once the declared count is present, and writes the completed bytes beneath the recipient’s storage directory. A JSON cache records mailbox and transfer metadata.' },
      { title: 'Retrieve mailbox contents', text: 'The read routes enumerate files from the storage tree and intend to return a single binary response or a multipart collection.' },
      { title: 'Configure the service', text: 'The configuration handler groups mailbox changes, storage cleanup, server state, and port settings.' }],
    highlights: [{ title: 'Pi: a companion transfer path', text: 'PiAck is designed to work with PiRelay, so these related transfer experiments belong together as one project family. Pi’s endless spiral gives the mailbox story a fitting image of files moving through a continuing relay.' },
      { title: 'Filesystem mailbox and cache', text: 'Completed content is written into recipient directories, while cache.json stores mailbox metadata and transfer metadata.' },
      { title: 'Mailbox retrieval formats', text: 'The read routes enumerate the storage tree and shape mailbox content as a binary response or multipart collection.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / CREATE A PYTHON ENVIRONMENT', code: 'python -m venv .venv\nsource .venv/bin/activate' },
        { label: '02 / INSTALL DECLARED PACKAGES', code: 'pip install -r requirements.txt' }
      ],
      note: ''
    },
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'PROJECT FLOW',
      command: 'sender\n  → upload one file or a sequence of indexed chunks\n  → assemble bytes in memory\n  → store under the recipient mailbox\n  → recipient requests mailbox contents',
      after: 'PiRelay is the companion client project named by the README.'
    }
  }, {
    name: 'PiRelay',
    slug: 'pirelay',
    sinSlug: 'pi',
    subtitle: 'A Rust async command-line client for routing files and directories through a relay mailbox.',
    description: 'PiRelay is the client-side companion to PiAck. It parses SEND and RECEIVE modes, derives a sender label from the USER environment variable, posts small files as multipart form data, and splits larger files into 1 MiB chunks. Tokio and reqwest support recursive directory transfers and multipart receive handling.',
    stack: ['Rust', 'Tokio', 'reqwest', 'Serde', 'HTTP', 'Chunked Transfer'],
    repository: 'https://github.com/IhitplayzYT/PiRelay',
    overviewHeading: 'Carry a file through the relay.',
    steps: [{ title: 'Choose a transfer direction', text: 'The CLI has SEND and RECEIVE modes. SEND associates one or more local paths with recipients; RECEIVE can request a general mailbox or name senders and an optional output directory.' },
      { title: 'Send small files or chunks', text: 'Files up to 5 MiB are read into memory and sent as multipart data. Larger files are also read fully into memory, divided into 1 MiB slices, and posted sequentially with sender, relative path, and chunk metadata.' },
      { title: 'Walk directories recursively', text: 'Directory inputs are traversed recursively and each file is submitted separately with a path relative to the chosen directory.' },
    { title: 'Save received responses', text: 'Single responses use an X-File-Name header when available; multipart responses parse each part and write the extracted filename under the selected output directory.' }],
    highlights: [{ title: 'Pi: paired mailbox and relay', text: 'Their complementary roles make a coherent project family under Pi.' },
      { title: 'Automatic size-based transfer shape', text: 'A fixed 5 MiB threshold selects a single multipart upload or sequential 1 MiB chunk requests. Chunk identifiers are derived from the sender and relative path.' },
      { title: 'Async Rust client structure', text: 'Tokio provides the async entry point, reqwest handles HTTP, and the CLI helper collects recipients, paths, sender filters, connection fields, and an optional JSON configuration file.' },
    { title: 'Configurable relay connection', text: 'The optional JSON configuration and connection fields shape how the client communicates with the relay service.' }],
    installation: {
      intro: 'Build the command-line client with a Rust 2021 toolchain and Cargo.',
      commands: [
        { label: '01 / CLONE THE CLIENT', code: 'git clone https://github.com/IhitplayzYT/PiRelay.git\ncd PiRelay' },
        { label: '02 / BUILD THE RELEASE BINARY', code: 'cargo build --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Follow a transfer from local path to mailbox.',
      intro: 'The reciprocal receive flow requests mailbox content and writes returned files locally.',
      commandLabel: 'PROJECT FLOW',
      command: 'local file or directory\n  → select recipient and connection\n  → multipart upload or sequential chunks\n  → relay stores the recipient mailbox\n  → receiver requests mailbox content\n  → client saves the response locally',
      after: ''
    }
  }, {
    name: 'OsMofuse',
    slug: 'osmofuse',
    sinSlug: 'psi',
    status: 'WIP',
    subtitle: 'An caption-conditioned diffusion model for generating small images from text.',
    description: 'OsMofuse is a single-file PyTorch project of a denoising diffusion model conditioned on image captions. It pairs PNG images with same-name text captions, tokenizes the captions into a small vocabulary, and trains a compact U-Net to predict noise over a linear diffusion schedule. Sampling reverses that process and returns RGB image tensors in the [-1, 1] range.' ,
    stack: ['Python', 'PyTorch', 'NumPy', 'Pillow', 'DDPM', 'Conditional U-Net'],
    repository: 'https://github.com/IhitplayzYT/OsMofuse',
    overviewHeading: 'Teach noise to follow a caption.',
    steps: [{ title: 'Pair images and captions', text: 'Images are converted to RGB, resized to a square, and normalized from byte pixels into the [-1, 1] range.' },
      { title: 'Encode the text and time step', text: 'Captions are lowercased and split with a regular expression. A dataset vocabulary supplies token IDs and masks; the conditional U-Net combines pooled text embeddings with sinusoidal diffusion-time embeddings.' },
      { title: 'Learn to predict injected noise', text: 'Training selects a random timestep, adds schedule-scaled Gaussian noise to each image, predicts that noise with the U-Net, and minimizes mean-squared error using AdamW.' },
      { title: 'Sample by reversing the schedule', text: 'Given one caption or a list of captions, sampling starts from Gaussian image tensors and applies the reverse update from the last timestep to zero.' }],
    highlights: [{ title: 'Psi: a field of possible forms', text: 'Psi’s mythic association with the mind and unseen states fits a generative model that turns a language prompt and random latent noise into a possible image.' },
      { title: 'Dataset and tensor contract', text: 'Put image/caption pairs such as cat.png and cat.txt directly in one directory. Each item yields a normalized RGB tensor, a fixed-length token-ID tensor, and a boolean padding mask.' },
      { title: 'Small conditional U-Net', text: 'The model uses two downsampling stages, a middle block, skip connections, and two upsampling stages. Text embeddings are masked-mean pooled; learned timestep features condition the convolutional blocks.' }],
    installation: {
      intro: 'Install compatible dependencies in a Python environment before using the API.',
      commands: [
        { label: '01 / PREPARE CAPTIONED TRAINING IMAGES', code: 'data/\n  cat.png\n  cat.txt\n  landscape.png\n  landscape.txt' },
        { label: '02 / MATCH THE CONSTRUCTOR API', code: 'DiffusionModel("data", image_size=64, batch=8, timesteps=1000)' }
      ],
      note: ''
    },
    usage: {
      heading: 'Train from paired images, then sample.',
      intro: 'This source-aligned example demonstrates the class API. Training constructs the dataset and vocabulary; sampling uses that vocabulary to encode a prompt and returns a batch of normalized RGB tensors.',
      commandLabel: 'PYTHON API',
      command: '# Each PNG needs a same-stem caption file in ./data.\nfrom diffusion import DiffusionModel\n\n# The implemented argument is `batch`, not `batch_size`.\nmodel = DiffusionModel("./data", image_size=64, batch=8, timesteps=1000)\nlosses = model.train(epochs=10)\nmodel.save("checkpoint.pt")\n\n# Returns a tensor shaped (1, 3, 64, 64), clamped to [-1, 1].\nimages = model.sample("a small blue bird on a branch")',
      after: ''
    }
  }, {
    name: 'RaieLZ',
    slug: 'raielz',
    sinSlug: 'lambda',
    subtitle: 'A Ratatui terminal email-client project with IMAP inbox retrieval and a MySQL-backed message model.',
    description: 'RaieLZ provides a local terminal mail workflow: it connects to a configured MySQL database, initializes account and mailbox tables, retrieves INBOX messages over IMAP, parses headers and bodies, stores message records, and presents folders, a message list, and a detail view in Ratatui. The repository also includes POP3 and SMTP helpers, attachment and settings parsers, and CRUD-oriented database types.',
    stack: ['Rust', 'Ratatui', 'Crossterm', 'Tokio', 'MySQL', 'IMAP', 'POP3 (helper only)', 'SMTP (helper only)'],
    repository: 'https://github.com/IhitplayzYT/RaieLZ',
    overviewHeading: 'Give the mailbox a terminal home.',
    steps: [{ title: 'Load account and mailbox state', text: 'Startup builds a MySQL connection from the local database options, runs the checked-in schema initializer, and looks up or creates one account with default folders.' },
      { title: 'Fetch the inbox over IMAP', text: 'The current app path opens a TLS IMAP connection, logs in, selects INBOX, fetches message bodies, and passes them to the project parser.' },
      { title: 'Browse in the terminal', text: 'The Ratatui view shows a folder column, a list of messages, and a message detail pane.' }],
    highlights: [{ title: 'Lambda: messages carried through protocols', text: 'Lambda’s spectral and wave imagery gives this project a fitting home: RaieLZ centers on messages moving through mail protocols and then being rendered as readable text in a terminal.' },
      { title: 'A relational mailbox schema', text: 'The MySQL schema models accounts, folders, threads, emails, and attachments with foreign keys and common lookup indexes.' }],
    installation: {
      intro: 'RaieLZ is a Rust 2024 Cargo application with a local MySQL dependency and terminal UI.',
      commands: [
        { label: '01 / BUILD THE RUST APPLICATION', code: 'cargo build --release' },
        { label: '02 / SET LOCAL DATABASE AND MAIL OPTIONS', code: 'export DB_USER="your-local-user"\nexport DB_PASS="your-local-password"\nexport DB="your-local-database"\nexport MAIL="your-mail-address"\nexport PASS="your-mail-app-password"' },
        { label: '03 / START FROM THE REPOSITORY ROOT', code: 'cargo run --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Inspect the inbox path that exists today.',
      intro: 'The current application path is a basic IMAP-to-MySQL-to-terminal loop.',
      commandLabel: 'CURRENT STARTUP FLOW',
      command: 'local MySQL connection\n  → initialize account / folder / email tables\n  → create or find the configured account\n  → fetch INBOX message bodies over IMAP\n  → parse basic fields and insert message rows\n  → browse folders and message details in Ratatui',
      after: ''
    }
  }, {
    name: 'RelNeCraph',
    slug: 'relnecraph',
    sinSlug: 'mu',
    subtitle: 'A Python project for routing queries among MySQL, Neo4j, and ChromaDB with a local Ollama model.',
    description: 'RelNeCraph brings relational records, graph relationships, and vector similarity search together with a query classifier and local language-model agent. It includes MySQL/SQLAlchemy, Neo4j, and ChromaDB connectors; vector create, search, update, and delete operations; Ollama generate/chat requests; readers for tabular documents and common text formats; optional NLTK preprocessing; and a Pygame force-directed graph demo.',
    stack: ['Python', 'Ollama', 'MySQL', 'SQLAlchemy', 'Neo4j', 'ChromaDB', 'Pandas', 'NLTK', 'Pygame'],
    repository: 'https://github.com/IhitplayzYT/RelNeCraph',
    overviewHeading: 'Bring three kinds of data into one query workspace.',
    steps: [{ title: 'Read local inputs', text: 'The file layer converts CSV and spreadsheet rows to text, extracts PDF pages, reads plain text, HTML, Word documents, and logs, and can fetch page text from an HTTP link. SQL files are split into statements for backend execution. The CLI also accepts raw text and preprocessing flags.' },
      { title: 'Choose a data model', text: 'The database layer defines SQLAlchemy, Neo4j, and ChromaDB operations plus a compact pipe-delimited format for direct vector insert, search, update, and delete calls.' },
      { title: 'Preprocess text when requested', text: 'The optional NLTK path removes stopwords and applies Porter stemming, with a separate line splitter.' },
      { title: 'Inspect a graph separately', text: 'A standalone Pygame visualizer implements a force-directed layout with entity, concept, relationship, and attribute node styles, dragging, zoom, and graph navigation.' }],
    highlights: [{ title: 'Three backend shapes are represented in source', text: 'The code declares MySQL through SQLAlchemy, graph queries through Neo4j, and vector operations through ChromaDB.' },
      { title: 'The visualizer is an independent experiment', text: 'The Pygame module contains its own sample graph and force-layout loop.' }],
    installation: {
      intro: 'The Python source depends on the packages in requirements.txt, including database clients, document readers, Ollama HTTP requests, NLTK, and Pygame.',
      commands: [
        { label: '01 / INSTALL THE DECLARED PYTHON PACKAGES', code: 'python3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt' },
        { label: '02 / CONFIGURE LOCAL SERVICE CREDENTIALS', code: 'Set the MySQL and Neo4j values in your private environment configuration.\nKeep credentials out of source control and terminal screenshots.' },
        { label: '03 / START THE LOCAL MODEL SERVICE', code: 'Start Ollama locally and make the configured model available before using the agent path.' }
      ],
      note: 'Vector storage uses a default Chroma client, and first-time text preprocessing downloads NLTK stopwords.'
    },
    usage: {
      heading: '',
      intro: 'The architecture sketches a common entry point that classifies a request and dispatches it to one of three storage models.',
      commandLabel: 'PROJECT FLOW',
      command: 'text / document / direct query\n  → optional stopword and stemming pass\n  → Ollama selects REL, GRAPH, or VEC\n  → MySQL, Neo4j, or ChromaDB operation\n  → formatted result for the caller',
      after: ''
    }
  }, {
    name: 'Reporsion',
    slug: 'reporsion',
    sinSlug: 'kappa',
    subtitle: 'A dependency-free Rust CLI that finds nested Git repositories and propagates reviewed ignore rules to their ancestor .gitignore files.',
    description: 'Reporsion scans a chosen root for nested Git repositories by detecting a .git directory or worktree marker file. For each repository, it plans configured ignore rules in that repository’s .gitignore and in each ancestor .gitignore up to the scan root, prefixing paths relative to each level. It supports a dry-run preview, repeatable relative exclusions, custom rules, optional default rules, verbose reports, and deterministic deduplication.',
    stack: ['Rust', 'Rust Standard Library', 'Git', 'Filesystem Traversal'],
    repository: 'https://github.com/IhitplayzYT/Reporsion',
    overviewHeading: 'Carry ignore rules through nested checkouts.',
    steps: [{ title: 'Walk the selected tree', text: 'The scanner canonicalizes the root, descends into real directories, and marks a directory as a repository when it contains a .git directory or file.' },
      { title: 'Plan each ancestor rule', text: 'For every discovered repository, each configured pattern is added to its own .gitignore and to each ancestor ignore file up to the scan root. The repository-relative prefix changes at every level, so a nested checkout can be excluded by a path that is meaningful from each parent directory.' },
      { title: 'Deduplicate and preserve content', text: 'Existing nonempty lines are compared as complete trimmed lines, preventing repeat additions while leaving comments and the rest of the original file text intact.' }],
    highlights: [{ title: 'Kappa: paths bend through nested layers', text: 'Kappa’s curvature motif suits Reporsion’s traversal through nested repository boundaries: each discovered checkout contributes a different relative path as rules are propagated outward through its parent chain.' },
      { title: 'Git repositories and worktrees', text: 'Detection accepts both a .git directory and a .git marker file, so linked worktree checkouts are included.' },
      { title: 'Dry-run and explicit scope controls', text: 'Use the preview mode before writing. Custom rules can replace or extend the default .git/ and .gitignore patterns.' },
      { title: 'Conservative filesystem traversal', text: 'It canonicalizes the root and rejects absolute or parent-traversing exclusion paths so exclusions stay within that root.' },
      { title: 'Pattern behavior is intentionally direct', text: 'The same custom ignore pattern is propagated to the repository and its ancestors with path prefixes.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / BUILD THE RELEASE BINARY', code: 'cargo build --release' },
        { label: '02 / PREVIEW A WORKSPACE', code: './target/release/reporsion --dry-run --verbose /path/to/workspace' },
        { label: 'PROJECT STEP', code: './target/release/reporsion --root /path/to/workspace' }
      ],
      note: 'Inspect the dry-run output and keep a recoverable copy of important ignore files before applying changes.'
    },
    usage: {
      heading: 'Preview the rule path from checkout to root.',
      intro: 'The default policy adds .git/ and .gitignore to each nested repository’s own ignore file and propagates repository-relative versions through each ancestor up to the scan root.',
      commandLabel: 'NESTED REPOSITORY EXAMPLE',
      command: 'workspace/.gitignore                 packages/tool/.git/\nworkspace/packages/.gitignore         tool/.git/\nworkspace/packages/tool/.gitignore    .git/ and .gitignore',
      after: ''
    }
  }, {
    name: 'Retify',
    slug: 'retify',
    sinSlug: 'mu',
    subtitle: 'A Rust graph-theory project with a sample computer-science knowledge graph and a Unix FIFO query interface.',
    description: 'Retify defines a UUID-based directed graph, preloads relationships among data structures, algorithms, complexity classes, and usage patterns, and includes DFS/BFS traversal, cycle detection, path enumeration, topological ordering, and distance queries. Treat the graph algorithms and IPC service as an educational project.',
    stack: ['Rust', 'UUID', 'Unix FIFOs', 'nix', 'Directed Graphs', 'BFS / DFS'],
    repository: 'https://github.com/IhitplayzYT/Retify',
    overviewHeading: 'Connect concepts, then walk their paths.',
    steps: [{ title: 'Start from a fixed concept graph', text: 'generate_sample_graph builds an in-memory directed graph linking arrays and lists, stacks and queues, tree and graph families, hash structures, algorithms, complexity labels, and usage patterns.' },
      { title: 'Address nodes by UUID', text: 'KGraph exposes methods to add and remove nodes and edges, read neighboring UUIDs, and inspect node data.' },
      { title: 'Explore relationships with graph routines', text: 'The model contains depth-first and breadth-first traversal, cycle-aware DFS, cycle detection, a DFS path search, all-simple-path enumeration, Kahn-style topological ordering, and BFS distance queries.' },
      { title: 'Send read commands over named pipes', text: 'The CLI recognizes get_node, get_neighbour, prune, and a UUID shorthand. It creates or opens one or two Unix FIFOs, buffers incoming and outgoing text, and formats node data for a reply.' }],
    highlights: [{ title: 'Mu: a graph as one map of many concepts', text: 'Mu’s single-view theme fits Retify’s central model: connect data structures, algorithms, complexity, and usage patterns into one browsable knowledge graph. It sits with RelNeCraph, another project exploring graph-based knowledge and query representations.' },
      { title: 'A broad hand-built CS sample', text: 'The seeded graph connects common linear, tree, graph, and hash structures to algorithms, asymptotic labels, and usage characteristics.' }],
    installation: {
      intro: 'Retify is a Rust 2024 binary using the nix crate for FIFO creation and UUID for node identifiers. The crate is Unix-specific because main.rs imports Unix filesystem APIs.',
      commands: [
        { label: '01 / BUILD THE RUST BINARY', code: 'cargo build --release' },
        { label: 'PROJECT STEP', code: 'Default paths: /tmp/iopipe for both input and output\nSeparate paths are accepted with --ipipe and --opipe.' },
        { label: '03 / CHECK THE SOURCE-LEVEL COMMAND SET', code: 'get_node <uuid>\nget_neighbour <uuid>\nprune <max-distance> <uuid>' }
      ],
      note: ''
    },
    usage: {
      heading: '',
      intro: 'The design starts with a fixed graph, accepts textual UUID queries over an input FIFO, and formats node or neighbor details for an output FIFO.',
      commandLabel: 'PROJECT FLOW',
      command: 'start process with input/output FIFO paths\n  → read get_node, get_neighbour, or prune request\n  → query the in-memory KGraph\n  → format matching node payloads\n  → write a response to the output FIFO',
      after: ''
    }
  }, {
    name: 'RLNet',
    slug: 'rlnet',
    sinSlug: 'pi',
    status: 'WIP',
    subtitle: 'A Rust reinforcement-learning routing experiment built around the VNetRT network simulator.',
    description: 'RLNet is described by its GitHub repository as a from-scratch reinforcement-learning network-routing optimizer. The local Rust program creates a 20-node tree-topology VNetRT environment, asks an Agent for an action, steps the simulator, and calls a learning hook.',
    stack: ['Rust', 'VNetRT', 'tch', 'UUID', 'Network Simulation', 'Reinforcement Learning'],
    repository: 'https://github.com/IhitplayzYT/RLNet',
    overviewHeading: 'Teach a packet to find its route.',
    steps: [{ title: 'Construct a network simulation', text: 'main overrides VNetRT defaults to use a 20-node tree topology. The remaining defaults supply network bandwidth and latency, uniform traffic, a composite reward, full observations, a fixed seed, and a 1000-step episode limit.' },
      { title: 'Inspect the available action shape', text: 'The VNetRT environment exposes a discrete action-space size based on the current packet and router counts.' },
    { title: 'Produce an action and advance the simulator', text: 'The agent creates a broadcast action with a generated UUID, then passes it to the simulator for the next network state.' }],
    highlights: [{ title: 'Pi: routing through connected paths', text: 'Pi’s spiral and endless-path imagery fits an experiment about choosing routes through a network. RLNet shares that flow theme with PiAck and PiRelay, which move files between endpoints; the three projects approach network movement from simulation, service, and client sides.' },
      { title: 'The local experiment is a small tree network', text: 'The runner configures VNetRT with 20 nodes and Tree topology, then uses the dependency’s default traffic, reward, observation, seed, and maximum-step settings. It resets the environment once before entering the requested loop.' }],
    installation: {
      intro: 'RLNet is a Rust 2024 Cargo binary built around the sibling VNetRT crate and reinforcement-learning concepts.',
      commands: [
        { label: '01 / KEEP THE SIBLING CRATE AVAILABLE', code: 'Projects/\n  RLNet/\n  VNetRT/' },
        { label: '02 / BUILD THE RUST PROJECT', code: 'cargo build --release' },
        { label: '03 / SET THE LOOP LIMIT', code: 'cargo run --release -- --episodes=1000' }
      ],
      note: 'The CLI default is 1000 loop iterations and accepts a debug flag.'
    },
    usage: {
      heading: 'Follow the current simulator loop.',
    intro: 'The runner creates a seeded VNetRT tree environment, requests agent actions, advances the simulator, and calls the learning hook until the loop limit or a terminal step.',
      commandLabel: 'CURRENT EXECUTION SHAPE',
    command: 'VNetRT: 20-node tree + default traffic/reward\n  → env.reset()\n  → Agent returns Broadcast(random UUID)\n  → env.step(action)\n  → Agent::learn(StepResult)\n  → continue to terminal step or loop bound',
      after: ''
    }
  }, {
    name: 'RuSFT',
    slug: 'rusft',
    sinSlug: 'chi',
    subtitle: 'A Python research system for topic experts, learned routing, vector retrieval, and retrieval-augmented generation.',
    description: 'RuSFT brings together topic-specific causal language-model experts with LoRA adapters, a neural router that can select and weight multiple experts, FAISS-backed topic and router stores, and an RAG layer that can retrieve context for experts and routing. Its data pipeline collects technical corpora, converts documents into chunks, indexes embeddings, and exposes collection, indexing, training, and inference commands.',
    stack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'PEFT / LoRA', 'FAISS', 'Sentence Transformers', 'TRL'],
    repository: 'https://github.com/IhitplayzYT/RuSFT',
    overviewHeading: 'Specialists, routed by the shape of a question.',
    steps: [{ title: 'Collect technical material', text: 'The collection path can pull Linux, Rust, Go, networking, and book sources, then ingest supported documents into a JSONL corpus. Pulling sources performs network and filesystem work when the command is run.' },
      { title: 'Chunk and index by topic', text: 'The indexer reads JSONL or supported document directories, assigns each source to an enabled topic, splits text around paragraph and sentence boundaries, embeds each chunk, and saves topic FAISS indexes.' },
      { title: 'Prepare topic experts', text: 'Each enabled topic loads a causal language model and either an existing PEFT adapter or a new LoRA adapter.' },
      { title: 'Route, retrieve, and compose', text: 'A neural gate scores the experts and predicts how many to select. The RAG system can augment the query using router-store context, retrieve per-expert passages, and combine answers by highest weight, consensus, concatenation, or synthesis.' }],
    highlights: [{ title: 'Topic-specific model experts', text: 'TopicConfig associates each enabled subject with a model path, optional LoRA path, vector database path, and weight. The default topic factory includes coding, mathematics, science, general, design, and finance.' },
      { title: 'A learned, weighted router', text: 'The Router scores all experts, selects up to a configured maximum, predicts a selected-expert count, and renormalizes the active weights. Its training loss combines expert-distribution KL divergence with a selected-count classification loss.' },
      { title: 'Retrieval at two levels', text: 'ExpertRAGContainer retrieves passages from a topic store before generation. RouterRAGContainer can retrieve from a separate router store and blend that context embedding with the query embedding before routing.' },
      { title: 'FAISS-backed memory', text: 'TopicVectorDB and RouterVectorDB store embeddings, text, metadata, access counts, and FAISS indexes.' },
      { title: 'Multiple answer-fusion paths', text: 'The RAG coordinator can return the highest-weight expert, choose the most textually overlapping answer, concatenate expert responses, or ask the highest-weight expert to synthesize candidates.' },
      { title: 'corpus collection is a separate, explicit stage', text: 'The README describes Linux, Rust, Go, networking, and books as source families.' }],
    installation: {
      intro: 'The repository is a Python command-line research project.',
      commands: [
        { label: '01 / CREATE AN ISOLATED PYTHON ENVIRONMENT', code: 'python -m venv .venv\nsource .venv/bin/activate' },
        { label: '02 / INSTALL DECLARED DEPENDENCIES', code: 'python -m pip install -r requirements.txt' },
        { label: '03 / CREATE THE DEFAULT CONFIGURATION', code: 'python src/main.py setup --create-config --config ./config/moe_config.toml' }
      ],
      note: 'The configuration file is generated by the setup command.'
    },
    usage: {
      heading: 'Move from corpus to a routed answer.',
    intro: 'The integrated entry point exposes collect, index, setup, train, infer, and pipeline commands for moving from a corpus to routed model responses.',
      commandLabel: 'PROJECT FLOW',
      command: 'python src/main.py collect --sources rust linux --output ./data/corpus.jsonl\npython src/main.py index --data ./data/corpus.jsonl --config ./config/moe_config.toml\npython src/main.py train --config ./config/moe_config.toml\npython src/main.py infer --config ./config/moe_config.toml --query "How does Rust ownership work?"',
      after: 'The standalone moe_main.py entry point also supports topic data loading and inference.'
    }
  }, {
    name: 'Interpretor',
    slug: 'interpretor',
    sinSlug: 'chi',
    subtitle: 'A Rust implementation of a small custom language, from token stream through semantic checks to direct AST execution.',
    description: 'Interpretor defines the .ihit language and implements a hand-written tokenizer, recursive-descent parser, AST, semantic analyzer, and runtime evaluator in Rust. The source includes declarations for functions, structs, and enums; scoped variables; expressions and operators; conditional and loop statements; and basic print and scan calls.',
    stack: ['Rust', 'Recursive-descent parsing', 'AST interpreter', 'Static semantic analysis', 'Custom language design'],
    repository: 'https://github.com/IhitplayzYT/Interpretor',
    overviewHeading: 'Give a small language its own path to execution.',
    steps: [{ title: 'Read a source file', text: 'The command-line layer accepts .ihit or .rs paths plus debug and pretty-print flags.' },
      { title: 'Tokenize the text', text: 'A hand-written character scanner maps keywords, literals, delimiters, and operators into LTOK variants. The token stream can be printed in compact or pretty form when debug mode is enabled.' },
      { title: 'Build and validate an AST', text: 'The recursive-descent parser assembles declarations and statements into the Code tree. The semantic analyzer maintains scopes and checks declarations, types, function signatures, fields, and control-flow context.' },
      { title: 'Execute the entry point', text: 'The Codegen runtime registers declarations and built-in names, finds main, and evaluates its statements using scoped values.' }],
    highlights: [{ title: 'A language pipeline in one Rust binary', text: 'The repository separates token definitions, tokenization, parsing, AST nodes, semantic analysis, interpretation, diagnostics, and pretty-printing into focused source modules.' },
      { title: 'Expressions and control flow', text: 'The AST and evaluator cover numeric, string, boolean, and null values; arithmetic, comparison, logical, and bitwise operators; assignment forms; function calls; if/else; while and range-based for loops; break, continue, and return.' },
      { title: 'Functions and user-defined shapes', text: 'The parser and semantic analyzer contain representations for typed function parameters and return types, struct fields, and single, tuple, or struct-shaped enum variants.' },
      { title: 'A small command-line interface', text: 'The CLI recognizes source paths, -d for token and AST diagnostics, -f for pretty formatting, and -E=(NAME=VALUE,...) for environment values. The Makefile provides build, run, install, uninstall, and clean targets.' },
      { title: 'The runtime evaluates the AST', text: 'Codegen::Exec registers declarations, locates main, and evaluates the AST in an in-process value environment.' }
    ],
    installation: {
      intro: 'Build from the repository root.',
      commands: [
        { label: '01 / BUILD THE RUST BINARY', code: 'cargo build --release' },
        { label: '02 / RUN A SOURCE FILE', code: 'cargo run --release -- path/to/program.ihit' },
        { label: '03 / PRINT TOKENS AND AST DETAILS', code: 'cargo run --release -- -d path/to/program.ihit' }
      ],
      note: 'The CLI also accepts -d and -f for diagnostics and pretty output. Its environment argument syntax is -E=(NAME=VALUE,...).'
    },
    usage: {
      heading: 'Write a small program, then interpret it.',
      intro: 'A source file declares a main function and uses the custom language’s let, function, expression, and control-flow syntax.',
      commandLabel: 'EXAMPLE SOURCE / program.ihit',
      command: 'fn main() {\n    let mut total = 0;\n    for i in 0..5 {\n        total += i;\n    }\n    println("sum = {}", total);\n}',
      after: 'Run the program with cargo run --release -- program.ihit to explore the language runtime.'
    }
  }, {
    name: 'MacroPad',
    slug: 'macropad',
    sinSlug: 'upsilon',
    subtitle: 'A 22-key STM32F072 macro pad with hot-swap Choc switches, two rotary encoders, USB-C, storage, and an OLED concept.',
    description: 'MacroPad is a compact keyboard and control-surface hardware project represented by two KiCad revisions, a JSON key layout, component datasheets, and PCB routing captures. The documented layout has 22 keys: seventeen 1u, four 1.5u, and one 2u position. The schematics use an STM32F072 controller and show hot-swap Choc switch footprints, two rotary encoders, USB-C, microSD, and an OLED connection.',
    stack: ['KiCad', 'STM32F072', 'USB-C', 'Kailh Choc', 'Rotary Encoders', 'PCB Design', 'Hardware Prototyping'],
    repository: 'https://github.com/IhitplayzYT/MacroPad',
    overviewHeading: 'A small field of keys for repeatable actions.',
    projectImages: [
      { src: '/assets/media/macropad-pcb-draft.png', alt: 'KiCad routing capture of the first MacroPad PCB revision, with a keyboard matrix below the controller, USB-C, rotary encoders, and support circuitry.', caption: 'Routing study · first PCB revision' },
      { src: '/assets/media/macropad-key-layout.png', alt: 'MacroPad key placement drawing showing compact rows and larger keys.', caption: 'Key placement · 22-key layout' }
    ],
    steps: [{ title: 'Shape the key field', text: 'A keyboard-layout JSON file records staggered rows and wider key positions. The accompanying notes define a 22-position arrangement with 1u, 1.5u, and 2u keycaps.' },
      { title: 'Connect the controls', text: 'The KiCad schematics pair the hot-swap Choc matrix with an STM32F072, two rotary encoders, USB-C, a microSD connector, and an OLED header.' },
      { title: 'Route the board', text: 'The PCB files contain placed footprints and routed copper for the key matrix and controller area. A saved routing capture documents one board revision; a second KiCad revision is also present.' },
      { title: 'Board design details', text: 'The v2 notes catalogue alignment, encoder footprints, USB pair routing, copper fills, mounting, connectors, and optional battery, lighting, Bluetooth, and slider features.' }],
    highlights: [{ title: 'Upsilon: a physical control instrument', text: 'Upsilon’s domain is bounded matter and hardware. MacroPad belongs with the portfolio’s keyboard and electronics projects: its design turns a physical switch matrix, MCU, connectors, and rotary controls into one compact device.' },
      { title: 'A documented 22-key layout', text: 'The project notes total 17 single-unit keys, four 1.5u keys, and one 2u key. The JSON and drawing capture the staggered arrangement and wider key positions.' },
      { title: 'A controller-centered board', text: 'The current schematics identify an STM32F072CBTx with USB-C, microSD, rotary encoder inputs, and an OLED connection. The PCB also contains the hot-swap Choc footprints and supporting passives.' },
      { title: 'Two board revisions are preserved', text: 'The repository includes a first KiCad design and a nested Macropad_v2 revision with its own schematic, PCB, key layout, and open-work notes. The visible routing capture belongs to the first revision and is labeled accordingly.' },
      { title: 'Two board revisions are preserved', text: 'The repository includes first and second KiCad revisions with schematics, PCB layouts, and key-placement files.' }],
    usage: {
      heading: 'Inspect the hardware design by revision.',
      intro: '',
      commandLabel: 'PROJECT FILES',
      command: 'PCB/PCB.kicad_pro             first KiCad revision\nPCB/PCB.kicad_sch             controller and peripheral schematic\nPCB/PCB.kicad_pcb             first routed board\nMacropad_v2/PCB/              second design revision\nkeyboard-layout.json         switch placement data',
      after: 'The included board image is a routing study from the first revision.'
    }
  }, {
    name: 'RVoic3',
    slug: 'rvoic3',
    sinSlug: 'omega',
    subtitle: 'A Rust terminal project for pairwise text chat with webcam and microphone capture over TCP.',
    description: 'RVoic3 prompts for a username, a shared connection string, and whether to listen or connect, then starts a Ratatui chat interface around a Tokio TCP connection. Its protocol uses length-prefixed JSON messages for text, camera frame bytes, microphone samples, and a connection handshake.',
    stack: ['Rust', 'Tokio', 'Ratatui', 'Crossterm', 'TCP', 'Serde JSON', 'Video4Linux', 'CPAL'],
    repository: 'https://github.com/IhitplayzYT/RVoic3',
    overviewHeading: 'A voice between two terminals.',
    steps: [{ title: 'Choose a peer and a role', text: 'At startup the program asks for a username, a shared connection string, then listener or connector mode. The listener enters a port; the connector enters a peer address.' },
      { title: 'Exchange a simple handshake', text: 'The listener accepts a TCP connection and compares the received connection string. The connector waits for an acceptance message before opening the terminal interface.' },
      { title: 'Open the terminal workspace', text: 'The c, m, and a keys toggle camera, microphone, and audio state; q exits.' },
      { title: 'Send typed protocol messages', text: 'The network module frames Serde JSON payloads with a four-byte length prefix.' }],
    highlights: [{ title: 'A real TCP connection skeleton', text: 'PeerConnection provides async send and receive methods, and the protocol includes a small connect/accept handshake. A listener binds to all interfaces on its chosen port; a client connects to the address entered at the prompt.' },
      { title: 'A terminal control surface', text: 'The Ratatui view separates webcam status, call toggles, chat history, and message input. Crossterm handles key events and Tokio tasks bridge UI, network, microphone, and camera work.' },
      { title: 'Device access starts with the session', text: 'The app initializes webcam capture as enabled and constructs microphone and speaker streams after the peer connects.' }],
    installation: {
      intro: 'The crate is a Rust 2021 binary using Tokio, Ratatui/Crossterm, Video4Linux, and CPAL.',
      commands: [
        { label: '01 / BUILD THE RUST APPLICATION', code: 'cargo build --release' },
        { label: '02 / START THE INTERACTIVE SESSION', code: 'cargo run --release' }
      ],
      note: ''
    },
    usage: {
      heading: 'Pair a listener with a connector.',
      intro: 'Run the application on both machines. One side selects listener mode and enters a port; the other selects connector mode and enters that address. Both enter the same connection string.',
      commandLabel: 'INTERACTIVE STARTUP',
      command: 'cargo run --release\nusername: alice\nconnection string: shared-room-key\nmode: l\nlisten port: 8080\n\n# On the other side: choose c and enter host:8080',
      after: 'Once the terminal appears, c, m, and a toggle the displayed camera, microphone, and audio flags, while q exits.'
    }
  }, {
    name: 'RZuite',
    slug: 'rzuite',
    sinSlug: 'chi',
    subtitle: 'A Rust source-maintenance toolkit for module scaffolds, visibility edits, documentation templates, import cleanup, and dependency maps.',
    description: 'RZuite is a single-command Rust utility suite backed by a helper module and the regex crate. Its subcommands generate module files from a module list, add pub visibility to function and struct declarations, remove imports, insert documentation templates, add crate-level allow attributes, generate argument helpers, and print an import-based dependency sketch.',
    stack: ['Rust', 'Regex', 'Source Maintenance', 'Import Scanning', 'CLI'],
    repository: 'https://github.com/IhitplayzYT/RZuite',
    overviewHeading: 'Small tools for shaping the files around a Rust crate.',
    steps: [{ title: 'Choose a source task', text: 'The binary dispatches on a positional command name, with aliases for module generation, visibility edits, unused-import cleanup, documentation templates, lint attributes, helper generation, and dependency output.' },
      { title: 'Point at a file or crate', text: 'Most commands take one path relative to the current working directory. Module generation writes beside a supplied module list; dependency and allow-attribute commands locate a Cargo project by walking upward from the working directory.' },
      { title: 'Apply text-based edits', text: 'Visibility, import, documentation, and lint commands read Rust text and write it back directly.' },
      { title: 'Inspect import relationships', text: 'The helper walks Rust files under src, extracts single-line use statements, and formats them into a simple tree.' }],
    highlights: [{ title: 'Documentation skeletons', text: 'add_doc_str inserts Rust-style comment templates before single-line function and struct declarations.' },
      { title: 'Import cleanup and dependency sketches', text: 'The import remover tries to split nested use statements and removes a whole import line when none of its parsed symbols appear elsewhere. The dep command scans source files and emits a tree of imports it believes are used.' },
      { title: 'Regex-powered source maintenance', text: 'The toolkit applies concise text transformations for visibility, imports, documentation templates, lint attributes, and dependency sketches.' },
      { title: 'Argument helper generation', text: 'The gen_helper command creates an argument helper module alongside the source-maintenance commands.' }],
    installation: {
      intro: 'RZuite is a Rust 2024 Cargo binary with regex as its declared dependency. Build it from the repository root.',
      commands: [
        { label: '01 / BUILD THE TOOL', code: 'cargo build --release' },
        { label: '02 / PRINT AN IMPORT SKETCH', code: 'cargo run --release -- dep' },
        { label: '03 / CHECK AVAILABLE COMMAND NAMES', code: 'gen_modules | gen_mods | module_init | mod_init\nmk_pub | pub\nrm_unused_import | rm_import\nadd_doc_str | doc_str | add_doc | add_docs\nadd_allows | allows\ngen_helper | gen_args\ndep_graphs | dep' }
      ],
      note: 'The command names above come from match arms in main.rs; mutating commands write directly to their target files.'
    },
    usage: {
      heading: 'Inspect first, edit a copy.',
      intro: 'File-editing commands take a path as their second process argument and rewrite that file; save a separate copy before experimenting.',
      commandLabel: 'PROJECT FLOW',
      command: 'cargo run --release -- dep\ncp src/helper.rs /tmp/helper-copy.rs\ncargo run --release -- pub /tmp/helper-copy.rs',
      after: 'The pub command uses textual matching and writes in place.'
    }
  }, {
    name: 'RuTeWall',
    slug: 'rutewall',
    sinSlug: 'epsilon',
    subtitle: 'A Rust command gateway shaped around FIFO requests and policy rules.',
    description: 'RuTeWall is a Rust and libc project for routing command requests through a named FIFO and a configurable policy. Its rule set brings together command allow and deny lists, filesystem entries, and a network toggle; the request flow tokenizes input, evaluates command and path rules, and launches the selected command.',
    stack: ['Rust', 'libc', 'Unix FIFO', 'Command Policies', 'Filesystem Checks', 'IPC'],
    repository: 'https://github.com/IhitplayzYT/RuTeWall',
    overviewHeading: 'Put a policy gate in front of a command stream.',
    steps: [{ title: 'Open the FIFO channel', text: 'The Unix binary creates or reuses a named FIFO and opens it for nonblocking reads and writes. The channel carries requests and status replies.' },
      { title: 'Apply command and path rules', text: 'check_command tokenizes spaces and simple quotes, evaluates the first token against allow and deny prefixes, recognizes network tool names, and examines path-like arguments.' }],
    highlights: [{ title: 'Epsilon: a focused policy boundary', text: 'Epsilon’s focused theme fits RuTeWall’s command gateway, which brings command and path rules into one request flow.' },
      { title: 'Readable policy sections', text: 'Rules::from_path organizes command permissions, filesystem entries, and network settings from the policy file.' },
      { title: 'A compact Unix IPC flow', text: 'A named FIFO connects request input, policy evaluation, command execution, and a short status reply.' }],
    installation: {
      intro: 'RuTeWall is a Rust 2021 Unix binary that uses libc to create a named FIFO. Build it with Cargo.',
      commands: [
        { label: '01 / BUILD THE UNIX BINARY', code: 'cargo build --release' },
      ],
      note: ''
    },
    usage: {
      heading: '',
      intro: 'Load a command policy, send a request through the FIFO, and receive a status reply after policy evaluation.',
      commandLabel: 'PROJECT FLOW',
      command: 'policy file\n    ↓\nFIFO request → command and path rules → child process\n    ↑                                     ↓\n    └──────────── status reply ───────────┘',
      after: 'The flow brings together policy loading, FIFO communication, command checks, process execution, and a concise status response.'
    }
  }, {
    name: 'Rustis',
    slug: 'rustis',
    sinSlug: 'rho',
    subtitle: 'A Rust master/slave key-value-store project with Axum endpoints, an in-memory cache, TTL tracking, and virtual-node routing concepts.',
    description: 'Rustis aims to distribute string key-value records across Rust nodes. The source contains an Axum HTTP master with a hash-ring orchestrator, slave endpoints, a cache backed by a custom doubly linked list, per-key TTL counters, selectable FIFO/LIFO/LRU eviction hooks, and redundancy-transfer code.',
    stack: ['Rust', 'Axum', 'Tokio', 'Reqwest', 'Serde JSON', 'XXH3', 'Consistent Hashing', 'In-memory Cache'],
    repository: 'https://github.com/IhitplayzYT/Rustis',
    overviewHeading: 'Spread a map of keys across a ring of nodes.',
    steps: [{ title: 'Run a master or slave role', text: 'The binary selects a master HTTP router or a slave HTTP router from the role argument. Both bind to all interfaces on their selected port; a slave owns an in-memory cache and a background TTL countdown task.' },
      { title: 'Place virtual nodes on a ring', text: 'The master keeps an ordered set of vnode hashes and a vnode-to-node map. A key is hashed and assigned to the next vnode clockwise, wrapping to the first vnode when necessary.' },
      { title: 'Route key operations', text: 'The master forwards add, get, update, delete, and key/value queries to the selected slave with Reqwest. List operations fan out to the peers currently known by the orchestrator.' },
      { title: 'Expire or evict cache entries', text: 'The slave stores key/value nodes in a custom doubly linked list plus a key map. A one-second task decrements optional TTLs, while an eviction registry exposes FIFO, LIFO, and LRU function pointers.' }],
    highlights: [{ title: 'Rho: density in a shared store', text: 'Rho’s density and stored-mass theme fits a key-value project that places records across several nodes. Rustis groups naturally with the portfolio’s database, indexing, and retrieval experiments.' },
      { title: 'A master/slave HTTP shape', text: 'Axum exposes master and slave routes for item CRUD, key/value existence checks, item listings, bulk insertion, health, node communication, and handover. Reqwest is used for the master-to-slave calls.' },
      { title: 'TTL and cache policy concepts', text: 'The cache stores an optional integer lifetime per key and the slave decrements it once each second. An eviction registry includes FIFO, LIFO, and LRU labels, backed by linked-list operations.' },
      { title: 'Master and slave endpoint roles', text: 'Axum routes coordinate key operations across the master and slave roles, with Reqwest carrying inter-node requests.' }],
    installation: {
      intro: 'Rustis is a Rust 2024 Cargo application using Axum, Tokio, Reqwest, Serde, XXH3, and rand. Build the binary to inspect the current role-specific server paths.',
      commands: [
        { label: '01 / BUILD THE RUST PROJECT', code: 'cargo build --release' },
        { label: '02 / START A SLAVE PROCESS SHAPE', code: 'cargo run --release -- --role=slave --port=8081 --cap=100 --evic_policy=fifo' },
        { label: '03 / START A MASTER PROCESS SHAPE', code: 'cargo run --release -- --role=master --port=8080' }
      ],
      note: ''
    },
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'PROJECT FLOW',
      command: 'client: POST /item/{key}/{value}?ttl=60\n    → master: hash key and select clockwise vnode\n    → slave: store value and optional TTL\n\nclient: GET /item/{key}\n    → master: route to the same owner\n    → slave: return the stored value',
      after: 'The next steps are to connect peer discovery and vnode creation to startup, stabilize vnode identities, correct cache length and eviction behavior, align endpoint response types, and wire health monitoring with transfer/resync.'
    }
  }, {
    name: 'SpeRu',
    slug: 'speru',
    sinSlug: 'psi',
    subtitle: 'A Rust spell-recognition project combining dictionary lookup, Burkhard–Keller trees, and Linux keyboard events.',
    description: 'SpeRu loads whitespace-separated .dict and .txt vocabularies, builds a Burkhard–Keller tree, and prints nearby dictionary words when a user completes a word with Space or Enter.',
    stack: ['Rust', 'evdev', 'BK-tree', 'Fuzzy Matching', 'Double Metaphone'],
    repository: 'https://github.com/IhitplayzYT/SpeRu',
    overviewHeading: 'Catch a word at the moment it is typed.',
    steps: [{ title: 'Build a vocabulary', text: 'The CLI loads the default dictionary/en-dict.dict and any additional .dict or .txt files. Directory inputs are traversed recursively, and words are lowercased unless capitalization retention is enabled.' },
      { title: 'Index words by distance', text: 'The standard BK-tree stores each vocabulary string and groups children by their distance from a parent word. The source also includes an ID-backed variant with global word-to-ID and ID-to-word maps.' },
      { title: 'Read key events and suggest matches', text: 'The Linux event loop tracks alphabetic key presses, Shift, Backspace, Space, and Enter. On a word boundary it prints the current word and the dictionary entries found within the tree threshold, then clears the input buffer.' }],
    highlights: [{ title: 'Psi: language as a pattern to infer', text: 'SpeRu fits beside OsMofuse as a small language-driven experiment: one estimates plausible words from typed character patterns, while the other conditions image generation on captions.' },
      { title: 'Several distance ideas in one codebase', text: 'The distance module implements edit distance, adjacent transpositions, equal-length Hamming distance, q-gram profile difference, longest common subsequence length, and primary/alternate Double Metaphone comparisons.' },
      { title: 'ID-backed distance tree', text: 'The optimized tree stores integer IDs and resolves words through maps during comparisons and result conversion.' }],
    installation: {
      intro: 'SpeRu is a Rust 2021 Cargo application with the Linux-specific evdev input dependency. Build it from the repository root.',
      commands: [
        { label: '01 / BUILD THE RUST APPLICATION', code: 'cargo build --release' },
        { label: '02 / START THE KEYBOARD LISTENER', code: 'cargo run --release' },
        { label: '03 / ADD A DICTIONARY FILE', code: 'cargo run --release -- -d=./custom.dict' }
      ],
      note: 'The default vocabulary path is relative to the current working directory.'
    },
    usage: {
      heading: 'Follow a typed word into a candidate list.',
      intro: 'The checked-in main path uses the default Levenshtein tree and threshold of three. It prints each captured letter, then prints the matching dictionary entries on Space or Enter.',
      commandLabel: 'CURRENT INTERACTION',
      command: 'load dictionary/en-dict.dict\n    → build default BK-tree\n    → read letters from /dev/input/event4\n    → Space or Enter completes the buffered word\n    → print candidates within distance 3',
      after: 'The next steps are to connect parsed metric settings to both tree variants, make device selection configurable, implement or remove the process-attachment and learning options, and separate keyboard capture from the suggestion engine so vocabulary matching can be used independently.'
    }
  }, {
    name: 'Stdoslib',
    slug: 'stdoslib',
    sinSlug: 'omicron',
    kind: 'library',
    language: 'C',
    subtitle: 'A C11 utility library for strings, memory, type-dispatch macros, pointer containers, and systems helpers.',
    description: 'Stdoslib collects a broad set of C helpers behind one header: scalar typedefs, memory and string operations, bit manipulation, numeric conversion and selection macros, sorting, tokenization, pointer-based Vector/Tuple/Iterator records, IP and byte-order helpers, timing, and simple text classification. Treat this as an active utility-library project and inspect the documented contracts before depending on individual helpers.',
    stack: ['C11', 'GNU C', 'C standard library', 'Functional macros', 'Systems utilities'],
    repository: 'https://github.com/IhitplayzYT/Stdoslib',
    collectionLabel: 'HEADERS',
    apiItemLabel: 'DOCUMENTED API GROUPS',
    dependencyLabel: 'DEPENDENCIES',
    apiDocPath: '/assets/docs/stdoslib-api.json',
    gettingStartedHeading: 'Include the public header.',
    gettingStartedDescription: 'The library Makefile builds static and shared artifacts from src/stdoslib.c. During local development, include the repository header and link one of those artifacts.',
    dependencySnippet: '#include "stdoslib.h"\n\n/* Link with libstdoslib.a or libstdoslib.so. */',
    quickstartLabel: 'POINTER-BASED VECTOR EXAMPLE',
    quickstartDescription: 'Vector stores pointers to caller-owned values. Keep the pointed-to objects alive while the vector or its iterator uses them.',
    quickstartSnippet: '#include "stdoslib.h"\n\nint main(void) {\n    i32 count = 3;\n    Vector *values = new(Vector, &count, (i32)sizeof count);\n    values->append(values, &count);\n\n    Iterator *it = values->iterator(values);\n    void *item;\n    while ((item = it->next(it)) != NULL) {\n        /* Interpret item using the type stored by the caller. */\n    }\n    return 0;\n}',
    projectUpdate: {
      title: 'A wide header with mixed implementation maturity.',
      text: 'The reference groups the current public functions, macro families, records, fields, and enum variants by topic.',
      code: 'make\ngcc -Iinclude app.c -L. -lstdoslib -o app'
    },
    highlights: [{ title: 'Omicron: primitives near zero and raw representation', text: 'Omicron resembles zero in the project mythology. Stdoslib’s byte-level helpers, scalar aliases, bit operations, and memory routines work close to those primitive representations, making the grouping a natural low-level fit.' },
      { title: 'One header, several domains', text: 'The public surface spans allocation wrappers, string and byte utilities, type-dispatch macros, sorting and selection, simple pointer collections, IPv4/port conversion, endian swaps, and timer helpers.' }]
  }, {
    name: 'SwarLLM',
    slug: 'swarllm',
    sinSlug: 'psi',
    subtitle: 'A Python project that asks a swarm of differently prompted LLM calls for varied answers, then maps their semantic relationships.',
    description: 'SwarLLM creates multiple asynchronous chat requests with randomly selected perspectives from a large prompt list and temperatures between 0.1 and 1.0. An optional proctor model compares response pairs and can trigger replacement responses when a weighted score passes a threshold. The result path groups each response into sentence-based chunks, encodes them with SentenceTransformers, and connects embedding pairs above a cosine-similarity threshold into a small JSON knowledge graph.',
    stack: ['Python', 'asyncio', 'aiohttp', 'SentenceTransformers', 'NumPy', 'scikit-learn', 'Ollama API'],
    repository: 'https://github.com/IhitplayzYT/SwarLLM',
    overviewHeading: 'Let several perspectives answer the same question.',
    steps: [{ title: 'Sample a swarm of prompts', text: 'The CLI selects a requested number of perspectives from a list of more than 200 prompts and associates each slot with a random temperature. Initial requests are scheduled together with asyncio.gather and streamed from an Ollama-compatible /api/chat endpoint.' },
      { title: 'Compare response pairs when a proctor is configured', text: 'If a proctor model is supplied, the program asks it to estimate semantic similarity, concept overlap, new information, and shared reasoning or perspective. Scores above 0.5 trigger sequential diversification requests for that pair, with up to five outer passes.' },
      { title: 'Turn response chunks into an embedding graph', text: 'Responses are split at periods into overlapping groups of sentences, encoded with all-MiniLM-L6-v2, and compared with cosine similarity. The graph stores embedding vectors as nodes and adds weighted edges above 0.7; --save writes this structure to JSON.' }],
    highlights: [{ title: 'Psi: many possible readings of one prompt', text: 'Psi’s association with probabilistic realities fits a project that samples many possible perspectives and model temperatures to explore distinct answers to one question.' },
      { title: 'Prompt perspectives and temperature sampling', text: 'A library of more than 200 perspectives and per-request temperature values shape a diverse set of model responses.' },
      { title: 'Similarity scoring and response graphs', text: 'An optional proctor compares response pairs, while sentence embeddings form a graph of related ideas.' }],
    installation: {
      intro: 'SwarLLM is a Python application using aiohttp for streaming requests, SentenceTransformers for embeddings, NumPy, and scikit-learn cosine similarity. Configure a compatible /api/chat endpoint for model requests.',
      commands: [
        { label: '01 / INSTALL PYTHON DEPENDENCIES', code: 'python -m pip install -r requirements.txt' },
        { label: '02 / SET THE COMPATIBLE MODEL ENDPOINT', code: 'python src/main.py --url=http://localhost:11434 -q="Explain a topic" -n=4' },
        { label: '03 / SAVE THE EMBEDDING GRAPH', code: 'python src/main.py --url=http://localhost:11434 -q="Explain a topic" -n=4 --save=graph.json' }
      ],
      note: ''
    },
    usage: {
      heading: 'Follow a prompt from parallel answers to graph nodes.',
      intro: 'The flow connects parallel model responses with optional proctor scoring and an embedding graph.',
      commandLabel: 'PROJECT FLOW',
      command: 'query + swarm size\n    → sample perspective and temperature per agent\n    → stream N chat requests concurrently\n    → optional proctor scoring and response diversification\n    → split responses into overlapping sentence groups\n    → encode chunks and link cosine-similar vectors\n    → optionally save { nodes, edges } as JSON',
      after: 'The resulting graph can be saved as JSON for inspection or use in another workflow.'
    }
  }, {
    name: 'SystemX',
    slug: 'systemx',
    sinSlug: 'beta',
    subtitle: 'A Rust document-ingestion and local-model agent project with chunking, a persistent vector store, and workspace tools.',
    description: 'SystemX ingests PDF, DOCX, spreadsheet, CSV, HTML, and text sources, applies configurable chunkers, stores embeddings and text in sled, then starts an Ollama-backed agent with retrieval and local workspace tools. The vector store includes cosine top-k, metadata filtering, BM25 keyword search, and normalized hybrid retrieval methods.',
    stack: ['Rust', 'Tokio', 'Ollama', 'sled', 'RAG', 'BM25', 'Document Ingestion'],
    repository: 'https://github.com/IhitplayzYT/SystemX',
    overviewHeading: 'Bring a document collection into a local agent loop.',
    steps: [{ title: 'Ingest supported sources', text: 'The ingestor dispatches PDF, DOCX, XLS/XLSX, and CSV files to format-specific readers. Other paths are read as text, while values containing “http” are fetched as URLs.' },
      { title: 'Chunk and persist document content', text: 'Selectable word, line, paragraph, sentence, delimiter, N-sized, and heuristic semantic chunkers produce text pieces. Each chunk receives one of four in-house lexical vectors and is stored with source path and chunk index in a sled collection alongside the original text.' },
      { title: 'Retrieve context and ask a local model', text: 'The agent registers top-k vector lookup and metadata-filter tools, then exchanges structured tool/final JSON responses with an Ollama-compatible /api/chat endpoint.' },
      { title: 'Use workspace tools with an agent', text: 'The tool registry exposes directory listing, file reading and changes, directory and file creation/removal, search, Cargo invocation, HTML fetching, and process command execution.' }],
    highlights: [{ title: 'Beta: retrieval scores and measured relevance', text: 'Beta’s measurement theme suits the project’s central vector-similarity and BM25 ranking layer. SystemX stores retrieval scores and exposes context limits and model controls while combining those signals with an agent workflow.' },
      { title: 'Persistent vector store with several retrieval paths', text: 'VectorStore separates vectors, metadata, and source text into sled trees.' },
      { title: 'Directory ingestion and custom store settings', text: 'Source paths, chunking choices, collection names, and embedding settings shape document ingestion and retrieval.' }],
    installation: {
      intro: 'SystemX is a Rust 2024 Cargo project that sends chat requests to an Ollama-compatible endpoint. Build the Rust application and make a local model available.',
      commands: [
        { label: '01 / BUILD THE APPLICATION', code: 'cargo build --release' },
        { label: '02 / MAKE THE DEFAULT MODEL AVAILABLE', code: 'ollama pull llama3.2' },
        { label: '03 / PROVIDE A CONTEXT FILE AND ONE SOURCE FILE', code: 'cargo run --release -- --query="How does ownership work?" --sysprompt="Document assistant" --context=./context.json --srcfile=./notes.txt' }
      ],
      note: ''
    },
    usage: {
      heading: '',
      intro: 'The sequence brings document ingestion, local retrieval, and workspace tools into an Ollama agent workflow.',
      commandLabel: 'INGESTION, RETRIEVAL, AND AGENT FLOW',
      command: 'source file → format reader → selected chunker\n    → local lexical vector + source metadata/text\n    → sled collection\nuser request → Ollama agent → get_top_k / metadata filter\n    → retrieved text returned as tool output\n    → assistant response or another requested tool',
      after: 'The project combines a persistent local document index with retrieval tools and file-oriented agent actions.'
    }
  }, {
    name: 'Toraliser',
    slug: 'toraliser',
    sinSlug: 'epsilon',
    subtitle: 'Toraliser project',
    description: 'Toraliser exports a replacement connect() symbol in a shared library. When loaded into a dynamically linked process, it opens an IPv4 stream socket to a configurable proxy, builds a SOCKS4 CONNECT request from the supplied sockaddr_in, checks the reply status, and duplicates the proxy socket over the application’s descriptor.',
    stack: ['C', 'Linux', 'LD_PRELOAD', 'SOCKS4', 'Tor'],
    repository: 'https://github.com/IhitplayzYT/Toraliser',
    overviewHeading: 'Place a local proxy between an app and its destination.',
    steps: [{ title: 'Load the interposer into a dynamic process', text: 'The shared object exports connect(), allowing the dynamic linker to route an application’s call to the library when LD_PRELOAD is set.' },
      { title: 'Open a local IPv4 stream to the proxy', text: 'The replacement creates an AF_INET/SOCK_STREAM socket and connects it to the configured proxy address and port.' },
      { title: 'Send the SOCKS4 destination request', text: 'Request() copies the IPv4 address and network-order port from the caller’s sockaddr_in into a SOCKS4 CONNECT packet with the configured user ID. The code reads a reply and accepts byte value 90 as the success status.' },
      { title: 'Replace the application descriptor', text: 'On a successful handshake, dup2() places the proxy-connected socket on the original application descriptor and connect() returns success.' }],
    highlights: [{ title: 'Epsilon: a focused mediation boundary', text: 'Epsilon’s association with focused boundaries fits this interception layer: Toraliser inserts a proxy hop, while RuTeWall explores a separate command and traffic boundary.' },
      { title: 'Configurable proxy identity', text: 'The proxy address, port, and user ID are defined in Toraliser.h.' }],
    installation: {
      intro: 'Toraliser is a small Linux C shared library built by GCC with position-independent code and libdl. The Makefile produces Toraliser.so.',
      commands: [
        { label: '01 / BUILD THE SHARED LIBRARY', code: 'make' },
        { label: '02 / LOAD IT FOR A DYNAMIC APPLICATION', code: 'LD_PRELOAD="$PWD/Toraliser.so" ./your_application' },
        { label: '03 / CHANGE THE PROXY ENDPOINT', code: 'Edit tor_proxy_addr and tor_proxy_port in Toraliser.h, then run make again.' }
      ],
      note: ''
    },
    usage: {
      heading: 'Follow one connect call through the proxy handshake.',
      intro: 'The source implements this path directly in its interposed connect() function.',
      commandLabel: 'CURRENT REQUEST PATH',
      command: 'application calls connect(destination sockaddr)\n    → Toraliser opens IPv4 TCP socket\n    → connect to 127.0.0.1:9050\n    → send SOCKS4 CONNECT with numeric IPv4 destination\n    → read reply and check status 90\n    → dup2(proxy socket, application socket)\n    → return success to application',
      after: ''
    }
  }, {
    name: 'Torquent',
    slug: 'torquent',
    sinSlug: 'epsilon',
    subtitle: 'A Go BitTorrent client project with a custom bencode parser, tracker announces, peer handshakes, and piece-request code.',
    description: 'Torquent parses torrent metadata into a bencode tree, preserves the raw info dictionary span for hashing, extracts tracker and file metadata, announces over HTTP, decodes compact peer lists, and implements BitTorrent peer-wire handshake and piece-request flows. It also explores v1/v2 metadata hashing and concurrent worker organization.',
    stack: ['Go', 'Bencode', 'BitTorrent v1/v2 Concepts', 'HTTP Trackers', 'TCP', 'SHA-1 / SHA-256'],
    repository: 'https://github.com/IhitplayzYT/Torquent',
    overviewHeading: 'Follow torrent metadata into the peer protocol.',
    steps: [{ title: 'Decode the torrent metainfo', text: 'The custom parser recognizes bencoded integers, byte strings, lists, and dictionaries. It enforces sorted dictionary keys and records byte spans for parsed nodes; the raw info span is later used as the hash input.' },
      { title: 'Extract file and piece metadata', text: 'get_meta reads the announce URL, name, piece length, v1 piece hashes, and advertised file list. The code distinguishes a pure v2 info dictionary from v1 or hybrid dictionaries when computing SHA-1 and SHA-256 candidates.' },
      { title: 'Ask an HTTP tracker for peers', text: 'Torquent constructs a compact announce query with peer ID and transfer counters, sends an HTTP GET, parses the bencoded response, and decodes compact IPv4 peers.' }],
    highlights: [{ title: 'Epsilon: experiments at a protocol boundary', text: 'Epsilon’s association with focused boundaries fits Torquent’s peer protocol work. It groups with Toraliser’s proxy hop and RuTeWall’s request gate as projects exploring how network or system requests cross a boundary.' },
      { title: 'Bencode tree with raw info spans', text: 'BNode stores dictionaries, lists, integers, byte strings, and source spans.' },
      { title: 'Tracker and peer protocol flow', text: 'The client builds tracker announces, decodes compact peer addresses, opens IPv4 TCP connections, and exchanges handshake and piece-request messages.' }],
    installation: {
      intro: 'Build the CLI from the repository root.',
      commands: [
        { label: '01 / BUILD THE CLI', code: 'go build -o torquent' },
        { label: '02 / PRINT HELP', code: './torquent -h' },
        { label: '03 / DEBUG A TORRENT METADATA FILE', code: './torquent -d sample.torrent' }
      ],
      note: ''
    },
    usage: {
      heading: 'Trace the current metadata-to-peer path.',
      intro: '',
      commandLabel: 'CURRENT PROTOCOL PATH',
      command: 'torrent file → bencode parser → info-span hash + metadata\n    → HTTP tracker announce → compact peer list\n    → IPv4 TCP peer handshake → interested message\n    → bitfield scan → request an available block\n    → receive peer protocol responses',
      after: 'The project connects metainfo parsing, tracker discovery, peer handshakes, and piece-request messages in a Go client workflow.'
    }
  }, {
    name: 'TrEq',
    slug: 'treq',
    sinSlug: 'omega',
    subtitle: 'A Rust terminal equalizer project with hierarchical filter profiles and a live CPAL audio-processing path.',
    description: 'TrEq combines a Ratatui profile editor with a CPAL input/output pipeline. Profiles contain named EQ nodes and bands; the model supports parent-child node graphs, point or range frequencies, preamp, and seven biquad filter types. The audio path selects a host and devices, moves samples through ring buffers, and applies stateful filters in a worker thread.',
    stack: ['Rust', 'CPAL', 'PipeWire', 'Ratatui', 'Crossterm', 'ringbuf', 'Serde JSON', 'Biquad DSP'],
    repository: 'https://github.com/IhitplayzYT/TrEq',
    overviewHeading: 'Shape a filter graph and pass live audio through it.',
    steps: [{ title: 'Choose an audio host and devices', text: 'The application enumerates available CPAL hosts, then presents input and output device selectors in the terminal. It converts the selected device defaults to stream configurations and starts capture and playback callbacks.' },
      { title: 'Edit an equalizer profile', text: 'The TUI exposes interfaces for profiles, nodes, bands, filters, save/load, and profile search. The data model can represent nested nodes, though the current Add Node action always attaches new nodes at the root.' },
      { title: 'Process samples through biquads', text: 'Ring buffers connect the CPAL callbacks to mono or stereo worker loops. Each worker applies enabled bands recursively through the selected profile, then applies the profile preamp. Filter state is retained by a cache keyed to node and band IDs.' },
      { title: 'Save profiles as JSON', text: 'The DAO writes and reads serialized EqProfile values in a configurable directory, defaulting to .Eqfiles/. The TUI can save one or all profiles and load a named JSON file.' }],
    highlights: [{ title: 'Omega: an equalizer shaped by angular frequency', text: 'Omega’s association with angular frequency makes it a direct fit for TrEq’s frequency-controlled filters and biquad processing. The project turns that frequency model into a live audio path.' },
      { title: 'Seven filter families and two frequency forms', text: 'The DSP module defines peaking, low-shelf, high-shelf, low-pass, high-pass, band-pass, and notch filters. EqBand can represent a point frequency or a range, along with gain, Q, sample rate, and enabled state.' },
      { title: 'Profile directory refresh', text: 'The TUI scans the configured profile directory and refreshes the available profile list for selection.' }],
    installation: {
      intro: 'TrEq is a Rust 2024 application using CPAL for audio streams and Ratatui/Crossterm for its terminal interface. The README targets Linux with PipeWire.',
      commands: [
        { label: '01 / BUILD THE RUST APPLICATION', code: 'cargo build --release' },
        { label: '02 / SET A PROFILE DIRECTORY', code: './target/release/TrEq --db_path=/path/to/profiles' },
        { label: '03 / SELECT MONO MODE', code: './target/release/TrEq --mono' }
      ],
      note: 'The program opens terminal raw mode and audio streams during startup.'
    },
    usage: {
      heading: 'Trace a sample through the equalizer.',
      intro: 'This is the implemented architecture: choose devices, select a loaded profile in the TUI, and process audio in batches.',
      commandLabel: 'CURRENT AUDIO PATH',
      command: 'CPAL input callback\n    → mono or left/right ring buffer\n    → processing worker reads sample batches\n    → enabled bands run through cached biquad states\n    → nested child nodes process in sequence\n    → profile preamp gain is applied\n    → output ring buffer\n    → CPAL output callback',
      after: ''
    }
  }, {
    name: 'UdMe',
    slug: 'udme',
    sinSlug: 'theta',
    subtitle: 'A paired-image, mask-guided inpainting model that learns to replace selected regions while preserving the surrounding scene.',
    description: 'UdMe trains a TransUNet-style image inpainting model from aligned input and target pairs. It accepts explicit white-on-black masks or estimates changed regions from pixel differences, then feeds the RGB image and mask into a convolutional encoder, six-layer transformer bottleneck, and skip-connected decoder.',
    stack: ['Python', 'PyTorch', 'Pillow', 'NumPy', 'tqdm', 'Computer Vision', 'Image Inpainting'],
    repository: 'https://github.com/IhitplayzYT/UdMe',
    overviewHeading: 'Learn what belongs inside a masked region.',
    steps: [{ title: 'Prepare aligned image pairs', text: 'Place source images in data/input and desired completed images in data/target using matching filename stems.' },
      { title: 'Supply masks or infer changed pixels', text: 'Optional grayscale masks use white for the region to regenerate.' },
      { title: 'Train a convolution-transformer model', text: 'RGB and one mask channel enter a four-level convolutional encoder. A six-layer vision transformer operates on the bottleneck tokens with learned positional embeddings; a transposed-convolution decoder combines encoder skip features and predicts an RGB image.' }],
    highlights: [{ title: 'Mask-guided training from paired examples', text: 'Each batch contains source RGB, a single-channel mask, and the desired target. The loss is absolute pixel error multiplied by the mask, normalized by masked area and three color channels; AdamW updates the model.' },
      { title: 'A learned global-context bottleneck', text: 'The CNN encoder retains local visual features and skip connections, while transformer self-attention mixes information across the bottleneck grid. A learned 16 × 16 position embedding is resized to the current bottleneck dimensions.' },
      { title: 'Image pairs and editable regions', text: 'The training workflow aligns source and target images by filename stem and can derive candidate edit regions from their pixel differences when explicit masks are not supplied.' }],
    installation: {
      intro: 'UdMe is a Python/PyTorch script that selects CUDA when available unless --cpu is set. The requirements file lists PyTorch, Pillow, NumPy, and tqdm.',
      commands: [
        { label: '01 / INSTALL PYTHON DEPENDENCIES', code: 'python -m pip install -r requirements.txt' },
        { label: '02 / TRAIN FROM ALIGNED PAIRS', code: 'python src/object_removal.py --train --data data --epochs 100' },
        { label: '03 / RUN MASKED INFERENCE', code: 'python src/object_removal.py --input-dir images_to_edit --mask-dir masks --output-dir results' }
      ],
      note: 'Training defaults to 256 × 256, batch size 2, seed 42, and checkpoints/inpainting.pt. Inference uses the resolution saved in the checkpoint. The TransUNet checkpoint format is incompatible with the earlier U-Net architecture.'
    },
    usage: {
      heading: 'Follow an image from paired data to a composited result.',
      intro: 'UdMe learns the target appearance from paired examples. At inference, a separate white-on-black mask controls which model-generated pixels replace the original image.',
      commandLabel: 'TRAINING AND INFERENCE FLOW',
      command: 'aligned source + desired target\n    → explicit mask or thresholded difference mask\n    → fit RGB, mask and target to square training size\n    → 4-channel CNN encoder\n    → transformer bottleneck with positional embeddings\n    → skip-connected decoder predicts RGB\n    → masked L1 update with AdamW\n    → save final model and training resolution\n\nsource image + white-on-black mask + checkpoint\n    → predict at checkpoint resolution\n    → resize model output to source dimensions\n    → composite generated pixels through the mask',
      after: 'For reliable results, curate registered source/target pairs and explicit masks, add a held-out validation set, compare checkpoints by a masked quality metric, and test how resolution fitting affects boundaries.'
    }
  }, {
    name: 'TZoR',
    slug: 'tzor',
    sinSlug: 'phi',
    kind: 'library',
    subtitle: 'A Rust tensor library with strided views, typed operations, reverse-mode autograd, parallel CPU work, and optional CUDA storage.',
    description: 'TZoR provides generic Tensor<T> values over shared CPU or optional CUDA storage, with shape/stride/offset layouts, broadcasting, views, indexing, elementwise arithmetic, statistics, linear algebra, image convolution and pooling, normalization, and a reverse-mode Comp<T> graph for floating point tensors. Rayon-backed helpers are optional, and a sibling Utilities crate supplies devices, deterministic random generation, marker traits, and a small logger. Seven repository guides cover the current modules; the live reference indexes 657 source-declared public API items across TZoR and Utilities.',
    stack: ['Rust 2024', 'Generic Tensors', 'Reverse-Mode Autograd', 'Rayon', 'CUDA / cudarc', 'Utilities'],
    repository: 'https://github.com/IhitplayzYT/TZoR',
    language: 'Rust',
    collectionLabel: 'CRATES',
    apiItemLabel: 'PUBLIC API ITEMS',
    dependencyLabel: 'LOCAL CRATE DEPENDENCIES',
    gettingStartedHeading: 'Build a tensor, then compose fallible operations.',
    gettingStartedDescription: 'TZoR is the main crate and Utilities is a sibling crate in this repository. The API search below indexes public functions, methods, types, fields, enum variants, traits, and helper contracts; module guides explain grouped behavior and examples.',
    dependencySnippet: '[dependencies]\nTZoR = { path = "../TZoR", default-features = false, features = ["parallel"] }\n\nUtilities = { path = "../TZoR/Utilities" }',
    quickstartLabel: 'CREATE AND TRANSFORM A TENSOR',
    quickstartDescription: 'Construct typed matrix data, apply an elementwise operation, then inspect shape, values, and a scalar reduction. Fallible methods return TensorError, so the example propagates them with ?.',
    quickstartSnippet: 'use TZoR::tensor::Tensor;\n\nfn main() -> Result<(), TZoR::error::TensorError> {\n    // Nested rows become a contiguous f32 tensor.\n    let input = Tensor::<f32>::from_2d(vec![\n        vec![1.0, 2.0],\n        vec![3.0, 4.0],\n    ])?;\n\n    // Tensor methods return Result so shape and device errors stay visible.\n    let doubled = input.mul_scalar(2.0)?;\n    println!("shape: {:?}", doubled.shape());\n    println!("values: {:?}", doubled.to_vec()?);\n    println!("sum: {}", doubled.sum_all()?);\n    Ok(())\n}',
    apiDocPath: '/assets/docs/tzor-api.json',
    projectUpdate: {
      title: 'A grouped reference for both crates.',
      text: 'The searchable catalog contains 657 source-declared public items from TZoR and its Utilities companion. Seven repository guides group tensor construction, views, operations, storage, layouts, autograd, numeric traits, CUDA, and utility contracts.',
      code: 'use TZoR::{autograd::Comp, tensor::Tensor};\n\nfn main() -> Result<(), TZoR::error::TensorError> {\n    // Construct a matrix, take a shared transpose view, then reduce it.\n    let matrix = Tensor::<f32>::from_vec(vec![1.0, 2.0, 3.0, 4.0], &[2, 2])?;\n    let transposed = matrix.transpose(0, 1)?;\n    let total = transposed.add_scalar(1.0)?.sum_all()?;\n\n    // Record a small graph and accumulate gradients at its leaf.\n    let weights = Comp::leaf(Tensor::<f32>::from_1d(vec![2.0, 3.0])?);\n    let loss = weights.square()?.sum_all()?;\n    loss.backward()?;\n    println!("matrix total: {total}; loss: {}", loss.item()?);\n    Ok(())\n}'
    },
    highlights: [{ title: 'Phi: mathematics made into a reusable form', text: 'Phi’s associations with ratios, angles, and physical potentials suit a library built around numeric shape, transformation, and gradient operations. TZoR turns those mathematical structures into typed tensor and autograd APIs.' },
      { title: 'A layout separates values from their logical shape', text: 'Tensor<T> combines shared Storage<T> with a Layout containing shape, signed strides, and offset. Transpose, broadcast, narrow, select, and flip can produce views; compact materializes logical values in contiguous order.' },
      { title: 'Operations span data analysis and model building', text: 'The guides catalog broadcasting arithmetic and activations, reductions and descriptive statistics, matrix products and solves, convolution and pooling, normalization, and Comp<T> reverse-mode gradients. Integer tensors use Element operations; autograd is restricted to Float implementations.' },
    { title: 'Flexible tensor views', text: 'Tensor layouts represent shapes, signed strides, and offsets for transpose, broadcast, narrow, select, and flip operations; compact materializes values in contiguous order.' }]
  }, {
    name: 'UrIZ',
    slug: 'uriz',
    sinSlug: 'iota',
    subtitle: 'UrIZ project',
    description: 'UrIZ presents a Gazebo-focused precision robotics concept with a C entry point, C/C++ build configuration, Rust manifests, and a header of reusable aliases, allocation helpers, and compiler attributes.',
    stack: ['Gazebo', 'Robotics Simulation', 'C', 'C++', 'Rust'],
    repository: 'https://github.com/IhitplayzYT/UrIZ',
    overviewHeading: 'Precision robotics in a simulated world.',
    steps: [{ title: 'Stated direction: precision robotics in Gazebo', text: 'The repository’s GitHub description identifies an agentic precision robotic armature system or suite in Gazebo.' },
      { title: 'Header: generic C aliases and macros', text: 'include/UrIZ.h defines integer and floating-point aliases, allocation/free macros, boolean spellings, and GCC visibility/layout attributes.' }],
    highlights: [{ title: 'Iota: a robot in a simulated world', text: 'Iota’s otherworldly theme pairs with UrIZ’s Gazebo direction for precision robotics.' },
      { title: 'Robotics simulation direction', text: 'The repository presents a Gazebo-based precision robotics concept, with a C/C++ project structure for future simulation work.' }],
    usage: {
      heading: 'The current program exits at its entry point.',
      intro: '',
      commandLabel: 'CURRENT C ENTRY POINT',
      command: 'int main(int argc, char *argv[]) {\n    return 0;\n}',
      after: 'The next milestone is to settle one build system, create a minimal Gazebo model and world, and document a specific precision task before adding the agent or control layer.'
    }
  }, {
    name: 'VigiFile',
    slug: 'vigifile',
    sinSlug: 'omicron',
    subtitle: 'A Linux C utility that watches an existing directory tree with inotify and logs timestamped filesystem events.',
    description: 'VigiFile creates a nonblocking Linux inotify instance, walks the current directory tree at startup, installs watches on directories it reaches, and waits with select() for event batches. CLI options select a log path and include or exclude path prefixes.',
    stack: ['C', 'Linux', 'inotify', 'select()', 'GCC', 'Make'],
    repository: 'https://github.com/IhitplayzYT/VigiFile',
    overviewHeading: 'Make filesystem activity visible as it happens.',
    steps: [{ title: 'Walk the initial directory tree', text: 'Startup begins at the current working directory, traverses existing subdirectories with a queue, and adds an inotify watch using the event mask from VigiFile.h. The watch list has a fixed capacity of MAX_FDS.' },
      { title: 'Wait for event batches', text: 'The main loop monitors the inotify descriptor with select(), reads available bytes into a buffer, and advances across inotify_event records using each record’s name length.' },
      { title: 'Decode and write event details', text: 'parse_event formats local wall-clock time, the raw event mask, rename cookie, and entry name, then emits recognized access, metadata, close, create, delete, modify, move, overflow, and unmount labels to both stdout and the log.' },
      { title: 'Stop on Ctrl+C and close resources', text: 'The SIGINT handler sets an exit flag. The main loop exits, closes the inotify descriptor and log, frees the parsed CLI structure, and prints a shutdown message.' }],
    highlights: [{ title: 'Omicron: close to raw system events', text: 'Omicron’s association with primitive forms suits VigiFile’s small C/Linux surface: it turns raw inotify masks and rename cookies into timestamped records. It sits beside Stdoslib as a low-level C utility in the archive.' },
      { title: 'Timestamped event records', text: 'Each record includes a local timestamp and hexadecimal event mask.' },
      { title: 'Path filters for event streams', text: 'Include and exclude prefixes select which watched paths appear in the event log.' },
    { title: 'Queued filesystem events', text: 'Directory paths and event records flow through a queue before the watcher formats them into timestamped output.' }],
    installation: {
      intro: 'The Makefile compiles the C sources with C2x mode and debug symbols.',
      commands: [
        { label: '01 / BUILD WITH THE MAKEFILE', code: 'make' },
        { label: '02 / WATCH THE CURRENT TREE', code: './VigiFile' },
        { label: '03 / SELECT A LOG FILE', code: './VigiFile -L=project_changes.log' }
      ],
      note: ''
    },
    usage: {
      heading: 'Read a stream of filesystem events.',
      intro: 'VigiFile appends event records to vigifile.log by default and prints them to the terminal at the same time.',
      commandLabel: 'START A LOCAL WATCH',
      command: './VigiFile -L=changes.log\n\n# Stop the watcher with Ctrl+C.',
      after: ''
    }
  }, {
    name: 'Vlux-_KDD',
    slug: 'vlux-kdd',
    sinSlug: 'omicron',
    subtitle: 'A Linux kernel-module experiment that formats selected process and CPU metadata behind a character-device interface.',
    description: 'Vlux-KDD registers a character device and routes userspace requests to process, CPU, or filesystem reporting code. The process path inspects kernel task records and formats status, identifiers, relationships, scheduling, descriptor, namespace, and memory-summary fields; the CPU path reads x86-specific CPU data.',
    stack: ['C', 'Linux Kernel', 'Character Device', 'Kernel Process Metadata', 'x86 CPU Structures'],
    repository: 'https://github.com/IhitplayzYT/Vlux-_KDD',
    overviewHeading: 'A study in how kernel state reaches userspace.',
    steps: [{ title: 'Register a character-device interface', text: 'The module initialization path requests a dynamic character-device major and binds read and write callbacks.' },
      { title: 'Route a request to a reporting path', text: 'The write callback parses a command category and selects process, CPU, or filesystem handling. The process routines can select a task by PID or name; the CPU routine expects an x86 CPU index.' },
      { title: 'Format kernel metadata', text: 'The source builds text summaries from task state, IDs, parent relationships, scheduling values, file descriptors, namespace identifiers, and memory statistics. The CPU report uses x86-specific model and cache fields.' },
      { title: 'Return buffered text', text: 'The read callback copies slices from one module-global output buffer and tracks a shared cursor.' }],
    highlights: [{ title: 'Omicron: inspect the system at its low-level boundary', text: 'Omicron’s raw, primitive character fits this C kernel experiment: it explores data structures below normal application APIs. It joins Stdoslib and VigiFile as a low-level C/Linux project, each exposing a different layer of system state.' },
    { title: 'Kernel metadata reports', text: 'The character-device interface formats process, CPU, and filesystem information into readable summaries for userspace.' }],
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'CURRENT SOURCE ARCHITECTURE',
      command: 'userspace request\n    → character-device write callback\n    → process / CPU / filesystem selector\n    → kernel metadata formatter\n    → shared module-global text buffer\n    → character-device read callback',
      after: ''
    }
  }, {
    name: 'WlStckD',
    slug: 'wlstckd',
    sinSlug: 'omicron',
    subtitle: 'A Linux Netfilter firewall module with connection-state and per-source tracking.',
    description: 'WlStckD is a C kernel-module project organized around an IPv4 PRE_ROUTING hook, connection and source-tracking tables, cleanup timers, and a procfs statistics view.',
    stack: ['C', 'Linux Kernel', 'Netfilter', 'IPv4', 'Kernel Module'],
    repository: 'https://github.com/IhitplayzYT/WlStckD',
    overviewHeading: 'Mapping packet state at the system boundary.',
    steps: [{ title: 'Register the IPv4 hook', text: 'Initialization prepares an NF_INET_PRE_ROUTING hook, initializes connection and source tables, and starts a periodic cleanup timer. The hook is registered against the initial network namespace.' },
      { title: 'Model connection and source state', text: 'The source declares connection records with address, port, protocol, state, timestamps, and counters, plus per-source tracking records and a statistics structure. Helper routines sketch lookup, SYN-rate tracking, port tracking, and TCP transition checks.' },
      { title: 'Expose a statistics view', text: 'A procfs sequence-file handler formats packet counters.' },
      { title: 'Connect packet and state views', text: 'The module brings hook registration, connection records, source tracking, and statistics into one kernel-space design.' }],
    highlights: [{ title: 'Omicron: work at the system boundary', text: 'Omicron’s low-level character fits a project that experiments with Linux networking hooks and kernel data structures. WlStckD joins the sin’s C/Linux systems projects alongside VigiFile, Stdoslib, and Vlux-KDD.' },
      { title: 'Connection and source tracking', text: 'Connection records and per-source statistics organize state used by packet filtering.' }],
    usage: {
      heading: '',
      intro: 'The module is organized around Netfilter hook registration, connection tracking, source statistics, and a procfs view.',
      commandLabel: 'SOURCE ARCHITECTURE',
      command: 'IPv4 PRE_ROUTING hook registration\n  → packet_hook\n  → connection and source tracking\n  → procfs statistics',
      after: ''
    }
  }, {
    name: 'ZecroVizR',
    slug: 'zecrovizr',
    sinSlug: 'iota',
    status: 'WIP',
    subtitle: 'A Rust/Linux KVM hypervisor project with vCPU and device-bus components.',
    description: 'ZecroVizR is a Linux KVM virtual-machine monitor project centered on configurable vCPU execution modes, guest memory, and a shared PIO/MMIO device bus. Its modules organize a KVM wrapper, vCPU run loop, device trait, error types, and architecture-specific test bytes.',
    stack: ['Rust 2021', 'Linux KVM', 'kvm-ioctls', 'kvm-bindings', 'vm-memory', 'vCPU / Device-Bus Concepts'],
    repository: 'https://github.com/IhitplayzYT/ZecroVizR',
    overviewHeading: 'Explore virtual machines and device boundaries.',
    steps: [{ title: 'Sketch a KVM initialization path', text: 'The KVM module contains code for opening the KVM interface, creating a VM descriptor, mapping guest memory, registering that memory, configuring vCPUs, and entering a run loop.' },
      { title: 'Represent vCPU exits and execution modes', text: 'The vCPU module defines single-threaded, multi-threaded, and SMP modes and dispatches exit categories such as I/O, memory-mapped I/O, shutdown, and exceptions.' },
      { title: 'Define a shared device-bus boundary', text: 'DeviceBus holds thread-safe device trait objects, optional SMP synchronization, and a shutdown flag. Devices may declare PIO and MMIO address ranges.' }],
    highlights: [{ title: 'Iota: an explicitly virtual execution space', text: 'ZecroVizR joins the sin’s network simulator and Gazebo robotics concept as work on virtual or simulated systems.' }],
    usage: {
      heading: '',
      intro: '',
      commandLabel: 'SOURCE ARCHITECTURE',
      command: 'argument configuration\n  → KVM / VM setup\n  → guest memory and vCPU\n  → vCPU exit loop\n  → PIO / MMIO DeviceBus',
      after: ''
    }
  }, {
    name: 'Yhidra',
    slug: 'yhidra',
    sinSlug: 'theta',
    subtitle: 'A desktop image-mask painter for preparing paired source, target, and grayscale mask datasets.',
    description: 'Yhidra is a Tkinter desktop application for reviewing source images beside optional paired target images and painting a mask at the source image’s original dimensions. Brush, eraser, color-tolerance bucket fill, lasso fill, vector polygon fill, and enclosed-body fill all produce grayscale masks where white marks selected pixels and black leaves them unselected. It supports bounded per-image undo/redo, reopening existing masks, autosaving dirty masks, and remembering workspace preferences.',
    stack: ['Python 3.10+', 'Tkinter', 'Pillow', 'NumPy', 'PNG Masks'],
    repository: 'https://github.com/IhitplayzYT/Yhidra',
    overviewHeading: '',
    steps: [{ title: 'Open a source-image folder', text: 'Yhidra indexes PNG, JPG/JPEG, WEBP, and BMP files in a selected folder and sorts them by filename. The source image is the editable canvas; an optional target folder supplies paired reference images.' },
      { title: 'Pair desired outputs by filename stem', text: 'A source such as scene01.jpg is paired with scene01.png in the target folder.' },
      { title: 'Choose a mask-editing tool', text: 'Brush paints white, eraser paints black, and bucket fill selects a connected region whose RGB channels remain within the chosen tolerance.' },
      { title: 'Save masks for a downstream pipeline', text: 'Masks are written as grayscale PNG files named from the source stem and kept at the source image’s original dimensions. Existing matching masks are loaded for continued editing, and dirty masks autosave when an output folder is available.' }],
    highlights: [{ title: 'Theta: a mask guides a visual model', text: 'Theta’s model-focused theme fits this mask-authoring tool.' },
      { title: 'Image-space painting with a stable coordinate map', text: 'The canvas scales images to fit while pointer coordinates are mapped back to source pixels. Brush width is converted from displayed size to image coordinates, and masks are stored at the original image resolution.' },
      { title: 'Connected fills with distinct rules', text: 'Bucket fill computes a 4-connected component using per-channel color tolerance from the source image.' },
      { title: 'Session convenience stays separate from mask data', text: 'The selected input, target, and output folders, active image, tool, brush size, tolerance, overlay color, and pending vector points are stored as workspace preferences. The actual masks remain independent grayscale PNG files.' },
    { title: 'Pair images through filename stems', text: 'Source images and targets are associated by filename stem, making paired datasets straightforward to organize.' }],
    installation: {
      intro: '',
      commands: [
        { label: '01 / CREATE A VIRTUAL ENVIRONMENT', code: 'python -m venv .venv' },
        { label: '02 / INSTALL IMAGE DEPENDENCIES', code: 'python -m pip install -r requirements.txt' },
        { label: '03 / OPEN THE DESKTOP TOOL', code: 'python src/yhidra.py' }
      ],
      note: 'Choose the input, target, and output folders from the application.'
    },
    usage: {
      heading: 'Prepare one paired mask.',
      intro: 'Use matching filename stems to associate a source image with a reference target, then paint and save a binary-style grayscale mask alongside the image dataset.',
      commandLabel: 'DATASET SHAPE',
      command: 'dataset/\n  input/scene01.jpg       ← editable source X\n  target/scene01.png      ← optional reference Y\n  masks/scene01.png       ← generated grayscale mask',
      after: 'A saved mask is a separate PNG with source-image dimensions, ready for an external image-processing or inpainting pipeline.'
    }
  }, {
    name: 'YFSpectex',
    slug: 'yfspectex',
    sinSlug: 'zeta',
    status: 'WIP',
    subtitle: 'A Rust parser for YAML component contracts and integer/boolean invariant expressions.',
    description: 'It parses the supported rule language into a typed AST with boolean, integer, name, old-value, unary, and binary nodes, then prints a concise parse summary or the full tree.',
    stack: ['Rust 2024', 'Serde', 'serde_yaml', 'Recursive-Descent Parsing', 'Contract Expressions'],
    repository: 'https://github.com/IhitplayzYT/YFSpectex',
    overviewHeading: 'Give program state a small language of promises.',
    steps: [{ title: 'Describe a target and its state', text: 'A YAML document names the module and Rust target, records constructor text, and may declare state fields with Rust type labels and YAML initial values. The sample specification models a bank-account balance.' },
      { title: 'Attach invariants to the module', text: 'Invariant strings are parsed as expressions. The current grammar supports booleans, signed integer expressions, names, parentheses, old(expression), logical operators, comparisons, and arithmetic operators.' },
      { title: 'Define operations and contracts', text: 'If rust_method is omitted, the operation key becomes the default method name.' },
      { title: 'Parse into structured rules', text: 'The parser builds Rule nodes and records source locations for expression errors.' },
      { title: 'Print the parsed summary', text: 'The command-line program loads the selected YAML file and prints the target plus operation count. Debug mode prints the parsed Rust data structures for inspection.' }],
    highlights: [{ title: 'Zeta: formal rules around values and boundaries', text: 'Zeta’s mathematical motif fits YFSpectex’s small contract language: invariants and pre/postconditions express relationships among state, arguments, and old values. It groups with projects that make mathematical constraints explicit.' },
      { title: 'Typed contract expression grammar', text: 'Expressions cover booleans, signed integer literals, identifiers, old(expr), ! and unary minus, parentheses, logical conjunction/disjunction, comparisons, and integer arithmetic.' }],
    installation: {
      intro: 'YFSpectex is a small Cargo binary using Serde and serde_yaml.',
      commands: [
        { label: '01 / PARSE THE INCLUDED SAMPLE', code: 'cargo run -- sample.yml' },
        { label: '02 / PRINT THE PARSED TREE', code: 'cargo run -- --debug sample.yml' },
        { label: '03 / PASS ANOTHER SPECIFICATION', code: 'cargo run -- path/to/component.yml' }
      ],
      note: ''
    },
    usage: {
      heading: 'Describe an operation and its contract.',
      intro: 'This excerpt follows the checked-in sample shape.',
      commandLabel: 'YAML SPECIFICATION SHAPE',
      command: 'module: bank_account\ntarget:\n  rust_type: my_crate::BankAccount\nconstructor:\n  rust: BankAccount::new()\nstate:\n  balance:\n    type: i64\n    initial: 0\ninvariants:\n  - balance >= 0\noperations:\n  deposit:\n    args:\n      amount: i64\n    requires:\n      - amount > 0\n    ensures:\n      - balance == old(balance) + amount',
      after: ''
    }
  }, {
    name: 'XnkRs',
    slug: 'xnkrs',
    sinSlug: 'tau',
    subtitle: 'XnkRs sketches a versioned HTTP API around Axum and Tokio, with DTO validation, JWT helpers, in-memory session state, AES-GCM plus gzip payload helpers, user/account domain…',
    description: 'XnkRs sketches a versioned HTTP API around Axum and Tokio, with DTO validation, JWT helpers, in-memory session state, AES-GCM plus gzip payload helpers, user/account domain models, and routes for login, signup, refresh, logout, session checks, profiles, password changes, password recovery, and two-factor authentication.',
    stack: ['Rust 2024', 'Axum', 'Tokio', 'JWT', 'AES-GCM', 'Serde', 'Validator', 'In-Memory Sessions'],
    repository: 'https://github.com/IhitplayzYT/XnkRs',
    overviewHeading: 'A map of identity flows, before the identity store exists.',
    steps: [{ title: 'Compose the application state', text: 'main initializes JWT settings, a process-local encryption key, an in-memory session store, a versioned URL helper, and an Axum router.' },
      { title: 'Define request and domain shapes', text: 'DTOs describe login, signup, token refresh, profile, password, recovery, and two-factor payloads. Validator annotations cover selected fields, while entity types sketch users, roles, audit fields, customer relationships, and financial-product categories.' },
      { title: 'Route account and session requests', text: 'The controller wires versioned routes for authentication, session management, profile operations, password operations, and two-factor flows.' },
      { title: 'Wrap selected payloads', text: 'The crypto module contains AES-256-GCM and gzip helpers with Base64 serialization.' },
      { title: 'Identity and account flow modules', text: 'The handler structure groups authentication, user profiles, password recovery, sessions, and two-factor enrollment and verification.' }],
    highlights: [{ title: 'Tau: a versioned service boundary', text: 'Tau’s communications theme suits XnkRs as a network-facing API project. It joins the sin’s DNS, HTTP, and RPC projects in exploring how services expose structured request and response boundaries.' },
      { title: 'Session and token helpers', text: 'The service initializes session state and key material alongside its JWT settings and versioned route structure.' }],
    usage: {
      heading: 'Trace the current request boundary.',
      intro: 'The source is organized around route registration, request DTOs, controller handlers, token/session helpers, and a payload crypto module.',
      commandLabel: 'SOURCE ARCHITECTURE',
      command: 'versioned Axum route\n  → request DTO validation\n  → controller handler\n      ├─ JWT and in-memory session helpers\n      ├─ AES-GCM / gzip payload helpers\n      └─ user/account entities',
      after: ''
    }
  }, {
    name: 'WrlD-_zR0',
    slug: 'wrld-zr0',
    sinSlug: 'beta',
    subtitle: 'A multi-agent synthetic market simulator with independent actor-critic traders and an adversarial minority.',
    description: 'WrlD-_zR0 combines a synchronous multi-agent market environment, price/time-priority order books, a bounded liquidity provider, synthetic or supplied price tapes, event-driven market changes, and independent masked A2C-style policies. Each RLAIF and adversarial agent can learn from portfolio outcomes; individual GRU forecasters also submit probabilistic forecasts during recurring contests. A pairwise preference model supplies synthetic teacher feedback, while checkpointing preserves policy, optimizer, and RNG state.',
    stack: ['Python', 'PyTorch', 'NumPy', 'Gymnasium Spaces', 'Multi-Agent Simulation', 'A2C-Style Policies', 'Probabilistic GRU Forecasting'],
    repository: 'https://github.com/IhitplayzYT/WrlD-_zR0',
    overviewHeading: 'A synthetic market where policies learn under shared rules.',
    steps: [{ title: 'Create a seeded market episode', text: 'TrainingPipeline constructs a MarketEnvironment with a synthetic tape or validated, aligned price series. The market tracks agent cash and holdings, per-asset order books, prices, fees, spread, impact, an external liquidity provider, and event state.' },
      { title: 'Collect joint agent actions', text: 'At each synchronous step, ordinary and adversarial agents receive their own observation and choose from a masked action set.' },
      { title: 'Settle trades and update the market', text: 'The environment processes orders, updates prices and portfolios, advances event and forecast-contest state, then computes one reward per agent.' },
      { title: 'Learn from realized outcomes', text: 'Policy updates use bounded on-policy rollouts. A separate per-agent GRU learns forecast distributions from realized contest windows; the preference component compares realized decisions with a synthetic utility teacher. Neither component uses human preference labels or guarantees predictive skill.' },
      { title: 'Checkpoint and evaluate frozen policies', text: 'Checkpoints include agent policy and optimizer state, traits, forecast and preference state, RNG streams, episode counters, and curriculum state. Evaluation restores learned snapshots, freezes updates, uses held-out episode seeds, and reports per-type variation as well as averages.' }],
    highlights: [{ title: 'Beta: market sensitivity and competing models', text: 'The project studies how policy choices, simulated shocks, execution costs, and population roles affect outcomes inside that synthetic setting.' },
      { title: 'Forecast and preference signals are synthetic', text: 'Each participating trader has a probabilistic GRU trained on realized price windows.' }],
    installation: {
      intro: 'The core headless dependency set is listed in requirements-core.txt. Training writes checkpoints, experiment records, and logs to configured output directories.',
      commands: [
        { label: '01 / INSTALL THE CORE DEPENDENCIES', code: 'python3 -m pip install -r requirements-core.txt' },
        { label: 'PROJECT STEP', code: 'python3 src/main.py --help' },
        { label: '03 / START A HEADLESS TRAINING RUN', code: 'python3 src/main.py --enable_trainer --max_episode=100 --seed=42' }
      ],
      note: 'A completed run is an experiment in this synthetic environment.'
    },
    usage: {
      heading: 'Follow one joint simulation step.',
      intro: 'Every agent acts on its observation, then the market applies executions and price changes before rewards and learning updates are calculated.',
      commandLabel: 'TRAINING LOOP',
      command: 'seeded tape + environment reset\n  → per-agent masked policy actions\n  → order matching and bounded liquidity-provider fills\n  → price, portfolio, event, and contest updates\n  → per-agent reward and forecast feedback\n  → actor-critic and forecaster updates\n  → checkpoint and frozen-seed evaluation',
      after: 'The episode API is synchronous and returns per-agent observations, rewards, and a shared termination/truncation state. The training path maintains policy state across episode resets and records enough RNG state for episode-boundary resume.'
    }
  }, {
    name: 'VNetRT',
    slug: 'vnetrt',
    sinSlug: 'iota',
    kind: 'library',
    subtitle: 'A Rust discrete-event network simulator and Gym-style routing environment for experimenting with RL agent interfaces.',
    description: 'VNetRT provides directed graph topologies, router queues, packets, links, event scheduling, seeded traffic generators, shortest-path and alternative routing policies, reward functions, full/local observation builders, and a Ratatui network visualizer. The included TUI example manually schedules traffic and chooses demonstration actions, so it is.',
    stack: ['Rust 2024', 'petgraph', 'priority-queue', 'rand', 'rand_distr', 'Ratatui', 'Crossterm', 'Reinforcement Learning Concepts'],
    repository: 'https://github.com/IhitplayzYT/VNetRT',
    language: 'Rust',
    collectionLabel: 'CRATE',
    apiItemLabel: 'PUBLIC API ITEMS',
    dependencyLabel: 'CARGO DEPENDENCY',
    gettingStartedHeading: 'Create a topology and inspect an environment observation.',
    gettingStartedDescription: 'VNetRT supplies the simulation/environment boundary and observation/reward traits.',
    dependencySnippet: '[dependencies]\nVNetRT = { path = "../VNetRT" }',
    quickstartLabel: 'ASSEMBLE A ROUTING ENVIRONMENT',
    quickstartDescription: 'Build a tree topology, choose the traffic, reward, and observation adapters, then inspect the initial node features.',
    quickstartSnippet: 'use VNetRT::{\n    environment::{\n        environ::environment::Environment,\n        routing_env::routing_env::RoutingEnv,\n    },\n    rl::{observation::observation::FullObservationBuilder,\n        reward::reward::LatencyReward},\n    simulator::{topology_builder::topology_builder::TopologyBuilder,\n        traffic::traffic::UniformTraffic},\n};\n\nfn main() {\n    // Build a directed six-node tree with shared link defaults.\n    let (topology, routers) = TopologyBuilder::build_tree(6, 100.0, 10.0);\n    let nodes = routers.keys().copied().collect();\n\n    // Select traffic, a reward function, and an observation builder.\n    let traffic = Box::new(UniformTraffic::new(1.0, nodes, 42));\n    let reward = Box::new(LatencyReward::new(0.5, 1.0));\n    let observations = Box::new(FullObservationBuilder);\n    let mut env = RoutingEnv::new(\n        topology, routers, traffic, reward, observations, 100, 42,\n    );\n\n    // reset clears the simulator and returns node/edge/packet features.\n    let state = env.reset();\n    println!("nodes in observation: {}", state.node_features.len());\n}',
    apiDocPath: '/assets/docs/vnetrt-api.json',
    projectUpdate: {
      title: 'A searchable reference for the simulator and environment.',
      text: 'The live catalog indexes 431 public source items across the environment, entities, simulator, RL adapters, and TUI modules, grouping struct fields and enum variants under their types.'
    }
  }];
  wipProjects = computed(() => this.projects.filter((work) => work.status === 'WIP'));
  selectedProject = computed(() => this.projects.find((work) => work.slug === this.slug()));
  archiveEntries = computed<ArchiveEntry[]>(() => {
    const entries: ArchiveEntry[] = [];
    for (const age of this.categories()) {
      entries.push({ kind: 'era', name: age.title, subtitle: age.subtitle, path: `ERA ${age.numeral} · ${age.range}`, href: ['/category', age.slug], searchable: `${age.title} ${age.slug} ${age.subtitle} era age epoch period ${age.range}`, accent: age.slug });
      for (const character of age.sins) {
        entries.push({ kind: 'sin', name: character.name, subtitle: `${character.letter} · ${character.title}`, path: `${age.title}  ›  ${character.name}`, href: ['/sin', character.slug], searchable: `${character.name} ${character.letter} ${character.title} ${character.description} sin sinner character symbol ${age.title} ${age.slug}`, accent: age.slug });
      }
    }
    for (const work of this.projects) {
      const age = this.categories().find((item) => item.sins.some((character) => character.slug === work.sinSlug));
      const character = age?.sins.find((item) => item.slug === work.sinSlug);
      if (!age || !character) continue;
      entries.push({ kind: 'project', name: work.name, subtitle: work.subtitle, path: `${age.title}  ›  ${character.name}  ›  ${work.name}`, href: ['/project', work.slug], searchable: `${work.name} ${work.subtitle} ${work.description} ${work.stack.join(' ')} ${work.templates?.join(' ') ?? ''} project repo repository ${character.name} ${character.title} ${age.title}`, accent: age.slug });
    }
    return entries;
  });
  visibleEntries = computed(() => {
    const query = this.searchQuery().trim().toLocaleLowerCase();
    const entries = this.archiveEntries().filter(entry => !query || this.searchScore(query, entry.searchable) > 0);
    return entries.sort((a, b) => a.name.localeCompare(b.name) * (this.sortOrder() === 'asc' ? 1 : -1));
  });
  activeIndex = computed(() => this.categories().findIndex((item) => item.slug === this.slug()));
  openCategory(slug: string) { this.router.navigate(['/category', slug]); }
  toggleMenu() { this.menuOpen.update(open => !open); }
  categoryForSin(slug: string) { return this.categories().find((age) => age.sins.some((item) => item.slug === slug)); }
  toggleEra(slug: string) { this.expandedEra.update(value => value === slug ? '' : slug); }
  toggleSin(slug: string) { this.expandedSin.update(value => value === slug ? '' : slug); }
  projectsForSin(slug: string) { return this.projects.filter((work) => work.sinSlug === slug); }
  eraForSin(slug: string) { return this.categories().find((age) => age.sins.some((character) => character.slug === slug)); }
  closeMenu() { this.menuOpen.set(false); }
  setSearch(event: Event) { this.searchQuery.set((event.target as HTMLInputElement).value); }
  setSort(event: Event) { this.sortOrder.set((event.target as HTMLSelectElement).value as 'asc' | 'desc'); }
  entriesFor(kind: string) { return this.visibleEntries().filter(entry => entry.kind === kind); }
  searchScore(query: string, text: string): number {
    const target = text.toLocaleLowerCase();
    if (target.includes(query)) return 3;
    const queryWords = query.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const targetWords = target.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    let score = 0;
    for (const word of queryWords) {
      if (targetWords.some(token => token.startsWith(word))) { score++; continue; }
      if (targetWords.some(token => this.editDistance(word, token) <= Math.min(2, Math.floor(word.length / 3)))) score++;
    }
    return score === queryWords.length ? 1 : 0;
  }
  private editDistance(a: string, b: string): number {
    const row = Array.from({ length: b.length + 1 }, (_, index) => index);
    for (let i = 1; i <= a.length; i++) {
      let diagonal = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const above = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
        diagonal = above;
      }
    }
    return row[b.length];
  }
}
