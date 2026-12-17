# BM_25-indexer — Project context archive

> Generated 2026-12-18 from `Projects/BM_25-indexer`. Complete included text files are embedded below.

## Project metadata

- Name: `BM_25-indexer`
- Greek sin: zeta
- Era: I — The Primordial Sins
- Sin: Zeta
- Subtitle: A C++20 terminal search tool that ranks files with BM25 and updates results as you type.
- Description: BM_25-indexer recursively scans a directory of supported text and source files, preprocesses their contents, and ranks documents against a live query using BM25. Choose stopword and stemming modes to trade preprocessing speed for normalization, then navigate the ranked matches in its terminal interface.
- GitHub repository: https://github.com/IhitplayzYT/BM_25-indexer
- Technology stack: C++20, BM25, Snowball, Lancaster, Terminal UI
- Source directory: `Projects/BM_25-indexer/`
- Included readable files: 23 (119,199 bytes)
- Excluded paths/assets: 1 (2,084,712 bytes)

## Directory and file inventory

```text
BM_25-indexer/
  bm25.cpp
  BM25_indexer [excluded; 2,084,712 bytes]
  CMakeLists.txt
  errors.cpp
  fzf_tui.cpp
  includes/
  includes/bm25.h
  includes/errors.h
  includes/fzf_tui.h
  includes/main.h
  includes/Stemmer.h
  includes/stopwords.h
  includes/utility.h
  main.cpp
  Makefile
  README.md
  samples/
  samples/a.txt
  samples/b.txt
  samples/f1.txt
  samples/f2.txt
  samples/f3.txt
  samples/sample.txt
  Stemmer.cpp
  stopwords.cpp
  utility.cpp
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 4,287,321 bytes across files.
- `build/` — pruned directory; 838,463 bytes across files.

## Dependency and build files

- `CMakeLists.txt`
- `Makefile`

## README documentation and usage

### `README.md`

# BM25 Indexer

A high-performance, interactive full-text search tool that uses the BM25 ranking algorithm to index and search through text files in real-time. Built with C++20 for maximum speed and efficiency.

## Why BM25 Indexer?

BM25 is a probabilistic information retrieval function used in search engines to rank documents based on their relevance to a search query. This tool brings the power of BM25 to your local filesystem, allowing you to:

- **Instantly search** through thousands of text files
- **Get ranked results** based on relevance scores
- **Use natural language queries** with intelligent preprocessing
- **Choose between speed and accuracy** with multiple optimization modes
- **Navigate results interactively** with a terminal UI

Perfect for developers, researchers, and anyone who needs to quickly find information across large codebases, documentation, or text collections.

## Features

- **BM25 Ranking Algorithm**: Industry-standard relevance scoring for accurate search results
- **Stopword Removal**: Filter out common words (non-aggressive and aggressive modes)
- **Snowball Stemming**: Reliable word stemming for better matching (Porter algorithm)
- **Lancaster Stemming**: Fast, aggressive stemming for quick searches
- **Reactive TUI**: Interactive terminal interface with real-time search
- **Multiple File Formats**: Supports 70+ file extensions (code, docs, configs, etc.)
- **Optimization Modes**: Choose between speed and accuracy based on your needs
- **Recursive Directory Traversal**: Index entire directory trees automatically

## Dependencies

### Build Requirements
- **C++20 compatible compiler**: g++ (recommended), clang, or MSVC
- **Make**: For building the project
- **CMake** (optional): Alternative build system

### System Requirements
- Linux/Unix-like operating system
- POSIX-compliant terminal for TUI functionality

## Installation

### Option 1: Build and Run Locally

1. Clone the repository:
```bash
git clone https://github.com/IhitplayzYT/BM_25-indexer.git
cd BM_25-indexer
```

2. Build the executable:
```bash
make
```

3. Run the executable:
```bash
./BM25_indexer -h
```

### Option 2: Install System-Wide

1. Clone and navigate to the repository:
```bash
git clone https://github.com/IhitplayzYT/BM_25-indexer.git
cd BM_25-indexer
```

2. Install to `/usr/bin` (requires sudo):
```bash
sudo make install
```

3. Restart your shell or source your bashrc:
```bash
source ~/.bashrc
```

4. Run from anywhere:
```bash
BM25_indexer /path/to/search
```

### Option 3: Uninstall

1. Navigate to the repository:
```bash
cd BM_25-indexer
```

2. Remove the system-wide installation:
```bash
sudo make uninstall
```

3. Restart your shell:
```bash
source ~/.bashrc
```

## Usage

### Basic Syntax

```bash
BM25_indexer [OPTIONS] <FILEPATH>
```

### Options

- `-h` or `-H`: Show help message
- `-OPTIMISE=<mode>` or `-O<mode>`: Set optimization mode

### Optimization Modes

| Mode | Stopword Removal | Stemming | Description |
|------|------------------|----------|-------------|
| `0` | Non-Aggressive | Snowball | Reliable search (default) |
| `1` | Non-Aggressive | Lancaster | Quick search |
| `2` | Aggressive | Snowball | Reliable search with more filtering |
| `3` | Aggressive | Lancaster | Quick search with more filtering |
| `s` | None | Snowball | No stopword removal |
| `f` | Non-Aggressive | None | Stopword removal only |
| `x` | None | None | Raw text search (fastest) |

### Examples

1. **Search a directory with default settings (Mode 0):**
```bash
./BM25_indexer /home/user/documents
```

2. **Search with aggressive filtering for more precise results:**
```bash
./BM25_indexer -OPTIMISE=2 /home/user/code
```

3. **Quick search using Lancaster stemming:**
```bash
./BM25_indexer -O1 /var/log
```

4. **Raw text search (no preprocessing):**
```bash
./BM25_indexer -Ox /home/user/notes
```

5. **Search code with Snowball stemming only:**
```bash
./BM25_indexer -Os /home/user/projects
```

### Interactive TUI Controls

Once the search interface launches:

- **Type**: Enter your search query (results update in real-time)
- **↑/↓ Arrow Keys**: Navigate through results
- **Enter**: Select and display the chosen file path
- **Backspace**: Delete characters from query
- **ESC**: Exit the search interface

## How It Works

1. **Indexing**: The tool recursively scans the specified directory, reading all supported file types
2. **Preprocessing**: Text is lowercased, punctuation removed, and optionally filtered/stemmed
3. **BM25 Scoring**: Documents are scored based on term frequency, document frequency, and length normalization
4. **Ranking**: Results are sorted by relevance score in descending order
5. **Interactive Search**: As you type, the query is processed and results are updated instantly

## Supported File Types

The indexer supports 70+ file extensions including:
- **Text files**: .txt, .md, .log, .csv, .json, .xml
- **Code files**: .cpp, .py, .js, .rs, .go, .java, .c, .h
- **Config files**: .yaml, .toml, .ini, .cfg
- **Documentation**: .rst, .adoc, .tex
- **And many more** (see `includes/utility.h` for complete list)

## Architecture

The project is structured as follows:

- `main.cpp`: Entry point and file processing logic
- `bm25.cpp`: BM25 scoring algorithm implementation
- `Stemmer.cpp`: Snowball and Lancaster stemming algorithms
- `stopwords.cpp`: Stopword filtering with aggressive/non-aggressive modes
- `utility.cpp`: Text preprocessing and utility functions
- `fzf_tui.cpp`: Terminal UI implementation
- `errors.cpp`: Error handling and debugging utilities
- `includes/`: Header files for all modules

## Performance

- **Indexing**: Processes thousands of files in seconds
- **Search**: Sub-millisecond query response times
- **Memory**: Uses polymorphic allocators for efficient memory management
- **Scalability**: Handles large codebases and document collections

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Author

Built by IhitplayzYT

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `BM25_indexer` — binary or non-UTF-8 asset; 2,084,712 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `bm25.cpp`
- 12: `double avg_doc_len(Corpus& c){`
- 27: `std::pmr::unordered_set<std::string> seen(std::pmr::get_default_resource());`
- 51: `double IDF(int N,int df){`
- 55: `double BM25_score(Doc& doc,std::pmr::unordered_map<std::string,int>& df,double avg_doc,int N,std::vector<std::string> query) {`
- 57: `double ret(0.0),l(doc.second.size());`
- 72: `std::vector<int> rank_corpus(Corpus &corp,std::vector<std::string> &query){`
- 94: `void show_corpus(){`

### `errors.cpp`
- 5: `void debug_show() {`

### `fzf_tui.cpp`
- 10: `void disable_mode(){`
- 14: `void enable_mode(){`
- 23: `void clear() {`
- 28: `bool timelimit(int ms){`
- 30: `struct timeval tv;`
- 38: `Keys read_key(char &out) {`
- 62: `string get_preview(Doc &doc,string & query) {`
- 72: `void draw(std::string & query,Corpus& corp,vector<int> matches,int select){`

### `main.cpp`
- 18: `bool is_valid_file(const std::filesystem::directory_entry& e) {`
- 24: `Doc process_file(const std::filesystem::path &x,char optimise){`
- 25: `std::ifstream file(x);`
- 55: `Lanchaster stemmer(filtered_wordlist);`
- 64: `void traverse(std::filesystem::path &path,Corpus &corp,char optimise){`
- 73: `void process_dirs(string &path,char optimise){`
- 74: `std::filesystem::path p(path);`
- 80: `void eval_file(string &input_path,char optimise) {`
- 84: `throw InvalidIO("Invalid file type\n");`
- 89: `int main(int argc, char *argv[]) {`
- 109: `char c(0);`
- 113: `else if (k == KEY_ENTER && !matches.empty()){`
- 120: `else if (k == KEY_DOWN && selected < (int)matches.size() - 1){`
- 139: `Lanchaster stemmer(filtered_wordlist);`

### `Stemmer.cpp`
- 118: `void show_rules() {`
- 127: `void init_lmap(){`
- 166: `std::string apply_lrule(std::string & str,Lanch_Rules & rule) {`
- 167: `std::string ret("");`

### `stopwords.cpp`
- 126: `std::vector<std::string> filter_stopwords(std::string &str,bool b){`
- 127: `std::istringstream s(str);`
- 145: `std::istringstream iss(s);`

### `utility.cpp`
- 7: `bool is_vowel(char &c){`
- 11: `bool ends_with(const std::string &word,const std::string &suffix){`
- 15: `int measure(const std::string &s) {`
- 30: `int r1(std::string &arg) {`
- 40: `int r2(std::string &arg, int idx) {`
- 50: `bool double_consonant(const std::string &w) {`
- 58: `bool cvc(const std::string &s) {`
- 69: `bool contains_vowel(const std::string &s) {`
- 92: `throw PathError("Path does not exist: " + input_path);`
- 95: `std::string s(argv[1]);`
- 99: `throw InvalidArgs("Invalid Flag [" + s +  "] found instead of OPTIMISE");`
- 101: `int l(s.length());`
- 107: `throw PathError("Path does not exist: " + input_path+"\n");`
- 113: `std::string preprocess(std::string &text){`
- 115: `std::string ret("");`
- 126: `bool is_alphabetic(char c) {return ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'z'));}`
- 127: `bool is_alphanumeric(char c) {return ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9'));}`
- 128: `bool is_numeric(char c) { return (c >= '0' && c <= '9');}`
- 130: `void usage(std::string x) {`

### `includes/bm25.h`
- 2: `#define bm25`
- 14: `#define K1 1.2`
- 15: `#define B 0.7`
- 25: `double avg_doc_len(Corpus &);`
- 28: `double IDF(int,int);`
- 29: `double BM25_score(Doc &,std::pmr::unordered_map<std::string,int>&,double,int,std::vector<std::string>);`
- 30: `void show_n(int);`
- 31: `std::vector<int> rank_corpus(Corpus &corp,std::vector<std::string> &query);`
- 32: `void show_corpus();`

### `includes/errors.h`
- 3: `#define ERRORS`
- 26: `typedef struct debug {`
- 31: `void debug_show();`

### `includes/fzf_tui.h`
- 2: `#define FZF`
- 13: `enum Keys {KEY_NONE,KEY_UP,KEY_DOWN,KEY_ENTER,KEY_ESC,KEY_BACKSPACE};`
- 16: `void disable_mode();`
- 17: `void enable_mode();`
- 18: `void clear();`
- 19: `Keys read_key(char &out);`
- 20: `void draw(std::string & query,Corpus& corp,vector<int> matches,int select);`

### `includes/main.h`
- 3: `#define MAIN`
- 21: `#define N_BEST 10`
- 26: `int main(int, char **);`
- 27: `Doc process_file(std::filesystem::path &,char);`
- 28: `void process_dirs(string &,char);`
- 29: `void eval_file(string &,char );`
- 30: `bool is_valid_file(const std::filesystem::directory_entry &);`

### `includes/Stemmer.h`
- 3: `#define PORTER`
- 34: `typedef struct s_Lanchaster{`
- 42: `void show_rules();`

### `includes/stopwords.h`
- 3: `#define STOPWORDS`
- 11: `std::vector<std::string> filter_stopwords(std::string &,bool);`
- 12: `std::vector<std::string> tokenize_ws(const std::string&);`

### `includes/utility.h`
- 2: `#define UTILITY`
- 85: `void usage(std::string);`
- 86: `bool is_vowel(char &c);`
- 87: `bool ends_with(const std::string &,const std::string &);`
- 88: `int measure(const std::string &);`
- 89: `int r1(std::string &);`
- 90: `int r2(std::string &,int);`
- 91: `bool double_consonant(const std::string &);`
- 92: `bool cvc(const std::string &);`
- 93: `bool contains_vowel(const std::string &);`
- 95: `std::string preprocess(std::string&);`
- 96: `bool is_alphabetic(char c);`
- 97: `bool is_alphanumeric(char c);`
- 98: `bool is_numeric(char c);`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `bm25.cpp`

- 2,637 bytes; 102 lines; SHA-256 `16ef34853bc6da786d70283507cebfe96d4bb8a8a5286bf4f32ece5d9b3826ed`.

```cpp
#include "includes/bm25.h"
#include <algorithm>
#include <cmath>
#include <memory_resource>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>

extern Corpus CORPUS;

double avg_doc_len(Corpus& c){
if (!c.size()){
    return 0.0;
}
double ret = 0.0;
for (Doc &x : c) {
ret += x.second.size();
}
return (ret / c.size());
}


std::pmr::unordered_map<std::string,int> DF(Corpus &c) {
std::pmr::unordered_map<std::string,int> ret(std::pmr::get_default_resource());
for (Doc& doc: c ) {
std::pmr::unordered_set<std::string> seen(std::pmr::get_default_resource());
    for (std::string s : doc.second) 
        seen.insert(s);
    for (std::string y : seen) 
        ret[y]+=1;
}
return ret;
}

std::pmr::unordered_map<std::string,int> TF(Doc &c) {
std::pmr::unordered_map<std::string,int> ret(std::pmr::get_default_resource());
for (auto &tok : c.second) {
ret[tok] += 1;
}
return ret;
}

std::unordered_map<std::string,int> TF_query(const std::vector<std::string>& q) {
    std::unordered_map<std::string,int> ret;
    for (const auto& w : q)
        ret[w]++;
    return ret;
}

double IDF(int N,int df){
    return std::log(1.0 + (N - df + 0.5)/(df + 0.5));
}

double BM25_score(Doc& doc,std::pmr::unordered_map<std::string,int>& df,double avg_doc,int N,std::vector<std::string> query) {
if (doc.second.empty() || !avg_doc || query.empty()) {return 0.0;}
double ret(0.0),l(doc.second.size());
auto tf = TF(doc);
auto qtf = TF_query(query);
for (auto &[word,qfreq] : qtf){
auto tf_it = tf.find(word);
auto df_it = df.find(word);
if (tf_it == tf.end() || df_it == df.end()) {continue;}
auto freq = tf_it->second;
auto dft = df_it->second;
double termScore = (IDF(N,dft) * (freq * (K1 + 1.0))) / (freq + K1 * (1.0 - B + (B * l/avg_doc)));
    ret += qfreq * termScore;   
}
return ret;
}

std::vector<int> rank_corpus(Corpus &corp,std::vector<std::string> &query){
std::vector<int> ret;
if (query.size() == 0) return ret;
int N = corp.size();
double avgdl = avg_doc_len(corp);
// No issue spotted till here

auto map = DF(corp);
std::vector<std::pair<double,int>> scored;
for (int i = 0 ; i < N ; i++) {
Doc &doc = corp[i];
double score = BM25_score(doc,map,avgdl,N,query);
std::cout << score << std::endl;
scored.emplace_back(score,i);
}
std::sort(scored.begin(),scored.end(),[](auto &a,auto &b){return a.first > b.first;});
for (int i = 0 ; i < (int)scored.size();i++){
ret.push_back(scored[i].second);
}
return ret;
}

void show_corpus(){
for (Doc & doc : CORPUS) {
std::cout << doc.first << ": " << std::endl;
for (std::string &word: doc.second) std::cout <<  word << " ";
std::cout << std::endl;
}
}


```

### `CMakeLists.txt`

- 260 bytes; 15 lines; SHA-256 `47d67e3fd9b405449564bb936c7611e19c4eed8f2ec36c23a7ec6bc7d48e4b73`.

```text
cmake_minimum_required(VERSION 3.16)
project(proj LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(main
main.cpp
Stemmer.cpp
stopwords.cpp
utility.cpp
bm25.cpp
errors.cpp
fzf_tui.cpp
)
```

### `errors.cpp`

- 464 bytes; 12 lines; SHA-256 `f36a3bce6b6d36c7c7dad7fab1367d46013d63c90e386c71b783d99dc81cd92e`.

```cpp
#include "includes/errors.h"

extern Debug GLOBAL_DEBUG_STRUCT;

void debug_show() {
std::cout << "====DEBUG====" << std::endl <<
"Stemmer : " << GLOBAL_DEBUG_STRUCT.t_stemmer << std::endl <<
"Stemmer Progress : " << ((GLOBAL_DEBUG_STRUCT.stem_prog) ? "COMPLETED":"NOT STARTED") << std::endl <<
"Stopword : " << GLOBAL_DEBUG_STRUCT.t_stopword << std::endl <<
"Stopword Progress : " << ((GLOBAL_DEBUG_STRUCT.stop_prog) ? "COMPLETED":"NOT STARTED") << std::endl;
}

```

### `fzf_tui.cpp`

- 2,115 bytes; 91 lines; SHA-256 `25b1c6160fa2dbc2378af524c56402fa11216319cc8b1955abd807a65bddec5b`.

```cpp
#include "includes/fzf_tui.h"
#include <bits/types/struct_timeval.h>
#include <ostream>
#include <termios.h>
#include <unistd.h>
#include <sys/select.h>
extern termios orig_termios;


void disable_mode(){
    tcsetattr(STDIN_FILENO,TCSAFLUSH, &orig_termios);
}

void enable_mode(){
    tcgetattr(STDIN_FILENO,&orig_termios);
    atexit(disable_mode);
    termios cur = orig_termios;
    cur.c_lflag &= ~(ECHO | ICANON);
    cur.c_iflag &= ~(IXON | ICRNL);
    tcsetattr(STDIN_FILENO,TCSANOW,&cur);
}

void clear() {
    cout << "\x1b[2J\x1b[H";
}


bool timelimit(int ms){
    fd_set set;
    struct timeval tv;
    FD_ZERO(&set);
    FD_SET(STDIN_FILENO, &set);
    tv.tv_usec = ms * 1000;
    return select(STDIN_FILENO + 1, &set, NULL, NULL, &tv) > 0;
}


Keys read_key(char &out) {
    char c;
    if (read(STDIN_FILENO,&c,1) <= 0) return KEY_NONE;
    switch (c) {
        case 27:{
            if (!timelimit(10)) 
                return KEY_ESC;
            char buf[2];
            if ((read(STDIN_FILENO,&buf,2) == 2) && (buf[0] == '[')){
                return (buf[1] == 'A') ? KEY_UP :(buf[1] == 'B') ? KEY_DOWN : KEY_ESC;
            }
            return KEY_ESC;
        }
        case '\n':{
            return KEY_ENTER;
        }
        case 127:{
            return KEY_BACKSPACE;
        }
    }
out = c;
return KEY_NONE;
}

string get_preview(Doc &doc,string & query) {
for (auto &word : doc.second){
    if (word.find(query) != string::npos){
        return "..... " + word + " .....";
    }
}
return "[No Match]";
}


void draw(std::string & query,Corpus& corp,vector<int> matches,int select){
clear();
cout << "Query: " << query << "\n\n";
for (int i  = 0 ; i < (int)matches.size(); i++){
if (i == select) {
    cout <<  "\x1b[7m";;
    cout << (i+1) << ". " << corp[matches[i]].first;
    cout << "\x1b[0m\n";
}else{
cout << (i+1) << "." << corp[matches[i]].first << endl;
}
}

if (!matches.empty()){
    cout  << "\n---------------- Preview ----------------\n";
    cout << get_preview(corp[matches[select]],query) ;
}
cout << "\n\n↑↓ navigate  Enter select  ESC quit";
cout.flush();
}
```

### `includes/bm25.h`

- 775 bytes; 32 lines; SHA-256 `be71a196daa31a743652de73026e97bd4db39b3b34efafc9942487cda307805e`.

```c
#ifndef bm25
#define bm25
#include <algorithm>
#include <iostream>
#include <string>
#include <cstring>
#include <utility>
#include <vector>
#include <unordered_map>
#include <cmath>
#include <unordered_set>
#endif

#define K1 1.2
#define B 0.7

typedef std::pair<std::string ,std::vector<std::string>> Doc;
typedef std::vector<Doc> Corpus;

//  Corpus
//     |_ Doc1
//     |_ Doc2 
//     |_ Doc3

double avg_doc_len(Corpus &);
std::pmr::unordered_map<std::string,int> TF(Doc &);
std::pmr::unordered_map<std::string,int> DF(Corpus &);
double IDF(int,int);
double BM25_score(Doc &,std::pmr::unordered_map<std::string,int>&,double,int,std::vector<std::string>);
void show_n(int);
std::vector<int> rank_corpus(Corpus &corp,std::vector<std::string> &query);
void show_corpus();
```

### `includes/errors.h`

- 593 bytes; 31 lines; SHA-256 `87643f06e2dd38a79b8f699867cfd48a9bba6ad672c45e7c6efa7ab472edf46a`.

```c
#pragma once
#ifndef ERRORS
#define ERRORS
#include <exception>
#include <stdexcept>
#include "utility.h"
#endif

class PathError : public std::runtime_error {
public:
    PathError(const std::string &s) : std::runtime_error(s) {}
};

class InvalidIO : public std::runtime_error {
public:
    InvalidIO(const std::string &x) : std::runtime_error(x) {}
};


class InvalidArgs : public std::runtime_error{
public:
    InvalidArgs(const std::string &s) : std::runtime_error(s) {}
};


typedef struct debug {
std::string t_stemmer,t_stopword;
bool stem_prog,stop_prog;
}Debug;

void debug_show();
```

### `includes/fzf_tui.h`

- 482 bytes; 20 lines; SHA-256 `93c67f166742aa9c29330fdd8f8b4ee90cb5b2ec618bb177e7ded7f9fed2baa9`.

```c
#ifndef FZF
#define FZF
#include <iostream>
#include <termios.h>
#include <unistd.h>
#include <vector>
#include <string>
#include <csignal>
#include "bm25.h"

using std::string,std::cout,std::cin,std::endl,std::vector;
static termios orig_termios;
enum Keys {KEY_NONE,KEY_UP,KEY_DOWN,KEY_ENTER,KEY_ESC,KEY_BACKSPACE};
#endif

void disable_mode();
void enable_mode();
void clear();
Keys read_key(char &out);
void draw(std::string & query,Corpus& corp,vector<int> matches,int select);
```

### `includes/main.h`

- 697 bytes; 31 lines; SHA-256 `b4a7b107901b4c6384d06c73cc5d2b7f492dc7d579ffc4aecc45187ebb523007`.

```c
#pragma once
#ifndef MAIN
#define MAIN
#include <dirent.h>
#include <filesystem>
#include <fstream>
#include <sstream>
#include <iostream>
#include <string>
#include <cstring>
#include <thread>
#include <vector>
#include <utility>
#include <cctype>
#include <algorithm>
#include "stopwords.h"
#include "Stemmer.h"
#include "utility.h"
#include "errors.h"
#include "bm25.h"
#define N_BEST 10
#endif

using std::cout, std::cin, std::endl, std::string;

int main(int, char **);
Doc process_file(std::filesystem::path &,char);
void process_dirs(string &,char);
void eval_file(string &,char );
bool is_valid_file(const std::filesystem::directory_entry &);
std::pair<string,char> get_input(int,char **);
```

### `includes/Stemmer.h`

- 836 bytes; 42 lines; SHA-256 `3c59404b156c63ebaee97598b472c72576db09775e1962faf458478fb79d0636`.

```c
#pragma once
#ifndef PORTER
#define PORTER 
#include <vector>
#include <string>
#include <algorithm>
#include "utility.h"
#endif

class Stemmer {
public:
    std::vector<std::string> vec;
    Stemmer(const std::vector<std::string> &v) : vec(v) {}
    virtual ~Stemmer();
    virtual std::vector<std::string> stem_input();
};

class Lanchaster : public Stemmer{
public:
    Lanchaster(const std::vector<std::string> &v) : Stemmer(v) {};

    std::vector<std::string> stem_input() override;
};

class Snowball : public Stemmer{
public:
    Snowball(const std::vector<std::string> &v) : Stemmer(v) {}
    std::vector<std::string> stem_input() override;

};



typedef struct s_Lanchaster{
std::string suffix; 
bool intact_flag = false;
int pop_cnt = 0;
std::string to_append;
bool continue_flag = false;
} Lanch_Rules;

void show_rules();
```

### `includes/stopwords.h`

- 278 bytes; 12 lines; SHA-256 `84a9d818264e2b4454c7f1e52e9dba3dc0b7d80433bb11c7e7194bc8dbd36681`.

```c
#pragma once
#ifndef STOPWORDS
#define STOPWORDS
#include <string>
#include <unordered_set>
#include <vector>
#include <sstream>
#include "utility.h"
#endif

std::vector<std::string> filter_stopwords(std::string &,bool);
std::vector<std::string> tokenize_ws(const std::string&);
```

### `includes/utility.h`

- 2,907 bytes; 98 lines; SHA-256 `66149df212590d3e1eaf5aed384e47ee0d7b20d75f9fd17e46d84e80f7773f9b`.

```c
#ifndef UTILITY
#define UTILITY
#include <iostream>
#include <string>
#include <algorithm>
#include <cstring>
#include <unordered_set>
#include <string>
#include <filesystem>

const std::unordered_set<std::string> allowed_extensions = {
    // Core plain text
    ".txt", ".text", ".log", ".out", ".err", ".lst", ".msg",
    ".note", ".notes", ".todo", ".readme", ".license", ".authors",
    ".copying", ".changelog", ".manifest",
    // C / C++ / systems
    ".c", ".h", ".i", ".ii", ".cpp", ".cc", ".cxx",
    ".hxx", ".hpp", ".inl", ".def", ".inc",
    // Rust
    ".rs", ".toml", ".lock",
    // Go
    ".go", ".mod", ".sum", ".work",
    // Python
    ".py", ".pyi", ".pyw", ".pxd", ".pxi",
    // JVM languages
    ".java", ".kt", ".kts", ".scala", ".groovy", ".clj", ".edn",
    // JavaScript / Web
    ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx",
    ".json", ".jsonc",
    // Shell / scripting
    ".sh", ".bash", ".zsh", ".fish", ".ps1", ".cmd", ".bat",
    // Markup / docs
    ".md", ".markdown", ".rst", ".adoc", ".asciidoc",
    ".tex", ".latex",
    ".html", ".htm", ".xhtml",
    ".xml", ".xsd", ".dtd", ".svg",
    // Config / data
    ".ini", ".cfg", ".conf", ".cnf", ".env",
    ".properties",
    ".yaml", ".yml",
    ".hjson",
    // Build / tooling
    ".make", ".mk", ".makefile",
    ".cmake", ".cmakelists.txt",
    ".gradle", ".bzl", ".ninja", ".buck",
    // Version control / patches
    ".gitignore", ".gitattributes", ".gitmodules",
    ".hgignore", ".svnignore",
    ".patch", ".diff",
    // System / OS
    ".service", ".socket", ".mount", ".timer",
    ".target", ".desktop", ".rules", ".udev", ".pam",
    // Data / datasets
    ".csv", ".tsv", ".psv", ".ssv",
    ".dat", ".data",
    ".arff", ".libsvm", ".vw",
    // Documentation formats
    ".man", ".pod", ".help", ".info", ".nfo",
    // Security / crypto (text-encoded)
    ".pem", ".crt", ".csr", ".key", ".pub", ".asc", ".sig",
    // Email / messaging
    ".eml", ".mail", ".mbox",
    // Media-related text
    ".srt", ".vtt", ".sub",
    // Localization
    ".po", ".pot",
    // Graphics / shaders (text)
    ".shader", ".vert", ".frag", ".glsl", ".hlsl",
    // Misc
    ".sql", ".rtf"
};



#endif
typedef signed char s8;
typedef signed short s16;
typedef signed int s32;
typedef signed long long s64;
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long long i64;

void usage(std::string);
bool is_vowel(char &c);
bool ends_with(const std::string &,const std::string &);
int measure(const std::string &);
int r1(std::string &);
int r2(std::string &,int);
bool double_consonant(const std::string &);
bool cvc(const std::string &);
bool contains_vowel(const std::string &);
std::pair<std::string,char> get_input(int argc,char ** argv);
std::string preprocess(std::string&);
bool is_alphabetic(char c);
bool is_alphanumeric(char c);
bool is_numeric(char c); 
```

### `main.cpp`

- 3,861 bytes; 147 lines; SHA-256 `17a514f8f847a5b6a261f778932f304d9a96cf35368114a9bb668ee0292a37e5`.

```cpp
#include "includes/main.h"
#include "includes/Stemmer.h"
#include "includes/errors.h"
#include "includes/fzf_tui.h"
#include "includes/stopwords.h"
#include "includes/utility.h"
#include <filesystem>
#include <fstream>
#include <ostream>
#include <string>
#include <vector>

extern const std::unordered_set<std::string> allowed_extensions;
Debug GLOBAL_DEBUG_STRUCT;
Corpus CORPUS;


bool is_valid_file(const std::filesystem::directory_entry& e) {
    if (!e.is_regular_file()) return false;
    auto ext = e.path().extension().string();
    return allowed_extensions.find(ext) != allowed_extensions.end();
}

Doc process_file(const std::filesystem::path &x,char optimise){
std::ifstream file(x);
if (!file) {exit(-1);}
std::ostringstream buff;
buff << file.rdbuf();
string text = buff.str();
text = preprocess(text);
vector<string> filtered_wordlist;
if (optimise == 'f' || optimise == 'x') {
GLOBAL_DEBUG_STRUCT.t_stopword = "No filter";
filtered_wordlist = tokenize_ws(text);
}else{
GLOBAL_DEBUG_STRUCT.t_stopword = (!(optimise == 's') || optimise >> 1) ?"Aggresive":"Non-Aggresive";
filtered_wordlist = filter_stopwords(text,(optimise == 's') ? 0: optimise >> 1);
}
GLOBAL_DEBUG_STRUCT.stop_prog = 1;
std::vector<string> ret;
if (optimise == 'x' || optimise == 's'){
GLOBAL_DEBUG_STRUCT.t_stemmer = "No Stemmer";
ret = filtered_wordlist; 
GLOBAL_DEBUG_STRUCT.stem_prog = 1;
}
else{

if (optimise == 'f' || ! (optimise & 1))
{Snowball stemmer(filtered_wordlist);
GLOBAL_DEBUG_STRUCT.t_stemmer = "Snowball";
ret = stemmer.stem_input();
GLOBAL_DEBUG_STRUCT.stem_prog = 1;
}
else{
Lanchaster stemmer(filtered_wordlist);
GLOBAL_DEBUG_STRUCT.t_stemmer = "Lanchaster";
ret = stemmer.stem_input();
GLOBAL_DEBUG_STRUCT.stem_prog = 1;
}
}
return std::pair(x,ret);
}

void traverse(std::filesystem::path &path,Corpus &corp,char optimise){
for (auto &file: std::filesystem::recursive_directory_iterator(path)){
if (!is_valid_file(file))  continue;
auto &p = file.path();
Doc doc = process_file(p,optimise);
if (!doc.second.empty()) corp.push_back(std::move(doc));
}
}

void process_dirs(string &path,char optimise){
std::filesystem::path p(path);
CORPUS.clear();
traverse(p,CORPUS,optimise);
}


void eval_file(string &input_path,char optimise) {
     if (std::filesystem::is_directory(input_path)){
      process_dirs(input_path,optimise);
     }else{
      throw InvalidIO("Invalid file type\n");
     }

}

int main(int argc, char *argv[]) {
auto [input_path,optimise] = get_input(argc,argv);
enable_mode();

try{
  eval_file(input_path,optimise);
} 
catch (const InvalidIO &e){
  cout << e.what();
  return -1;
} catch (const PathError &e){
  cout << e.what();
  return -1;
}

string input;
vector<string> ret;
vector<int> matches;
int selected = 0;
while (true){
char c(0);
Keys k = read_key(c);
if (k == KEY_ESC) {disable_mode();cout << '\n';return 0;}
if (k == KEY_BACKSPACE && !input.empty())input.pop_back();
else if (k == KEY_ENTER && !matches.empty()){
  clear();
  std::cout << matches[selected] << "\n";
  break;
} else if (k == KEY_UP && selected > 0){
  selected --;
}
else if (k == KEY_DOWN && selected < (int)matches.size() - 1){
  selected ++;
}else if (c >= 32 && c <= 126){input.push_back(c);}
input = preprocess(input);

vector<string> filtered_wordlist;
if (optimise == 'f' || optimise == 'x') {
GLOBAL_DEBUG_STRUCT.t_stopword = "No filter";
filtered_wordlist = tokenize_ws(input);
}else{
GLOBAL_DEBUG_STRUCT.t_stopword = (!(optimise == 's') || optimise >> 1) ?"Aggresive":"Non-Aggresive";
filtered_wordlist = filter_stopwords(input,(optimise == 's') ? 0: optimise >> 1);
}

if (optimise == 'f' || !(optimise & 1))
{Snowball stemmer(filtered_wordlist);
ret = stemmer.stem_input();
}
else{
Lanchaster stemmer(filtered_wordlist);
ret = stemmer.stem_input();
}

matches = rank_corpus(CORPUS,ret);
draw(input, CORPUS,matches,selected);
}
  return 0;
}
```

### `Makefile`

- 1,298 bytes; 53 lines; SHA-256 `b787509e5ce66891213dab862c5689b11e3489c72d8c74ed4e3ef1c3d4abad4d`.

```text
COMPILER := g++
flags:= -Wall -Wextra -Wpedantic -std=c++20 -g -O0 -I/includes
objs:= main.o Stemmer.o stopwords.o utility.o bm25.o fzf_tui.o
APP := BM25_indexer
INSTALL_PATH := /usr/bin/$(APP)
all : clean BM25_indexer sudo_cl

.PHONY:all clean sudo_cl clean install uninstall

BM25_indexer: $(objs)
	$(COMPILER) $(flags) $^ -o $@

main.o:includes/main.h includes/errors.h includes/Stemmer.h includes/stopwords.h includes/utility.h includes/bm25.h
	$(COMPILER) $(flags) -c main.cpp

Stemmer.o:includes/Stemmer.h includes/utility.h
	$(COMPILER) $(flags) -c Stemmer.cpp

stopwords.o:includes/stopwords.h
	$(COMPILER) $(flags) -c stopwords.cpp

utility.o:includes/utility.h
	$(COMPILER) $(flags) -c utility.cpp

bm25.o : includes/bm25.h
	$(COMPILER) $(flags) -c bm25.cpp

fzf_tui.o: includes/fzf_tui.h
	$(COMPILER) $(flags) -c fzf_tui.cpp

sudo_cl:
	rm -rf *.o

clean:
	rm -rf *.o main BM25_indexer

install: $(APP)
	@if [ "$$EUID" -ne 0 ]; then \
		echo "Run with: sudo make install"; \
		exit 1; \
	fi
	@echo "Installing $(APP) to $(INSTALL_PATH)"
	install -m 755 $(APP) $(INSTALL_PATH)
	@echo "Done. Run with: $(APP)"

uninstall:
	@if [ "$$EUID" -ne 0 ]; then \
		echo "Run with: sudo make uninstall"; \
		exit 1; \
	fi
	@echo "Removing $(INSTALL_PATH)"
	rm -f $(INSTALL_PATH)
	@echo "Uninstalled."
```

### `README.md`

- 6,100 bytes; 209 lines; SHA-256 `9cb1ca2e256ae59ee645b00cf31b0635e3db7c753a2d6fe0c03a816350d0604f`.

````md
# BM25 Indexer

A high-performance, interactive full-text search tool that uses the BM25 ranking algorithm to index and search through text files in real-time. Built with C++20 for maximum speed and efficiency.

## Why BM25 Indexer?

BM25 is a probabilistic information retrieval function used in search engines to rank documents based on their relevance to a search query. This tool brings the power of BM25 to your local filesystem, allowing you to:

- **Instantly search** through thousands of text files
- **Get ranked results** based on relevance scores
- **Use natural language queries** with intelligent preprocessing
- **Choose between speed and accuracy** with multiple optimization modes
- **Navigate results interactively** with a terminal UI

Perfect for developers, researchers, and anyone who needs to quickly find information across large codebases, documentation, or text collections.

## Features

- **BM25 Ranking Algorithm**: Industry-standard relevance scoring for accurate search results
- **Stopword Removal**: Filter out common words (non-aggressive and aggressive modes)
- **Snowball Stemming**: Reliable word stemming for better matching (Porter algorithm)
- **Lancaster Stemming**: Fast, aggressive stemming for quick searches
- **Reactive TUI**: Interactive terminal interface with real-time search
- **Multiple File Formats**: Supports 70+ file extensions (code, docs, configs, etc.)
- **Optimization Modes**: Choose between speed and accuracy based on your needs
- **Recursive Directory Traversal**: Index entire directory trees automatically

## Dependencies

### Build Requirements
- **C++20 compatible compiler**: g++ (recommended), clang, or MSVC
- **Make**: For building the project
- **CMake** (optional): Alternative build system

### System Requirements
- Linux/Unix-like operating system
- POSIX-compliant terminal for TUI functionality

## Installation

### Option 1: Build and Run Locally

1. Clone the repository:
```bash
git clone https://github.com/IhitplayzYT/BM_25-indexer.git
cd BM_25-indexer
```

2. Build the executable:
```bash
make
```

3. Run the executable:
```bash
./BM25_indexer -h
```

### Option 2: Install System-Wide

1. Clone and navigate to the repository:
```bash
git clone https://github.com/IhitplayzYT/BM_25-indexer.git
cd BM_25-indexer
```

2. Install to `/usr/bin` (requires sudo):
```bash
sudo make install
```

3. Restart your shell or source your bashrc:
```bash
source ~/.bashrc
```

4. Run from anywhere:
```bash
BM25_indexer /path/to/search
```

### Option 3: Uninstall

1. Navigate to the repository:
```bash
cd BM_25-indexer
```

2. Remove the system-wide installation:
```bash
sudo make uninstall
```

3. Restart your shell:
```bash
source ~/.bashrc
```

## Usage

### Basic Syntax

```bash
BM25_indexer [OPTIONS] <FILEPATH>
```

### Options

- `-h` or `-H`: Show help message
- `-OPTIMISE=<mode>` or `-O<mode>`: Set optimization mode

### Optimization Modes

| Mode | Stopword Removal | Stemming | Description |
|------|------------------|----------|-------------|
| `0` | Non-Aggressive | Snowball | Reliable search (default) |
| `1` | Non-Aggressive | Lancaster | Quick search |
| `2` | Aggressive | Snowball | Reliable search with more filtering |
| `3` | Aggressive | Lancaster | Quick search with more filtering |
| `s` | None | Snowball | No stopword removal |
| `f` | Non-Aggressive | None | Stopword removal only |
| `x` | None | None | Raw text search (fastest) |

### Examples

1. **Search a directory with default settings (Mode 0):**
```bash
./BM25_indexer /home/user/documents
```

2. **Search with aggressive filtering for more precise results:**
```bash
./BM25_indexer -OPTIMISE=2 /home/user/code
```

3. **Quick search using Lancaster stemming:**
```bash
./BM25_indexer -O1 /var/log
```

4. **Raw text search (no preprocessing):**
```bash
./BM25_indexer -Ox /home/user/notes
```

5. **Search code with Snowball stemming only:**
```bash
./BM25_indexer -Os /home/user/projects
```

### Interactive TUI Controls

Once the search interface launches:

- **Type**: Enter your search query (results update in real-time)
- **↑/↓ Arrow Keys**: Navigate through results
- **Enter**: Select and display the chosen file path
- **Backspace**: Delete characters from query
- **ESC**: Exit the search interface

## How It Works

1. **Indexing**: The tool recursively scans the specified directory, reading all supported file types
2. **Preprocessing**: Text is lowercased, punctuation removed, and optionally filtered/stemmed
3. **BM25 Scoring**: Documents are scored based on term frequency, document frequency, and length normalization
4. **Ranking**: Results are sorted by relevance score in descending order
5. **Interactive Search**: As you type, the query is processed and results are updated instantly

## Supported File Types

The indexer supports 70+ file extensions including:
- **Text files**: .txt, .md, .log, .csv, .json, .xml
- **Code files**: .cpp, .py, .js, .rs, .go, .java, .c, .h
- **Config files**: .yaml, .toml, .ini, .cfg
- **Documentation**: .rst, .adoc, .tex
- **And many more** (see `includes/utility.h` for complete list)

## Architecture

The project is structured as follows:

- `main.cpp`: Entry point and file processing logic
- `bm25.cpp`: BM25 scoring algorithm implementation
- `Stemmer.cpp`: Snowball and Lancaster stemming algorithms
- `stopwords.cpp`: Stopword filtering with aggressive/non-aggressive modes
- `utility.cpp`: Text preprocessing and utility functions
- `fzf_tui.cpp`: Terminal UI implementation
- `errors.cpp`: Error handling and debugging utilities
- `includes/`: Header files for all modules

## Performance

- **Indexing**: Processes thousands of files in seconds
- **Search**: Sub-millisecond query response times
- **Memory**: Uses polymorphic allocators for efficient memory management
- **Scalability**: Handles large codebases and document collections

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Author

Built by IhitplayzYT

````

### `samples/a.txt`

- 42 bytes; 7 lines; SHA-256 `f6fe7e42400e095985af81f427958a22c17a88fbf8be4a1c8cc152f839dc05dc`.

```text
hello
hello
hello
hello
hello
hello
hello
```

### `samples/b.txt`

- 37 bytes; 7 lines; SHA-256 `6169c285a054336e1534646255646e8b67e2144b02a23b8ae9807ca247e7d3d5`.

```text

hello
hello
hello
hello
hello
hello
```

### `samples/f1.txt`

- 2,459 bytes; 5 lines; SHA-256 `d68c447c640ede6cc169a492f59b9edf901a24504fc09a22ddce82580905cea6`.

```text
A novel is an extended work of narrative fiction usually written in prose and published as a book.[1] The word derives from the Italian: novella for 'new', 'news', or 'short story (of something new)', itself from the Latin: novella, a singular noun use of the neuter plural of novellus, diminutive of novus, meaning 'new'.[2] According to Margaret Doody, the novel has "a continuous and comprehensive history of about two thousand years", with its origins in the Ancient Greek and Roman novel, Medieval chivalric romance, and the tradition of the Italian Renaissance novella.[3] The ancient romance form was revived by Romanticism, in the historical romances of Walter Scott and the Gothic novel.[4] Some novelists, including Nathaniel Hawthorne,[5] Herman Melville,[6] Ann Radcliffe,[7] and John Cowper Powys,[8] preferred the term romance. Such romances should not be confused with the genre fiction romance novel, which focuses on romantic love. M. H. Abrams and Walter Scott have argued that a novel is a fiction narrative that displays a realistic depiction of the state of a society, like Harper Lee's To Kill a Mockingbird.[9][10] The romance, on the other hand, encompasses any fictitious narrative that emphasizes marvellous or uncommon incidents.[11][12][13] In reality, such works are nevertheless also commonly called novels, including Mary Shelley's Frankenstein[14] and J. R. R. Tolkien's The Lord of the Rings.[15]

The spread of printed books in China led to the appearance of the vernacular classic Chinese novels during the Ming dynasty (1368–1644), and Qing dynasty (1616–1911). An early example from Europe was Hayy ibn Yaqdhan by the Sufi writer Ibn Tufayl in Muslim Spain.[16] Later developments occurred after the invention of the printing press. Miguel de Cervantes, author of Don Quixote (the first part of which was published in 1605), is frequently cited as the first significant European novelist of the modern era.[17] Literary historian Ian Watt, in The Rise of the Novel (1957), argued that the modern novel was born in the early 18th century with Robinson Crusoe.[18]

Recent technological developments have led to many novels also being published in non-print media: this includes audio books, web novels, and ebooks. Another non-traditional fiction format can be found in graphic novels. While these comic book versions of works of fiction have their origins in the 19th century, they have only become popular recently. 
```

### `samples/f2.txt`

- 2,972 bytes; 11 lines; SHA-256 `fac47779e90603c9b0c61f65e36673242948d1bcc2d45ac903f9d9b0e3902958`.

```text
orks of Zhuang Zhou, which coined such word. Later scholars also provided a similar definition, such as Han dynasty historian Ban Gu, who categorized all the trivial stories and gossips collected by local government magistrates as "small talks".

Hồ Nguyên Trừng classified his memoir collection Nam Ông mộng lục as "small talks" clearly with the meaning of "trivial facts" rather than the Western definition of novel. Such classification also left a strong legacy in interpretations of the Western definition of “novel” at the time when Western literature was first introduced to East Asian countries. For example, Thanh Lãng and Nhất Linh classified the epic poems such as The Tale of Kiều as "novel", while Trần Chánh Chiếu emphasized the "belongs to the commoners", "trivial daily talks" aspect in one of his works.[25][26][27][28][29]

In Korea and Japan, very short stories [ko][30] stand out as a separate genre.[31] Depending on their length, Korean works in the genre of soseol can be divided into novels (Korean: 장편 소설; Hanja: 長篇小說; RR: jangpyeon soseol; MR: changp'yŏn sosŏl; lit. full-length novel),[32][33] novellas (Korean: 중편 소설; Hanja: 中篇小說; RR: jungpyeon soseol; MR: chungp'yŏn sosŏl; lit. midlength novel),[34] short stories (Korean: 단편 소설; Hanja: 短篇小說; RR: danpyeon soseol; MR: tanp'yŏn sosŏl; lit. short novel),[35][36] and very short stories (Korean: 콩트; RR: kongteu; MR: k'ongt'ŭ; from French conte [fr];[37][38] Korean: 장편 소설; Hanja: 掌篇小說; RR: jangpyeon soseol; MR: changp'yŏn sosŏl; lit. a novel the size of a palm of a hand;[39] or Korean: 엽편 소설; Hanja: 葉篇小說; RR: yeoppyeon soseol; MR: yŏpp'yŏn sosŏl; lit. a novel the size of a tree leaf[40]).[41]
Early novels
See also: Ancient Greek novel and Byzantine novel

The earliest novels include classical Greek and Latin prose narratives from the first century BC to the second century AD, such as Chariton's Callirhoe (mid 1st century), which is "arguably the earliest surviving Western novel",[42] as well as Petronius' Satyricon, Lucian's True Story, Apuleius' The Golden Ass, and the anonymous Aesop Romance and Alexander Romance. These works were often influenced by oral traditions, such as storytelling and myth-making, and reflected the cultural, social, and political contexts of their time. Afterwards, their style was adapted in later Byzantine novels such as Hysimine and Hysimines by Eustathios Makrembolites[43] Narrative forms were also developed in Classical Sanskrit in India during the 5th through 8th centuries. Vasavadatta by Subandhu, Daśakumāracarita and Avantisundarīkathā by Daṇḍin, and Kadambari by Banabhatta are among notable works. These narrative forms were influenced by much older classical Sanskrit plays and Indian classical drama literature, as well as by oral traditions and religious texts.[44]
In China
See also: Classic Chinese Novels
```

### `samples/f3.txt`

- 70,845 bytes; 458 lines; SHA-256 `f2c1e5d77d7d09db2fe270f88d0f62ac42c775877033daadd2d7a06110e36c41`.

```text

ifferent genres of literature made their debut during the Edo period in Japan, helped by a rising literacy rate among the growing population of townspeople, as well as the development of lending libraries. Ihara Saikaku (1642–1693) might be said to have given birth to the modern consciousness of the novel in Japan, mixing vernacular dialogue into his humorous and cautionary tales of the pleasure quarters, the so-called Ukiyozōshi ("floating world") genre. Ihara's Life of an Amorous Man is considered the first work in this genre. Although Ihara's works were not regarded as high literature at the time because it had been aimed towards and popularized by the chōnin (merchant classes), they became popular and were key to the development and spread of ukiyozōshi.
Chapbooks
Main article: Chapbook

A chapbook is an early type of popular literature printed in early modern Europe. Produced cheaply, chapbooks were commonly small, paper-covered booklets, usually printed on a single sheet folded into books of 8, 12, 16 and 24 pages. They were often illustrated with crude woodcuts, which sometimes bore no relation to the text. When illustrations were included in chapbooks, they were considered popular prints. The tradition arose in the 16th century, as soon as printed books became affordable, and rose to its height during the 17th and 18th centuries. Many different kinds of ephemera and popular or folk literature were published as chapbooks, such as almanacs, children's literature, folk tales, nursery rhymes, pamphlets, poetry, and political and religious tracts.[52]

The term "chapbook" for this type of literature was coined in the 19th century. The corresponding French and German terms are bibliothèque bleue (blue book) and Volksbuch, respectively.[53][54][55] The principal historical subject matter of chapbooks was abridgements of ancient historians, popular medieval histories of knights, stories of comical heroes, religious legends, and collections of jests and fables.[56] The new printed books reached the households of urban citizens and country merchants who visited the cities as traders. Cheap printed histories were, in the 17th and 18th centuries, especially popular among apprentices and younger urban readers of both sexes.[57]

The early modern market, from the 1530s and 1540s, divided into low chapbooks and high market expensive, fashionable, elegant belles lettres. The Amadis and Rabelais' Gargantua and Pantagruel were important publications with respect to this divide. Both books specifically addressed the new customers of popular histories, rather than readers of belles lettres. The Amadis was a multi–volume fictional history of style, that aroused a debate about style and elegance as it became the first best-seller of popular fiction. On the other hand, Gargantua and Pantagruel, while it adopted the form of modern popular history, in fact satirized that genre's stylistic achievements. The division, between low and high literature, became especially visible with books that appeared on both the popular and belles lettres markets in the course of the 17th and 18th centuries: low chapbooks included abridgments of books such as Don Quixote.

The term "chapbook" is also in use for present-day publications, commonly short, inexpensive booklets.[52]
Heroic romances
Main articles: Heroic romances and 17th-century French literature

Heroic Romance is a genre of imaginative literature, which flourished in the 17th century, principally in France.

The beginnings of modern fiction in France took a pseudo-bucolic form, and the celebrated L'Astrée, (1610) of Honore d'Urfe (1568–1625), which is the earliest French novel, is properly styled a pastoral. Although its action was, in the main, languid and sentimental, there was a side of the Astree which encouraged that extravagant love of glory, that spirit of "panache", which was now rising to its height in France. That spirit it was which animated Marin le Roy de Gomberville (1603–1674), who was the inventor of what have since been known as the Heroical Romances. In these there was experienced a violent recrudescence of the old medieval elements of romance, the impossible valour devoted to a pursuit of the impossible beauty, but the whole clothed in the language and feeling and atmosphere of the age in which the books were written. In order to give point to the chivalrous actions of the heroes, it was always hinted that they were well-known public characters of the day in a romantic disguise.
Satirical romances
Richard Head, The English Rogue (1665)

Stories of witty cheats were an integral part of the European novella with its tradition of fabliaux. Significant examples include Till Eulenspiegel (1510), Lazarillo de Tormes (1554), Grimmelshausen's Simplicissimus Teutsch (1666–1668) and in England Richard Head's The English Rogue (1665). The tradition that developed with these titles focused on a hero and his life. The adventures led to satirical encounters with the real world with the hero either becoming the pitiable victim or the rogue who exploited the vices of those he met.

A second tradition of satirical romances can be traced back to Heinrich Wittenwiler's Ring (c. 1410) and to François Rabelais' Gargantua and Pantagruel (1532–1564), which parodied and satirized heroic romances, and did this mostly by dragging them into the low realm of the burlesque. Don Quixote modified the satire of romances: its hero lost contact with reality by reading too many romances in the Amadisian tradition.

Other important works of the tradition are Paul Scarron's Roman Comique (1651–57), the anonymous French Rozelli with its satire on Europe's religions, Alain-René Lesage's Gil Blas (1715–1735), Henry Fielding's Joseph Andrews (1742) and Tom Jones (1749), and Denis Diderot's Jacques the Fatalist (1773, printed posthumously in 1796).[58]
Histories
1719 newspaper reprint of Robinson Crusoe

A market of literature in the modern sense of the word, that is a separate market for fiction and poetry, did not exist until the late seventeenth century. All books were sold under the rubric of "History and politicks" in the early 18th century, including pamphlets, memoirs, travel literature, political analysis, serious histories, romances, poetry, and novels.

That fictional histories shared the same space with academic histories and modern journalism had been criticized by historians since the end of the Middle Ages: fictions were "lies" and therefore hardly justifiable at all. The climate, however, changed in the 1670s.

The romance format of the quasi–historical works of Madame d'Aulnoy, César Vichard de Saint-Réal,[59] Gatien de Courtilz de Sandras,[60] and Anne-Marguerite Petit du Noyer, allowed the publication of histories that dared not risk an unambiguous assertion of their truth. The literary market-place of the late 17th and early 18th century employed a simple pattern of options whereby fictions could reach out into the sphere of true histories. This permitted its authors to claim they had published fiction, not truth, if they ever faced allegations of libel.

Prefaces and title pages of seventeenth and early eighteenth century fiction acknowledged this pattern: histories could claim to be romances, but threaten to relate true events, as in the Roman à clef. Other works could, conversely, claim to be factual histories, yet earn the suspicion that they were wholly invented. A further differentiation was made between private and public history: Daniel Defoe's Robinson Crusoe was, within this pattern, neither a "romance" nor a "novel". It smelled of romance, yet the preface stated that it should most certainly be read as a true private history.[61]
Cervantes and the modern novel
See also: Picaresque novel

The rise of the modern novel as an alternative to the chivalric romance began with the publication of Miguel de Cervantes' novel Don Quixote:[62][63] "the first great novel of world literature".[64] It continued with Scarron's Roman Comique (the first part of which appeared in 1651), whose heroes noted the rivalry between French romances and the new Spanish genre.[65] In Germany an early example of the novel is Simplicius Simplicissimus by Hans Jakob Christoffel von Grimmelshausen, published in 1668,

Late 17th-century critics looked back on the history of prose fiction, proud of the generic shift that had taken place, leading towards the modern novel/novella.[66] The first perfect works in French were those of Scarron and Madame de La Fayette's "Spanish history" Zayde (1670). The development finally led to her Princesse de Clèves (1678), the first novel with what would become characteristic French subject matter.[67][68]

Europe witnessed the generic shift in the titles of works in French published in Holland, which supplied the international market and English publishers exploited the novel/romance controversy in the 1670s and 1680s.[69] Contemporary critics listed the advantages of the new genre: brevity, a lack of ambition to produce epic poetry in prose; the style was fresh and plain; the focus was on modern life, and on heroes who were neither good nor bad.[70] The novel's potential to become the medium of urban gossip and scandal fueled the rise of the novel/novella. Stories were offered as allegedly true recent histories, not for the sake of scandal but strictly for the moral lessons they gave. To prove this, fictionalized names were used with the true names in a separate key. The Mercure Gallant set the fashion in the 1670s.[71] Collections of letters and memoirs appeared, and were filled with the intriguing new subject matter and the epistolary novel grew from this and led to the first full blown example of scandalous fiction in Aphra Behn's Love-Letters Between a Nobleman and His Sister (1684/ 1685/ 1687). Before the rise of the literary novel, reading novels had only been a form of entertainment.[72]

However, one of the earliest English novels, Daniel Defoe's Robinson Crusoe (1719), has elements of the romance, unlike these novels, because of its exotic setting and story of survival in isolation. Crusoe lacks almost all of the elements found in these new novels: wit, a fast narration evolving around a group of young fashionable urban heroes, along with their intrigues, a scandalous moral, gallant talk to be imitated, and a brief, concise plot.[citation needed] The new developments did, however, lead to Eliza Haywood's epic length novel, Love in Excess (1719/20) and to Samuel Richardson's Pamela, or Virtue Rewarded (1741).[citation needed] Some literary historians date the beginning of the English novel with Richardson's Pamela, rather than Crusoe.[73]
18th-century novels
Main article: Augustan prose

The idea of the "rise of the novel" in the 18th century is especially associated with Ian Watt's influential study The Rise of the Novel (1957).[74] In Watt's conception, a rise in fictional realism during the 18th century came to distinguish the novel from earlier prose narratives.[75]
Philosophical novel
Main article: Philosophical fiction
Laurence Sterne, Tristram Shandy, vol.6, pp. 70–71 (1769)

The rising status of the novel in eighteenth century can be seen in the development of philosophical[76] and experimental novels.

Philosophical fiction was not exactly new. Plato's dialogues were embedded in fictional narratives and his Republic is an early example of a Utopia. Ibn Tufail's 12th century Philosophus Autodidacticus with its story of a human outcast surviving on an island, and the 13th century response by Ibn al-Nafis, Theologus Autodidactus are both didactic narrative works that can be thought of as early examples of a philosophical[77] and a theological novel,[78] respectively.

The tradition of works of fiction that were also philosophical texts continued with Thomas More's Utopia (1516) and Tommaso Campanella's City of the Sun (1602). However, the actual tradition of the philosophical novel came into being in the 1740s with new editions of More's work under the title Utopia: or the happy republic; a philosophical romance (1743).[citation needed] Voltaire wrote in this genre in Micromegas: a comic romance, which is a biting satire on philosophy, ignorance, and the self-conceit of mankind (1752, English 1753). His Zadig (1747) and Candide (1759) became central texts of the French Enlightenment and of the modern novel.[citation needed]

An example of the experimental novel is Laurence Sterne's The Life and Opinions of Tristram Shandy, Gentleman (1759–1767), with its rejection of continuous narration.[79] In it the author not only addresses readers in his preface but speaks directly to them in his fictional narrative. In addition to Sterne's narrative experiments, there are visual experiments, such as a marbled page, a black page to express sorrow, and a page of lines to show the plot lines of the book. The novel as a whole focuses on the problems of language, with constant regard to John Locke's theories in An Essay Concerning Human Understanding.[80]
The romance genre in the 18th century
Samuel Richardson's Pamela (1741)

The rise of the word "novel" at the cost of its rival, the romance, remained a Spanish and English phenomenon, and though readers all over Western Europe had welcomed the novel(la) or short history as an alternative in the second half of the 17th century, only the English and the Spanish had openly discredited the romance.[citation needed]

But the change of taste was brief and Fénelon's Telemachus [Les Aventures de Télémaque] (1699/1700) already exploited a nostalgia for the old romances with their heroism and professed virtue. Jane Barker explicitly advertised her Exilius as "A new Romance", "written after the Manner of Telemachus", in 1715.[81] Robinson Crusoe spoke of his own story as a "romance", though in the preface to the third volume, published in 1720, Defoe attacks all who said "that [...] the Story is feign'd, that the Names are borrow'd, and that it is all a Romance; that there never were any such Man or Place".

The late 18th century brought an answer with the Romantic Movement's readiness to reclaim the word romance, with the gothic romance, and the historical novels of Walter Scott. Robinson Crusoe now became a "novel" in this period, that is a work of the new realistic fiction created in the 18th century.[citation needed]
The sentimental novel
Main article: Sentimental novel

Sentimental novels relied on emotional responses, and feature scenes of distress and tenderness, and the plot is arranged to advance emotions rather than action. The result is a valorization of "fine feeling", displaying the characters as models of refined, sensitive emotional affect. The ability to display such feelings was thought at this time to show character and experience, and to help shape positive social life and relationships.[82]

An example of this genre is Samuel Richardson's Pamela, or Virtue Rewarded (1740), composed "to cultivate the Principles of Virtue and Religion in the Minds of the Youth of Both Sexes", which focuses on a potential victim, a heroine that has all the modern virtues and who is vulnerable because her low social status and her occupation as servant of a libertine who falls in love with her. She, however, ends in reforming her antagonist.[citation needed]

Male heroes adopted the new sentimental character traits in the 1760s. Laurence Sterne's Yorick, the hero of the Sentimental Journey (1768) did so with an enormous amount of humour. Oliver Goldsmith's Vicar of Wakefield (1766) and Henry Mackenzie's Man of Feeling (1771) produced the far more serious role models.[citation needed]

These works inspired a sub- and counterculture of pornographic novels, for which Greek and Latin authors in translations had provided elegant models from the last century.[83] Pornography includes John Cleland's Fanny Hill (1748), which offered an almost exact reversal of the plot of novels that emphasise virtue. The prostitute Fanny Hill learns to enjoy her work and establishes herself as a free and economically independent individual, in editions one could only expect to buy under the counter.[84]

Less virtuous protagonists can also be found in satirical novels, like Richard Head's English Rogue (1665), that feature brothels, while women authors like Aphra Behn had offered their heroines alternative careers as precursors of the 19th-century femmes fatales.[85]

The genre evolves in the 1770s with, for example, Werther in Johann Wolfgang von Goethe's The Sorrows of Young Werther (1774) realising that it is impossible for him to integrate into the new conformist society, and Pierre Choderlos de Laclos in Les Liaisons dangereuses (1782) showing a group of aristocrats playing games of intrigue and amorality.[citation needed].
The social context of the 18th century novel
Changing cultural status

By around 1700, fiction was no longer a predominantly aristocratic entertainment, and printed books had soon gained the power to reach readers of almost all classes, though the reading habits differed and to follow fashions remained a privilege. Spain was a trendsetter into the 1630s but French authors superseded Cervantes, de Quevedo, and Alemán in the 1640s. As Huet was to note in 1670, the change was one of manners.[86] The new French works taught a new, on the surface freer, gallant exchange between the sexes as the essence of life at the French court.

The situation changed again from 1660s into the 1690s when works by French authors were published in Holland out of the reach of French censors.[87] Dutch publishing houses pirated fashionable books from France and created a new market of political and scandalous fiction. This led to a market of European rather than French fashions in the early 18th century.[88]
Intimate short stories: The Court and City Vagaries (1711).

By the 1680s fashionable political European novels had inspired a second wave of private scandalous publications and generated new productions of local importance. Women authors reported on politics and on their private love affairs in The Hague and in London. German students imitated them to boast of their private amours in fiction.[89] The London, the anonymous international market of the Netherlands, publishers in Hamburg and Leipzig generated new public spheres.[90] Once private individuals, such as students in university towns and daughters of London's upper class began to write novels based on questionable reputations, the public began to call for a reformation of manners.[91]

An important development in Britain, at the beginning of the century, was that new journals like The Spectator and The Tatler reviewed novels. In Germany Gotthold Ephraim Lessing's Briefe, die neuste Literatur betreffend (1758) appeared in the middle of the century with reviews of art and fiction. By the 1780s such reviews played had an important role in introducing new works of fiction to the public.

Influenced by the new journals, reform became the main goal of the second generation of eighteenth century novelists. The Spectator Number 10 had stated that the aim was now "to enliven morality with wit, and to temper wit with morality […] to bring philosophy out of the closets and libraries, schools and colleges, to dwell in clubs and assemblies, at tea-tables and coffeehouses"). Constructive criticism of novels had until then been rare.[92] The first treatise on the history of the novel was a preface to Marie de La Fayette's novel Zayde (1670).

A much later development was the introduction of novels into school and later university curricula.[when?]
The acceptance of novels as literature

The French churchman and scholar Pierre Daniel Huet's Traitté de l'origine des romans (1670) laid the ground for a greater acceptance of the novel as literature, that is comparable to the classics, in the early 18th century. The theologian had not only dared to praise fictions, but he had also explained techniques of theological interpretation of fiction, which was a novelty. Furthermore, readers of novels and romances could gain insight not only into their own culture, but also that of distant, exotic countries.[citation needed]

When the decades around 1700 saw the appearance of new editions of the classical authors Petronius, Lucian, and Heliodorus of Emesa.[93] the publishers equipped them with prefaces that referred to Huet's treatise and the canon it had established. Also exotic works of Middle Eastern fiction entered the market that gave insight into Islamic culture. The Book of One Thousand and One Nights was first published in Europe from 1704 to 1715 in French, and then translated immediately into English and German, and was seen as a contribution to Huet's history of romances.[94]

The English, Select Collection of Novels in six volumes (1720–22), is a milestone in this development of the novel's prestige. It included Huet's Treatise, along with the European tradition of the modern novel of the day: that is, novella from Machiavelli's to Marie de La Fayette's masterpieces. Aphra Behn's novels had appeared in the 1680s but became classics when reprinted in collections. Fénelon's Telemachus (1699/1700) became a classic three years after its publication. New authors entering the market were now ready to use their personal names rather than pseudonyms, including Eliza Haywood, who in 1719 following in the footsteps of Aphra Behn used her name with unprecedented pride.
19th-century novels
Romanticism
Main article: Romanticism
See also: Newgate novel
Image from a Victorian edition of Walter Scott's Waverley (1814)

The very word romanticism is connected to the idea of romance, and the romance genre experienced a revival, at the end of the 18th century, with gothic fiction, that began in 1764 with Horace Walpole's The Castle of Otranto, subtitled (in its second edition) "A Gothic Story".[95] Subsequent important gothic works are Ann Radcliffe's The Mysteries of Udolpho (1794) and 'Monk' Lewis's The Monk (1796).
First edition of Aleksis Kivi's The Seven Brothers (1870)

The new romances challenged the idea that the novel involved a realistic depiction of life, and destabilized the difference the critics had been trying to establish, between serious classical art and popular fiction. Gothic romances exploited the grotesque,[96] and some critics thought that their subject matter deserved less credit than the worst medieval tales of Arthurian knighthood.[97]

The authors of this new type of fiction were accused of exploiting all available topics to thrill, arouse, or horrify their audience. These new romantic novelists, however, claimed that they were exploring the entire realm of fictionality. And psychological interpreters, in the early 19th century, read these works as encounters with the deeper hidden truth of the human imagination: this included sexuality, anxieties, and insatiable desires. Under such readings, novels were described as exploring deeper human motives, and it was suggested that such artistic freedom would reveal what had not previously been openly visible.

The romances of de Sade, Les 120 Journées de Sodome (1785), Poe's Tales of the Grotesque and Arabesque (1840), Mary Shelley, Frankenstein (1818), and E.T.A. Hoffmann, Die Elixiere des Teufels (1815), would later attract 20th-century psychoanalysts and supply the images for 20th- and 21st-century horror films, love romances, fantasy novels, role-playing computer games, and the surrealists.

The historical romance was also important at this time. But, while earlier writers of these romances paid little attention to historical reality, Walter Scott's historical novel Waverley (1814) broke with this tradition, and he invented "the true historical novel".[98] At the same time he was influenced by gothic romance, and had collaborated in 1801 with 'Monk' Lewis on Tales of Wonder.[98] With his Waverley novels Scott "hoped to do for the Scottish border" what Goethe and other German poets "had done for the Middle Ages, "and make its past live again in modern romance".[99] Scott's novels "are in the mode he himself defined as romance, 'the interest of which turns upon marvelous and uncommon incidents'".[100] He used his imagination to re-evaluate history by rendering things, incidents and protagonists in the way only the novelist could do. His work remained historical fiction, yet it questioned existing historical perceptions. The use of historical research was an important tool: Scott, the novelist, resorted to documentary sources as any historian would have done, but as a romantic he gave his subject a deeper imaginative and emotional significance.[100] By combining research with "marvelous and uncommon incidents", Scott attracted a far wider market than any historian could, and was the most famous novelist of his generation, throughout Europe.[98]
The Victorian period: 1837–1901
Main articles: French literature of the 19th century and Victorian literature
See also: Sensation novel

In the 19th century, the relationship between authors, publishers, and readers changed. Authors originally had only received payment for their manuscript, however, changes in copyright laws, which began in the 18th and continued into the 19th century[101] promised royalties on all future editions. Another change in the 19th century was that novelists began to read their works in theaters, halls, and bookshops.[102] Also during the nineteenth century the market for popular fiction grew, and competed with works of literature. New institutions like the circulating library created a new market with a mass reading public.[103]

Another difference was that novels began to deal with more difficult subjects, including current political and social issues, that were being discussed in newspapers and magazines. Under the influence of social critics like Thomas Carlyle,[104] the idea of social responsibility became a key subject, whether of the citizen, or of the artist, with the theoretical debate concentrating on questions around the moral soundness of the modern novel.[105] Questions about artistic integrity, as well as aesthetics, including the idea of "art for art's sake", proposed by writers like Oscar Wilde and Algernon Charles Swinburne, were also important.[106]

Major British writers such as Charles Dickens[107] and Thomas Hardy[108] were influenced by the romance genre tradition of the novel, which had been revitalized during the Romantic period. The Brontë sisters were notable mid-19th-century authors in this tradition, with Anne Brontë's The Tenant of Wildfell Hall, Charlotte Brontë's Jane Eyre and Emily Brontë's Wuthering Heights.[109] Publishing at the very end of the 19th century, Joseph Conrad has been called "a supreme 'romancer.'"[110] In America "the romance ... proved to be a serious, flexible, and successful medium for the exploration of philosophical ideas and attitudes." Notable examples include Nathaniel Hawthorne's The Scarlet Letter, and Herman Melville's Moby-Dick.[111]

A number of European novelists were similarly influenced during this period by the earlier romance tradition, along with the Romanticism, including Victor Hugo, with novels like The Hunchback of Notre-Dame (1831) and Les Misérables (1862), and Mikhail Yuryevich Lermontov with A Hero of Our Time (1840).
Harriet Beecher Stowe's Uncle Tom's Cabin (1852)

Many 19th-century authors dealt with significant social matters.[112] Émile Zola's novels depicted the world of the working classes, which Marx and Engels's non-fiction explores. In the United States slavery and racism became topics of far broader public debate thanks to Harriet Beecher Stowe's Uncle Tom's Cabin (1852), which dramatizes topics that had previously been discussed mainly in the abstract. Charles Dickens' novels led his readers into contemporary workhouses, and provided first-hand accounts of child labor. The treatment of the subject of war changed with Leo Tolstoy's War and Peace (1868/69), where he questions the facts provided by historians. Similarly the treatment of crime is very different in Fyodor Dostoyevsky's Crime and Punishment (1866), where the point of view is that of a criminal. Women authors had dominated fiction from the 1640s into the early 18th century, but few before George Eliot so openly questioned the role, education, and status of women in society, as she did.

As the novel became a platform of modern debate, national literatures were developed that link the present with the past in the form of the historical novel. Alessandro Manzoni's The Betrothed (1827) did this for Italy, while novelists in Russia and the surrounding Slavonic countries, as well as Scandinavia, did likewise.

Along with this new appreciation of history, the future also became a topic for fiction. This had been done earlier in works like Samuel Madden's Memoirs of the Twentieth Century (1733) and Mary Shelley's The Last Man (1826), a work whose plot culminated in the catastrophic last days of a mankind extinguished by the plague. Edward Bellamy's Looking Backward (1887) and H. G. Wells's The Time Machine (1895) were concerned with technological and biological developments. Industrialization, Darwin's theory of evolution and Marx's theory of class divisions shaped these works and turned historical processes into a subject of wide debate. Bellamy's Looking Backward became the second best-selling book of the 19th century after Harriet Beecher Stowe's Uncle Tom's Cabin.[113][114] Such works led to the development of a whole genre of popular science fiction as the 20th century approached.
20th century
See also: Modernism, Postmodernism, Antinovel, and Nouveau roman
Modernism and post-modernism
Aleksandr Solzhenitsyn, Vladivostok, 1995

James Joyce's Ulysses (1922) had a major influence on modern novelists, in the way that it replaced the 18th- and 19th-century narrator with a text that attempted to record inner thoughts, or a "stream of consciousness". This term was first used by William James in 1890 and, along with the related term interior monologue, is used by modernists like Dorothy Richardson, Marcel Proust, Virginia Woolf, and William Faulkner.[115] Also in the 1920s expressionist Alfred Döblin went in a different direction with Berlin Alexanderplatz (1929), where interspersed non-fictional text fragments exist alongside the fictional material to create another new form of realism, which differs from that of stream-of-consciousness.

Later works like Samuel Beckett's trilogy Molloy (1951), Malone Dies (1951) and The Unnamable (1953), as well as Julio Cortázar's Rayuela (1963) and Thomas Pynchon's Gravity's Rainbow (1973) all make use of the stream-of-consciousness technique. On the other hand, Robert Coover is an example of those authors who, in the 1960s, fragmented their stories and challenged time and sequentiality as fundamental structural concepts.
Chinua Achebe, Buffalo, 2008

The 20th century novel deals with a wide range of subject matter. Erich Maria Remarque's All Quiet on the Western Front (1928) focuses on a young German's experiences of World War I. The Jazz Age is explored by American F. Scott Fitzgerald, and the Great Depression by fellow American John Steinbeck. Totalitarianism is the subject of British writer George Orwell's most famous novels. Existentialism is the focus of two writers from France: Jean-Paul Sartre with Nausea (1938) and Albert Camus with The Stranger (1942). The counterculture of the 1960s, with its exploration of altered states of consciousness, led to revived interest in the mystical works of Hermann Hesse, such as Steppenwolf (1927), and produced iconic works of its own, for example Ken Kesey's One Flew Over the Cuckoo's Nest and Thomas Pynchon's Gravity's Rainbow. Novelists have also been interested in the subject of racial and gender identity in recent decades.[116] Jesse Kavadlo of Maryville University of St. Louis has described Chuck Palahniuk's Fight Club (1996) as "a closeted feminist critique".[117] Virginia Woolf, Simone de Beauvoir, Doris Lessing, Elfriede Jelinek were feminist voices during this period. Furthermore, the major political and military confrontations of the 20th and 21st centuries have also influenced novelists. The events of World War II, from a German perspective, are dealt with by Günter Grass' The Tin Drum (1959) and an American by Joseph Heller's Catch-22 (1961). The subsequent Cold War influenced popular spy novels. Latin American self-awareness in the wake of the leftist revolutions of the 1960s and 1970s resulted in a "Latin American Boom", linked to the names of novelists Julio Cortázar, Mario Vargas Llosa, Carlos Fuentes and Gabriel García Márquez, along with the invention of a special brand of postmodern magic realism.

Another major 20th-century social event, the so-called sexual revolution is reflected in the modern novel.[118] D.H. Lawrence's Lady Chatterley's Lover had to be published in Italy in 1928 with British censorship only lifting its ban as late as 1960. Henry Miller's Tropic of Cancer (1934) created a comparable US scandal. Transgressive fiction from Vladimir Nabokov's Lolita (1955) to Michel Houellebecq's Les Particules élémentaires (1998) pushed the boundaries, leading to the mainstream publication of explicitly erotic works such as Anne Desclos' Story of O (1954) and Anaïs Nin's Delta of Venus (1978).

In the second half of the 20th century, Postmodern authors subverted serious debate with playfulness, claiming that art could never be original, that it always plays with existing materials.[119] The idea that language is self-referential was already an accepted truth in the world of pulp fiction. A postmodernist re-reads popular literature as an essential cultural production. Novels from Thomas Pynchon's The Crying of Lot 49 (1966), to Umberto Eco's The Name of the Rose (1980) and Foucault's Pendulum (1989) made use of intertextual references.[120]
Genre fiction
icon
	
This section needs additional citations for verification. Please help improve this article by adding citations to reliable sources in this section. Unsourced material may be challenged and removed. (February 2014) (Learn how and when to remove this message)
Main article: Genre fiction
See also: Thriller, Western, and Speculative fiction

While the reader of so-called serious literature will follow public discussions of novels, popular fiction production employs more direct and short-term marketing strategies by openly declaring a work's genre. Popular novels are based entirely on the expectations for the particular genre, and this includes the creation of a series of novels with an identifiable brand name. e.g. the Sherlock Holmes series by Arthur Conan Doyle.

Popular literature holds a larger market share. Romance fiction had an estimated $1.375 billion share in the US book market in 2007. Inspirational literature/religious literature followed with $819 million, science fiction/fantasy with $700 million, mystery with $650 million and then classic literary fiction with $466 million.[121]
Dan Brown

Genre literature might be seen as the successor of the early modern chapbook. Both fields share a focus on readers who are in search of accessible reading satisfaction.[122] The twentieth century love romance is a successor of the novels Madeleine de Scudéry, Marie de La Fayette, Aphra Behn, and Eliza Haywood wrote from the 1640s into the 1740s. The modern adventure novel goes back to Daniel Defoe's Robinson Crusoe (1719) and its immediate successors. Modern pornography has no precedent in the chapbook market but originates in libertine and hedonistic belles lettres, of works like John Cleland's Fanny Hill (1749) and similar eighteenth century novels. Ian Fleming's James Bond is a descendant of the anonymous yet extremely sophisticated and stylish narrator who mixed his love affairs with his political missions in La Guerre d'Espagne (1707). Marion Zimmer Bradley's The Mists of Avalon is influenced by Tolkien, as well as Arthurian literature, including its nineteenth century successors. Modern horror fiction also has no precedent on the market of chapbooks but goes back to the elitist market of early nineteenth century Romantic literature. Modern popular science fiction has an even shorter history, from the 1860s.

The authors of popular fiction tend to advertise that they have exploited a controversial topic and this is a major difference between them and so-called elitist literature. Dan Brown, for example, discusses, on his website, the question whether his Da Vinci Code is an anti-Christian novel.[123] And because authors of popular fiction have a fan community to serve, they can risk offending literary critics. However, the boundaries between popular and serious literature have blurred in recent years, with postmodernism and poststructuralism, as well as by adaptation of popular literary classics by the film and television industries.
J. K. Rowling, 2010

Crime became a major subject of 20th and 21st century genre novelists and crime fiction reflects the realities of modern industrialized societies. Crime is both a personal and public subject: criminals each have their personal motivations; detectives, see their moral codes challenged. Patricia Highsmith's thrillers became a medium of new psychological explorations. Paul Auster's New York Trilogy (1985–1986) is an example of experimental postmodernist literature based on this genre.

Fantasy is another major area of commercial fiction, and a major example is J. R. R. Tolkien's The Lord of the Rings (1954/55), a work originally written for young readers that became a major cultural artefact. Tolkien in fact revived the tradition of European epic literature in the tradition of Beowulf, the North Germanic Edda and the Arthurian Cycles.

Science fiction is another important type of genre fiction and has developed in a variety of ways, ranging from the early, technological adventure Jules Verne had made fashionable in the 1860s, to Aldous Huxley's Brave New World (1932) about Western consumerism and technology. George Orwell's Nineteen Eighty-Four (1949) deals with totalitarianism and surveillance, among other matters, while Stanisław Lem, Isaac Asimov and Arthur C. Clarke produced modern classics which focus on the interaction between humans and machines. The surreal novels of Philip K Dick such as The Three Stigmata of Palmer Eldritch explore the nature of reality, reflecting the widespread recreational experimentation with drugs and cold-war paranoia of the 60's and 70's. Writers such as Ursula le Guin and Margaret Atwood explore feminist and broader social issues in their works. William Gibson, author of the cult classic Neuromancer (1984), is one of a new wave of authors who explore post-apocalyptic fantasies and virtual reality.
21st century
Non-traditional formats
See also: Cell phone novel, Visual novel, Hypertext fiction, and Interactive fiction

A major development in this century has been novels published as ebooks, and the growth of web fiction, which is available primarily or solely on the Internet. A common type is the web serial: unlike most modern novels, web fiction novels are frequently published in parts over time. Ebooks are often published with a paper version. Audio books (a recording of a book reading) have also become common this century.

Another non-traditional format, popular in the 21st century, is the graphic novel. However, though a graphic novel may be "a fictional story that is presented in comic-strip format and published as a book",[124] the term can also refer to non-fiction and collections of short works.[125][126] While the term graphic novel was coined in the 1960s[127][128] there were precursors in the 19th century.[129] The author John Updike, when he spoke to the Bristol Literary Society in 1969, on "the death of the novel", declared that he saw "no intrinsic reason why a doubly talented artist might not arise and create a comic strip novel masterpiece".[130] A popular Japanese version of the graphic novel can be found in manga, and such works of fiction can be published in online versions.

Audiobooks have been available since the 1930s in schools and public libraries, and to a lesser extent in music shops. Since the 1980s this medium has become more widely available, including more recently online.[131]

Web fiction is especially popular in China, with revenues topping US$2.5 billion,[132] as well as in South Korea. Online literature such as web fiction inside China has over 500 million readers,[133] therefore, online literature in China plays a much more important role than in the United States and the rest of the world.[134] Most books are available online, where the most popular novels find millions of readers. Joara is S. Korea's largest web novel platform with 140,000 writers, with an average of 2,400 serials per day and 420,000 works. The company posted 12.5 billion won in sales in 2015 as profits were generated from 2009. Its membership is 1.1 million, and it uses 8.6 million cases a day on average (2016).[135] Since Joara's users have almost the same gender ratio, both fantasy and romance forms of genre fiction are in high demand.[136]

The development of ebooks and web novels has led to a rapid expansion of self-published works in recent years.[137] Some authors who self-publish can make more money than through a traditional publisher.[138] However, despite the challenges from digital media print remains "the most popular book format among U.S. consumers, with more than 60 percent of adults having read a print book in the last twelve months" (in September 2021).[139]
See also

    iconNovels portal

    Bengali novels
    Chain novel
    Children's literature
    Collage novel
    Gay literature
    Graphic novel
    Light novel
    Nautical fiction
    Novel in Scotland
    Proletarian novel
    Psychological novel
    Sociology of literature
    Social novel
    The True Story of the Novel
    Visual novel
    War novel
    Web novel
    Young adult fiction

References

    "Novel", A Glossary of Literary Terms (9th Edition), M. H. Abrams and Geoffrey Gall Harpham, Wadsworth Cengage Learning, Boston, 2009, p. 226.
    Britannica Online Encyclopedia [1] accessed 2 August 2009
    Margaret Anne Doody, The True Story of the Novel. New Brunswick, NJ: Rutgers University Press, 1996, rept. 1997, p. 1. Retrieved 25 April 2014.
    J. A. Cuddon, Dictionary of Literary Terms & Literary Theory, ed., 4th edition, revised C. E. Preston. London: Penguin, 1999, pp. 76o-2.
    The Scarlet Letter: A Romance
    Melville described Moby Dick to his English publisher as "a romance of adventure, founded upon certain wild legends in the Southern Sperm Whale Fisheries," and promised it would be done by the fall. Herman Melville in Horth, Lynn, ed. (1993). Correspondence. The Writings of Herman Melville. Vol. Fourteen. Evanston and Chicago: Northwestern University Press and The Newberry Library. ISBN 0-8101-0995-6.
    William Harmon & C, Hugh Holmam, A Handbook to Literature (7th edition), p. 237.
    See A Glastonbury Romance.
    "To Kill a Mockingbird voted greatest novel of all time". The Daily Telegraph. 16 June 2008. Archived from the original on 2022-01-11.
    Moraru, Christian (1997). "From Gnosticism to "Containment": The American Novel in the Age of Suspicion". Studies in the Novel. 29 (4): 561–567. JSTOR 29533235.
    M. H. Abrams, A Glossary of Literary Terms (7th edition), p. 192.
    "Essay on Romance", Prose Works volume vi, p. 129, quoted in "Introduction" to Walter Scott's Quentin Durward, ed. Susan Maning. Oxford: Oxford University Press, 1992, p. xxv.
    See also, Nathaniel Hawthorne's, "Preface" to The House of Seven Gables: A Romance, 1851. External link to the "Preface" below)
    "The 100 best novels: No 8 – Frankenstein by Mary Shelley (1818)". The Guardian. 11 November 2013.
    Grossman, Lev (8 January 2010). "All-TIME 100 Novels". Time.
    "Hayy ibn Yaqzan | Encyclopedia.com". encyclopedia.com. Retrieved 2020-05-02.
    Merriam-Webster's Encyclopedia of Literature. Kathleen Kuiper, ed. 1995. Merriam-Webster, Springfield, Mass.
    Peraldo, Emmanuelle (2020-03-10). 300 Years of Robinsonades. Cambridge Scholars Publishing. p. 4. ISBN 978-1-5275-4840-4. Retrieved 2025-08-06. "And it is precisely the middle class that Ian Watt (1957) considers as a defining characteristic of the emerging genre of the novel: Watt sees the novel as a genre that developed in the social context of the rise of the Middle Class in England in the first half of the eighteenth century and Defoe has been considered by many critics, including Watt, as one of the fathers of the novel. In The Rise of the Novel; Studies in Defoe, Richardson and Fielding (whose subtitle clearly mentions Defoe as an actor in the rise of the genre), lan Watt wrote that "Robinson Crusoe is certainly the first novel in the sense that it is the first fictional narrative in which an ordinary person's daily activities are the center of continuous literary attention." (Watt 1957, 74) There have been disagreements on that issue, and some critics have voiced their hesitations on Robinson Crusoe as the first novel, in Reconsidering the Rise of the Novel (2000) for example. As for Defoe himself, he would never have called his writings "novels" and the "novel" is a label that was given by critics later in the eighteenth century."
    Doody (1996), pp. 18–3, 187.
    Doody (1996), p. 187.
    Bloom, Harold (2002). Genius: A Mosaic of One Hundred Exemplary Creative Minds. Fourth Estate. p. 294. ISBN 978-1-84115-398-8. Retrieved 19 December 2021.
    György Lukács The Theory of the Novel. A historico-philosophical essay on the forms of great epic literature [first German edition 1920], transl. by Anna Bostock (Cambridge, Massachusetts: The MIT Press, 1971).
    সহপাঠ [Co-lesson] (in Bengali). Vol. Classes XI-XII and Alim. National Curriculum and Textbook Board, Dhaka, Bangladesh. October 2023. p. 2.
    Artistic and Architectural Index—An archive of the Internet Archive of Fiction, archived on 2011-11-24
    Đỗ Thu Hiền (2021) Definition of novel, biography and narrative prose in medieval Vietnam. Journal of Literature Researches, No. 6. In Vietnamese
    Trần Nghĩa, Hán-Nôm Journal Issue 3 (32), 1997, Classification of Vietnamese novel in Hán script (in Vietnamese)
    Lê Thanh Sơn. Modernization tendency in Tản Đà's literature works, from the categorization aspecy UED Journal of Social Sciences, Humanities & Education, 2020 (in Vietnamese)
    ONLINE, TUOI TRE (March 21, 2008). "Lý Lan và chuyện 'bé mọn' của thế giới đàn bà". TUOI TRE ONLINE.
    "Nhận thức thể loại của nhà văn Nam Bộ giai đoạn 1945 – 1954". vannghequandoi.com.vn.
    송민호 (February 28, 2018). "'소설'의 임계 — '장편소설(掌篇小說)'이라는 관념과 양식적 규정이라는 문제" [The Border of a ‘Novel’: On the Concept of the ‘Jangpyun Novel’ (‘Novel the Size of a Palm of a Hand’) and the Problem of Style Regulation]. 인문논총 [Journal of Humanities]. 75 (1). 서울대학교 인문학연구원: 325. Retrieved 2025-05-26.
    "소설[小說]" [novel]. Doopedia. Retrieved 2025-05-26.
    "장편 소설1(長篇小說)" [full-length novel]. Standard Korean Language Dictionary. Retrieved 2025-05-26.
    "장편 소설 (長篇小說)" [full-length novel]. National Institute of Korean Language's Korean-English Learners' Dictionary. Retrieved 2025-05-26.
    "중편 소설(中篇小說)" [midlength novel]. Standard Korean Language Dictionary. Retrieved 2025-05-26.
    "단편 소설(短篇小說)" [short novel]. Standard Korean Language Dictionary. Retrieved 2025-05-26.
    "단편 소설(短篇小說)" [short novel]. National Institute of Korean Language's Korean-English Learners' Dictionary. Retrieved 2025-05-26.
    "콩트1(conte)" [very short novel]. Standard Korean Language Dictionary. Retrieved 2025-05-26.
    "소설[小說]" [novel]. Doopedia. Retrieved 2025-05-26.
    "장편 소설2(掌篇小說)" [a novel the size of a palm of a hand]. Standard Korean Language Dictionary. Retrieved 2025-05-26.
    "엽편 소설(葉篇小說)" [a novel the size of a tree leaf]. Standard Korean Language Dictionary. Retrieved 2025-05-26.
    "소설[小說]" [novel]. Doopedia. Retrieved 2025-05-26.
    Morgan, J. R. (2019). "Foreword to the 2008 edition". In Reardon, B. P. (ed.). Collected Ancient Greek Novels (3rd ed.). Oakland, CA: University of California Press. p. xvi. ISBN 978-0-520-30559-5.
    John Robert Morgan, Richard Stoneman, Greek fiction: the Greek novel in context (Routledge, 1994), Gareth L. Schmeling, and Tim Whitmarsh (hrsg.) The Cambridge companion to the Greek and Roman novel (Cambridge University Press 2008).
    "Sanskrit Dramas – Asian Traditional Theatre & Dance".
    朴銀美, パクギンミ. 研究発表 『伊勢物語』 の構想とその世界―『遊仙窟』 と 『崔致遠伝』 との比較を通して―. In国際日本文学研究集会会議録 1999 Oct 1 (No. 22, pp. 9-32). 国文学研究資料館 (in Japanese). ("第一に,唐代最初であり,最古の恋愛小説であった『遊仙窟』") ("First, "Youxianku", the oldest romance novel from the Tang dynasty.")
    "中国・唐の伝奇小説「遊仙窟」 最古の写本、99年かけて後半発見". The Asahi Shimbun (in Japanese). 18 August 2022. "(translation): The Chinese Tang dynasty novel "Yusenkutsu" [You Xian Ku] is said to be the first novel to come to Japan. In the oldest surviving manuscript at Kongoji Temple in Kawachi Nagano City, Osaka Prefecture, the second half of the manuscript, which was previously missing, has been found. ... "Yusenkutsu" is the work of Zhang Wencheng. It is said to have been introduced to Japan during the Nara period. ... It is also characterized by its fluent writing style, witty dialogue and poetry, and Tomohide Uesugi, a researcher at the Kyoto National Museum (Higashiyama-ku, Kyoto), who discovered the missing parts, said, "Nowadays, it can be considered as a cutting-edge foreign drama, known for its famous writing, and has influenced the Man'yōshū and The Tale of Genji, and has been read in Japan for a long time"."
    "Printing press | History & Types". Encyclopedia Britannica. 10 September 2024.
    "Chivalric romance", in Chris Baldick, ed., Oxford Dictionary of Literary Terms, 3rd ed. (Oxford University Press, 2008).
    See William Caxton's preface to his 1485 edition.
    C. S. Lewis, The Discarded Image, p. 9 ISBN 0-521-47735-2
    The ESTC notes 29 editions published between 1496 and 1785 ESTC search result Archived 2016-01-28 at the Wayback Machine
    "Chapbooks: Definition and Origins". Massachusetts Institute of Technology. Retrieved 19 April 2015.
    From chapmen, chap, a variety of peddler, which folks circulated such literature as part of their stock.
    Spufford, Margaret (1984). The Great Reclothing of Rural England. London: Hambledon Press. ISBN 978-0-907628-47-7.
    Leitch, R. (1990). "'Here Chapman Billies Take Their Stand': A Pilot Study of Scottish Chapmen, Packmen and Pedlars". Proceedings of the Scottish Society of Antiquarians 120. pp. 173–88.
    See Rainer Schöwerling, Chapbooks. Zur Literaturgeschichte des einfachen Lesers. Englische Konsumliteratur 1680–1840 (Frankfurt, 1980), Margaret Spufford, Small Books and Pleasant Histories. Pleasant Fiction and its Readership in Seventeenth-Century England (London, 1981) and Tessa Watt, Cheap Print and Popular Piety 1550–1640 (Cambridge, 1990).
    See Johann Friedrich Riederer German satire on the widespread reading of novels and romances: "Satyra von den Liebes-Romanen", in: Die abentheuerliche Welt in einer Pickelheerings-Kappe, vol. 2 (Nürnberg, 1718) online edition
    Compare also: Günter Berger, Der komisch-satirische Roman und seine Leser. Poetik, Funktion und Rezeption einer niederen Gattung im Frankreich des 17. Jahrhunderts (Heidelberg: Carl Winter Universitätsverlag, 1984), Ellen Turner Gutiérrez The reception of the picaresque in the French, English, and German traditions (P. Lang, 1995), and Frank Palmeri, Satire, History, Novel: Narrative Forms, 1665–1815 (University of Delaware Press, 2003).
    See his Dom Carlos, nouvelle histoire (Amsterdam, 1672) and the recent dissertation by Chantal Carasco, Saint-Réal, romancier de l'histoire: une cohérence esthéthique et morale (Nantes, 2005).
    Jean Lombard, Courtilz de Sandras et la crise du roman à la fin du Grand Siècle (Paris: PUF, 1980).
    Daniel Defoe, Robinson Crusoe (London: William Taylor, 1719)
    Bloom, Harold (13 December 2003). "The knight in the mirror". The Guardian. Retrieved 5 July 2019.
    Puchau de Lecea, Ana; Pérez de León, Vicente (25 June 2018). "Guide to the classics: Don Quixote, the world's first modern novel – and one of the best". The Conversation. Retrieved 1 July 2020.
    "Don Quixote gets authors' votes". BBC News. 7 May 2002. Retrieved 3 January 2010.
    See Paul Scarron, The Comical Romance, Chapter XXI. "Which perhaps will not be found very Entertaining" (London, 1700) with its call for the new genre. online edition
    See [Du Sieur,] "Sentimens sur l'histoire" in: Sentimens sur les lettres et sur l'histoire, avec des scruples sur le stile (Paris: C. Blageart, 1680) online edition and Camille Esmein's Poétiques du roman. Scudéry, Huet, Du Plaisir et autres textes théoriques et critiques du XVIIe siècle sur le genre romanesque (Paris, 2004).
    "Mme de La Fayette : La Princesse de Clèves (1678)". EspaceFrancais.com. 2 October 2018. Archived from the original on Dec 9, 2023.
    "The Princess Of Cleves","www.espacefrancais.com",
    See Robert Ignatius Letellier, The English novel, 1660–1700: an annotated bibliography (Greenwood Publishing Group, 1997).
    See the preface to The Secret History of Queen Zarah (Albigion, 1705)– the English version of Abbe Bellegarde, "Lettre à une Dame de la Cour, qui lui avoit demandé quelques Reflexions sur l'Histoire" in: Lettres curieuses de littérature et de morale (La Haye: Adrian Moetjens, 1702) online edition
    DeJean, Joan. The Essence of Style: How the French Invented Fashion, Fine Food, Chic Cafés, Style, Sophistication, and Glamour (New York: Free Press, 2005).
    Warner, William B. Preface From a Literary to a Cultural History of the Early Novel In: Licensing Entertainment – The Elevation of Novel Reading in Britain, 1684–1750 University of California Press, Berkeley · Los Angeles · Oxford: 1998.
    Cevasco, George A. Pearl Buck and the Chinese Novel, p. 442. Asian Studies – Journal of Critical Perspectives on Asia, 1967, 5:3, pp. 437–51.
    Orr, Leah (2017). "Defining the 'Novel'". Novel Ventures: Fiction and Print Culture in England, 1690-1730. University of Virginia Press. p. 11. ISBN 9780813940137.
    The Rise of the Novel (Harmondsworth: Penguin Books, 1963), p. 10.
    See Jonathan Irvine Israel, Radical Enlightenment: Philosophy and the Making of Modernity 1650–1750 (Oxford University Press, 2002), pp. 591–599, Roger Pearson, The fables of reason: a study of Voltaire's "Contes philosophiques" (Oxford University Press 1993), Dena Goodman, Criticism in action: Enlightenment experiments in political writing (Cornell University Press 1989), Robert Francis O'Reilly, The Artistry of Montesquieu's Narrative Tales (University of Wisconsin., 1967), and René Pomeau and Jean Ehrard, De Fénelon à Voltaire (Flammarion, 1998).
    Samar Attar, The Vital Roots of European Enlightenment: Ibn Tufayl's Influence on Modern Western Thought, Lexington Books, [ISBN missing].
    Muhsin Mahdi (1974), "The Theologus Autodidactus of Ibn at-Nafis by Max Meyerhof, Joseph Schacht",
    Encyclopaedia Britannica [2].
    Griffin, Robert J. (1961). "Tristram Shandy and Language". College English. 23 (2): 108–12. doi:10.2307/372959. JSTOR 372959.
    See the preface to her Exilius (London: E. Curll, 1715)
    Richard Maxwell and Katie Trumpener, eds., The Cambridge Companion to Fiction in the Romantic Period (2008).
    The elegant and clearly fashionable edition of The Works of Lucian (London: S. Briscoe/ J. Woodward/ J. Morphew, 1711), would thus include the story of "Lucian's Ass", vol.1 pp. 114–43.
    See Robert Darnton, The Forbidden Best-Sellers of Pre-Revolutionary France (New York: Norton, 1995), Lynn Hunt, The Invention of Pornography: Obscenity and the Origins of Modernity, 1500–1800 (New York: Zone, 1996), Inger Leemans, Het woord is aan de onderkant: radicale ideeën in Nederlandse pornografische romans 1670–1700 (Nijmegen: Vantilt, 2002), and Lisa Z. Sigel, Governing Pleasures: Pornography and Social Change in England, 1815–1914 (January: Scholarly Book Services Inc, 2002).
    Aphra Behn's Love-Letters Between a Nobleman and His Sister (1684/ 1685/ 1687)
    Pierre Daniel Huet, The History of Romances, transl. by Stephen Lewis (London: J. Hooke/ T. Caldecott, 1715), pp. 138–140.
    See for the following: Christiane Berkvens-Stevelinck, H. Bots, P.G. Hoftijzer (eds.), Le Magasin de L'univers: The Dutch Republic as the Centre of the European Book Trade: Papers Presented at the International Colloquium, Held at Wassenaar, 5–7 July 1990 (Leiden/ Boston, MA: Brill, 1992).
    See also the article on Pierre Marteau for a profile of the European production of (not only) political scandal.
    See George Ernst Reinwalds Academien- und Studenten-Spiegel (Berlin: J.A. Rüdiger, 1720), pp. 424–427 and the novels written by such "authors" as Celander, Sarcander, and Adamantes at the beginning of the 18th century.
    Jürgen Habermas, The Structural Transformation of the Public Sphere: An Inquiry into a Category of the Bourgeois Society [1962], translated by Thomas Burger (MIT Press, 1991).
    See the Entertainments pp. 74–77, Jane Barker's preface to her Exilius (London: E. Curll, 1715), and George Ernst Reinwalds Academien- und Studenten-Spiegel (Berlin: J.A. Rüdiger, 1720), pp. 424–27.
    See Hugh Barr Nisbet, Claude Rawson (eds.), The Cambridge history of literary criticism, vol. IV (Cambridge University Press 1997); and Ernst Weber, Texte zur Romantheorie: (1626–1781), 2 vols. (München: Fink, 1974/ 1981) and the individual volumes of Dennis Poupard (et al.), Literature Criticism from 1400 to 1800: (Detroit, Mich.: Gale Research Co, 1984 ff.).
    The Works of T. Petronius Arbiter [...] second edition [...] (London: S. Briscoe/ J. Woodward/ J. Morphew, 1710); The Works of Lucian,, 2 vols. (London: S. Briscoe/ J. Woodward/ J. Morphew, 1711). See The Adventures of Theagenes and Chariclia [...], 2 vols. (London: W. Taylor/ E. Curll/ R. Gosling/ J. Hooke/ J. Browne/ J. Osborn, 1717),
    August Bohse's (alias Talander) "Preface" to the German edition. (Leipzig: J.L. Gleditsch/ M.G. Weidmann, 1710).
    "The Castle of Otranto: The creepy tale that launched gothic fiction". BBC. 13 December 2014. Retrieved 17 August 2017.
    See Geoffrey Galt Harpham, On the Grotesque: Strategies of Contradiction in Art and Literature, 2nd ed. (Davies Group, Publishers, 2006).
    See Gerald Ernest Paul Gillespie, Manfred Engel, and Bernard Dieterle, Romantic prose fiction (John Benjamin's Publishing Company, 2008).
    The Bloomsbury Guide to English Literature, ed. Marion Wynne Davis. New York: Prentice Hall, 1990, p. 885.
    The Bloomsbury Guide to English Literature, ed. Marion Wynne Davis, p. 884.
    The Norton Anthology of English Literature, vol.2, 7th edition, ed. M.H. Abrams. New York: Norton, 2000, pp. 20–21.
    See Mark Rose, Authors and Owners: The Invention of Copyright 3rd ed. (Harvard University Press, 1993) and Joseph Lowenstein, The Author's Due: Printing and the Prehistory of Copyright (University of Chicago Press, 2002)
    See Susan Esmann, "Die Autorenlesung – eine Form der Literaturvermittlung", Kritische Ausgabe 1/2007 PDF; 0,8 MB Archived 2009-02-24 at the Wayback Machine.
    See Richard Altick and Jonathan Rose, The English Common Reader: A Social History of the Mass Reading Public, 1800–1900, 2nd ed. (Ohio State University Press, 1998) and William St. Clair, The Reading Nation in the Romantic Period (Cambridge: CUP, 2004).
    Tillotson, Kathleen (1956). Novels of the Eighteen-Forties. London: Oxford University Press. pp. 150–6. "All serious novelists were affected by [the influence of Carlyle] in some degree, both in ways common to all and individually modified; and it is an influence not merely upon the content but upon the mode and temper of the novel. ... After Carlyle, the poetic, prophetic, and visionary possibilities of the novel are fully awakened."
    See: James Engell, The committed word: Literature and Public Values (Penn State Press, 1999) and Edwin M. Eigner, George John Worth (ed.), Victorian criticism of the novel (Cambridge: CUP Archive, 1985).
    Gene H. Bell-Villada, Art for Art's Sake & Literary Life: How Politics and Markets Helped Shape the Ideology & Culture of Aestheticism, 1790–1990 (University of Nebraska Press, 1996).
    Arthur C. Benson, "Charles Dickens". The North American Review, Vol. 195, No. 676 (Mar., 1912), pp. 381–91.
    Jane Millgate, "Two Versions of Regional Romance: Scott's The Bride of Lammermoor and Hardy's Tess of the d'Urbervilles. Studies in English Literature, 1500–1900, Vol. 17, No. 4, Nineteenth Century (Autumn, 1977), pp. 729–38.
    Lucasta Miller, The Brontë Myth. London: Vintage, 2002.
    Dictionary of Literary Terms & Literary Theory, ed. J.A. Cuddon, 4th ed., revised C.E. Preston (1999), p. 761.
    A Handbook of Literary Terms, 7th edition, ed. Harmon and Holman (1995), p. 450.
    For the wider context of 19th-century encounters with history see: Hayden White, Metahistory: The Historical Imagination in Nineteenth-Century Europe (Baltimore: Johns Hopkins University, 1977).
    See Scott Donaldson and Ann Massa American Literature: Nineteenth and Early Twentieth Centuries (David & Charles, 1978), p. 205.
    Claire Parfait, The Publishing History of Uncle Tom's Cabin, 1852–2002 (Ashgate Publishing, Ltd., 2007).
    See Erwin R. Steinberg (ed.) The Stream-of-consciousness technique in the modern novel (Port Washington, N.Y: Kennikat Press, 1979). On the extra-European usage of the technique see also: Elly Hagenaar/ Eide, Elisabeth, "Stream of consciousness and free indirect discourse in modern Chinese literature", Bulletin of the School of Oriental and African Studies, 56 (1993), p. 621 and P.M. Nayak (ed.), The voyage inward: stream of consciousness in Indian English fiction (New Delhi: Bahri Publications, 1999).
    See, for example, Susan Hopkins, Girl Heroes: The New Force in Popular Culture (Annandale NSW:, 2002).
    Kavadlo, Jesse (Fall–Winter 2005). "The Fiction of Self-destruction: Chuck Palahniuk, Closet Moralist". Stirrings Still: The International Journal of Existential Literature. 2 (2): 7.
    See: Charles Irving Glicksberg, The Sexual Revolution in Modern American Literature (Nijhoff, 1971) and his The Sexual Revolution in Modern English Literature (Martinus Nijhoff, 1973).
    See for a first survey Brian McHale, Postmodernist Fiction (Routledge, 1987) and John Docker, Postmodernism and popular culture: a cultural history (Cambridge University Press, 1994).
    See Gérard Genette, Palimpsests, trans. Channa Newman & Claude Doubinsky (Lincoln, NE: University of Nebraska Press) and Graham Allan, Intertextuality (London/New York: Routledge, 2000); Linda Hutcheon, Narcissistic Narrative. The Metafictional Paradox (London: Routledge, 1984) and Patricia Waugh, Metafiction. The Theory and Practice of Self-conscious Fiction (London: Routledge 1988).
    See the page Romance Literature Statistics: Overview Archived 2007-12-23 at the Wayback Machine (visited March 16, 2009) of Romance Writers of America Archived 2010-12-03 at the Wayback Machine homepage. The subpages offer further statistics for the years since 1998.
    John J. Richetti Popular Fiction before Richardson. Narrative Patterns 1700–1739 (Oxford: OUP, 1969).
    Dan Brown on his website visited February 3, 2009. Archived January 16, 2009, at the Wayback Machine
    "graphic novel". Merriam-Webster.
    Goldsmith, Francisca (2005). Graphic Novels Now: Building, Managing, And Marketing a Dynamic Collection. American Library Association. p. 16. ISBN 978-0-8389-0904-1.
    Karp, Jesse; Kress, Rush (2011). Graphic Novels in Your School Library. American Library Association. pp. 4–6. ISBN 978-0-8389-1089-4.
    Schelly, Bill (2010). Founders of Comic Fandom: Profiles of 90 Publishers, Dealers, Collectors, Writers, Artists and Other Luminaries of the 1950s and 1960s. McFarland. p. 117. ISBN 978-0-7864-5762-5.
    Madden, David; Bane, Charles; Flory, Sean M. (2006). A Primer of the Novel: For Readers and Writers. Scarecrow Press. p. 43. ISBN 978-1-4616-5597-8.
    Coville, Jamie. "The History of Comic Books: Introduction and 'The Platinum Age 1897–1938'". TheComicBooks.com. Archived from the original on April 15, 2003.
    Gravett, Paul (2005). Graphic Novels: Stories To Change Your Life (1st ed.). Aurum Press Limited. ISBN 978-1-84513-068-8.
    Matthew Rubery, ed. (2011). "Introduction". Audiobooks, Literature, and Sound Studies. Routledge. pp. 1–21. ISBN 978-0-415-88352-8.
    Cheung, Rachel (May 6, 2018). "China's online publishing industry – where fortune favours the few, and sometimes the undeserving". South China Morning Post. Retrieved 19 June 2020.
    "Chinese Web Novel: The New Trending Pastime Entertainment". Funwemake. 29 August 2021. Archived from the original on 27 September 2021. Retrieved 29 August 2021.
    "Top Ten Languages Used in the Web". Internet World Stats. Retrieved 31 March 2020.
    승환, 이. "웹출판의 발전과 과제(The Development and Tasks of Web Publication)". scholar.dkyobobook.co.kr (78). doi:10.21732/skps.2017.78.97. Archived from the original on 2023-04-06. Retrieved 2020-10-30.
    민정, 고(Ko MinJung). "한국 웹소설의 플랫폼 성장과 가능성(Platform Growth and Possibility of Korean Web Novels)". scholar.dkyobobook.co.kr. Archived from the original on 2022-06-26. Retrieved 2020-09-27.
    Watson, Amy (9 November 2020). "Number of International Standard Book Numbers (ISBNs) assigned to self-published books in the United States from 2010 to 2018". statista.
    Pope, Bella Rose (9 September 2021). "Self-Publishing vs Traditional Publishing: How to Choose". Self-Publishing School.
    Watson, Amy (10 September 2021). "U.S. book industry – statistics & facts". statista.

Further reading

Theories of the novel

    Bakhtin, Mikhail. About novel. The Dialogic Imagination: Four Essays. Ed. Michael Holquist. Trans. Caryl Emerson and Michael Holquist. Austin and London: University of Texas Press, 1981. [written during the 1930s]
    Burgess, Anthony. "novel: Definition, Elements, Examples, Types, & Facts". Encyclopædia Britannica. Retrieved 19 December 2021.
    Lukács, Georg (1971) [1916]. The Theory of the Novel. Translated by Anna Bostock. Cambridge: MIT Press.
    Madden, David; Charles Bane; Sean M. Flory (2006) [1979]. A Primer of the Novel: For Readers and Writers (revised ed.). Lanham, MD: Scarecrow Press. ISBN 978-0-8108-5708-7. Updated edition of pioneering typology and history of over 50 genres; index of types and technique, and detailed chronology.
    McKeon, Michael, Theory of the Novel: A Historical Approach (Baltimore: Johns Hopkins University Press, 2000).

Histories of the novel

    Armstrong, Nancy (1987). Desire and Domestic Fiction: A Political History of the Novel. New York: Oxford University Press. ISBN 978-0-19-504179-8.
    Burgess, Anthony (1967). The Novel Now: A Student's Guide to Contemporary Fiction. London: Faber.
    Davis, Lennard J. (1983). Factual Fictions: The Origins of the English Novel. New York: Columbia University Press. ISBN 978-0-231-05420-1.
    Doody, Margaret Anne (1996). The True Story of the Novel. New Brunswick, NJ: Rutgers University Press. ISBN 978-0-8135-2168-8.
    Gosse, Edmund William (1911). "Novel" . In Chisholm, Hugh (ed.). Encyclopædia Britannica. Vol. 19 (11th ed.). Cambridge University Press. pp. 833–838.
    Irr, Caren (December 2013). Toward the Geopolitical Novel: U.S. Fiction in the Twenty-First Century. Literature Now. Columbia University Press. ISBN 9780231164405.
    Heiserman, Arthur Ray. The Novel Before the Novel (Chicago, 1977) ISBN 0-226-32572-5
    McKeon, Michael (1987). The Origins of the English Novel, 1600–1740. Baltimore: Johns Hopkins University Press. ISBN 978-0-8018-3291-8.
    Mentz, Steve (2006). Romance for sale in early modern England: the rise of prose fiction. Aldershot: Ashgate. ISBN 0-7546-5469-9
    Moore, Steven. The Novel: An Alternative History. Vol. 1, Beginnings to 1600: Continuum, 2010. Vol. 2, 1600–1800: Bloomsbury, 2013.
    Müller, Timo (2017). Handbook of the American Novel of the Twentieth and Twenty-First Centuries. Boston: de Gruyter.
    Price, Leah (2003). The Anthology and the Rise of the Novel: From Richardson to George Eliot. London: Cambridge University Press. ISBN 978-0-521-53939-5. from Leah Price
    Relihan, Constance C. (ed.), Framing Elizabethan fictions: contemporary approaches to early modern narrative prose (Kent, Ohio/ London: Kent State University Press, 1996). ISBN 0-87338-551-9
    Richetti, John, The English Novel in History 1700-1780 (Routledge, 1999).
    Roilos, Panagiotis, Amphoteroglossia: A Poetics of the Twelfth-Century Medieval Greek Novel (Cambridge, Mass.: Harvard University Press, 2005).
    Rubens, Robert, "A hundred years of fiction: 1896 to 1996. (The English Novel in the Twentieth Century, part 12)." Contemporary Review, December 1996.
    Schmidt, Michael, The Novel: A Biography (Cambridge, MA: Belknap Press, 2014).
    Watt, Ian (1957). The Rise of the Novel: Studies in Defoe, Richardson and Fielding. Berkeley: University of Los Angeles Press.

External links
Wikiquote has quotations related to Novel.

    The novel 1780–1832 Archived 2021-11-11 at the Wayback Machine at the British Library
    The novel 1832–1880 Archived 2021-06-25 at the Wayback Machine at the British Library
    The House of the Seven Gables with "Preface"
    "The 100 greatest novels of all time". The Telegraph. 2 March 2021. Archived from the original on 2022-01-11. Retrieved 4 March 2021.

    vte

Literary composition
	

	

	

	

	

	

    vte

Narrative
	

	

	

	

	

	

	


	

	

	

	

    vte

Books
	

	

	

	

	

Authority control databases Edit this at Wikidata
	

	

	

Categories:

    NovelsLiterary terminology

```

### `samples/sample.txt`

- 164 bytes; 3 lines; SHA-256 `84c8dd7dc173e870871b5d22c7a79db809743280b9f0da666d02e01251734fd7`.

```text
The runners were running quickly, and they had prepared their datasets carefully. 
By filtering out the stopwords, the analysis became clearer and more efficient.

```

### `Stemmer.cpp`

- 6,634 bytes; 330 lines; SHA-256 `4f12b0af9b17b3485836c0cecef4d4611d3c6423a36c6980cc296eb0a25f5de3`.

```cpp
#include "includes/Stemmer.h"
#include "includes/utility.h"
#include <cctype>
#include <unordered_map>
#include <vector>

std::unordered_map<char,std::vector<Lanch_Rules>> lanch_map;

std::string rules[] ={
"ai*2.",
"a*1.",
"bb1.",
"city3s.",
"ci2>",
"cn1t>",
"dd1.",
"dei3y>",
"deec2ss.",
"dee1.",
"de2>",
"dooh4>",
"e1>",
"feil1v.",
"fi2>",
"gni3>",
"gai3y.",
"ga2>",
"gg1.",
"ht*2.",
"hsiug5ct.",
"hsi3>",
"i*1.",
"i1y>",
"ji1d.",
"juf1s.",
"ju1d.",
"jo1d.",
"jeh1r.",
"jrev1t.",
"jsim2t.",
"jn1d.",
"j1s.",
"lbaifi6.",
"lbai4y.",
"lba3>",
"lbi3>",
"lib2l>",
"lc1>",
"lufi4y.",
"luf3>",
"lu2.",
"lai3>",
"lau3>",
"la2>",
"ll1.",
"mui3>",
"mu*2.",
"msi3>",
"mm1.",
"nois4j>",
"noix4ct.",
"noi3>",
"nai3>",
"na2>",
"nee0.",
"pihs4>",
"pp1.",
"re2>",
"rae0.",
"ra2.",
"ro2>",
"ru2>",
"rr1.",
"suo3>",
"sis2.",
"si2>",
"sis0.",
"ssen4>",
"ss0.",
"suo4>",
"s1>",
"tacilp4y.",
"ta2>",
"tnem4>",
"tne3>",
"tna3>",
"tpir2b.",
"tpro2b.",
"tcud1.",
"tpmus2.",
"tpec2iv.",
"tulo2v.",
"tsis0.",
"tsi3>",
"tt1.",
"uqi3.",
"ugo1.",
"vis3j>",
"vie0.",
"vi2>",
"ylb1>",
"yli3y>",
"ylp0.",
"yl2>",
"ygo1.",
"yhp1.",
"ymo1.",
"ypo1.",
"yti3>",
"yte3>",
"ytl2.",
"zi2>",
"zy1s."
};



void show_rules() {
for (auto &[chr,rules]:lanch_map) {
  std::cout << chr << ": " << std::endl;
for (auto &rule:rules)
  std::cout << "  ["  << "Suffix: " << rule.suffix << "Pop Count: " << rule.pop_cnt << "To Append: " <<  rule.to_append << "Cflag: " << rule.continue_flag << "Iflag: " << rule.intact_flag << "]\n" ;
}
}


void init_lmap(){
for (auto &str : rules) {
int i = 0;
int l = str.size();
Lanch_Rules ret{};

while (i < l && is_alphabetic(str[i])){
  ret.suffix += std::tolower(str[i]);
  i += 1;
}

if (i < l && str[i] == '*') {
  ret.intact_flag = true;
  i += 1;
}

if (i < l && is_numeric(str[i])){
ret.pop_cnt = str[i] - '0';
i += 1;
}

while (i < l && str[i] != '>' && str[i] != '.' ) {
ret.to_append += str[i];
  i += 1;
}

if (i < l) {
    if (str[i] == '>') ret.continue_flag = true;
    else if (str[i] == '.') ret.continue_flag = false;
    else continue;

}
lanch_map[ret.suffix.back()].push_back(ret);
}
}




std::string apply_lrule(std::string & str,Lanch_Rules & rule) {
std::string ret("");
int l = (int)str.size();
ret = str.substr(0, l- rule.pop_cnt);
ret += rule.to_append;
return ret;  
}



std::vector<std::string> Lanchaster::stem_input() {
  init_lmap();
  std::vector<std::string> ret;
  auto vec = this->vec;
  for (auto &word: vec) {
    if (word.size() <= 3){
      ret.push_back(word);
      continue;
    }
   bool intact = true;
      while (true) {
          char key = word.back();
          if (lanch_map.find(key) == lanch_map.end())
              break;
          auto &rules = lanch_map[key];
          bool applied = false;
          for (auto &rule : rules) {
              if (rule.intact_flag && !intact)
                  continue;
              if (!ends_with(word, rule.suffix))
                  continue;
              int new_len = word.size() - rule.pop_cnt + rule.to_append.size();
              if (new_len < 2)
                  continue;
              word = apply_lrule(word, rule);
              intact = false;
              applied = true;
              if (!rule.continue_flag)
                  goto done_stemming;
              break;
          }
          if (!applied) break;
      }
      done_stemming:
      ret.push_back(word);

  }
  return ret;
}

Stemmer::~Stemmer() {} 

std::vector<std::string> Stemmer::stem_input() {std::cout << "hello" << std::endl; return vec; }



std::vector<std::string> Snowball::stem_input() {
  std::vector<std::string> ret;
  auto vec = this->vec;
  for (auto &s : vec) {
    if (ends_with(s, "sses")) {
      s.replace(s.length() - 4, 4, "ss");
    } else if (ends_with(s, "ies")) {
      s.replace(s.length() - 3, 3, "i");
    } else if (ends_with(s, "ss")) {
    } else if (ends_with(s, "s")) {
      s.pop_back();
    }

    bool removed = false;
    if (ends_with(s, "ed")) {
      std::string stem = s.substr(0, s.size() - 2);
      if (contains_vowel(stem)) {
        s = stem;
        removed = true;
      }
    } else if (ends_with(s, "ing")) {
      std::string stem = s.substr(0, s.size() - 3);
      if (contains_vowel(stem)) {
        s = stem;
        removed = true;
      }
    }

    if (removed) {
      if (ends_with(s, "at") || ends_with(s, "bl") || ends_with(s, "iz")) {
        s += "e";
      } else if (double_consonant(s)) {
        char c = s[s.length() - 1];
        if (!(c == 'l' || c == 's' || c == 'z'))
          s.pop_back();
      } else if (measure(s) == 1 && cvc(s))
        s += "e";
    }

    int r1_ = r1(s);
    static const std::vector<std::pair<std::string, std::string>> rul = {{"ational","ate"},{"tional","tion"},{"enci","ence"},{"anci","ance"},{"izer","ize"},{"bli","ble"},{"alli","al"},{"entli","ent"},{"eli","e"},{"ousli","ous"},{"ization","ize"}, {"ation","ate"},{"ator","ate"},{"alism","al"},{"iveness","ive"},{"fulness","ful"},{"ousness","ous"},{"aliti","al"},{"iviti","ive"},{"biliti","ble"}};

for (auto &[a, b] : rul) {
    if (ends_with(s, a) && (int)s.size() - (int)a.size() >= r1_) {
      s.replace(s.size() - a.size(), a.size(), b);
      break;
    }
  }

  r1_ = r1(s);
  int r2_ = r2(s, r1_);
  std::vector<std::pair<std::string, std::string>> rules = {{"icate","ic"},{"alize","al"},{"iciti","ic"},{"ical","ic"},{"ful",""},{"ness",""}};
  
bool applied = false;
  for (auto &[a, b] : rules) {
    if (ends_with(s, a) && (int)s.size() - (int)a.size() >= r1_) {
      s.replace(s.size() - a.size(), a.size(), b);
      applied = true;
      break;
    }
  }

  if (!applied && ends_with(s, "ative") && (int)s.size() - 5 >= r2_) {
    s.erase(s.size() - 5);
  }

  r1_ = r1(s);
  r2_ = r2(s, r1_);

  std::vector<std::string> suffixes = {
      "al",   "ance", "ence", "er",  "ic",  "able", "ible", "ant", "ement",
      "ment", "ent",  "ism",  "ate", "iti", "ous",  "ive",  "ize"};

bool f = 0;
  for (std::string &suf : suffixes) {
    if (ends_with(s,suf) && (int)s.size()-(int)suf.size()>=r2_ && s.size()>suf.size()) {
      s.erase(s.size()-suf.size());
      f = true;
      break;
      }
    }

  if (!f && ends_with(s,"ion") && (int)s.size()-3>=r2_) { 
    char c = s[s.size()-4];
    if (c=='s' || c=='t')
      s.erase(s.size()-3);    
    }


  r1_ = r1(s);
  r2_ = r2(s, r1_);

  if (ends_with(s, "e")) {
    std::string stem = s.substr(0,s.size()-1);
    int pos = stem.size();
    if (pos >= r2_ || (pos >= r1_ && !cvc(stem))) {
      s.pop_back();
    }
  }

  if (ends_with(s, "ll") && ((int)s.length() - 1 >= r2_)) {
    s.pop_back();
  }

  ret.push_back(s);
}
return ret;
}

```

### `stopwords.cpp`

- 8,350 bytes; 152 lines; SHA-256 `e7b74ba81fcd82828edc540d491389c5d53d19ef922cc60c26688a4464417ad7`.

```cpp
#include "includes/stopwords.h"
using std::unordered_set,std::string;

const unordered_set<string> stopword_set_non_aggr = {
    "a","an","the",
    "i","me","my","we","our","you","your","he","him","his",
    "she","her","it","its","they","them","their",
    "this","that","these","those",
    "is","are","was","were","be","been","being",
    "have","has","had","do","does","did",
    "of","to","in","for","with","on","at","by","from",
    "and","or","but","if","because","as","until","while",
    "not","no","nor",
    "all","any","both","each","few","more","most","some",
    "such","only","own","same","so","than","too","very",
    "can","will","just","should","now"
};

const unordered_set<string> stopword_set_aggr = {
    // Articles
    "a", "an", "the",
    // Pronouns
    "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your",
    "yours", "yourself", "yourselves", "he", "him", "his", "himself", "she",
    "her", "hers", "herself", "it", "its", "itself", "they", "them", "their",
    "theirs", "themselves", "what", "which", "who", "whom", "this", "that",
    "these", "those",
    // Auxiliary verbs
    "am", "is", "are", "was", "were", "be", "been", "being", "have", "has",
    "had", "having", "do", "does", "did", "doing", "would", "should", "could",
    "ought", "can", "may", "might", "must", "shall", "will",
    // Prepositions
    "of", "at", "by", "for", "with", "about", "against", "between", "into",
    "through", "during", "before", "after", "above", "below", "to", "from",
    "up", "down", "in", "out", "on", "off", "over", "under", "again", "further",
    "then", "once", "here", "there", "when", "where", "why", "how", "all",
    "both", "each", "few", "more", "most", "other", "some", "such", "than",
    "too", "very",
    // Conjunctions
    "and", "but", "if", "or", "because", "as", "until", "while", "nor", "so",
    "yet", "though", "although", "since", "unless", "whereas", "whether",
    // Negations
    "no", "not", "nor", "none", "never", "neither", "nobody", "nothing",
    "nowhere", "hardly", "scarcely",
    // Common verbs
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
    // Quantifiers and determiners
    "any", "many", "much", "several", "enough", "little", "less", "least",
    "own", "same", "only", "just", "even", "ever", "also", "either", "neither",
    // Time-related
    "now", "today", "yesterday", "tomorrow", "tonight", "always", "often",
    "sometimes", "usually", "seldom", "rarely", "ever", "never", "already",
    "still", "yet",
    // Contractions (expanded)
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
    // Miscellaneous common words
    "yes", "okay", "ok", "um", "hmm", "ah", "oh", "well", "please", "thanks",
    "thank", "hello", "hi", "hey", "bye", "goodbye", "sorry",
    // Additional common words
    "became", "become", "becomes", "becoming", "via", "re", "per", "onto",
    "towards", "upon", "within", "without", "throughout", "hereby", "therein",
    "thereof", "thereon", "thereto", "therefore", "thus", "hence", "however",
    "moreover", "furthermore", "nevertheless", "nonetheless", "meanwhile",
    "otherwise", "instead", "besides", "aside", "apart", "across", "along",
    "among", "amongst", "around", "beyond", "behind", "beside", "besides",
    "concerning", "considering", "despite", "except", "following", "inside",
    "near", "outside", "regarding", "toward", "underneath", "unlike", "onto"};


std::vector<std::string> filter_stopwords(std::string &str,bool b){
std::istringstream s(str);
std::vector<std::string> ret;
if (b){
for (std::string x ; s >> x;) {
if (stopword_set_aggr.find(x) == stopword_set_aggr.end())
    ret.push_back(x);
}
}else{
for (std::string x ; s >> x;) {
if (stopword_set_non_aggr.find(x) == stopword_set_non_aggr.end())
    ret.push_back(x);
}
}
return ret;
}

std::vector<std::string> tokenize_ws(const std::string& s)
{
    std::istringstream iss(s);
    std::vector<std::string> tokens;

    for (std::string word; iss >> word; )
        tokens.push_back(word);

    return tokens;
}
```

### `utility.cpp`

- 4,393 bytes; 141 lines; SHA-256 `a23a3ccbeaa200615e2feb28c0fda8e23b44d800291798fb262d582af7648347`.

```cpp
#include "includes/utility.h"
#include "includes/errors.h"
#include <cctype>
#include <cstdlib>
#include <cstring>

bool is_vowel(char &c){
    return c =='a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

bool ends_with(const std::string &word,const std::string &suffix){
return word.length() > suffix.length() && !word.compare(word.length() - suffix.length(),suffix.length(),suffix);
}

int measure(const std::string &s) {
  int c = 0;
  bool vow = false;
  for (auto c : s) {
    if (is_vowel(c)) {
      if (vow)
        c += 1;
      else
        vow = true;
    } else
      vow = false;
  }
  return c;
}

int r1(std::string &arg) {
  int l = arg.size();
  for (int i = 1; i < l; i++) {
    if (!is_vowel(arg[i - 1]) && !is_vowel(arg[i])) {
      return i + 1;
    }
  }
  return arg.length();
}

int r2(std::string &arg, int idx) {
  int l = arg.length();
  for (int i = idx + 1; i < l; i++) {
    if (!is_vowel(arg[i - 1]) && is_vowel(arg[i])) {
      return i + 1;
    }
  }
  return arg.length();
}

bool double_consonant(const std::string &w) {
  int n = w.size();
  if (n < 2)
    return false;
  char c = w[n - 1];
  return w[n - 1] == w[n - 2] && !is_vowel(c);
}

bool cvc(const std::string &s) {
  auto l = s.length();
  if (l < 3)
    return false;
  char a = s[l - 1], b = s[l - 2], c = s[l - 3];
  if (!is_vowel(a) && is_vowel(b) && !is_vowel(c)) {
    return !(a == 'w' || a == 'x' || a == 'y');
  }
  return false;
}

bool contains_vowel(const std::string &s) {
  for (auto c : s) {
    if (is_vowel(c)) {
      return true;
    }
  }
  return false;
}

std::pair<std::string,char> get_input(int argc,char ** argv){
  if (argc < 2) {usage(argv[0]);exit(-1);}
  if (argc > 3) {usage(argv[0]);exit(-1);}
  std::string input_path;
  char optimise = 0;
  if (argc == 2) {
    if (strcmp(argv[1],"-h") == 0 || strcmp(argv[1],"-H") == 0){
      usage(argv[0]);
      exit(-1);
    }
    input_path = argv[1];
    optimise = 0;
    std::error_code ec;
    if (!std::filesystem::exists(input_path, ec))
        throw PathError("Path does not exist: " + input_path);
     }
  else{
    std::string s(argv[1]);
    std::string opt[2] = {"-OPTIMISE=","-O"};
    if (s.find(opt[0]) == std::string::npos && s.find(opt[1]) == std::string::npos){
      usage(argv[0]);
      throw InvalidArgs("Invalid Flag [" + s +  "] found instead of OPTIMISE");
    }
    int l(s.length());
    optimise = (s[l - 1] == '0' || s[l-1] == '1' || s[l-1]== '2' || s[l-1] == '3' || s[l-1] == 'f' || s[l-1] == 's' || s[l-1] == 'x' ) ? s[l-1] - '0': 4;
    if (optimise == 4) {usage(argv[0]);exit(-1);}
    input_path = argv[2];
    std::error_code ec;
    if (!std::filesystem::exists(input_path, ec))
        throw PathError("Path does not exist: " + input_path+"\n");
      }
  input_path = (!input_path.empty()) ? input_path : "/"; 
  return {input_path,optimise};
}

std::string preprocess(std::string &text){
std::transform(text.begin(),text.end(),text.begin(),[] (char c) {return std::tolower(c);});
std::string ret("");
for (char c:text){
if (c != '"' && c != '\''  && c != ';' && c != ':' && c != '`' && c !='\\' && c != '/' && c != '\t'){
  if (c == ' ' || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) ret += c;
  if (c == '\n' || c == '.' || c == ',') ret += ' ';
}
}

return ret;
}

bool is_alphabetic(char c) {return ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'z'));}
bool is_alphanumeric(char c) {return ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9'));}
bool is_numeric(char c) { return (c >= '0' && c <= '9');}

void usage(std::string x) {
  std::cout << "Usage " << x << " [ -h | -OPTIMISE=0/1/2/3/s/f/x | -O[0/1/2/3/s/f/x]] <FILEPATH> " << std::endl << "\t -OPTIMIZE VALUES:" << std::endl <<
  "\t\t 0: Non Aggressive Stopword Removal && Snowball Stemmer(Reliable Search)" << std::endl <<
  "\t\t 1: Non Aggressive Stopword Removal && Lanchaster Stemmer(Quick Search)" << std::endl <<
  "\t\t 2: Aggressive Stopword Removal && Snowball Stemmer(Reliable Search)" << std::endl << 
  "\t\t 3: Aggressive Stopword Removal && Lanchaster Stemmer(Quick Search)" << std::endl <<
  "\t\t s: No Stopword Removal && USE (default)Snowball Stemmer" << std::endl <<
  "\t\t f: Stopword Removal && NO Stemming" << std::endl <<
  "\t\t x: NO Stopword Removal && NO Stemming" << std::endl <<
  "Show Help : " <<  x << " -h" << std::endl;
}

```
