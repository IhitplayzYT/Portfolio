# RaieLZ — Project context archive

> Generated 2026-12-18 from `Projects/RaieLZ`. Complete included text files are embedded below.

## Project metadata

- Name: `RaieLZ`
- Greek sin: lambda
- Era: II — The Sins of Eternity and Decay
- Sin: Lambda
- Subtitle: A Ratatui terminal email-client project with IMAP inbox retrieval and a MySQL-backed message model.
- Description: RaieLZ provides a local terminal mail workflow: it connects to a configured MySQL database, initializes account and mailbox tables, retrieves INBOX messages over IMAP, parses headers and bodies, stores message records, and presents folders, a message list, and a detail view in Ratatui. The repository also includes POP3 and SMTP helpers, attachment and settings parsers, and CRUD-oriented database types.
- GitHub repository: https://github.com/IhitplayzYT/RaieLZ
- Technology stack: Rust, Ratatui, Crossterm, Tokio, MySQL, IMAP, POP3 (helper only), SMTP (helper only)
- Source directory: `Projects/RaieLZ/`
- Included readable files: 29 (199,712 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
RaieLZ/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/config.rs
  src/data/
  src/data/DB.rs
  src/data/init.sql
  src/data/mod.rs
  src/data/spec.txt
  src/data/tables.txt
  src/helper.rs
  src/main.rs
  src/parsers/
  src/parsers/attachments.rs
  src/parsers/mail.rs
  src/parsers/menus.rs
  src/parsers/mod.rs
  src/parsers/models.rs
  src/parsers/settings.rs
  src/protocol/
  src/protocol/IMAP.rs
  src/protocol/mod.rs
  src/protocol/POP.rs
  src/protocol/SMTP.rs
  src/tui/
  src/tui/app.rs
  src/tui/input.rs
  src/tui/mod.rs
  src/tui/ui.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 163,756 bytes across files.
- `target/` — pruned directory; 2,032,608,744 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

password / OAuth refresh token in the OS credential store/keyring or another appropriately protected secret store.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 66,760 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/config.rs`
- 1: `pub mod Config{`
- 10: `pub struct Config{`
- 16: `impl Default for Config{`
- 17: `fn default() -> Self {`
- 23: `pub struct EmailAccount {`
- 37: `impl EmailAccount{`
- 38: `pub fn new(address: String,smtp_server: String,imap_server: String,pop3_server: String,username: String,pass:String,smtp_port:u16,imap_port:u16,pop3_port:u16) -> Self{`
- 42: `pub fn get_pass(&self) -> &str{`
- 47: `pub fn update_creds(&mut self,username: Option<String>,pass:Option<String>){`

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 8: `const DB_URL: &str = "";`
- 9: `const DB_USERNAME: &str = "root";`
- 10: `const OK:i32 = 0;`
- 11: `const ERR:i32 = -1;`
- 15: `pub struct CLI{`
- 35: `pub fn Help(){`
- 41: `impl CLI{`
- 42: `pub fn new() -> Self{`
- 46: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 5: `mod helper;`
- 6: `mod protocol;`
- 7: `mod data;`
- 8: `mod tui;`
- 9: `mod config;`
- 10: `mod parsers;`
- 13: `async fn main() -> Result<(), Box<dyn std::error::Error>> {`

### `src/data/DB.rs`
- 1: `pub mod db{`
- 18: `pub struct Database {`
- 23: `pub struct Account {`
- 36: `pub struct Folder {`
- 47: `pub struct Thread {`
- 55: `pub struct Email {`
- 79: `pub struct Attachment {`
- 91: `impl Database {`
- 93: `pub fn new(url: &str) -> mysql::Result<Self> {`
- 97: `fn conn(&self) -> mysql::Result<PooledConn> {`
- 101: `pub fn init_dbs(&self) -> mysql::Result<()> {`
- 115: `pub fn clear(&self) -> mysql::Result<()>{`
- 127: `pub fn create_account(&self, account: &Account) -> mysql::Result<u64> {`
- 143: `pub fn get_account_by_email(&self, email: &str) -> mysql::Result<Option<Account>> {`
- 165: `pub fn create_folder(&self, folder: &Folder) -> mysql::Result<u64> {`
- 180: `pub fn get_folders_by_account(&self, account_id: u64) -> mysql::Result<Vec<Folder>> {`
- 193: `fn get_folder_by_id(&self, id: u64) -> mysql::Result<Option<Folder>> {`
- 205: `pub fn create_thread(&self, thread: &Thread) -> mysql::Result<u64> {`
- 223: `pub fn get_or_create_thread(&self, account_id: u64, subject: &str) -> mysql::Result<u64> {`
- 235: `pub fn create_email(&self, email: &Email) -> mysql::Result<u64> {`
- 258: `pub fn get_emails_by_folder(&self, folder_id: u64, limit: Option<usize>, offset: Option<usize>) -> mysql::Result<Vec<Email>> {`
- 273: `fn get_email_by_id(&self, id: u64) -> mysql::Result<Option<Email>> {`
- 291: `pub fn update_email_read_status(&self, email_id: u64, is_read: bool) -> mysql::Result<()> {`
- 297: `pub fn update_email_starred(&self, email_id: u64, is_starred: bool) -> mysql::Result<()> {`
- 303: `pub fn delete_email(&self, email_id: u64) -> mysql::Result<()> {`
- 309: `pub fn create_attachment(&self, attachment: &Attachment) -> mysql::Result<u64> {`
- 321: `pub fn get_attachments_by_email(&self, email_id: u64) -> mysql::Result<Vec<Attachment>> {`
- 334: `fn get_attachment_by_id(&self, id: u64) -> mysql::Result<Option<Attachment>> {`

### `src/data/mod.rs`
- 1: `pub mod DB;`

### `src/parsers/attachments.rs`
- 1: `pub mod attachments{`
- 5: `pub fn parse_attachments(content_type: &str, body: &[u8], headers: &HashMap<String, String>) -> Vec<Attachment> {`
- 17: `fn parse_multipart(body: &[u8], content_type: &str, headers: &HashMap<String, String>) -> Vec<Attachment> {`
- 35: `fn extract_boundary(raw: &str) -> Option<String> {`
- 46: `fn split_multipart(body: &[u8], boundary: &str) -> Vec<Vec<u8>> {`
- 70: `fn parse_part_headers(part: &[u8]) -> Option<(HashMap<String, String>, Vec<u8>)> {`
- 98: `fn is_attachment(content_type: &str, headers: &HashMap<String, String>) -> bool {`
- 103: `fn parse_single_attachment(content_type: &str, body: &[u8], headers: &HashMap<String, String>) -> Option<Attachment> {`
- 107: `fn extract_filename(headers: &HashMap<String, String>) -> Option<String> {`
- 121: `fn extract_param(header_value: &str, param_name: &str) -> Option<String> {`
- 132: `pub fn is_mulitmedia(content_type: &str) -> bool {`
- 136: `pub fn get_attachment_extension(fname: &str) -> Option<&str> {`

### `src/parsers/mail.rs`
- 1: `pub mod mail{`
- 7: `const LINE_TERMINATOR:&str = "\r\n";`
- 9: `pub fn parse_mail(raw_mails: &Vec<Vec<u8>>) -> MailBox{`
- 13: `pub fn parse_line(raw_mail: &Vec<u8>) -> Mail{`
- 78: `fn parse_headers(header_str: &str) -> HashMap<String, String> {`
- 95: `fn parse_address_field(field: Option<&String>) -> Option<EmailAddress> {`
- 99: `fn parse_address_list(field: Option<&String>) -> Vec<EmailAddress> {`
- 106: `fn parse_address(addr: &str) -> Option<EmailAddress> {`
- 124: `fn parse_references(field: Option<&String>) -> Vec<String> {`
- 131: `fn extract_urls(text: &str) -> Vec<String> {`
- 137: `pub fn bytestr(raw_line: &Vec<u8>) -> String{`
- 141: `pub fn parse_mailbox_name(line: &str) -> Option<String> {`
- 151: `pub fn parse_mail_flags(line: &str) -> Vec<String> {`

### `src/parsers/menus.rs`
- 1: `pub mod menus{`
- 6: `const SPAM_TERMS: &[&str] = &["viagra","casino","lottery","you won","claim your prize","free money","act now","limited time"];`
- 7: `const AUTOMATED_SENDERS: &[&str] = &["noreply@","no-reply@","donotreply@","notifications@","alerts@","mailer-daemon@"];`
- 10: `pub struct MailboxMenu {`
- 15: `impl MailboxMenu {`
- 16: `pub fn new() -> Self {`
- 20: `pub fn add_folder(&mut self, name: String) {`
- 24: `pub fn get_folder(&self, name: &str) -> Option<&MailFolder> {`
- 28: `pub fn get_folder_mut(&mut self, name: &str) -> Option<&mut MailFolder> {`
- 32: `pub fn add_mail_to_folder(&mut self, folder_name: &str, mail: Mail) {`
- 39: `pub fn set_current_folder(&mut self, name: String) {`
- 45: `pub fn get_current_folder(&self) -> Option<&MailFolder> {`
- 49: `pub fn list_folders(&self) -> Vec<&str> {`
- 54: `pub fn parse_imap_folders(flist: &str) -> Vec<String> {`
- 70: `pub fn categorize_mail(mail: &Mail) -> MailCategory {`
- 103: `pub fn init_mailboxes() -> MailboxMenu {`
- 116: `pub fn parse_mailbox(raw: &str) -> MailboxMenu {`
- 128: `pub fn extract_menu_items(header: &str) -> Vec<String> {`
- 132: `pub fn parse_folder_stats(raw: &str) -> Option<(String, usize, usize)> {`
- 142: `pub enum MailCategory {`

### `src/parsers/mod.rs`
- 1: `pub mod mail;`
- 2: `pub mod attachments;`
- 3: `pub mod menus;`
- 4: `pub mod settings;`
- 5: `pub mod models;`

### `src/parsers/models.rs`
- 1: `pub mod models{`
- 4: `pub struct Placeholder;`
- 7: `pub struct Attachment {`
- 17: `pub struct EmailAddress {`
- 23: `pub struct Mail{`
- 42: `pub type MailBox = Vec<Mail>;`
- 45: `pub struct MailFolder {`
- 52: `impl Default for MailFolder {`
- 53: `fn default() -> Self {`
- 59: `pub struct MailSettings {`
- 74: `impl Default for MailSettings {`
- 75: `fn default() -> Self {`
- 80: `impl Default for Mail{`
- 81: `fn default() -> Self {`
- 86: `impl Mail{`
- 87: `pub fn new() -> Self{`
- 91: `pub fn get_raw(&self,seperator: Option<&str>) -> String{`
- 95: `pub fn has_attachments(&self) -> bool {`
- 99: `pub fn total_attachment_size(&self) -> usize {`
- 103: `pub fn n_attachments(&self) -> usize{`

### `src/parsers/settings.rs`
- 1: `pub mod settings{`
- 5: `pub fn config_to_settings(config_content: &str) -> Result<MailSettings, String> {`
- 56: `pub fn parse_env_settings() -> Result<MailSettings, String> {`
- 73: `pub fn parse_commandline_settings(args: &HashMap<String, String>) -> MailSettings {`
- 114: `pub fn validate_settings(settings: &MailSettings) -> Result<(), String> {`
- 136: `pub fn settings_to_config(settings: &MailSettings) -> String {`

### `src/protocol/IMAP.rs`
- 1: `pub mod imap{`
- 11: `pub async fn connect(acc: &EmailAccount) -> Result<Session<tokio_native_tls::TlsStream<tokio::net::TcpStream>>,Box<dyn Error>>{`
- 23: `pub async fn get_mails(acc: &EmailAccount) -> Result<Vec<Vec<u8>>,Box<dyn Error>>{`

### `src/protocol/mod.rs`
- 1: `pub mod SMTP;`
- 2: `pub mod POP;`
- 3: `pub mod IMAP;`

### `src/protocol/POP.rs`
- 1: `pub mod pop{`
- 10: `pub async fn get_mails(acc: &EmailAccount) -> Result<Vec<Vec<u8>>,Box<dyn Error>>{`

### `src/protocol/SMTP.rs`
- 1: `pub mod smtp{`
- 11: `pub fn send_mail(mail: &EmailAccount,recipient: &str,subj: &str,body: &str) -> Result<Response,Box<dyn Error>> {`

### `src/tui/app.rs`
- 1: `pub mod app{`
- 10: `pub struct App{`
- 16: `impl App{`
- 17: `pub fn new(email_conf:EmailAccount,db:Database,settings:Config) -> Self{`
- 21: `pub async fn run<B: ratatui::backend::Backend>(&mut self, terminal: &mut ratatui::Terminal<B>) -> Result<(), Box<dyn std::error::Error>> {`
- 138: `async fn event_loop<B: ratatui::backend::Backend>(`
- 194: `pub enum MyColor {`
- 215: `pub enum Color_channel{`
- 220: `impl MyColor{`
- 221: `pub fn new(r:u8,g:u8,b:u8) -> Self{`
- 225: `pub fn rgb_str(&self) -> String{`
- 247: `pub fn get_rgb(&self) -> (u8,u8,u8){`
- 272: `pub fn channel(&self, chan:Color_channel) -> u8 {`
- 300: `pub fn with_channel(&self,chan:Color_channel,v:u8) -> MyColor{`
- 328: `pub fn to_color(&self) -> Color{`
- 355: `impl From<String> for MyColor{`
- 356: `fn from(value: String) -> Self {`

### `src/tui/input.rs`
- 1: `pub mod input{`
- 6: `pub enum InputAction {`
- 19: `pub fn handle_input(ui_state: &mut UiState) -> InputAction {`
- 103: `pub fn should_continue(action: InputAction) -> bool {`

### `src/tui/mod.rs`
- 1: `pub mod ui;`
- 2: `pub mod input;`
- 3: `pub mod app;`

### `src/tui/ui.rs`
- 1: `pub mod ui{`
- 15: `pub enum CurrentView {`
- 21: `pub struct UiState {`
- 31: `impl Default for UiState {`
- 32: `fn default() -> Self {`
- 45: `pub fn draw(f: &mut Frame, app: &App, ui_state: &mut UiState) {`
- 97: `fn draw_header(f: &mut Frame, area: Rect, app: &App) {`
- 116: `fn draw_folders(f: &mut Frame, area: Rect, app: &App, ui_state: &UiState) {`
- 145: `fn draw_email_list(f: &mut Frame, area: Rect, app: &App, ui_state: &mut UiState) {`
- 185: `fn draw_email_detail(f: &mut Frame, area: Rect, app: &App, ui_state: &mut UiState) {`
- 237: `fn draw_footer(f: &mut Frame, area: Rect, app: &App, ui_state: &UiState) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 719 bytes; 25 lines; SHA-256 `5e6d9c7def0d9c4eb09011e385997b62028f9de6b298043dc82eb2254c507a07`.

```toml
[package]
name = "RaieLZ"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
ratatui = "0.29"
crossterm = { version = "0.29" , features = ["serde"] }
mysql = { version = "26" , features = ["chrono"] }
serde = { version = "1" , features = ["derive"] }
serde_json = "1"
anyhow = "1"
chrono = { version = "0.4" , features = ["serde"] }
uuid = { version = "1", features = ["v7","v4","serde"] }
lettre = "0.11.20"
tokio = { version = "1" , features = ["full"] }
async-imap = { version = "0.11", default-features = false, features = ["runtime-tokio"] }
tokio-native-tls = "0.3"
pop3-mail-client = "0.1.0"
mail-parser = "0.11"
futures-util = "0.3"
regex = "1"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `6f8af99706a3bbf0c8771a673180f890df13ad8d5b72e6d9086322b19159e171`.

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

RaieLZ :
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

    RaieLZ Copyright (C) 2026 Ihit R Acharya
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

### `README.md`

- 114 bytes; 1 lines; SHA-256 `a65b35b1e5d4875a32c19832a941c818b5c60565cdf3784bfdf397719eb0a7e2`.

```md
password / OAuth refresh token in the OS credential store/keyring or another appropriately protected secret store.
```

### `src/config.rs`

- 2,281 bytes; 66 lines; SHA-256 `7daa84cb95a347376191185ef07ed066f8af1b5e5c26b92188ff5d6891ee2208`.

```rust
pub mod Config{
    use crossterm::event::{KeyCode, KeyEvent};
use lettre::transport::smtp::authentication::Credentials;
use ratatui::style::Color;
use serde::{Deserialize, Serialize};

use crate::tui::app::app::MyColor;

    #[derive(Debug,Deserialize,Serialize)]
    pub struct Config{
        pub colors: [MyColor;5],// Primary,Secondary,Text,Urls,Borders,
        pub win_size: Vec<(usize,usize)>,// Normalize this total vector to get ratio dims of each window,
        pub win_toggle: KeyCode,
    }

    impl Default for Config{
        fn default() -> Self {
            Self { colors: [MyColor::White,MyColor::Black,MyColor::RGB(50, 50, 50),MyColor::Blue,MyColor::BrightRed], win_size: vec![], win_toggle:KeyCode::Tab}
        }
    }

    #[derive(Debug)]
    pub struct EmailAccount {
        pub address: String,
        pub smtp_server: String,
        pub imap_server: String,
        pub pop3_server: String,
        pub smtp_port: u16,
        pub imap_port: u16,
        pub pop3_port: u16,
        pub username: String,
        pass: String,
        pub credentials: Credentials,
    }


    impl EmailAccount{
        pub fn new(address: String,smtp_server: String,imap_server: String,pop3_server: String,username: String,pass:String,smtp_port:u16,imap_port:u16,pop3_port:u16) -> Self{
            Self { address, smtp_server, imap_server, username:username.clone(), credentials: Credentials::new(username, pass.clone()),smtp_port,imap_port,pass,pop3_server,pop3_port}
        }

        pub fn get_pass(&self) -> &str{
            &self.pass
        }

        // This is a exposed setter since multiple fields need updating
        pub fn update_creds(&mut self,username: Option<String>,pass:Option<String>){
            if let Some(x) = username.clone(){
                self.username = x;
            }
            if let Some(x) = pass.clone(){
                self.pass = x;
            }
            match (username,pass) {
                (Some(x),Some(y)) => {self.credentials = Credentials::new(x,y)},
                (Some(x),None) => {self.credentials = Credentials::new(x,self.pass.clone())},
                (None,Some(y)) => {self.credentials = Credentials::new(self.username.clone(),y)},
                _ => {}
            }
        }


    }


}
```

### `src/data/DB.rs`

- 16,041 bytes; 351 lines; SHA-256 `71c1b551b5b3db5cff7ad02dac5d5d709021fff47b97aaded053e29ec7ecc331`.

```rust
pub mod db{

use std::fs;

use chrono::{DateTime, Utc};

use mysql::{
    params,
    prelude::*,
    Pool,
    PooledConn,
    TxOpts,
};

use uuid::Uuid;

#[derive(Debug)]
pub struct Database {
    pool: Pool,
}

#[derive(Debug, Clone)]
pub struct Account {
    pub id: Option<u64>,
    pub email_address: String,
    pub provider: String,
    pub username: String,
    pub imap_server: String,
    pub imap_port: u16,
    pub smtp_server: String,
    pub smtp_port: u16,
    pub auth_type: String,
}

#[derive(Debug, Clone)]
pub struct Folder {
    pub id: Option<u64>,
    pub account_id: u64,
    pub name: String,
    pub remote_id: String,
    pub folder_type: String,
    pub uid_validity: Option<u64>,
    pub uid_next: Option<u64>,
}

#[derive(Debug, Clone)]
pub struct Thread {
    pub id: Option<u64>,
    pub account_id: u64,
    pub subject: String,
    pub last_message_at: Option<chrono::DateTime<Utc>>,
}

#[derive(Debug, Clone)]
pub struct Email {
    pub id: Option<u64>,
    pub account_id: u64,
    pub folder_id: u64,
    pub thread_id: Option<u64>,
    pub message_id: String,
    pub sender: String,
    pub subject: Option<String>,
    pub body_text: Option<String>,
    pub body_html: Option<String>,
    pub received_at: Option<chrono::DateTime<Utc>>,
    pub sent_at: Option<chrono::DateTime<Utc>>,
    pub is_read: bool,
    pub is_starred: bool,
    pub is_deleted: bool,
    pub is_draft: bool,
    pub is_replied: bool,
    pub is_forwarded: bool,
    pub remote_uid: Option<u64>,
    pub in_reply_to: Option<String>,
    pub references_header: Option<String>,
}

#[derive(Debug, Clone)]
pub struct Attachment {
    pub id: Option<u64>,
    pub email_id: u64,
    pub filename: String,
    pub mime_type: String,
    pub size: u64,
    pub sha256: Option<Vec<u8>>,
    pub storage_key: String,
    pub content_id: Option<String>,
    pub disposition: String,
}

impl Database {

    pub fn new(url: &str) -> mysql::Result<Self> {
        Ok(Self {pool: Pool::new(url)?})
    }

    fn conn(&self) -> mysql::Result<PooledConn> {
        self.pool.get_conn()
    }

    pub fn init_dbs(&self) -> mysql::Result<()> {
        let mut conn = self.conn()?;
        let mut tx = conn.start_transaction(TxOpts::default())?;
        let sql_path = "src/data/init.sql";
        for i in fs::read_to_string(sql_path)?.split(";"){
            let i = i.trim();
            if !i.is_empty(){
                tx.query_drop(i)?;
            }
        }
        tx.commit()?;
        Ok(())
    }

    pub fn clear(&self) -> mysql::Result<()>{
        let mut conn = self.conn()?;
        let mut tx = conn.start_transaction(TxOpts::default())?;
            tx.exec_drop("DROP TABLE accounts;",())?;
            tx.exec_drop("DROP TABLE folders;",())?;
            tx.exec_drop("DROP TABLE threads;",())?;
            tx.exec_drop("DROP TABLE emails;",())?;
            tx.exec_drop("DROP TABLE attachments;",())?;
        tx.commit()?;
        Ok(())
    }

    pub fn create_account(&self, account: &Account) -> mysql::Result<u64> {
        let mut conn = self.conn()?;
        let email_address = account.email_address.replace("'", "''");
        let provider = account.provider.replace("'", "''");
        let username = account.username.replace("'", "''");
        let imap_server = account.imap_server.replace("'", "''");
        let smtp_server = account.smtp_server.replace("'", "''");
        let auth_type = account.auth_type.replace("'", "''");
        let query = format!(
            "INSERT INTO accounts (email_address, provider, username, imap_server, imap_port, smtp_server, smtp_port, auth_type) VALUES ('{}', '{}', '{}', '{}', {}, '{}', {}, '{}')",
            email_address, provider, username, imap_server, account.imap_port, smtp_server, account.smtp_port, auth_type
        );
        conn.query_drop(&query)?;
        Ok(conn.last_insert_id())
    }

    pub fn get_account_by_email(&self, email: &str) -> mysql::Result<Option<Account>> {
        let mut conn = self.conn()?;
        let email_safe = email.replace("'", "''");
        let query = format!("SELECT id FROM accounts WHERE email_address = '{}'", email_safe);
        let result: Option<u64> = conn.query_first(&query)?;
        if let Some(id) = result {
            Ok(Some(Account {
                id: Some(id),
                email_address: email.to_string(),
                provider: String::new(),
                username: String::new(),
                imap_server: String::new(),
                imap_port: 0,
                smtp_server: String::new(),
                smtp_port: 0,
                auth_type: String::new(),
            }))
        } else {
            Ok(None)
        }
    }

    pub fn create_folder(&self, folder: &Folder) -> mysql::Result<u64> {
        let mut conn = self.conn()?;
        let name = folder.name.replace("'", "''");
        let remote_id = folder.remote_id.replace("'", "''");
        let folder_type = folder.folder_type.replace("'", "''");
        let uid_validity = folder.uid_validity.map(|v| v.to_string()).unwrap_or_else(|| "NULL".to_string());
        let uid_next = folder.uid_next.map(|v| v.to_string()).unwrap_or_else(|| "NULL".to_string());
        let query = format!(
            "INSERT INTO folders (account_id, name, remote_id, folder_type, uid_validity, uid_next) VALUES ({}, '{}', '{}', '{}', {}, {})",
            folder.account_id, name, remote_id, folder_type, uid_validity, uid_next
        );
        conn.query_drop(&query)?;
        Ok(conn.last_insert_id())
    }

    pub fn get_folders_by_account(&self, account_id: u64) -> mysql::Result<Vec<Folder>> {
        let mut conn = self.conn()?;
        let query = format!("SELECT id FROM folders WHERE account_id = {}", account_id);
        let folder_ids: Vec<u64> = conn.query(&query)?;
        let mut folders = Vec::new();
        for id in folder_ids {
            if let Some(folder) = self.get_folder_by_id(id)? {
                folders.push(folder);
            }
        }
        Ok(folders)
    }

    fn get_folder_by_id(&self, id: u64) -> mysql::Result<Option<Folder>> {
        let mut conn = self.conn()?;
        let query = format!("SELECT id, account_id, name, remote_id, folder_type, uid_validity, uid_next FROM folders WHERE id = {}", id);
        let result: Option<(u64, u64, String, String, String, Option<u64>, Option<u64>)> = conn.query_first(&query)?;
        if let Some((id, account_id, name, remote_id, folder_type, uid_validity, uid_next)) = result {
            Ok(Some(Folder {id: Some(id),account_id,name,remote_id,folder_type,uid_validity,uid_next}))
        } else {
            Ok(None)
        }
    }

    // Thread operations
    pub fn create_thread(&self, thread: &Thread) -> mysql::Result<u64> {
        let mut conn = self.conn()?;
        let subject = thread.subject.replace("'", "''");
        let last_message_at = thread.last_message_at.map(|d| d.format("%Y-%m-%d %H:%M:%S").to_string()).unwrap_or_else(|| "NULL".to_string());
        let last_message_at_sql = if last_message_at == "NULL" { 
            "NULL".to_string() 
        } else { 
            format!("'{}'", last_message_at) 
        };
        
        let query = format!(
            "INSERT INTO threads (account_id, subject, last_message_at) VALUES ({}, '{}', {})",
            thread.account_id, subject, last_message_at_sql
        );
        conn.query_drop(&query)?;
        Ok(conn.last_insert_id())
    }

    pub fn get_or_create_thread(&self, account_id: u64, subject: &str) -> mysql::Result<u64> {
        let mut conn = self.conn()?;
        let query = format!("SELECT id FROM threads WHERE account_id = {} AND subject = '{}'", account_id, subject.replace("'", "''"));
        let result: Option<u64> = conn.query_first(&query)?;
        if let Some(id) = result {
            Ok(id)
        } else {
            self.create_thread(&Thread { id: None, account_id, subject: subject.to_string(), last_message_at: Some(Utc::now()) })
        }
    }

    // Email operations
    pub fn create_email(&self, email: &Email) -> mysql::Result<u64> {
        let mut conn = self.conn()?;
        let subject = email.subject.as_deref().unwrap_or("").replace("'", "''");
        let body_text = email.body_text.as_deref().unwrap_or("").replace("'", "''");
        let body_html = email.body_html.as_deref().unwrap_or("").replace("'", "''");
        let in_reply_to = email.in_reply_to.as_deref().unwrap_or("").replace("'", "''");
        let references = email.references_header.as_deref().unwrap_or("").replace("'", "''");
        let message_id = email.message_id.replace("'", "''");
        let sender = email.sender.replace("'", "''");
        let received_at_str = email.received_at.map(|d| d.format("%Y-%m-%d %H:%M:%S").to_string()).unwrap_or_else(|| "NULL".to_string());
        let sent_at_str = email.sent_at.map(|d| d.format("%Y-%m-%d %H:%M:%S").to_string()).unwrap_or_else(|| "NULL".to_string());
        let thread_id_str = email.thread_id.map(|id| id.to_string()).unwrap_or_else(|| "NULL".to_string());
        let remote_uid_str = email.remote_uid.map(|id| id.to_string()).unwrap_or_else(|| "NULL".to_string());
        let received_at_sql = if received_at_str == "NULL" { "NULL".to_string() } else { format!("'{}'", received_at_str) };
        let sent_at_sql = if sent_at_str == "NULL" { "NULL".to_string() } else { format!("'{}'", sent_at_str) };
        let query = format!(
            "INSERT INTO emails (account_id, folder_id, thread_id, message_id, sender, subject, body_text, body_html, received_at, sent_at, is_read, is_starred, is_deleted, is_draft, is_replied, is_forwarded, remote_uid, in_reply_to, references_header) VALUES ({}, {}, {}, '{}', '{}', '{}', '{}', '{}', {}, {}, {}, {}, {}, {}, {}, {}, {}, '{}', '{}')",
            email.account_id, email.folder_id, thread_id_str, message_id, sender, subject, body_text, body_html, received_at_sql, sent_at_sql,email.is_read as i32, email.is_starred as i32, email.is_deleted as i32, email.is_draft as i32, email.is_replied as i32, email.is_forwarded as i32,remote_uid_str, in_reply_to, references
        );
        conn.query_drop(&query)?;
        Ok(conn.last_insert_id())
    }

    pub fn get_emails_by_folder(&self, folder_id: u64, limit: Option<usize>, offset: Option<usize>) -> mysql::Result<Vec<Email>> {
        let mut conn = self.conn()?;
        let limit_str = limit.map(|l| format!(" LIMIT {}", l)).unwrap_or_default();
        let offset_str = offset.map(|o| format!(" OFFSET {}", o)).unwrap_or_default();
        let query = format!("SELECT id FROM emails WHERE folder_id = {} ORDER BY received_at DESC{}{}",folder_id, limit_str, offset_str);
        let email_ids: Vec<u64> = conn.query(&query)?;
        let mut emails = Vec::new();
        for id in email_ids {
            if let Some(email) = self.get_email_by_id(id)? {
                emails.push(email);
            }
        }
        Ok(emails)
    }

    fn get_email_by_id(&self, id: u64) -> mysql::Result<Option<Email>> {
        let mut conn = self.conn()?;
        let account_id: u64 = conn.query_first(format!("SELECT account_id FROM emails WHERE id = {}", id))?.unwrap_or(0);
        let folder_id: u64 = conn.query_first(format!("SELECT folder_id FROM emails WHERE id = {}", id))?.unwrap_or(0);
        let message_id: String = conn.query_first(format!("SELECT message_id FROM emails WHERE id = {}", id))?.unwrap_or_default();
        let sender: String = conn.query_first(format!("SELECT sender FROM emails WHERE id = {}", id))?.unwrap_or_default();
        let subject: Option<String> = conn.query_first(format!("SELECT subject FROM emails WHERE id = {}", id))?;
        let body_text: Option<String> = conn.query_first(format!("SELECT body_text FROM emails WHERE id = {}", id))?;
        let body_html: Option<String> = conn.query_first(format!("SELECT body_html FROM emails WHERE id = {}", id))?;
        let is_read: bool = conn.query_first(format!("SELECT is_read FROM emails WHERE id = {}", id))?.unwrap_or(false);
        let is_starred: bool = conn.query_first(format!("SELECT is_starred FROM emails WHERE id = {}", id))?.unwrap_or(false);
        let exists: Option<u64> = conn.query_first(format!("SELECT id FROM emails WHERE id = {}", id))?;
        if exists.is_none() {
            return Ok(None);
        }
        Ok(Some(Email {id: Some(id),account_id,folder_id,thread_id: None,message_id,sender,subject,body_text,body_html,received_at: None,sent_at: None,is_read,is_starred,is_deleted: false,is_draft: false,is_replied: false,is_forwarded: false,remote_uid: None,in_reply_to: None,references_header: None}))
    }

    pub fn update_email_read_status(&self, email_id: u64, is_read: bool) -> mysql::Result<()> {
        let mut conn = self.conn()?;
        let query = format!("UPDATE emails SET is_read = {} WHERE id = {}", is_read as i32, email_id);
        conn.query_drop(&query)
    }

    pub fn update_email_starred(&self, email_id: u64, is_starred: bool) -> mysql::Result<()> {
        let mut conn = self.conn()?;
        let query = format!("UPDATE emails SET is_starred = {} WHERE id = {}", is_starred as i32, email_id);
        conn.query_drop(&query)
    }

    pub fn delete_email(&self, email_id: u64) -> mysql::Result<()> {
        let mut conn = self.conn()?;
        let query = format!("UPDATE emails SET is_deleted = TRUE WHERE id = {}", email_id);
        conn.query_drop(&query)
    }

    pub fn create_attachment(&self, attachment: &Attachment) -> mysql::Result<u64> {
        let mut conn = self.conn()?;
        let filename = attachment.filename.replace("'", "''");
        let mime_type = attachment.mime_type.replace("'", "''");
        let storage_key = attachment.storage_key.replace("'", "''");
        let content_id = attachment.content_id.as_deref().unwrap_or("").replace("'", "''");
        let disposition = attachment.disposition.replace("'", "''");        
        let query = format!("INSERT INTO attachments (email_id, filename, mime_type, size, sha256, storage_key, content_id, disposition) VALUES ({}, '{}', '{}', {}, NULL, '{}', '{}', '{}')",attachment.email_id, filename, mime_type, attachment.size, storage_key, content_id, disposition);
        conn.query_drop(&query)?;
        Ok(conn.last_insert_id())
    }

    pub fn get_attachments_by_email(&self, email_id: u64) -> mysql::Result<Vec<Attachment>> {
        let mut conn = self.conn()?;
        let query = format!("SELECT id FROM attachments WHERE email_id = {}", email_id);
        let attachment_ids: Vec<u64> = conn.query(&query)?;
        let mut attachments = Vec::new();
        for id in attachment_ids {
            if let Some(attachment) = self.get_attachment_by_id(id)? {
                attachments.push(attachment);
            }
        }
        Ok(attachments)
    }

    fn get_attachment_by_id(&self, id: u64) -> mysql::Result<Option<Attachment>> {
        let mut conn = self.conn()?;
        let exists: Option<u64> = conn.query_first(format!("SELECT id FROM attachments WHERE id = {}", id))?;
        if exists.is_none() {
            return Ok(None);
        }
        let email_id: u64 = conn.query_first(format!("SELECT email_id FROM attachments WHERE id = {}", id))?.unwrap_or(0);
        let filename: String = conn.query_first(format!("SELECT filename FROM attachments WHERE id = {}", id))?.unwrap_or_default();
        let mime_type: String = conn.query_first(format!("SELECT mime_type FROM attachments WHERE id = {}", id))?.unwrap_or_default();
        let size: u64 = conn.query_first(format!("SELECT size FROM attachments WHERE id = {}", id))?.unwrap_or(0);
        let storage_key: String = conn.query_first(format!("SELECT storage_key FROM attachments WHERE id = {}", id))?.unwrap_or_default();
        let disposition: String = conn.query_first(format!("SELECT disposition FROM attachments WHERE id = {}", id))?.unwrap_or_default();
        Ok(Some(Attachment {id: Some(id),email_id,filename,mime_type,size,sha256: None,storage_key,content_id: None,disposition}))
    }

}

}
```

### `src/data/init.sql`

- 4,458 bytes; 109 lines; SHA-256 `a1e573d5e39286e04731d41d80c56be199aee4490ef18b3eb37aa4ae3436978b`.

```sql
CREATE TABLE IF NOT EXISTS accounts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email_address VARCHAR(320) NOT NULL,
    provider VARCHAR(64) NOT NULL,
    username VARCHAR(320) NOT NULL,
    imap_server VARCHAR(255) NOT NULL,
    imap_port SMALLINT UNSIGNED NOT NULL DEFAULT 993,
    smtp_server VARCHAR(255) NOT NULL,
    smtp_port SMALLINT UNSIGNED NOT NULL DEFAULT 587,
    auth_type ENUM('password', 'oauth2') NOT NULL DEFAULT 'password',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uq_accounts_email (email_address)
);


CREATE TABLE IF NOT EXISTS folders (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    account_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(255) NOT NULL,
    remote_id VARCHAR(512) NOT NULL,
    folder_type ENUM(
        'inbox',
        'sent',
        'drafts',
        'trash',
        'spam',
        'archive',
        'custom'
    ) NOT NULL DEFAULT 'custom',
    uid_validity BIGINT UNSIGNED NULL,
    uid_next BIGINT UNSIGNED NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uq_folder_remote (account_id,remote_id),
    KEY idx_folders_account (account_id),
    CONSTRAINT fk_folders_account FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS threads (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    account_id BIGINT UNSIGNED NOT NULL,
    subject VARCHAR(998) NOT NULL,
    last_message_at DATETIME(6) NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    KEY idx_threads_account (account_id),
    KEY idx_threads_last_message (account_id,last_message_at),
    CONSTRAINT fk_threads_account FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS emails (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    account_id BIGINT UNSIGNED NOT NULL,
    folder_id BIGINT UNSIGNED NOT NULL,
    thread_id BIGINT UNSIGNED NULL,
    message_id VARCHAR(998) NOT NULL,
    sender VARCHAR(2048) NOT NULL,
    subject VARCHAR(998) NULL,
    body_text LONGTEXT NULL,
    body_html LONGTEXT NULL,
    received_at DATETIME(6) NULL,
    sent_at DATETIME(6) NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    is_starred BOOLEAN NOT NULL DEFAULT FALSE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    is_draft BOOLEAN NOT NULL DEFAULT FALSE,
    is_replied BOOLEAN NOT NULL DEFAULT FALSE,
    is_forwarded BOOLEAN NOT NULL DEFAULT FALSE,
    -- IMAP synchronization
    remote_uid BIGINT UNSIGNED NULL,
    -- Threading
    in_reply_to VARCHAR(998) NULL,
    references_header TEXT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uq_email_account_message (account_id,message_id),
    UNIQUE KEY uq_email_folder_uid (folder_id,remote_uid),
    KEY idx_emails_account (account_id),
    KEY idx_emails_folder (folder_id),
    KEY idx_emails_thread (thread_id),
    KEY idx_emails_received (account_id,received_at),
    KEY idx_emails_sender (sender(255)),
    KEY idx_emails_unread (account_id,is_read,received_at),
    CONSTRAINT fk_emails_account FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
    CONSTRAINT fk_emails_folder FOREIGN KEY (folder_id) REFERENCES folders(id) ON DELETE CASCADE,
    CONSTRAINT fk_emails_thread FOREIGN KEY (thread_id) REFERENCES threads(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS attachments (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email_id BIGINT UNSIGNED NOT NULL,
    filename VARCHAR(255) NOT NULL,
    mime_type VARCHAR(255) NOT NULL,
    size BIGINT UNSIGNED NOT NULL DEFAULT 0,
    sha256 BINARY(32) NULL,
    storage_key VARCHAR(1024) NOT NULL,
    content_id VARCHAR(998) NULL,
    disposition ENUM('inline','attachment') NOT NULL DEFAULT 'attachment',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    KEY idx_attachments_email (email_id),
    KEY idx_attachments_sha256 (sha256),
    CONSTRAINT fk_attachments_email FOREIGN KEY (email_id) REFERENCES emails(id) ON DELETE CASCADE
);
```

### `src/data/mod.rs`

- 11 bytes; 1 lines; SHA-256 `d8589b24b8521d10e8d9a82e6da9fc05d909083b5da43c7b543cbc84530bb34b`.

```rust
pub mod DB;
```

### `src/data/spec.txt`

- 541 bytes; 27 lines; SHA-256 `f933bc88fa0fee9de65f4a4e60e46dbb238177067c714fcd7f7dafd50c436e21`.

```text
accounts
   │
   ├───────────────┐
   │               │
   ▼               ▼
folders          threads
   │               │
   │               │
   └───────┬───────┘
           ▼
         emails
           │
           ▼
      attachments


accounts 1 ──── N folders

accounts 1 ──── N threads

accounts 1 ──── N emails

folders  1 ──── N emails

threads  1 ──── N emails

emails   1 ──── N attachments
```

### `src/data/tables.txt`

- 4,388 bytes; 109 lines; SHA-256 `7acd95c7a65436dca4bdc4744357ed7d0a810560c45f2e7930d6312aafd2acb6`.

```text
CREATE TABLE accounts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email_address VARCHAR(320) NOT NULL,
    provider VARCHAR(64) NOT NULL,
    username VARCHAR(320) NOT NULL,
    imap_server VARCHAR(255) NOT NULL,
    imap_port SMALLINT UNSIGNED NOT NULL DEFAULT 993,
    smtp_server VARCHAR(255) NOT NULL,
    smtp_port SMALLINT UNSIGNED NOT NULL DEFAULT 587,
    auth_type ENUM('password', 'oauth2') NOT NULL DEFAULT 'password',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uq_accounts_email (email_address)
);


CREATE TABLE folders (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    account_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(255) NOT NULL,
    remote_id VARCHAR(512) NOT NULL,
    folder_type ENUM(
        'inbox',
        'sent',
        'drafts',
        'trash',
        'spam',
        'archive',
        'custom'
    ) NOT NULL DEFAULT 'custom',
    uid_validity BIGINT UNSIGNED NULL,
    uid_next BIGINT UNSIGNED NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uq_folder_remote (account_id,remote_id),
    KEY idx_folders_account (account_id),
    CONSTRAINT fk_folders_account FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);


CREATE TABLE threads (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    account_id BIGINT UNSIGNED NOT NULL,
    subject VARCHAR(998) NOT NULL,
    last_message_at DATETIME(6) NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    KEY idx_threads_account (account_id),
    KEY idx_threads_last_message (account_id,last_message_at),
    CONSTRAINT fk_threads_account FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE emails (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    account_id BIGINT UNSIGNED NOT NULL,
    folder_id BIGINT UNSIGNED NOT NULL,
    thread_id BIGINT UNSIGNED NULL,
    message_id VARCHAR(998) NOT NULL,
    sender VARCHAR(2048) NOT NULL,
    subject VARCHAR(998) NULL,
    body_text LONGTEXT NULL,
    body_html LONGTEXT NULL,
    received_at DATETIME(6) NULL,
    sent_at DATETIME(6) NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    is_starred BOOLEAN NOT NULL DEFAULT FALSE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    is_draft BOOLEAN NOT NULL DEFAULT FALSE,
    is_replied BOOLEAN NOT NULL DEFAULT FALSE,
    is_forwarded BOOLEAN NOT NULL DEFAULT FALSE,
    -- IMAP synchronization
    remote_uid BIGINT UNSIGNED NULL,
    -- Threading
    in_reply_to VARCHAR(998) NULL,
    references_header TEXT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    UNIQUE KEY uq_email_account_message (account_id,message_id),
    UNIQUE KEY uq_email_folder_uid (folder_id,remote_uid),
    KEY idx_emails_account (account_id),
    KEY idx_emails_folder (folder_id),
    KEY idx_emails_thread (thread_id),
    KEY idx_emails_received (account_id,received_at),
    KEY idx_emails_sender (sender(255)),
    KEY idx_emails_unread (account_id,is_read,received_at),
    CONSTRAINT fk_emails_account FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE,
    CONSTRAINT fk_emails_folder FOREIGN KEY (folder_id) REFERENCES folders(id) ON DELETE CASCADE,
    CONSTRAINT fk_emails_thread FOREIGN KEY (thread_id) REFERENCES threads(id) ON DELETE SET NULL
);

CREATE TABLE attachments (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email_id BIGINT UNSIGNED NOT NULL,
    filename VARCHAR(255) NOT NULL,
    mime_type VARCHAR(255) NOT NULL,
    size BIGINT UNSIGNED NOT NULL DEFAULT 0,
    sha256 BINARY(32) NULL,
    storage_key VARCHAR(1024) NOT NULL,
    content_id VARCHAR(998) NULL,
    disposition ENUM('inline','attachment') NOT NULL DEFAULT 'attachment',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    KEY idx_attachments_email (email_id),
    KEY idx_attachments_sha256 (sha256),
    CONSTRAINT fk_attachments_email FOREIGN KEY (email_id) REFERENCES emails(id) ON DELETE CASCADE
);
```

### `src/helper.rs`

- 7,800 bytes; 189 lines; SHA-256 `4d59dc3791b36d92fa7b367b97a7354d328f103ec268eede6725502b088e8957`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    
    const DB_URL: &str = "";
    const DB_USERNAME: &str = "root";
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub mail: Option<String>,
        pub pass: Option<String>, 
        pub db_url: Option<String>,
        pub db_user: Option<String>,
        pub db_pass: Option<String>,   
        pub db_port: Option<u16>,
        pub db: Option<String>,
        pub username: Option<String>,
        pub smtp_srvr: Option<String>,
        pub imap_srvr: Option<String>,
        pub pop3_srvr: Option<String>,
        pub pop3_port: Option<u16>,
        pub imap_port: Option<u16>,
        pub smtp_port: Option<u16>,
        pub config: Option<String>
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,mail:None,db_pass:None,pass:None,db_url:None,db_user:None,db:None,db_port: None,username:None,smtp_srvr:None,imap_srvr:None,smtp_port:None,imap_port:None,config:None,pop3_port:None,pop3_srvr:None}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
            self.mail = if let Ok(x) = std::env::var("MAIL"){Some(x)}else{None}; 
            self.pass = if let Ok(x) = std::env::var("PASS"){Some(x)}else{None}; 
            self.db = if let Ok(x) = std::env::var("DB"){Some(x)}else{None}; 
            self.db_user = if let Ok(x) = std::env::var("DB_USER"){Some(x)}else{None}; 
            self.db_pass = if let Ok(x) = std::env::var("DB_PASS"){Some(x)}else{None}; 
            self.db_url = if let Ok(x) = std::env::var("DB_URL"){Some(x)}else{None}; 
            self.db_port = if let Ok(x) = std::env::var("DB_PORT"){Some(x.parse::<u16>().expect("Port is an Unsigned 16 bit integer"))}else{None}; 
            self.username = if let Ok(x) = std::env::var("USERNAME"){Some(x)}else{None}; 
            self.smtp_srvr = if let Ok(x) = std::env::var("SMTP_SRVR"){Some(x)}else{None}; 
            self.imap_srvr = if let Ok(x) = std::env::var("IMAP_SRVR"){Some(x)}else{None}; 
            self.pop3_srvr = if let Ok(x) = std::env::var("POP3_SRVR"){Some(x)}else{None}; 
 
            self.smtp_port = if let Ok(x) = std::env::var("SMTP_PORT"){Some(x.parse().expect("Port is an Unsigned 16 bit integer"))}else{None}; 
            self.imap_port = if let Ok(x) = std::env::var("IMAP_PORT"){Some(x.parse().expect("Port is an Unsigned 16 bit integer"))}else{None}; 
            self.pop3_port = if let Ok(x) = std::env::var("POP3_PORT"){Some(x.parse().expect("Port is an Unsigned 16 bit integer"))}else{None}; 


            if self.mail.is_none(){
                self.mail = if let Ok(x) = std::env::var("EMAIL"){Some(x)}else{None}; 
            }

            if self.smtp_srvr.is_none(){
                self.smtp_srvr = if let Ok(x) = std::env::var("SMTP_SERVER"){Some(x)}else{None}; 
            }

            if self.smtp_srvr.is_none(){
                self.smtp_srvr = if let Ok(x) = std::env::var("SMTP"){Some(x)}else{None}; 
            }



            if self.imap_srvr.is_none(){
                self.imap_srvr = if let Ok(x) = std::env::var("IMAP_SERVER"){Some(x)}else{None}; 
            }

            if self.imap_srvr.is_none(){
                self.imap_srvr = if let Ok(x) = std::env::var("IMAP"){Some(x)}else{None}; 
            }           


            if self.pop3_srvr.is_none(){
                self.pop3_srvr = if let Ok(x) = std::env::var("POP3_SERVER"){Some(x)}else{None}; 
            }

            if self.pop3_srvr.is_none(){
                self.pop3_srvr = if let Ok(x) = std::env::var("POP3"){Some(x)}else{None}; 
            }                      

            if self.db_port.is_none(){
                self.db_port = if let Ok(x) = std::env::var("PORT"){Some(x.parse::<u16>().expect("Port is an Unsigned 16 bit integer"))}else{None}; 
            }

            if self.pass.is_none(){
                self.pass = if let Ok(x) = std::env::var("PASSWORD"){Some(x)}else{None}; 
            }
            if self.pass.is_none(){
                self.pass = if let Ok(x) = std::env::var("PASWD"){Some(x)}else{None}; 
            }
            if self.pass.is_none(){
                self.pass = if let Ok(x) = std::env::var("PASSWD"){Some(x)}else{None}; 
            }

            if self.db.is_none(){
                self.db = if let Ok(x) = std::env::var("DATABASE"){Some(x)}else{None}; 
            }
            if self.db_user.is_none(){
                self.db_user = if let Ok(x) = std::env::var("DATABASE_USER"){Some(x)}else{None}; 
            }
            
            if self.db_pass.is_none(){
                self.db_pass = if let Ok(x) = std::env::var("DATABASE_PASS"){Some(x)}else{None}; 
            }
            if self.db_pass.is_none(){
                self.db_pass = if let Ok(x) = std::env::var("DATABASE_PASSWORD"){Some(x)}else{None}; 
            }

            if self.db_url.is_none(){
                self.db_url = if let Ok(x) = std::env::var("DATBASE_URL"){Some(x)}else{None};         
            }
            
            if self.db_url.is_none(){
                self.db_url = if let Ok(x) = std::env::var("URL"){Some(x)}else{None}; 
            }

            for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else if i.starts_with("--mail=") || i.starts_with("-m="){
                    self.mail = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--pass=") || i.starts_with("-p="){
                    self.pass = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--db_pass=") || i.starts_with("-db_p="){
                    self.db_pass = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--db_url="){
                    self.db_url = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--db_user=") || i.starts_with("-db_u="){
                    self.db_user = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--db=") || i.starts_with("-db="){
                    self.db = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--db_port=") || i.starts_with("-db_p="){
                    self.db_port = Some(i[i.find("=").unwrap()+1..].parse::<u16>().expect("Port is an Unsigned 16 bit integer"));
                }  else if i.starts_with("--username=") || i.starts_with("-u="){
                    self.username = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--smtp_srvr=") || i.starts_with("-smpt="){
                    self.smtp_srvr = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--imap_srvr=") || i.starts_with("-imap="){
                    self.imap_srvr = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--config=") || i.starts_with("-conf="){
                    self.config = Some(i[i.find("=").unwrap()+1..].to_string());
                } else{
                    Help();
                }
            } 

        if self.username.is_none(){
            self.username = self.mail.clone();
        }

        if self.imap_port.is_none(){
            self.imap_port = Some(143);
        }

        if self.smtp_port.is_none(){
            self.smtp_port = Some(25);
        }

        }



    }


    





}
```

### `src/main.rs`

- 2,074 bytes; 67 lines; SHA-256 `397a2c677af7b9e0cdf3855593ba1c2685330f01171271d2be3e09e88c999185`.

```rust
use std::fs;

use crate::{config::Config::{Config, EmailAccount}, data::DB::db::Database, helper::Helper::CLI, tui::app::app::App};

mod helper;
mod protocol;
mod data;
mod tui;
mod config;
mod parsers;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg{
        println!("{clargs:?}");
    }
    
    let db_url = format!("mysql://{}:{}@localhost:{}/{}",clargs.db_user.unwrap_or("root".to_string()),clargs.db_pass.unwrap_or("".to_string()),clargs.db_port.unwrap_or(3306),clargs.db.unwrap_or("mydb".to_string()));
    
    let mail = clargs.mail.clone().unwrap_or("user@example.com".to_string());
    let email_acc= EmailAccount::new(
        mail.clone(), 
        clargs.smtp_srvr.unwrap_or("smtp.example.com".to_string()), 
        clargs.imap_srvr.unwrap_or("imap.example.com".to_string()),
        clargs.pop3_srvr.unwrap_or("pop3.example.com".to_string()), 
        clargs.username.clone().unwrap_or_else(|| mail.clone()),
        clargs.pass.unwrap_or_else(|| "".to_string()), 
        clargs.smtp_port.unwrap_or(587), 
        clargs.imap_port.unwrap_or(993),
        clargs.pop3_port.unwrap_or(995)
    );
    
    let conf:Config = if let Some(x) = clargs.config{
        match fs::read_to_string(&x){
            Ok(y) => serde_json::from_str(&y).unwrap_or_else(|_| Config::default()),
            Err(_) => {
                eprintln!("Config Path is Invalid, using defaults");
                Config::default()
            }
        }
    } else {
        Config::default()
    };
    
    let db = Database::new(&db_url)?;
    
    // Initialize database tables if needed
    if let Err(e) = db.init_dbs() {
        eprintln!("Warning: Failed to initialize database: {}", e);
    }
    
    let mut app = App::new(email_acc, db, conf);

    // Initialize terminal
    let mut terminal = ratatui::init();
    
    // Run the TUI application
    let result = app.run(&mut terminal).await;
    
    // Restore terminal
    ratatui::restore();
    
    result
}
```

### `src/parsers/attachments.rs`

- 5,580 bytes; 139 lines; SHA-256 `0f2837c360cdfb96188e7c2e04f0ae22a58528a69986a5ad848b566d235dd9b3`.

```rust
pub mod attachments{
    use crate::parsers::models::models::Attachment;
    use std::collections::HashMap;

    pub fn parse_attachments(content_type: &str, body: &[u8], headers: &HashMap<String, String>) -> Vec<Attachment> {
        let mut attachments = Vec::new();
        if content_type.contains("multipart/") {
            attachments = parse_multipart(body, content_type, headers);
        } else if is_attachment(content_type, headers) {
            if let Some(attachment) = parse_single_attachment(content_type, body, headers) {
                attachments.push(attachment);
            }
        }
        attachments
    }

    fn parse_multipart(body: &[u8], content_type: &str, headers: &HashMap<String, String>) -> Vec<Attachment> {
        let mut ret = Vec::new();
        if let Some(boundary) = extract_boundary(content_type) {
            for i in split_multipart(body, &boundary){
                if let Some((p_headers, p_body)) = parse_part_headers(&i) {
                    if let Some(ctype) = p_headers.get("content-type") {
                        if is_attachment(ctype, &p_headers) {
                            if let Some(attachment) = parse_single_attachment(ctype, &p_body, &p_headers) {
                                ret.push(attachment);
                            }
                        }
                    }
                }
            }
        }   
        ret
    }

    fn extract_boundary(raw: &str) -> Option<String> {
        raw.split(';').find_map(|x| {
                let x = x.trim();
                if x.to_lowercase().starts_with("boundary=") {
                    Some(x[9..].trim_matches('"').to_string())
                } else {
                    None
                }
            })
    }

    fn split_multipart(body: &[u8], boundary: &str) -> Vec<Vec<u8>> {
        let (ed,boundary) = (format!("--{}--", boundary).into_bytes(),format!("--{}", boundary).into_bytes());
        let mut ret = Vec::new();
        let (mut start,mut i) = (0,0);
        let (l,bl,edbl) = (body.len(),boundary.len(),ed.len());
        while i < l {
            if i + bl <= l && &body[i..i + bl] == boundary.as_slice() {
                if start > 0 {
                    ret.push(body[start..i].to_vec());
                }
                i += bl;
                start = i;
            } else if i + edbl <= l && &body[i..i + edbl] == ed.as_slice() {
                if start > 0 {
                    ret.push(body[start..i].to_vec());
                }
                break;
            } else {
                i += 1;
            }
        }
        ret
    }

    fn parse_part_headers(part: &[u8]) -> Option<(HashMap<String, String>, Vec<u8>)> {
        let mut headers = HashMap::new();
        let (mut ed,mut i) = (0,0);
        while i < part.len() {
            if i + 1 < part.len() && part[i] == b'\r' && part[i + 1] == b'\n' {
                if i + 3 < part.len() && part[i + 2] == b'\r' && part[i + 3] == b'\n' {
                    ed = i + 4;
                    break;
                }
                let header_line = String::from_utf8_lossy(&part[ed..i]).to_string();
                if let Some((key, value)) = header_line.split_once(':') {
                    headers.insert(key.trim().to_lowercase(), value.trim().to_string());
                }
                ed = i + 2;
                i += 2;
            } else {
                i += 1;
            }
        }
        

        if ed > 0 {
            Some((headers, part[ed..].to_vec()))
        } else {
            None
        }
    }

    fn is_attachment(content_type: &str, headers: &HashMap<String, String>) -> bool {
        let ctype = headers.get("content-disposition").map(|s| s.trim().to_lowercase()).unwrap_or_default();        
        ctype.contains("attachment") || ctype.contains("inline") || !content_type.starts_with("text/plain") && !content_type.starts_with("text/html")
    }

    fn parse_single_attachment(content_type: &str, body: &[u8], headers: &HashMap<String, String>) -> Option<Attachment> {
        Some(Attachment {filename: extract_filename(headers).unwrap_or_else(|| "unnamed".to_string()),content_type: content_type.to_string(),size: body.len(),content_id:headers.get("content-id").map(|s| s.trim_matches('<').trim_matches('>').to_string()),disposition:headers.get("content-disposition").cloned(),data: Some(body.to_vec())})
    }

    fn extract_filename(headers: &HashMap<String, String>) -> Option<String> {
        if let Some(ctype) = headers.get("content-disposition") {
            if let Some(fname) = extract_param(ctype, "filename") {
                return Some(fname);
            }
        }
        if let Some(ctype) = headers.get("content-type") {
            if let Some(filename) = extract_param(ctype, "name") {
                return Some(filename);
            }
        }
        None
    }

    fn extract_param(header_value: &str, param_name: &str) -> Option<String> {
        header_value.split(';').find_map(|param| {
            let param = param.trim();
            if param.to_lowercase().starts_with(&format!("{}=", param_name)) {
                Some(param[param_name.len() + 1..].trim_matches('"').to_string())
            } else {
                None
            }
        })
    }

    pub fn is_mulitmedia(content_type: &str) -> bool {
        content_type.starts_with("image/") || content_type.starts_with("video/") || content_type.starts_with("audio/")
    }

    pub fn get_attachment_extension(fname: &str) -> Option<&str> {
        fname.rsplit('.').next()
    }
}
```

### `src/parsers/mail.rs`

- 5,806 bytes; 154 lines; SHA-256 `ac8e526fdb4ee68f1b0b86503e00d72a8d3a5269964b0fdd82c35884c02b0dc7`.

```rust
pub mod mail{
    use std::vec;
    use crate::parsers::models::models::{Mail, MailBox, EmailAddress};
    use crate::parsers::attachments::attachments;
    use std::collections::HashMap;

    const LINE_TERMINATOR:&str = "\r\n";

    pub fn parse_mail(raw_mails: &Vec<Vec<u8>>) -> MailBox{
        raw_mails.iter().map(| mail | parse_line(mail)).collect::<Vec<Mail>>()
    }

    pub fn parse_line(raw_mail: &Vec<u8>) -> Mail{
        let mut i = 0 ;
        let ln = raw_mail.len();
        let mut buff = vec![];
        let mut field = false;
        let (mut header,mut body) = (vec![],vec![]);
        let mut continuation = false;
        while i < ln{
            // Parse a line
            if raw_mail[i] == b'\r' && (i+1 < ln) && raw_mail[i+1] == b'\n'{
                // Segreggation between header and body
                if buff.is_empty(){ 
                    field = true;
                }
                if i+2 < ln && raw_mail[i+2] == b' '{
                    continuation = true;
                }else{
                    continuation = false
                }

                if field{
                    if continuation{
                        *body.last_mut().unwrap() += &bytestr(&buff)[..];
                    }else{
                        body.push(bytestr(&buff).to_string());
                    }
                }else{
                    if continuation{
                        *header.last_mut().unwrap() += &bytestr(&buff)[..];
                    }else{
                        header.push(bytestr(&buff).to_string());
                    }
                }
                buff = vec![];
                i += 2;
            }else{
                buff.push(raw_mail[i]);
                i += 1;
            }

        }

        let header_str = header.join("\n");
        let body_str = body.join("\n");
        
        let mut mail = Mail {header: header_str.clone(),body: body_str.clone(),..Default::default()};

        let headers = parse_headers(&header_str);
        mail.headers = headers.clone();
        mail.from = parse_address_field(headers.get("from"));
        mail.to = parse_address_list(headers.get("to"));
        mail.cc = parse_address_list(headers.get("cc"));
        mail.bcc = parse_address_list(headers.get("bcc"));
        mail.subject = headers.get("subject").cloned();
        mail.date = headers.get("date").cloned();
        mail.message_id = headers.get("message-id").cloned();
        mail.in_reply_to = headers.get("in-reply-to").cloned();
        mail.references = parse_references(headers.get("references"));
        mail.content_type = headers.get("content-type").cloned();
        mail.is_multipart = mail.content_type.as_ref().map(|ct| ct.contains("multipart")).unwrap_or(false);
        mail.urls = extract_urls(&body_str);
        mail.attachments = attachments::parse_attachments(mail.content_type.as_deref().unwrap_or("text/plain"), body_str.as_bytes(), &headers);
        mail
    }

    fn parse_headers(header_str: &str) -> HashMap<String, String> {
        let mut headers: HashMap<String, String> = HashMap::new();
        for line in header_str.lines() {
            if let Some((key, value)) = line.split_once(':') {
                // Header keys are lowercase ONLY
                let k = key.trim().to_lowercase();
                let v = value.trim().to_string();
                if let Some(z) = headers.get_mut(&k) {
                    z.push_str(&v);
                } else {
                    headers.insert(k, v);
                }
            }
        }
        headers
    }

    fn parse_address_field(field: Option<&String>) -> Option<EmailAddress> {
        field.and_then(|f| parse_address_list(Some(f)).into_iter().next())
    }

    fn parse_address_list(field: Option<&String>) -> Vec<EmailAddress> {
        match field {
            Some(field) => {field.split(',').map(|addr| parse_address(addr.trim())).filter_map(|a| a).collect()}
            None => Vec::new()
        }
    }

    fn parse_address(addr: &str) -> Option<EmailAddress> {
        let addr = addr.trim();        
        if addr.is_empty() {
            return None;
        }
        // "Name <email@example.com>"
        if addr.contains('<') && addr.contains('>') {
            let (strt,ed) = (addr.find('<')? + 1,addr.find('>')?);
            let email = &addr[strt..ed];
            let name = addr[..strt-1].trim().trim_matches('"');
            Some(EmailAddress {name: if name.is_empty() { None } else { Some(name.to_string()) },address: email.to_string()})
        } else {
        // email@example.com

            Some(EmailAddress {name: None,address: addr.to_string()})
        }
    }

    fn parse_references(field: Option<&String>) -> Vec<String> {
        match field {
            Some(field) => {field.split_whitespace().map(|s| s.trim_matches('<').trim_matches('>').to_string()).filter(|s| !s.is_empty()).collect()}
            None => Vec::new()
        }
    }

    fn extract_urls(text: &str) -> Vec<String> {
        // Some complex regex copied from AI
        let rgx = regex::Regex::new(r"https?://\S+|www\.\S+").unwrap();        
        rgx.find_iter(text).map(|m| m.as_str().to_string()).collect()
    }

    pub fn bytestr(raw_line: &Vec<u8>) -> String{
        raw_line.iter().map(|x| *x as char).collect::<String>()
    }

    pub fn parse_mailbox_name(line: &str) -> Option<String> {
        if line.contains('"') {
            let parts: Vec<&str> = line.split('"').collect();
            if parts.len() >= 2 {
                return Some(parts[1].to_string());
            }
        }
        None
    }

    pub fn parse_mail_flags(line: &str) -> Vec<String> {
        line.split_whitespace().map(|s| s.trim_matches('\\').to_string()).filter(|s| !s.is_empty()).collect()
    }
}
```

### `src/parsers/menus.rs`

- 4,792 bytes; 149 lines; SHA-256 `12452299b28e9d85e8c02a61ec51daa8d64363c1e74ffbe069ca0c890ff028fa`.

```rust
pub mod menus{
    use crate::parsers::models::models::{Mail, MailFolder};
    use std::collections::HashMap;

    // Sample Common Wordlist latter migh replace with a ML spam classifier
    const SPAM_TERMS: &[&str] = &["viagra","casino","lottery","you won","claim your prize","free money","act now","limited time"];
    const AUTOMATED_SENDERS: &[&str] = &["noreply@","no-reply@","donotreply@","notifications@","alerts@","mailer-daemon@"];

    #[derive(Debug, Clone, Default)]
    pub struct MailboxMenu {
        pub folders: HashMap<String, MailFolder>,
        pub current_folder: Option<String>,
    }

    impl MailboxMenu {
        pub fn new() -> Self {
            Self::default()
        }

        pub fn add_folder(&mut self, name: String) {
            self.folders.insert(name.clone(), MailFolder {name: name.clone(),mails: Vec::new(),unread_count: 0,total_count: 0});
        }

        pub fn get_folder(&self, name: &str) -> Option<&MailFolder> {
            self.folders.get(name)
        }

        pub fn get_folder_mut(&mut self, name: &str) -> Option<&mut MailFolder> {
            self.folders.get_mut(name)
        }

        pub fn add_mail_to_folder(&mut self, folder_name: &str, mail: Mail) {
            if let Some(folder) = self.get_folder_mut(folder_name) {
                folder.mails.push(mail);
                folder.total_count += 1;
            }
        }

        pub fn set_current_folder(&mut self, name: String) {
            if self.folders.contains_key(&name) {
                self.current_folder = Some(name);
            }
        }

        pub fn get_current_folder(&self) -> Option<&MailFolder> {
            self.current_folder.as_ref().and_then(|name| self.folders.get(name))
        }

        pub fn list_folders(&self) -> Vec<&str> {
            self.folders.keys().map(|s| s.as_str()).collect()
        }
    }

    pub fn parse_imap_folders(flist: &str) -> Vec<String> {
        flist.lines().filter_map(|line| {
            if line.contains('"') {
                let parts: Vec<&str> = line.split('"').collect();
                if parts.len() >= 2 {
                    Some(parts[1].to_string())
                } else {
                    None
                }
            } else {
                None
            }
        }).collect()
    }


    pub fn categorize_mail(mail: &Mail) -> MailCategory {
        let subject = mail.subject.as_deref().unwrap_or("");
        let from = mail.from.as_ref().map(|f| f.address.as_str()).unwrap_or("");
        let subject = subject.to_ascii_lowercase();
        let from = from.to_ascii_lowercase();

        let (mut s_spam,mut s_notif) = (0,0);

        for x in SPAM_TERMS {
            if subject.contains(x){
                s_spam += 3;
            }
        }

        for x in AUTOMATED_SENDERS {
            if from.contains(x) {
                s_notif += 3;
            }
        }

        if mail.in_reply_to.is_some() || subject.starts_with("re:") || subject.starts_with("fw:") || subject.starts_with("fwd:"){
            s_notif -= 1;
        }

        if s_spam >= 3 {
            MailCategory::Spam
        } else if s_notif >= 2 {
            MailCategory::Notifications
        } else {
            MailCategory::Inbox
        }
    }

    pub fn init_mailboxes() -> MailboxMenu {
        let mut menu = MailboxMenu::new();        
        menu.add_folder("Inbox".to_string());
        menu.add_folder("Sent".to_string());
        menu.add_folder("Drafts".to_string());
        menu.add_folder("Spam".to_string());
        menu.add_folder("Trash".to_string());
        menu.add_folder("Archive".to_string());
        menu.add_folder("Notifications".to_string());
        menu.set_current_folder("Inbox".to_string());        
        menu
    }

    pub fn parse_mailbox(raw: &str) -> MailboxMenu {
        let mut menu = init_mailboxes();
        let folders = parse_imap_folders(raw);
        for folder in folders {
            if !menu.folders.contains_key(&folder) {
                menu.add_folder(folder);
            }
        }
        
        menu
    }

    pub fn extract_menu_items(header: &str) -> Vec<String> {
        header.lines().filter(|line| line.contains(':')).map(|line| line.split(':').next().unwrap_or("").trim().to_string()).collect()
    }

    pub fn parse_folder_stats(raw: &str) -> Option<(String, usize, usize)> {
        let parts: Vec<&str> = raw.split_whitespace().collect();
        if parts.len() >= 3 {
            Some((parts[0].to_string(), parts[1].parse().ok().unwrap_or(0), parts[2].parse().ok().unwrap_or(0)))
        } else {
            None
        }
    }

    #[derive(Debug, Clone, Copy, PartialEq, Eq)]
    pub enum MailCategory {
        Inbox,
        Spam,
        Notifications,
        Promotions,
    }

}
```

### `src/parsers/mod.rs`

- 83 bytes; 5 lines; SHA-256 `7c869ddbfc469ed99ce62b3aa4058e600a84849495706233124038517267e6e1`.

```rust
pub mod mail;
pub mod attachments;
pub mod menus;
pub mod settings;
pub mod models;
```

### `src/parsers/models.rs`

- 3,350 bytes; 111 lines; SHA-256 `c161f29c50297b6707e6cde11ac7373e2bd9b2fd99d45e0d56d436c1a5659e19`.

```rust
pub mod models{
    use std::collections::HashMap;

    pub struct Placeholder;

    #[derive(Debug, Clone, Default)]
    pub struct Attachment {
        pub filename: String,
        pub content_type: String,
        pub size: usize,
        pub content_id: Option<String>,
        pub disposition: Option<String>,
        pub data: Option<Vec<u8>>,
    }

    #[derive(Debug, Clone, Default)]
    pub struct EmailAddress {
        pub name: Option<String>,
        pub address: String,
    }

    #[derive(Debug, Clone)]
    pub struct Mail{
        pub header: String,
        pub body: String,
        pub from: Option<EmailAddress>,
        pub to: Vec<EmailAddress>,
        pub cc: Vec<EmailAddress>,
        pub bcc: Vec<EmailAddress>,
        pub subject: Option<String>,
        pub date: Option<String>,
        pub message_id: Option<String>,
        pub attachments: Vec<Attachment>,
        pub urls: Vec<String>,
        pub in_reply_to: Option<String>,
        pub references: Vec<String>,
        pub headers: HashMap<String, String>,
        pub is_multipart: bool,
        pub content_type: Option<String>,
    }

    pub type MailBox = Vec<Mail>;

    #[derive(Debug, Clone)]
    pub struct MailFolder {
        pub name: String,
        pub mails: MailBox,
        pub unread_count: usize,
        pub total_count: usize,
    }

    impl Default for MailFolder {
        fn default() -> Self {
            Self {name: String::new(),mails: Vec::new(),unread_count: 0,total_count: 0}
        }
    }

    #[derive(Debug, Clone)]
    pub struct MailSettings {
        pub imap_server: String,
        pub imap_port: u16,
        pub imap_username: String,
        pub imap_password: String,
        pub imap_use_ssl: bool,
        pub smtp_server: String,
        pub smtp_port: u16,
        pub smtp_username: String,
        pub smtp_password: String,
        pub smtp_use_ssl: bool,
        pub default_signature: Option<String>,
        pub auto_check_interval: Option<u64>,
    }

    impl Default for MailSettings {
        fn default() -> Self {
            Self {imap_server: String::new(),imap_port: 993,imap_username: String::new(),imap_password: String::new(),imap_use_ssl: true,smtp_server: String::new(),smtp_port: 587,smtp_username: String::new(),smtp_password: String::new(),smtp_use_ssl: true,default_signature: None,auto_check_interval: None}
        }
    }

    impl Default for Mail{
        fn default() -> Self {
            Self { header: "".to_string(), body: "".to_string(),from: None,to: Vec::new(),cc: Vec::new(),bcc: Vec::new(),subject: None,date: None,message_id: None,attachments: Vec::new(),urls: Vec::new(),in_reply_to: None,references: Vec::new(),headers: HashMap::new(),is_multipart: false,content_type: None}
        }
    }

    impl Mail{
        pub fn new() -> Self{
            Self::default()
        }

        pub fn get_raw(&self,seperator: Option<&str>) -> String{
            self.header.clone() + if let Some(x) = seperator{x}else{""} + &self.body
        }

        pub fn has_attachments(&self) -> bool {
            !self.attachments.is_empty()
        }

        pub fn total_attachment_size(&self) -> usize {
            self.attachments.iter().map(|a| a.size).sum()
        }

        pub fn n_attachments(&self) -> usize{
            self.attachments.len()
        }
    }




}
```

### `src/parsers/settings.rs`

- 7,363 bytes; 161 lines; SHA-256 `37edd7da687a2dc2b33ca87a74b645b484f9e6abbfdde26922eb1be5790513b2`.

```rust
pub mod settings{
    use crate::parsers::models::models::MailSettings;
    use std::collections::HashMap;

    pub fn config_to_settings(config_content: &str) -> Result<MailSettings, String> {
        let mut ret = MailSettings::default();
        let mut buff = "";
        for line in config_content.lines() {
            let line = line.trim();
            if line.is_empty() || line.starts_with('#') {
                continue;
            }
            if line.starts_with('[') && line.ends_with(']') {
                buff = &line[1..line.len()-1];
                continue;
            }
            if let Some((k, v)) = line.split_once('=') {
                let key = k.trim();
                let value = v.trim();
                
                match buff {
                    "imap" => {
                        match key {
                            "server" => ret.imap_server = value.to_string(),
                            "port" => ret.imap_port = value.parse().unwrap_or(993),
                            "username" => ret.imap_username = value.to_string(),
                            "password" => ret.imap_password = value.to_string(),
                            "use_ssl" => ret.imap_use_ssl = value.parse().unwrap_or(true),
                            _ => {}
                        }
                    }
                    "smtp" => {
                        match key {
                            "server" => ret.smtp_server = value.to_string(),
                            "port" => ret.smtp_port = value.parse().unwrap_or(587),
                            "username" => ret.smtp_username = value.to_string(),
                            "password" => ret.smtp_password = value.to_string(),
                            "use_ssl" => ret.smtp_use_ssl = value.parse().unwrap_or(true),
                            _ => {}
                        }
                    }
                    "general" => {
                        match key {
                            "signature" => ret.default_signature = Some(value.to_string()),
                            "auto_check_interval" => ret.auto_check_interval = value.parse().ok(),
                            _ => {}
                        }
                    }
                    _ => {}
                }
            }
        }
        Ok(ret)
    }

    pub fn parse_env_settings() -> Result<MailSettings, String> {
        let mut ret = MailSettings::default();
        ret.imap_server = std::env::var("IMAP_SERVER").unwrap_or_default();
        ret.imap_port = std::env::var("IMAP_PORT").ok().and_then(|p| p.parse().ok()).unwrap_or(993);
        ret.imap_username = std::env::var("IMAP_USERNAME").unwrap_or_default();
        ret.imap_password = std::env::var("IMAP_PASSWORD").unwrap_or_default();
        ret.imap_use_ssl = std::env::var("IMAP_USE_SSL").ok().and_then(|s| s.parse().ok()).unwrap_or(true);
        ret.smtp_server = std::env::var("SMTP_SERVER").unwrap_or_default();
        ret.smtp_port = std::env::var("SMTP_PORT").ok().and_then(|p| p.parse().ok()).unwrap_or(587);
        ret.smtp_username = std::env::var("SMTP_USERNAME").unwrap_or_default();
        ret.smtp_password = std::env::var("SMTP_PASSWORD").unwrap_or_default();
        ret.smtp_use_ssl = std::env::var("SMTP_USE_SSL").ok().and_then(|s| s.parse().ok()).unwrap_or(true);
        ret.default_signature = std::env::var("DEFAULT_SIGNATURE").ok();
        ret.auto_check_interval = std::env::var("AUTO_CHECK_INTERVAL").ok().and_then(|s| s.parse().ok());
        Ok(ret)
    }

    pub fn parse_commandline_settings(args: &HashMap<String, String>) -> MailSettings {
        let mut settings = MailSettings::default();
        if let Some(server) = args.get("imap-server") {
            settings.imap_server = server.clone();
        }
        if let Some(port) = args.get("imap-port") {
            settings.imap_port = port.parse().unwrap_or(993);
        }
        if let Some(username) = args.get("imap-username") {
            settings.imap_username = username.clone();
        }
        if let Some(password) = args.get("imap-password") {
            settings.imap_password = password.clone();
        }
        if let Some(use_ssl) = args.get("imap-use-ssl") {
            settings.imap_use_ssl = use_ssl.parse().unwrap_or(true);
        }
        if let Some(server) = args.get("smtp-server") {
            settings.smtp_server = server.clone();
        }
        if let Some(port) = args.get("smtp-port") {
            settings.smtp_port = port.parse().unwrap_or(587);
        }
        if let Some(username) = args.get("smtp-username") {
            settings.smtp_username = username.clone();
        }
        if let Some(password) = args.get("smtp-password") {
            settings.smtp_password = password.clone();
        }
        if let Some(use_ssl) = args.get("smtp-use-ssl") {
            settings.smtp_use_ssl = use_ssl.parse().unwrap_or(true);
        }
        if let Some(signature) = args.get("signature") {
            settings.default_signature = Some(signature.clone());
        }
        if let Some(interval) = args.get("auto-check-interval") {
            settings.auto_check_interval = interval.parse().ok();
        }
        settings
    }

    pub fn validate_settings(settings: &MailSettings) -> Result<(), String> {
        if settings.imap_server.is_empty() {
            return Err("IMAP server is required".to_string());
        }
        if settings.imap_username.is_empty() {
            return Err("IMAP username is required".to_string());
        }
        if settings.imap_password.is_empty() {
            return Err("IMAP password is required".to_string());
        }
        if settings.smtp_server.is_empty() {
            return Err("SMTP server is required".to_string());
        }
        if settings.smtp_username.is_empty() {
            return Err("SMTP username is required".to_string());
        }
        if settings.smtp_password.is_empty() {
            return Err("SMTP password is required".to_string());
        }
        Ok(())
    }

    pub fn settings_to_config(settings: &MailSettings) -> String {
        let mut ret = String::new();
        ret.push_str("[imap]\n");
        ret.push_str(&format!("server = {}\n", settings.imap_server));
        ret.push_str(&format!("port = {}\n", settings.imap_port));
        ret.push_str(&format!("username = {}\n", settings.imap_username));
        ret.push_str(&format!("password = [REDACTED]", settings.imap_password));
        ret.push_str(&format!("use_ssl = {}\n", settings.imap_use_ssl));
        ret.push_str("\n");
        ret.push_str("[smtp]\n");
        ret.push_str(&format!("server = {}\n", settings.smtp_server));
        ret.push_str(&format!("port = {}\n", settings.smtp_port));
        ret.push_str(&format!("username = {}\n", settings.smtp_username));
        ret.push_str(&format!("password = [REDACTED]", settings.smtp_password));
        ret.push_str(&format!("use_ssl = {}\n", settings.smtp_use_ssl));
        ret.push_str("\n");
        ret.push_str("[general]\n");
        if let Some(signature) = &settings.default_signature {
            ret.push_str(&format!("signature = {}\n", signature));
        }
        if let Some(interval) = settings.auto_check_interval {
            ret.push_str(&format!("auto_check_interval = {}\n", interval));
        }
        ret
    }
}
```

### `src/protocol/IMAP.rs`

- 1,340 bytes; 49 lines; SHA-256 `71822d1527941db847451f76f116805416aff020591510edc9517a451de4f76c`.

```rust
pub mod imap{
    use std::error::Error;

use async_imap::Session;
use futures_util::TryStreamExt;
use tokio_native_tls::TlsConnector;

use crate::config::Config::EmailAccount;


    pub async fn connect(acc: &EmailAccount) -> Result<Session<tokio_native_tls::TlsStream<tokio::net::TcpStream>>,Box<dyn Error>>{
        let tcp = tokio::net::TcpStream::connect((acc.imap_server.as_str(),acc.imap_port)).await?;
        let connector = tokio_native_tls::native_tls::TlsConnector::new()?;
        let connector = TlsConnector::from(connector);
        let tls_stream = connector.connect(&acc.imap_server, tcp).await?;
        let mut client = async_imap::Client::new(tls_stream);
        let _ = client.read_response().await?;
        let session = client.login(&acc.username,acc.get_pass()).await.map_err(|e| e.0)?;
        Ok(session)
    }


    pub async fn get_mails(acc: &EmailAccount) -> Result<Vec<Vec<u8>>,Box<dyn Error>>{
        let mut sess = connect(acc).await?;
        sess.select("INBOX").await?;
        let messages = sess.fetch("1.*", "RFC822").await?;
        let messages: Vec<_> = messages.try_collect().await?;
        let mut ret = vec![];
        messages.iter().for_each(|x| {
            if let Some(y) = x.body(){
                ret.push(y.to_vec());
            }
        });
        Ok(ret)
    }

}












```

### `src/protocol/mod.rs`

- 40 bytes; 3 lines; SHA-256 `797dc6c7b16d6dc7e699245e95cfea3a944c5e3dd27bfeffad58912a353dfe08`.

```rust
pub mod SMTP;
pub mod POP;
pub mod IMAP;
```

### `src/protocol/POP.rs`

- 751 bytes; 26 lines; SHA-256 `c6c6299c7943ee376e062361ea1f1913757e1a11e988ad7b736c699677472d25`.

```rust
pub mod pop{

use std::error::Error;

use pop3_mail_client::{Pop3Client, Pop3ClientBuilder, Pop3ClientBuilderConnect, Pop3Connection};

use crate::config::Config::EmailAccount;


    pub async fn get_mails(acc: &EmailAccount) -> Result<Vec<Vec<u8>>,Box<dyn Error>>{
        let clnt = Pop3Client::builder();
        let clnt = clnt.username(&acc.address);
        let clnt = clnt.password(&acc.get_pass());
        let mut clnt = clnt.connect(Pop3Connection::new(&acc.pop3_server,acc.pop3_port))?;
        let messages = clnt.list()?;

        let mut ret = vec![];
        for m in messages.messages{
            let mut temp = vec![];
            clnt.retrieve(m.message_id,&mut temp)?;
            ret.push(temp);
        }
        Ok(ret)
    }

}
```

### `src/protocol/SMTP.rs`

- 701 bytes; 22 lines; SHA-256 `bf0e9c2fadc2860eb9c1d754343c0084b3aaef4598215ceb500632416281b198`.

```rust
pub mod smtp{
    use std::error::Error;
use lettre::Message;
    use lettre::SmtpTransport;
    use lettre::Transport;
use lettre::transport::smtp::authentication::Credentials;
use lettre::transport::smtp::response::Response;

use crate::config::Config::EmailAccount;

    pub fn send_mail(mail: &EmailAccount,recipient: &str,subj: &str,body: &str) -> Result<Response,Box<dyn Error>> {
        Ok(SmtpTransport::relay(&mail.smtp_server)?
        .port(mail.smtp_port)
        .credentials(mail.credentials.clone())
        .build()
        .send(&Message::builder()
        .from(mail.address.parse()?)
        .to(recipient.parse()?)
        .subject(subj)
        .body(body.to_owned())?)?)
    }
}
```

### `src/tui/app.rs`

- 16,074 bytes; 388 lines; SHA-256 `7e1eb47769ff85e268e99e5d7ee3432ceed22a6d0833ef87c9e11862aa28274c`.

```rust
pub mod app{
    use ratatui::style::Color;
use serde::{Deserialize, Serialize};
use serde_json::de::SliceRead;

use crate::{config::Config::{Config, EmailAccount}, data::DB::db::Database};


    #[derive(Debug)]
    pub struct App{
        pub email_conf: EmailAccount,
        pub db: Database,
        pub settings: Config
    }

    impl App{
        pub fn new(email_conf:EmailAccount,db:Database,settings:Config) -> Self{
            Self { email_conf, db, settings }
        }

        pub async fn run<B: ratatui::backend::Backend>(&mut self, terminal: &mut ratatui::Terminal<B>) -> Result<(), Box<dyn std::error::Error>> {
            use crate::tui::input::input::{handle_input, should_continue};
            use crossterm::{execute, terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen}};

            enable_raw_mode()?;
            execute!(std::io::stdout(), EnterAlternateScreen)?;

            let mut ui_state = crate::tui::ui::ui::UiState::default();

            // Initialize database and load folders
            let mut account_id: Option<u64> = None;
            
            if let Ok(account) = self.db.get_account_by_email(&self.email_conf.address) {
                if let Some(acc) = account {
                    if let Ok(folders) = self.db.get_folders_by_account(acc.id.unwrap_or(0)) {
                        ui_state.folders = folders;
                    }
                    account_id = acc.id;
                } else {
                    // Create account if it doesn't exist
                    let new_account = crate::data::DB::db::Account {
                        id: None,
                        email_address: self.email_conf.address.clone(),
                        provider: "custom".to_string(),
                        username: self.email_conf.username.clone(),
                        imap_server: self.email_conf.imap_server.clone(),
                        imap_port: self.email_conf.imap_port,
                        smtp_server: self.email_conf.smtp_server.clone(),
                        smtp_port: self.email_conf.smtp_port,
                        auth_type: "password".to_string(),
                    };
                    if let Ok(new_account_id) = self.db.create_account(&new_account) {
                        // Create default folders
                        let default_folders = vec![
                            ("INBOX", "inbox"),
                            ("Sent", "sent"),
                            ("Drafts", "drafts"),
                            ("Trash", "trash"),
                            ("Spam", "spam"),
                        ];
                        for (name, folder_type) in default_folders {
                            let folder = crate::data::DB::db::Folder {
                                id: None,
                                account_id: new_account_id,
                                name: name.to_string(),
                                remote_id: name.to_string(),
                                folder_type: folder_type.to_string(),
                                uid_validity: None,
                                uid_next: None,
                            };
                            let _ = self.db.create_folder(&folder);
                        }
                        if let Ok(folders) = self.db.get_folders_by_account(new_account_id) {
                            ui_state.folders = folders;
                        }
                        account_id = Some(new_account_id);
                    }
                }
            }

            // Fetch emails from IMAP if account exists
            if let Some(acc_id) = account_id {
                if let Ok(folders) = self.db.get_folders_by_account(acc_id) {
                    if let Some(inbox) = folders.iter().find(|f| f.name == "INBOX") {
                        let folder_id = inbox.id.unwrap_or(0);
                        // Try to fetch emails from IMAP
                        if let Ok(raw_emails) = crate::protocol::IMAP::imap::get_mails(&self.email_conf).await {
                            for raw_email in raw_emails {
                                // Parse the raw email (parse_mail expects Vec<Vec<u8>>, so wrap it)
                                let email_vec = vec![raw_email];
                                let parsed_emails = crate::parsers::mail::mail::parse_mail(&email_vec);
                                if let Some(parsed) = parsed_emails.first() {
                                    let sender = parsed.from.as_ref().map(|e| e.address.clone()).unwrap_or_else(|| "Unknown".to_string());
                                    let message_id = parsed.message_id.clone().unwrap_or_else(|| uuid::Uuid::new_v4().to_string());
                                    
                                    let email = crate::data::DB::db::Email {
                                        id: None,
                                        account_id: acc_id,
                                        folder_id,
                                        thread_id: None,
                                        message_id,
                                        sender,
                                        subject: parsed.subject.clone(),
                                        body_text: Some(parsed.body.clone()),
                                        body_html: None,
                                        received_at: Some(chrono::Utc::now()),
                                        sent_at: None,
                                        is_read: false,
                                        is_starred: false,
                                        is_deleted: false,
                                        is_draft: false,
                                        is_replied: false,
                                        is_forwarded: false,
                                        remote_uid: None,
                                        in_reply_to: parsed.in_reply_to.clone(),
                                        references_header: if parsed.references.is_empty() { None } else { Some(parsed.references.join(",")) },
                                    };
                                    let _ = self.db.create_email(&email);
                                }
                            }
                            // Reload emails from database
                            if let Ok(emails) = self.db.get_emails_by_folder(folder_id, Some(50), Some(0)) {
                                ui_state.emails = emails;
                            }
                        }
                    }
                }
            }

            let result = self.event_loop(terminal, &mut ui_state).await;

            disable_raw_mode()?;
            execute!(std::io::stdout(), LeaveAlternateScreen)?;

            result
        }

        async fn event_loop<B: ratatui::backend::Backend>(
            &mut self,
            terminal: &mut ratatui::Terminal<B>,
            ui_state: &mut crate::tui::ui::ui::UiState,
        ) -> Result<(), Box<dyn std::error::Error>> {
            use crate::tui::ui::ui::draw;
            use crate::tui::input::input::{handle_input, should_continue};
            use crossterm::event;

            loop {
                terminal.draw(|f| draw(f, self, ui_state))?;

                if event::poll(std::time::Duration::from_millis(100))? {
                    let action = handle_input(ui_state);
                    
                    // Handle actions that require database operations
                    match action {
                        crate::tui::input::input::InputAction::Select => {
                            if ui_state.current_view == crate::tui::ui::ui::CurrentView::EmailList {
                                if let Some(folder) = ui_state.folders.get(ui_state.selected_folder) {
                                    if let Ok(emails) = self.db.get_emails_by_folder(folder.id.unwrap_or(0), Some(50), Some(0)) {
                                        ui_state.emails = emails;
                                        ui_state.selected_email = 0;
                                    }
                                }
                            }
                        }
                        crate::tui::input::input::InputAction::MarkRead => {
                            if let Some(ref email) = ui_state.current_email {
                                if let Some(id) = email.id {
                                    let _ = self.db.update_email_read_status(id, true);
                                }
                            }
                        }
                        crate::tui::input::input::InputAction::Star => {
                            if let Some(ref email) = ui_state.current_email {
                                if let Some(id) = email.id {
                                    let _ = self.db.update_email_starred(id, true);
                                }
                            }
                        }
                        _ => {}
                    }

                    if !should_continue(action) {
                        break;
                    }
                }
            }

            Ok(())
        }
    }


 #[derive(Debug, Clone,Copy,PartialEq, Eq,Hash,Deserialize,Serialize)]
pub enum MyColor {
    Black,
    Red,
    Green,
    Yellow,
    Blue,
    Magenta,
    Cyan,
    White,
    BrightBlack,
    BrightRed,
    BrightGreen,
    BrightYellow,
    BrightBlue,
    BrightMagenta,
    BrightCyan,
    BrightWhite,
    RGB(u8,u8,u8)
}


pub enum Color_channel{
    R,G,B
}


impl MyColor{
    pub fn new(r:u8,g:u8,b:u8) -> Self{
        Self::RGB(r, g, b)
    }

    pub fn rgb_str(&self) -> String{
        match self{
    MyColor::Black => format!("{:02X}{:02X}{:02X}",0,0,0),
    MyColor::Red => format!("{:02X}{:02X}{:02X}",125,0,0),
    MyColor::Green => format!("{:02X}{:02X}{:02X}",0,125,0),
    MyColor::Yellow => format!("{:02X}{:02X}{:02X}",181, 165, 54),
    MyColor::Blue => format!("{:02X}{:02X}{:02X}",0,0,125),
    MyColor::Magenta => format!("{:02X}{:02X}{:02X}",76, 51, 102),
    MyColor::Cyan => format!("{:02X}{:02X}{:02X}",44, 167, 184),
    MyColor::White => format!("{:02X}{:02X}{:02X}",212, 210, 195),
    MyColor::BrightBlack => format!("{:02X}{:02X}{:02X}",33,33,33),
    MyColor::BrightRed => format!("{:02X}{:02X}{:02X}",255,0,0),
    MyColor::BrightGreen => format!("{:02X}{:02X}{:02X}",0,255,0),
    MyColor::BrightYellow => format!("{:02X}{:02X}{:02X}",255,230,0),
    MyColor::BrightBlue => format!("{:02X}{:02X}{:02X}",0,0,255),
    MyColor::BrightMagenta => format!("{:02X}{:02X}{:02X}",123, 0, 255),
    MyColor::BrightCyan => format!("{:02X}{:02X}{:02X}",0, 218, 247),
    MyColor::BrightWhite => format!("{:02X}{:02X}{:02X}",255,255,255),
    MyColor::RGB(r,g,b) => format!("{:02X}{:02X}{:02X}",r,g,b)
        }
    }

    pub fn get_rgb(&self) -> (u8,u8,u8){
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };
        (r,g,b)
    }

    

        pub fn channel(&self, chan:Color_channel) -> u8 {
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };

        match chan {
            Color_channel::R => r,
            Color_channel::G => g,
            Color_channel::B => b,
        }
    }

    pub fn with_channel(&self,chan:Color_channel,v:u8) -> MyColor{
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };

        match chan {
            Color_channel::R => MyColor::RGB(v,g,b),
            Color_channel::G => MyColor::RGB(r,v,b),
            Color_channel::B => MyColor::RGB(r,g,v),
        }
    }

    pub fn to_color(&self) -> Color{
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };
        Color::Rgb(r, g, b)
    }


}


impl From<String> for MyColor{
    fn from(value: String) -> Self {
        let (r,g,b) = (&value[..2],&value[2..4],&value[4..6]);
        let (r,g,b) = (u8::from_str_radix(r, 16).unwrap(),u8::from_str_radix(g, 16).unwrap(),u8::from_str_radix(b, 16).unwrap());
        match (r,g,b) {
            (0,0,0) => MyColor::Black,
            (125,0,0) => MyColor::Red,
            (0,125,0) => MyColor::Green,
            (181,165,54) => MyColor::Yellow,
            (0,0,125) => MyColor::Blue,
            (76,51,102) => MyColor::Magenta,
            (44,167,184) => MyColor::Cyan,
            (212,210,195) => MyColor::White,
            (33,33,33) => MyColor::BrightBlack,
            (255,0,0) => MyColor::BrightRed,
            (0,255,0) => MyColor::BrightGreen,
            (255,230,0) => MyColor::BrightYellow,
            (0,0,255) => MyColor::BrightBlue,
            (123,0,255) => MyColor::BrightMagenta,
            (0,218,247) => MyColor::BrightCyan,
            (255,255,255) => MyColor::BrightWhite,
            _ => MyColor::RGB(r, g, b)
        }
         
    }

}


   



}
```

### `src/tui/input.rs`

- 4,393 bytes; 106 lines; SHA-256 `02619093a39e8a7d2009406eb320be6052b52238e9accffc54722f242534a6fc`.

```rust
pub mod input{
    use crossterm::event::{self, Event, KeyCode, KeyEvent, KeyModifiers};
    use crate::tui::ui::ui::{CurrentView, UiState};
    use crate::data::DB::db::Email;

    pub enum InputAction {
        Quit,
        NavigateUp,
        NavigateDown,
        Select,
        Back,
        ScrollUp,
        ScrollDown,
        MarkRead,
        Star,
        None,
    }

    pub fn handle_input(ui_state: &mut UiState) -> InputAction {
        if let Event::Key(key) = event::read().unwrap() {
            match ui_state.current_view {
                CurrentView::FolderList => {
                    match key.code {
                        KeyCode::Up | KeyCode::Char('k') => {
                            if ui_state.selected_folder > 0 {
                                ui_state.selected_folder -= 1;
                            }
                            InputAction::NavigateUp
                        }
                        KeyCode::Down | KeyCode::Char('j') => {
                            if ui_state.selected_folder < ui_state.folders.len().saturating_sub(1) {
                                ui_state.selected_folder += 1;
                            }
                            InputAction::NavigateDown
                        }
                        KeyCode::Enter => {
                            ui_state.current_view = CurrentView::EmailList;
                            InputAction::Select
                        }
                        KeyCode::Char('q') => InputAction::Quit,
                        _ => InputAction::None,
                    }
                }
                CurrentView::EmailList => {
                    match key.code {
                        KeyCode::Up | KeyCode::Char('k') => {
                            if ui_state.selected_email > 0 {
                                ui_state.selected_email -= 1;
                            }
                            InputAction::NavigateUp
                        }
                        KeyCode::Down | KeyCode::Char('j') => {
                            if ui_state.selected_email < ui_state.emails.len().saturating_sub(1) {
                                ui_state.selected_email += 1;
                            }
                            InputAction::NavigateDown
                        }
                        KeyCode::Enter => {
                            if let Some(email) = ui_state.emails.get(ui_state.selected_email) {
                                ui_state.current_email = Some(email.clone());
                                ui_state.current_view = CurrentView::EmailDetail;
                                ui_state.scroll = 0;
                            }
                            InputAction::Select
                        }
                        KeyCode::Esc => {
                            ui_state.current_view = CurrentView::FolderList;
                            InputAction::Back
                        }
                        KeyCode::Char('q') => InputAction::Quit,
                        _ => InputAction::None,
                    }
                }
                CurrentView::EmailDetail => {
                    match key.code {
                        KeyCode::Up | KeyCode::Char('k') => {
                            if ui_state.scroll > 0 {
                                ui_state.scroll -= 1;
                            }
                            InputAction::ScrollUp
                        }
                        KeyCode::Down | KeyCode::Char('j') => {
                            ui_state.scroll += 1;
                            InputAction::ScrollDown
                        }
                        KeyCode::Esc => {
                            ui_state.current_view = CurrentView::EmailList;
                            ui_state.current_email = None;
                            InputAction::Back
                        }
                        KeyCode::Char('r') => InputAction::MarkRead,
                        KeyCode::Char('s') => InputAction::Star,
                        KeyCode::Char('q') => InputAction::Quit,
                        _ => InputAction::None,
                    }
                }
            }
        } else {
            InputAction::None
        }
    }

    pub fn should_continue(action: InputAction) -> bool {
        !matches!(action, InputAction::Quit)
    }
}
```

### `src/tui/mod.rs`

- 39 bytes; 3 lines; SHA-256 `0ad11a7c818e3454b90481fc01eaeb7b792a72dd7f1ed473ddcae9935f5f4473`.

```rust
pub mod ui;
pub mod input;
pub mod app;
```

### `src/tui/ui.rs`

- 9,176 bytes; 255 lines; SHA-256 `ca3e32d7b35aa02173768a7c11e90084b6d22e133f301cf289ab874cbc1c55a0`.

```rust
pub mod ui{
    use ratatui::{
        layout::{Alignment, Constraint, Direction, Layout, Rect},
        style::{Color, Modifier, Style},
        text::{Line, Span, Text},
        widgets::{
            Block, Borders, List, ListItem, Paragraph, Wrap,
        },
        Frame,
    };
    use crate::tui::app::app::App;
    use crate::data::DB::db::{Email, Folder};

    #[derive(PartialEq)]
    pub enum CurrentView {
        FolderList,
        EmailList,
        EmailDetail,
    }

    pub struct UiState {
        pub current_view: CurrentView,
        pub selected_folder: usize,
        pub selected_email: usize,
        pub folders: Vec<Folder>,
        pub emails: Vec<Email>,
        pub current_email: Option<Email>,
        pub scroll: usize,
    }

    impl Default for UiState {
        fn default() -> Self {
            Self {
                current_view: CurrentView::FolderList,
                selected_folder: 0,
                selected_email: 0,
                folders: Vec::new(),
                emails: Vec::new(),
                current_email: None,
                scroll: 0,
            }
        }
    }

    pub fn draw(f: &mut Frame, app: &App, ui_state: &mut UiState) {
        let size = f.area();
        
        // Main layout
        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .margin(1)
            .constraints(
                [
                    Constraint::Length(3), // Header
                    Constraint::Min(0),    // Main content
                    Constraint::Length(3),  // Footer
                ]
                .as_ref(),
            )
            .split(size);

        // Header
        draw_header(f, chunks[0], app);

        // Main content area
        let main_chunks = Layout::default()
            .direction(Direction::Horizontal)
            .constraints(
                [
                    Constraint::Percentage(25), // Sidebar (folders)
                    Constraint::Percentage(75), // Main content
                ]
                .as_ref(),
            )
            .split(chunks[1]);

        // Folder sidebar
        draw_folders(f, main_chunks[0], app, ui_state);

        // Main content based on current view
        match ui_state.current_view {
            CurrentView::EmailList => {
                draw_email_list(f, main_chunks[1], app, ui_state);
            }
            CurrentView::EmailDetail => {
                draw_email_detail(f, main_chunks[1], app, ui_state);
            }
            CurrentView::FolderList => {
                draw_email_list(f, main_chunks[1], app, ui_state);
            }
        }

        // Footer
        draw_footer(f, chunks[2], app, ui_state);
    }

    fn draw_header(f: &mut Frame, area: Rect, app: &App) {
        let title = Line::from(vec![
            Span::styled("RaieLZ", Style::default().fg(Color::Cyan).add_modifier(Modifier::BOLD)),
            Span::raw(" - "),
            Span::styled(&app.email_conf.address, Style::default().fg(Color::White)),
        ]);

        let header = Paragraph::new(title)
            .alignment(Alignment::Center)
            .block(
                Block::default()
                    .borders(Borders::ALL)
                    .border_style(Style::default().fg(app.settings.colors[4].to_color()))
                    .title("Header"),
            );

        f.render_widget(header, area);
    }

    fn draw_folders(f: &mut Frame, area: Rect, app: &App, ui_state: &UiState) {
        let folder_items: Vec<ListItem> = ui_state
            .folders
            .iter()
            .enumerate()
            .map(|(i, folder)| {
                let style = if i == ui_state.selected_folder {
                    Style::default()
                        .fg(app.settings.colors[0].to_color())
                        .add_modifier(Modifier::BOLD)
                } else {
                    Style::default().fg(app.settings.colors[2].to_color())
                };
                ListItem::new(folder.name.clone()).style(style)
            })
            .collect();

        let folders = List::new(folder_items)
            .block(
                Block::default()
                    .borders(Borders::ALL)
                    .border_style(Style::default().fg(app.settings.colors[4].to_color()))
                    .title("Folders"),
            )
            .highlight_style(Style::default().add_modifier(Modifier::REVERSED));

        f.render_widget(folders, area);
    }

    fn draw_email_list(f: &mut Frame, area: Rect, app: &App, ui_state: &mut UiState) {
        let email_items: Vec<ListItem> = ui_state
            .emails
            .iter()
            .enumerate()
            .map(|(i, email)| {
                let subject = email.subject.as_deref().unwrap_or("(No Subject)");
                let sender = &email.sender;
                let date = email
                    .received_at
                    .map(|d| d.format("%Y-%m-%d").to_string())
                    .unwrap_or_else(|| "Unknown".to_string());
                
                let style = if i == ui_state.selected_email {
                    Style::default()
                        .fg(app.settings.colors[0].to_color())
                        .add_modifier(Modifier::BOLD)
                } else {
                    Style::default()
                        .fg(app.settings.colors[2].to_color())
                        .add_modifier(if email.is_read { Modifier::empty() } else { Modifier::BOLD })
                };

                let content = format!("{} | {} | {}", date, sender, subject);
                ListItem::new(content).style(style)
            })
            .collect();

        let email_list = List::new(email_items)
            .block(
                Block::default()
                    .borders(Borders::ALL)
                    .border_style(Style::default().fg(app.settings.colors[4].to_color()))
                    .title("Emails"),
            )
            .highlight_style(Style::default().add_modifier(Modifier::REVERSED));

        f.render_widget(email_list, area);
    }

    fn draw_email_detail(f: &mut Frame, area: Rect, app: &App, ui_state: &mut UiState) {
        if let Some(email) = &ui_state.current_email {
            let subject = email.subject.as_deref().unwrap_or("(No Subject)");
            let sender = &email.sender;
            let date = email
                .received_at
                .map(|d| d.format("%Y-%m-%d %H:%M:%S").to_string())
                .unwrap_or_else(|| "Unknown".to_string());
            
            let body = email.body_text.as_deref().unwrap_or("(No body content)");

            let mut text = Text::default();
            text.push_line(Line::from(vec![
                Span::styled("Subject: ", Style::default().fg(Color::Cyan)),
                Span::styled(subject, Style::default().fg(Color::White)),
            ]));
            text.push_line(Line::from(vec![
                Span::styled("From: ", Style::default().fg(Color::Cyan)),
                Span::styled(sender, Style::default().fg(Color::White)),
            ]));
            text.push_line(Line::from(vec![
                Span::styled("Date: ", Style::default().fg(Color::Cyan)),
                Span::styled(&date, Style::default().fg(Color::White)),
            ]));
            text.push_line(Line::from(""));
            text.push_line(Line::from(body));

            let paragraph = Paragraph::new(text)
                .block(
                    Block::default()
                        .borders(Borders::ALL)
                        .border_style(Style::default().fg(app.settings.colors[4].to_color()))
                        .title("Email Detail"),
                )
                .wrap(Wrap { trim: true })
                .scroll((ui_state.scroll as u16, 0));

            f.render_widget(paragraph, area);
        } else {
            let paragraph = Paragraph::new("No email selected")
                .block(
                    Block::default()
                        .borders(Borders::ALL)
                        .border_style(Style::default().fg(app.settings.colors[4].to_color()))
                        .title("Email Detail"),
                )
                .alignment(Alignment::Center);

            f.render_widget(paragraph, area);
        }
    }

    fn draw_footer(f: &mut Frame, area: Rect, app: &App, ui_state: &UiState) {
        let help_text = match ui_state.current_view {
            CurrentView::FolderList => "↑↓: Navigate | Enter: Select Folder | q: Quit",
            CurrentView::EmailList => "↑↓: Navigate | Enter: View Email | q: Quit | Esc: Back",
            CurrentView::EmailDetail => "↑↓: Scroll | q: Quit | Esc: Back | r: Mark Read | s: Star",
        };

        let footer = Paragraph::new(help_text)
            .alignment(Alignment::Center)
            .block(
                Block::default()
                    .borders(Borders::ALL)
                    .border_style(Style::default().fg(app.settings.colors[4].to_color()))
                    .title("Help"),
            );

        f.render_widget(footer, area);
    }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 66,760 bytes; 2,619 lines; SHA-256 `0d4a1306aa72d0ef77e10e422cf9ac50b61cafedd8d94b1dadb7f9e23f7c0371`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "RaieLZ"
version = "0.1.0"
dependencies = [
 "anyhow",
 "async-imap",
 "chrono",
 "crossterm 0.29.0",
 "futures-util",
 "lettre",
 "mail-parser",
 "mysql",
 "pop3-mail-client",
 "ratatui",
 "regex",
 "serde",
 "serde_json",
 "tokio",
 "tokio-native-tls",
 "uuid",
]

[[package]]
name = "adler2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"

[[package]]
name = "aho-corasick"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
dependencies = [
 "memchr",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "android_system_properties"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae221649c9976a6f6c56ae1facf410f3ddb33cc661c4b7b61020a912d4237fbc"
dependencies = [
 "libc",
]

[[package]]
name = "anyhow"
version = "1.0.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "330a5ed07fa54e4702c9d6c4174f74427fc0ef6e214bbd677ae50a5099946470"

[[package]]
name = "async-channel"
version = "1.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "81953c529336010edd6d8e358f886d9581267795c61b19475b71314bffa46d35"
dependencies = [
 "concurrent-queue",
 "event-listener 2.5.3",
 "futures-core",
]

[[package]]
name = "async-channel"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "924ed96dd52d1b75e9c1a3e6275715fd320f5f9439fb5a4a11fa51f4221158d2"
dependencies = [
 "concurrent-queue",
 "event-listener-strategy",
 "futures-core",
 "pin-project-lite",
]

[[package]]
name = "async-compression"
version = "0.4.43"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3976abdc8fe7d1133d43d304afd42abdf5bc3e1319d263d223bde07b5efc4be8"
dependencies = [
 "compression-codecs",
 "compression-core",
 "pin-project-lite",
 "tokio",
]

[[package]]
name = "async-imap"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9a6728e0f7931b36d725ac234fcb02539e9f7888dbeaaa8a18d9ea5792181570"
dependencies = [
 "async-channel 2.5.0",
 "async-compression",
 "base64 0.22.1",
 "bytes",
 "chrono",
 "futures",
 "imap-proto",
 "log",
 "nom 7.1.3",
 "pin-project",
 "pin-utils",
 "self_cell",
 "stop-token",
 "thiserror 1.0.69",
 "tokio",
]

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "base64"
version = "0.22.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"

[[package]]
name = "base64"
version = "0.23.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac07cdecf99051d9a5238b80f35af32cdeba5b336e55d957b318b50137e18da5"

[[package]]
name = "bitflags"
version = "2.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b588b76d00fde79687d7646a9b5bdf3cc0f655e0bbd080335a95d7e96f3587da"
dependencies = [
 "serde_core",
]

[[package]]
name = "block-buffer"
version = "0.10.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3078c7629b62d3f0439517fa394996acacc5cbc91c5a20d8c658e77abd503a71"
dependencies = [
 "generic-array",
]

[[package]]
name = "btoi"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9dd6407f73a9b8b6162d8a2ef999fe6afd7cc15902ebf42c5cd296addf17e0ad"
dependencies = [
 "num-traits",
]

[[package]]
name = "bufstream"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "40e38929add23cdf8a366df9b0e088953150724bcbe5fc330b0d8eb3b328eec8"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

[[package]]
name = "byteorder"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fd0f2584146f6f2ef48085050886acf353beff7305ebd1ae69500e27c67f64b"

[[package]]
name = "bytes"
version = "1.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc652a48c352aef3ea3aed32080501cf3ef6ed5da78602a020c991775b0aff04"

[[package]]
name = "cassowary"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df8670b8c7b9dae1793364eafadf7239c40d669904660c5960d74cfd80b46a53"

[[package]]
name = "castaway"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dec551ab6e7578819132c713a93c022a05d60159dc86e7a7050223577484c55a"
dependencies = [
 "rustversion",
]

[[package]]
name = "cc"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d262e149917187838d5b42777c8253bcb64500067342904e7d429499a6f277e"
dependencies = [
 "find-msvc-tools",
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "chrono"
version = "0.4.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aa79e62e7697b8e29b513a68abacf485adcd1fe8284a4316c5ae868e6633327"
dependencies = [
 "iana-time-zone",
 "js-sys",
 "num-traits",
 "serde",
 "wasm-bindgen",
 "windows-link",
]

[[package]]
name = "compact_str"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7fd622ebbb56a5b2ccb651b32b911cdeb2a9b4b11776b2473bf26a26a286244e"
dependencies = [
 "castaway",
 "cfg-if",
 "itoa",
 "rustversion",
 "ryu",
 "static_assertions",
]

[[package]]
name = "compression-codecs"
version = "0.4.38"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce2548391e9c1929c21bf6aa2680af86fe4c1b33e6cea9ac1cfeec0bd11218cf"
dependencies = [
 "compression-core",
 "flate2",
]

[[package]]
name = "compression-core"
version = "0.4.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc14f565cf027a105f7a44ccf9e5b424348421a1d8952a8fc9d499d313107789"

[[package]]
name = "concurrent-queue"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4ca0197aee26d1ae37445ee532fefce43251d24cc7c166799f4d46817f1d3973"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "convert_case"
version = "0.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "633458d4ef8c78b72454de2d54fd6ab2e60f9e02be22f3c6104cdc8a4e0fceb9"
dependencies = [
 "unicode-segmentation",
]

[[package]]
name = "core-foundation"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91e195e091a93c46f7102ec7818a2aa394e1e1771c3ab4825963fa03e45afb8f"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "core-foundation"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b2a6cd9ae233e7f62ba4e9353e81a88df7fc8a5987b8d445b4d90c879bd156f6"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "core-foundation-sys"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"

[[package]]
name = "cpufeatures"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
dependencies = [
 "libc",
]

[[package]]
name = "crc32fast"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9481c1c90cbf2ac953f07c8d4a58aa3945c425b7185c9154d67a65e4230da511"
dependencies = [
 "cfg-if",
]

[[package]]
name = "crossbeam-queue"
version = "0.3.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "803d13fb3b09d88be9f4dbc29062c66b19bf7170867ceb746d2a8689bf6c7a26"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.22"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "61803da095bee82a81bb1a452ecc25d3b2f1416d1897eb86430c6159ef717c17"

[[package]]
name = "crossterm"
version = "0.28.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "829d955a0bb380ef178a640b91779e3987da38c9aea133b20614cfed8cdea9c6"
dependencies = [
 "bitflags",
 "crossterm_winapi",
 "mio",
 "parking_lot",
 "rustix 0.38.44",
 "signal-hook",
 "signal-hook-mio",
 "winapi",
]

[[package]]
name = "crossterm"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d8b9f2e4c67f833b660cdb0a3523065869fb35570177239812ed4c905aeff87b"
dependencies = [
 "bitflags",
 "crossterm_winapi",
 "derive_more",
 "document-features",
 "mio",
 "parking_lot",
 "rustix 1.1.4",
 "serde",
 "signal-hook",
 "signal-hook-mio",
 "winapi",
]

[[package]]
name = "crossterm_winapi"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "acdd7c62a3665c7f6830a51635d9ac9b23ed385797f70a83bb8bafe9c572ab2b"
dependencies = [
 "winapi",
]

[[package]]
name = "crypto-common"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
dependencies = [
 "generic-array",
 "typenum",
]

[[package]]
name = "darling"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "25ae13da2f202d56bd7f91c25fba009e7717a1e4a1cc98a76d844b65ae912e9d"
dependencies = [
 "darling_core 0.23.0",
 "darling_macro 0.23.0",
]

[[package]]
name = "darling"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88490bf1b990d87eaaa7ac8aa887f629a08e7359765b4911faf63c3763347d23"
dependencies = [
 "darling_core 0.24.0",
 "darling_macro 0.24.0",
]

[[package]]
name = "darling_core"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9865a50f7c335f53564bb694ef660825eb8610e0a53d3e11bf1b0d3df31e03b0"
dependencies = [
 "ident_case",
 "proc-macro2",
 "quote",
 "strsim",
 "syn 2.0.119",
]

[[package]]
name = "darling_core"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "084e274f91c482280130e1e34e0b8d6e66776a060d7b6de7b84289ca778868c4"
dependencies = [
 "ident_case",
 "proc-macro2",
 "quote",
 "strsim",
 "syn 3.0.3",
]

[[package]]
name = "darling_macro"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3984ec7bd6cfa798e62b4a642426a5be0e68f9401cfc2a01e3fa9ea2fcdb8d"
dependencies = [
 "darling_core 0.23.0",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "darling_macro"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68f5792fa0d41cd2325ce0ffa64f0a340eaebd4971a3a0c5e1ffd2cc488a355e"
dependencies = [
 "darling_core 0.24.0",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "derive_more"
version = "2.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d751e9e49156b02b44f9c1815bcb94b984cdcc4396ecc32521c739452808b134"
dependencies = [
 "derive_more-impl",
]

[[package]]
name = "derive_more-impl"
version = "2.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "799a97264921d8623a957f6c3b9011f3b5492f557bbb7a5a19b7fa6d06ba8dcb"
dependencies = [
 "convert_case",
 "proc-macro2",
 "quote",
 "rustc_version",
 "syn 2.0.119",
]

[[package]]
name = "derive_utils"
version = "0.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "362f47930db19fe7735f527e6595e4900316b893ebf6d48ad3d31be928d57dd6"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "digest"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ed9a281f7bc9b7576e61468ba615a66a5c8cfdff42420a70aa82701a3b1e292"
dependencies = [
 "block-buffer",
 "crypto-common",
]

[[package]]
name = "displaydoc"
version = "0.2.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6232dd377dcc64799954cbd3a9bb882e9cdc1308ccd87b1c098f1fb2eaf82a8"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "document-features"
version = "0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d4b8a88685455ed29a21542a33abd9cb6510b6b129abadabdcef0f4c55bc8f61"
dependencies = [
 "litrs",
]

[[package]]
name = "either"
version = "1.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e5e8f6c15a24b9a3ee5efec809ccd006d3b30e8b3bb63c39af737c7f87daa1d"

[[package]]
name = "email-encoding"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "420b9da095f052ea597503e39073b5b3c522f7db933fbac202d91d24492693fd"
dependencies = [
 "base64 0.23.1",
 "memchr",
]

[[package]]
name = "email_address"
version = "0.2.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e079f19b08ca6239f47f8ba8509c11cf3ea30095831f7fed61441475edd8c449"

[[package]]
name = "equivalent"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "877a4ace8713b0bcf2a4e7eec82529c029f1d0619886d18145fea96c3ffe5c0f"

[[package]]
name = "errno"
version = "0.3.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "39cab71617ae0d63f51a36d69f866391735b51691dbda63cf6f96d042b63efeb"
dependencies = [
 "libc",
 "windows-sys 0.61.2",
]

[[package]]
name = "event-listener"
version = "2.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0206175f82b8d6bf6652ff7d71a1e27fd2e4efde587fd368662814d6ec1d9ce0"

[[package]]
name = "event-listener"
version = "5.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a23add41df1562121a9393cb065eab5146a1242410f23a644851e90cfd669d2"
dependencies = [
 "parking",
 "pin-project-lite",
]

[[package]]
name = "event-listener-strategy"
version = "0.5.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8be9f3dfaaffdae2972880079a491a1a8bb7cbed0b8dd7a347f668b4150a3b93"
dependencies = [
 "event-listener 5.4.2",
 "pin-project-lite",
]

[[package]]
name = "fastrand"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"

[[package]]
name = "find-msvc-tools"
version = "0.1.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "26b73573e6edcd2af0cdf47bd6cb58f0b3839491263c314eaad1ccf24430e1de"

[[package]]
name = "flate2"
version = "1.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "843fba2746e448b37e26a819579957415c8cef339bf08564fe8b7ddbd959573c"
dependencies = [
 "crc32fast",
 "libz-sys",
 "miniz_oxide",
]

[[package]]
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "foreign-types"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6f339eb8adc052cd2ca78910fda869aefa38d22d5cb648e6485e4d3fc06f3b1"
dependencies = [
 "foreign-types-shared",
]

[[package]]
name = "foreign-types-shared"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "00b0228411908ca8685dba7fc2cdd70ec9990a6e753e89b6ac91a84c40fbaf4b"

[[package]]
name = "form_urlencoded"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb4cb245038516f5f85277875cdaa4f7d2c9a0fa0468de06ed190163b1581fcf"
dependencies = [
 "percent-encoding",
]

[[package]]
name = "futures"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a88cf1f829d945f548cf8fec32c61b1f202b6d93b45848602fc02af4b12ad218"
dependencies = [
 "futures-channel",
 "futures-core",
 "futures-executor",
 "futures-io",
 "futures-sink",
 "futures-task",
 "futures-util",
]

[[package]]
name = "futures-channel"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "262590f4fe6afeb0bc83be1daa64e52657fe185690a958af7f3ad0e92085c5ae"
dependencies = [
 "futures-core",
 "futures-sink",
]

[[package]]
name = "futures-core"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2cd50c473c80f6d7c3670a752354b8e569b1a7cbfdc0419ec88e5edad85e0dc7"

[[package]]
name = "futures-executor"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6754879cc9f2c66f88c6e5c35344bb0bdb0708b0352b1201815667c7eabc7458"
dependencies = [
 "futures-core",
 "futures-task",
 "futures-util",
]

[[package]]
name = "futures-io"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4577ecaa3c4f96589d473f679a71b596316f6641bc350038b962a5daf0085d7a"

[[package]]
name = "futures-macro"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2d6d3cde68c518367be28956066ddfef33813991b77a55005a69dae04bf3b10b"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "futures-sink"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1944426bf7d03f1d14f708785e4b33efd750b36d48a157b836b3efc15ede8e1d"

[[package]]
name = "futures-task"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b231ed28831efb4a61a08580c4bc233ec56bc009f4cd8f52da2c3cb97df0c109"

[[package]]
name = "futures-util"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a77a90a256fce34da66415271e30f94ee91c57b04b8a2c042d9cf3220179deaa"
dependencies = [
 "futures-channel",
 "futures-core",
 "futures-io",
 "futures-macro",
 "futures-sink",
 "futures-task",
 "memchr",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "generic-array"
version = "0.14.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85649ca51fd72272d7821adaf274ad91c288277713d9c18820d8499a7ff69e9a"
dependencies = [
 "typenum",
 "version_check",
]

[[package]]
name = "getrandom"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
dependencies = [
 "cfg-if",
 "libc",
 "wasi",
]

[[package]]
name = "getrandom"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "899def5c37c4fd7b2664648c28120ecec138e4d395b459e5ca34f9cce2dd77fd"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi 5.3.0",
 "wasip2",
]

[[package]]
name = "getrandom"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi 6.0.0",
]

[[package]]
name = "hashbrown"
version = "0.15.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9229cfe53dfd69f0609a49f65461bd93001ea1ef889cd5529dd176593f5338a1"
dependencies = [
 "allocator-api2",
 "equivalent",
 "foldhash",
]

[[package]]
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

[[package]]
name = "hashify"
version = "0.2.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dd1246c0e5493286aeb2dde35b1f4eb9c4ce00e628641210a5e553fc001a1f26"
dependencies = [
 "indexmap",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "hostname"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "617aaa3557aef3810a6369d0a99fac8a080891b68bd9f9812a1eeda0c0730cbd"
dependencies = [
 "cfg-if",
 "libc",
 "windows-link",
]

[[package]]
name = "httpdate"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df3b46402a9d5adb4c86a0cf463f42e19994e3ee891101b1841f30a545cb49a9"

[[package]]
name = "iana-time-zone"
version = "0.1.65"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e31bc9ad994ba00e440a8aa5c9ef0ec67d5cb5e5cb0cc7f8b744a35b389cc470"
dependencies = [
 "android_system_properties",
 "core-foundation-sys",
 "iana-time-zone-haiku",
 "js-sys",
 "log",
 "wasm-bindgen",
 "windows-core",
]

[[package]]
name = "iana-time-zone-haiku"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f31827a206f56af32e590ba56d5d2d085f558508192593743f16b2306495269f"
dependencies = [
 "cc",
]

[[package]]
name = "icu_collections"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2984d1cd16c883d7935b9e07e44071dca8d917fd52ecc02c04d5fa0b5a3f191c"
dependencies = [
 "displaydoc",
 "potential_utf",
 "utf8_iter",
 "yoke",
 "zerofrom",
 "zerovec",
]

[[package]]
name = "icu_locale_core"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92219b62b3e2b4d88ac5119f8904c10f8f61bf7e95b640d25ba3075e6cac2c29"
dependencies = [
 "displaydoc",
 "litemap",
 "tinystr",
 "writeable",
 "zerovec",
]

[[package]]
name = "icu_normalizer"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c56e5ee99d6e3d33bd91c5d85458b6005a22140021cc324cea84dd0e72cff3b4"
dependencies = [
 "icu_collections",
 "icu_normalizer_data",
 "icu_properties",
 "icu_provider",
 "smallvec",
 "zerovec",
]

[[package]]
name = "icu_normalizer_data"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da3be0ae77ea334f4da67c12f149704f19f81d1adf7c51cf482943e84a2bad38"

[[package]]
name = "icu_properties"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bee3b67d0ea5c2cca5003417989af8996f8604e34fb9ddf96208a033901e70de"
dependencies = [
 "icu_collections",
 "icu_locale_core",
 "icu_properties_data",
 "icu_provider",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "icu_properties_data"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e2bbb201e0c04f7b4b3e14382af113e17ba4f63e2c9d2ee626b720cbce54a14"

[[package]]
name = "icu_provider"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "139c4cf31c8b5f33d7e199446eff9c1e02decfc2f0eec2c8d71f65befa45b421"
dependencies = [
 "displaydoc",
 "icu_locale_core",
 "writeable",
 "yoke",
 "zerofrom",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "ident_case"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9e0384b61958566e926dc50660321d12159025e767c18e043daf26b70104c39"

[[package]]
name = "idna"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b0875f23caa03898994f6ddc501886a45c7d3d62d04d2d90788d47be1b1e4de"
dependencies = [
 "idna_adapter",
 "smallvec",
 "utf8_iter",
]

[[package]]
name = "idna_adapter"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb68373c0d6620ef8105e855e7745e18b0d00d3bdb07fb532e434244cdb9a714"
dependencies = [
 "icu_normalizer",
 "icu_properties",
]

[[package]]
name = "imap-proto"
version = "0.16.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "25f6af35c6a517aea5c72314abe90134980d2ae6a763809b50c208b3e429d71f"
dependencies = [
 "nom 7.1.3",
]

[[package]]
name = "indexmap"
version = "2.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d466e9454f08e4a911e14806c24e16fba1b4c121d1ea474396f396069cf949d9"
dependencies = [
 "equivalent",
 "hashbrown 0.17.1",
]

[[package]]
name = "indoc"
version = "2.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "79cf5c93f93228cf8efb3ba362535fb11199ac548a09ce117c9b1adc3030d706"
dependencies = [
 "rustversion",
]

[[package]]
name = "instability"
version = "0.3.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2bf84e73fa6f27f299dec58e13223cf70db80da872eb921d4f6138342a0eabc8"
dependencies = [
 "darling 0.24.0",
 "indoc",
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "io-enum"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7de9008599afe8527a8c9d70423437363b321649161e98473f433de802d76107"
dependencies = [
 "derive_utils",
]

[[package]]
name = "itertools"
version = "0.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "413ee7dfc52ee1a4949ceeb7dbc8a33f2d6c088194d9f922fb8318faf1f01186"
dependencies = [
 "either",
]

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "js-sys"
version = "0.3.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e0c1080212aad755ea003d18543e8768dd432c48819efd73a7bf1e39b7a5a3a"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "lettre"
version = "0.11.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2c646bd5cc763b1087b15493e29a64be6147ba8f19342004fa52048ee596eae"
dependencies = [
 "base64 0.23.1",
 "email-encoding",
 "email_address",
 "fastrand",
 "futures-util",
 "hostname",
 "httpdate",
 "idna",
 "mime",
 "native-tls",
 "nom 8.0.0",
 "percent-encoding",
 "quoted_printable",
 "socket2 0.6.5",
 "tokio",
 "url",
]

[[package]]
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"

[[package]]
name = "libz-sys"
version = "1.1.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85bc9657773828b90eeb625adff10eeac83cc21bbfd8e23a03eaa8a33c9e28d9"
dependencies = [
 "cc",
 "pkg-config",
 "vcpkg",
]

[[package]]
name = "linux-raw-sys"
version = "0.4.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d26c52dbd32dccf2d10cac7725f8eae5296885fb5703b261f7d0a0739ec807ab"

[[package]]
name = "linux-raw-sys"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"

[[package]]
name = "litemap"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92daf443525c4cce67b150400bc2316076100ce0b3686209eb8cf3c31612e6f0"

[[package]]
name = "litrs"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11d3d7f243d5c5a8b9bb5d6dd2b1602c0cb0b9db1621bafc7ed66e35ff9fe092"

[[package]]
name = "lock_api"
version = "0.4.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "224399e74b87b5f3557511d98dff8b14089b3dadafcab6bb93eab67d3aace965"
dependencies = [
 "scopeguard",
]

[[package]]
name = "log"
version = "0.4.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ceec5bc11778974d1bcb055b18002eba7f4b3518b6a0081b3af5f21666da9ad"

[[package]]
name = "lru"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "234cf4f4a04dc1f57e24b96cc0cd600cf2af460d4161ac5ecdd0af8e1f3b2a38"
dependencies = [
 "hashbrown 0.15.5",
]

[[package]]
name = "mail-parser"
version = "0.11.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4084ec5c2f90b341d0c70990e92a23b128f75ca14fc1dd5edd8fd5c9b417da4d"
dependencies = [
 "hashify",
]

[[package]]
name = "manyhow"
version = "0.11.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b33efb3ca6d3b07393750d4030418d594ab1139cee518f0dc88db70fec873587"
dependencies = [
 "manyhow-macros",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "manyhow-macros"
version = "0.11.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "46fce34d199b78b6e6073abf984c9cf5fd3e9330145a93ee0738a7443e371495"
dependencies = [
 "proc-macro-utils",
 "proc-macro2",
 "quote",
]

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "mime"
version = "0.3.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6877bb514081ee2a7ff5ef9de3281f14a4dd4bceac4c09388074a6b5df8a139a"

[[package]]
name = "minimal-lexical"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68354c5c6bd36d73ff3feceb05efa59b6acb7626617f4962be322a825e61f79a"

[[package]]
name = "miniz_oxide"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fa76a2c86f704bdb222d66965fb3d63269ce38518b83cb0575fca855ebb6316"
dependencies = [
 "adler2",
 "simd-adler32",
]

[[package]]
name = "mio"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "30d65c71f1ce40ab09135ce117d742b9f8a19ff91a41a8b57ed50bc2de59c427"
dependencies = [
 "libc",
 "log",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "mysql"
version = "26.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce2510a735f601bab18202b07ea0a197bd1d130d3a5ce2edf4577d225f0c3ee4"
dependencies = [
 "bufstream",
 "bytes",
 "crossbeam-queue",
 "crossbeam-utils",
 "flate2",
 "io-enum",
 "libc",
 "lru",
 "mysql_common",
 "named_pipe",
 "pem",
 "percent-encoding",
 "socket2 0.5.10",
 "twox-hash",
 "url",
]

[[package]]
name = "mysql-common-derive"
version = "0.32.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4db8a44120571277accfaa3f3d91e7d3989d601d817c2fc01a9391b86135666"
dependencies = [
 "darling 0.23.0",
 "heck",
 "manyhow",
 "num-bigint",
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "termcolor",
 "thiserror 2.0.20",
]

[[package]]
name = "mysql_common"
version = "0.35.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fbb9f371618ce723f095c61fbcdc36e8936956d2b62832f9c7648689b338e052"
dependencies = [
 "base64 0.22.1",
 "bitflags",
 "btoi",
 "byteorder",
 "bytes",
 "chrono",
 "crc32fast",
 "flate2",
 "getrandom 0.3.4",
 "mysql-common-derive",
 "num-bigint",
 "num-traits",
 "regex",
 "saturating",
 "serde",
 "serde_json",
 "sha1",
 "sha2",
 "thiserror 2.0.20",
 "uuid",
]

[[package]]
name = "named_pipe"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad9c443cce91fc3e12f017290db75dde490d685cdaaf508d7159d7cf41f0eb2b"
dependencies = [
 "winapi",
]

[[package]]
name = "native-tls"
version = "0.2.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "465500e14ea162429d264d44189adc38b199b62b1c21eea9f69e4b73cb03bbf2"
dependencies = [
 "libc",
 "log",
 "openssl",
 "openssl-probe 0.2.1",
 "openssl-sys",
 "schannel",
 "security-framework 3.7.0",
 "security-framework-sys",
 "tempfile",
]

[[package]]
name = "nom"
version = "7.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d273983c5a657a70a3e8f2a01329822f3b8c8172b73826411a55751e404a0a4a"
dependencies = [
 "memchr",
 "minimal-lexical",
]

[[package]]
name = "nom"
version = "8.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df9761775871bdef83bee530e60050f7e54b1105350d6884eb0fb4f46c2f9405"
dependencies = [
 "memchr",
]

[[package]]
name = "num-bigint"
version = "0.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c89e69e7e0f03bea5ef08013795c25018e101932225a656383bd384495ecc367"
dependencies = [
 "num-integer",
 "num-traits",
]

[[package]]
name = "num-integer"
version = "0.1.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7969661fd2958a5cb096e56c8e1ad0444ac2bbcd0061bd28660485a44879858f"
dependencies = [
 "num-traits",
]

[[package]]
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "openssl"
version = "0.10.81"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77823a27f0babb03091cb9ed9ef80af3b39dbc82f97e8fa530374b7dafd87a45"
dependencies = [
 "bitflags",
 "cfg-if",
 "foreign-types",
 "libc",
 "openssl-macros",
 "openssl-sys",
]

[[package]]
name = "openssl-macros"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a948666b637a0f465e8564c73e89d4dde00d72d4d473cc972f390fc3dcee7d9c"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "openssl-probe"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d05e27ee213611ffe7d6348b942e8f942b37114c00cc03cec254295a4a17852e"

[[package]]
name = "openssl-probe"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7c87def4c32ab89d880effc9e097653c8da5d6ef28e6b539d313baaacfbafcbe"

[[package]]
name = "openssl-sys"
version = "0.9.117"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b47e7e6bb2c38cd930d25a23b40fa52e068c10e85f3e03a7f5ba5aaca5713695"
dependencies = [
 "cc",
 "libc",
 "pkg-config",
 "vcpkg",
]

[[package]]
name = "parking"
version = "2.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f38d5652c16fde515bb1ecef450ab0f6a219d619a7274976324d5e377f7dceba"

[[package]]
name = "parking_lot"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93857453250e3077bd71ff98b6a65ea6621a19bb0f559a85248955ac12c45a1a"
dependencies = [
 "lock_api",
 "parking_lot_core",
]

[[package]]
name = "parking_lot_core"
version = "0.9.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2621685985a2ebf1c516881c026032ac7deafcda1a2c9b7850dc81e3dfcb64c1"
dependencies = [
 "cfg-if",
 "libc",
 "redox_syscall",
 "smallvec",
 "windows-link",
]

[[package]]
name = "paste"
version = "1.0.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "57c0d7b74b563b49d38dae00a0c37d4d6de9b432382b2892f0574ddcae73fd0a"

[[package]]
name = "pem"
version = "3.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d30c53c26bc5b31a98cd02d20f25a7c8567146caf63ed593a9d87b2775291be"
dependencies = [
 "base64 0.22.1",
 "serde_core",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

[[package]]
name = "pin-project"
version = "1.1.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2466b2336ed02bcdca6b294417127b90ec92038d1d5c4fbeac971a922e0e0924"
dependencies = [
 "pin-project-internal",
]

[[package]]
name = "pin-project-internal"
version = "1.1.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c96395f0a926bc13b1c17622aaddda1ecb55d49c8f1bf9777e4d877800a43f8b"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

[[package]]
name = "pin-utils"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8b870d8c151b6f2fb93e84a13146138f05d02ed11c7e7c54f8826aaaf7c9f184"

[[package]]
name = "pkg-config"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "19f132c84eca552bf34cab8ec81f1c1dcc229b811638f9d283dceabe58c5569e"

[[package]]
name = "pop3-mail-client"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "44559ebd7598930574ee0f26fe75e96a6d0329c13157c109a637f5798160d86f"
dependencies = [
 "rustls",
 "rustls-native-certs",
]

[[package]]
name = "potential_utf"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0103b1cef7ec0cf76490e969665504990193874ea05c85ff9bab8b911d0a0564"
dependencies = [
 "zerovec",
]

[[package]]
name = "proc-macro-crate"
version = "3.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e67ba7e9b2b56446f1d419b1d807906278ffa1a658a8a5d8a39dcb1f5a78614f"
dependencies = [
 "toml_edit",
]

[[package]]
name = "proc-macro-utils"
version = "0.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eeaf08a13de400bc215877b5bdc088f241b12eb42f0a548d3390dc1c56bb7071"
dependencies = [
 "proc-macro2",
 "quote",
 "smallvec",
]

[[package]]
name = "proc-macro2"
version = "1.0.107"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "985e7ec9bb745e6ce6535b544d84d6cd6f7ad8bd711c398938ae983b91a766d9"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "quote"
version = "1.0.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fbf4db142a473a8d80c26bbf18454ed458bf8d26c8219c331daecfdbd079001"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "quoted_printable"
version = "0.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "478e0585659a122aa407eb7e3c0e1fa51b1d8a870038bd29f0cf4a8551eea972"

[[package]]
name = "r-efi"
version = "5.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "69cdb34c158ceb288df11e18b4bd39de994f6657d83847bdffdbd7f346754b0f"

[[package]]
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "ratatui"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eabd94c2f37801c20583fc49dd5cd6b0ba68c716787c2dd6ed18571e1e63117b"
dependencies = [
 "bitflags",
 "cassowary",
 "compact_str",
 "crossterm 0.28.1",
 "indoc",
 "instability",
 "itertools",
 "lru",
 "paste",
 "strum",
 "unicode-segmentation",
 "unicode-truncate",
 "unicode-width 0.2.0",
]

[[package]]
name = "redox_syscall"
version = "0.5.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed2bf2547551a7053d6fdfafda3f938979645c44812fbfcda098faae3f1a362d"
dependencies = [
 "bitflags",
]

[[package]]
name = "regex"
version = "1.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f020237b6c8eed93db2e2cb53c00c60a8e1bc73da7d073199a1180401450218d"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-automata",
 "regex-syntax",
]

[[package]]
name = "regex-automata"
version = "0.4.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad8553b9b26413251cbf30e620595c7a41b3887f03da04579c0e6b0d6a06b4b2"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-syntax",
]

[[package]]
name = "regex-syntax"
version = "0.8.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d6f6ff9a378485b298a5286656da665ba74413d36db0979633275d2e708145d4"

[[package]]
name = "ring"
version = "0.17.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4689e6c2294d81e88dc6261c768b63bc4fcdb852be6d1352498b114f61383b7"
dependencies = [
 "cc",
 "cfg-if",
 "getrandom 0.2.17",
 "libc",
 "untrusted",
 "windows-sys 0.52.0",
]

[[package]]
name = "rustc_version"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfcb3a22ef46e85b45de6ee7e79d063319ebb6594faafcf1c225ea92ab6e9b92"
dependencies = [
 "semver",
]

[[package]]
name = "rustix"
version = "0.38.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fdb5bc1ae2baa591800df16c9ca78619bf65c0488b41b96ccec5d11220d8c154"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys 0.4.15",
 "windows-sys 0.59.0",
]

[[package]]
name = "rustix"
version = "1.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6fe4565b9518b83ef4f91bb47ce29620ca828bd32cb7e408f0062e9930ba190"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys 0.12.1",
 "windows-sys 0.61.2",
]

[[package]]
name = "rustls"
version = "0.22.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf4ef73721ac7bcd79b2b315da7779d8fc09718c6b3d2d1b2d94850eb8c18432"
dependencies = [
 "log",
 "ring",
 "rustls-pki-types",
 "rustls-webpki",
 "subtle",
 "zeroize",
]

[[package]]
name = "rustls-native-certs"
version = "0.7.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e5bfb394eeed242e909609f56089eecfe5fda225042e8b171791b9c95f5931e5"
dependencies = [
 "openssl-probe 0.1.6",
 "rustls-pemfile",
 "rustls-pki-types",
 "schannel",
 "security-framework 2.11.1",
]

[[package]]
name = "rustls-pemfile"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dce314e5fee3f39953d46bb63bb8a46d40c2f8fb7cc5a3b6cab2bde9721d6e50"
dependencies = [
 "rustls-pki-types",
]

[[package]]
name = "rustls-pki-types"
version = "1.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2f4925028c7eb5d1fcdaf196971378ed9d2c1c4efc7dc5d011256f76c99c0a96"
dependencies = [
 "zeroize",
]

[[package]]
name = "rustls-webpki"
version = "0.102.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "64ca1bc8749bd4cf37b5ce386cc146580777b4e8572c7b97baf22c83f444bee9"
dependencies = [
 "ring",
 "rustls-pki-types",
 "untrusted",
]

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

[[package]]
name = "ryu"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"

[[package]]
name = "saturating"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ece8e78b2f38ec51c51f5d475df0a7187ba5111b2a28bdc761ee05b075d40a71"

[[package]]
name = "schannel"
version = "0.1.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91c1b7e4904c873ef0710c1f407dde2e6287de2bebc1bbbf7d430bb7cbffd939"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

[[package]]
name = "security-framework"
version = "2.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "897b2245f0b511c87893af39b033e5ca9cce68824c4d7e7630b5a1d339658d02"
dependencies = [
 "bitflags",
 "core-foundation 0.9.4",
 "core-foundation-sys",
 "libc",
 "security-framework-sys",
]

[[package]]
name = "security-framework"
version = "3.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b7f4bc775c73d9a02cde8bf7b2ec4c9d12743edf609006c7facc23998404cd1d"
dependencies = [
 "bitflags",
 "core-foundation 0.10.1",
 "core-foundation-sys",
 "libc",
 "security-framework-sys",
]

[[package]]
name = "security-framework-sys"
version = "2.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2691df843ecc5d231c0b14ece2acc3efb62c0a398c7e1d875f3983ce020e3"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "self_cell"
version = "1.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2ab42ca02749e120097e328d91d415325bdf43b1c72c4c8badf37375fe40a813"

[[package]]
name = "semver"
version = "1.0.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a7852d02fc848982e0c167ef163aaff9cd91dc640ba85e263cb1ce46fae51cd"

[[package]]
name = "serde"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4148590afebada386688f18773da617792bf2ef03ffc1e4cbd2b1d45b023e0ba"
dependencies = [
 "serde_core",
 "serde_derive",
]

[[package]]
name = "serde_core"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67dca2c9c51e58a4791a4b1ed58308b39c64224d349a935ab5039aa360942a48"
dependencies = [
 "serde_derive",
]

[[package]]
name = "serde_derive"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7a5d71263a5a7d47b41f6b3f06ba276f10cc18b0931f1799f710578e2309348"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "serde_json"
version = "1.0.151"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c841b55ecdae098c80dcae9cf767f6f8a0c2cdb3416bbef72181df4d0fe73f14"
dependencies = [
 "itoa",
 "memchr",
 "serde",
 "serde_core",
 "zmij",
]

[[package]]
name = "sha1"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
dependencies = [
 "cfg-if",
 "cpufeatures",
 "digest",
]

[[package]]
name = "sha2"
version = "0.10.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
dependencies = [
 "cfg-if",
 "cpufeatures",
 "digest",
]

[[package]]
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

[[package]]
name = "signal-hook"
version = "0.3.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d881a16cf4426aa584979d30bd82cb33429027e42122b169753d6ef1085ed6e2"
dependencies = [
 "libc",
 "signal-hook-registry",
]

[[package]]
name = "signal-hook-mio"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b75a19a7a740b25bc7944bdee6172368f988763b744e3d4dfe753f6b4ece40cc"
dependencies = [
 "libc",
 "mio",
 "signal-hook",
]

[[package]]
name = "signal-hook-registry"
version = "1.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c4db69cba1110affc0e9f7bcd48bbf87b3f4fc7c61fc9155afd4c469eb3d6c1b"
dependencies = [
 "errno",
 "libc",
]

[[package]]
name = "simd-adler32"
version = "0.3.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3a219298ac11a56ea9a6d2120044824d6f01aeb034955e7af7bc16858527deea"

[[package]]
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

[[package]]
name = "smallvec"
version = "1.15.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ed6a63f02c8539c91a8685a86f4099661ba3da017932f6ebbea6de3f0fa7c90"

[[package]]
name = "socket2"
version = "0.5.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e22376abed350d73dd1cd119b57ffccad95b4e585a7cda43e286245ce23c0678"
dependencies = [
 "libc",
 "windows-sys 0.52.0",
]

[[package]]
name = "socket2"
version = "0.6.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3d1e2c7f27f8d4cb10542a02c49005dbd6e93095799d6f3be745fae9f8fedd4"
dependencies = [
 "libc",
 "windows-sys 0.61.2",
]

[[package]]
name = "stable_deref_trait"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2be8dc25455e1f91df71bfa12ad37d7af1092ae736f3a6cd0e37bc7810596"

[[package]]
name = "static_assertions"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2eb9349b6444b326872e140eb1cf5e7c522154d69e7a0ffb0fb81c06b37543f"

[[package]]
name = "stop-token"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "af91f480ee899ab2d9f8435bfdfc14d08a5754bd9d3fef1f1a1c23336aad6c8b"
dependencies = [
 "async-channel 1.9.0",
 "cfg-if",
 "futures-core",
 "pin-project-lite",
]

[[package]]
name = "strsim"
version = "0.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"

[[package]]
name = "strum"
version = "0.26.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fec0f0aef304996cf250b31b5a10dee7980c85da9d759361292b8bca5a18f06"
dependencies = [
 "strum_macros",
]

[[package]]
name = "strum_macros"
version = "0.26.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4c6bee85a5a24955dc440386795aa378cd9cf82acd5f764469152d2270e581be"
dependencies = [
 "heck",
 "proc-macro2",
 "quote",
 "rustversion",
 "syn 2.0.119",
]

[[package]]
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

[[package]]
name = "syn"
version = "2.0.119"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "872831b642d1a07999a962a351ed35b955ea2cfc8f3862091e2a240a84f17297"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "syn"
version = "3.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53e9bae58849f64dfa4f5d5ae372c8341f7305f82a3868709269343628b659a3"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "synstructure"
version = "0.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "728a70f3dbaf5bab7f0c4b1ac8d7ae5ea60a4b5549c8a5914361c99147a709d2"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "tempfile"
version = "3.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32497e9a4c7b38532efcdebeef879707aa9f794296a4f0244f6f69e9bc8574bd"
dependencies = [
 "fastrand",
 "getrandom 0.4.3",
 "once_cell",
 "rustix 1.1.4",
 "windows-sys 0.61.2",
]

[[package]]
name = "termcolor"
version = "1.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "06794f8f6c5c898b3275aebefa6b8a1cb24cd2c6c79397ab15774837a0bc5755"
dependencies = [
 "winapi-util",
]

[[package]]
name = "thiserror"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
dependencies = [
 "thiserror-impl 1.0.69",
]

[[package]]
name = "thiserror"
version = "2.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec86235f5fcc2a73650310756d2ac5b138a5780bbbdfae3eeccec992c435ba4f"
dependencies = [
 "thiserror-impl 2.0.20",
]

[[package]]
name = "thiserror-impl"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4fee6c4efc90059e10f81e6d42c60a18f76588c3d74cb83a0b242a2b6c7504c1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "thiserror-impl"
version = "2.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bc04cd3e1236dd4a98afca4569f2deb3f120e5422a4023be2cb683f8486292af"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "tinystr"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c8323304221c2a851516f22236c5722a72eaa19749016521d6dff0824447d96d"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tokio"
version = "1.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "202caea871b69668250d242070849eb495be178ed697a3e98aebce5bc81a0bed"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "parking_lot",
 "pin-project-lite",
 "signal-hook-registry",
 "socket2 0.6.5",
 "tokio-macros",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-macros"
version = "2.7.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78773a2a397f451582ce068015985c33193cf6dea8b74d2a639fe457b2f07b0e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "tokio-native-tls"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbae76ab933c85776efabc971569dd6119c580d8f5d448769dec1764bf796ef2"
dependencies = [
 "native-tls",
 "tokio",
]

[[package]]
name = "toml_datetime"
version = "1.1.1+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3165f65f62e28e0115a00b2ebdd37eb6f3b641855f9d636d3cd4103767159ad7"
dependencies = [
 "serde_core",
]

[[package]]
name = "toml_edit"
version = "0.25.13+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6975367e4d2ef766d86af01ffad14b622fecc8d4357a998fbc4deb6e9bacaf9b"
dependencies = [
 "indexmap",
 "toml_datetime",
 "toml_parser",
 "winnow",
]

[[package]]
name = "toml_parser"
version = "1.1.3+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d38ac1cf9b95face32296c0a3ede1fdc270627c9d9c02a7274dd6d960dc4d56"
dependencies = [
 "winnow",
]

[[package]]
name = "twox-hash"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8464ec13c3691491391d9fce00f6416c9a48e46972f72d7865688be2080192c9"

[[package]]
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

[[package]]
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "unicode-segmentation"
version = "1.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6f5d3c3b1bf09027a88a6bc961fc00497d651009560b5463668dc81b0fa87a8"

[[package]]
name = "unicode-truncate"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b3644627a5af5fa321c95b9b235a72fd24cd29c648c2c379431e6628655627bf"
dependencies = [
 "itertools",
 "unicode-segmentation",
 "unicode-width 0.1.14",
]

[[package]]
name = "unicode-width"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7dd6e30e90baa6f72411720665d41d89b9a3d039dc45b8faea1ddd07f617f6af"

[[package]]
name = "unicode-width"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fc81956842c57dac11422a97c3b8195a1ff727f06e85c84ed2e8aa277c9a0fd"

[[package]]
name = "untrusted"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ecb6da28b8a351d773b68d5825ac39017e680750f980f3a1a85cd8dd28a47c1"

[[package]]
name = "url"
version = "2.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff67a8a4397373c3ef660812acab3268222035010ab8680ec4215f38ba3d0eed"
dependencies = [
 "form_urlencoded",
 "idna",
 "percent-encoding",
 "serde",
]

[[package]]
name = "utf8_iter"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6c140620e7ffbb22c2dee59cafe6084a59b5ffc27a8859a5f0d494b5d52b6be"

[[package]]
name = "uuid"
version = "1.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf3923a6f5c4c6382e0b653c4117f48d631ea17f38ed86e2a828e6f7412f5239"
dependencies = [
 "getrandom 0.4.3",
 "js-sys",
 "serde_core",
 "wasm-bindgen",
]

[[package]]
name = "vcpkg"
version = "0.2.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "accd4ea62f7bb7a82fe23066fb0957d48ef677f6eeb8215f372f52e48bb32426"

[[package]]
name = "version_check"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "wasip2"
version = "1.0.4+wasi-0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b67efb37e106e55ce722a510d6b5f9c17f083e5fc79afc2badeb12cc313d9487"
dependencies = [
 "wit-bindgen",
]

[[package]]
name = "wasm-bindgen"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1b70935747edd64d89de3efa29d73789b806c15798f8e7dca4d8ac356b50ce70"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77775f8f3f7217702089053b94958f8f54061a3f663417df76e19cbdcca29bc1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e11d33f857dc2fb11b8bc75aee111aa9cbeb12cd9f25efd3d4c2a3dd4e235284"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ef64dbcc55df09c7e5a46182d181c2cfa3e925f3da937ea764728b4bbb9dcbf"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "winapi"
version = "0.3.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c839a674fcd7a98952e593242ea400abe93992746761e38641405d28b00f419"
dependencies = [
 "winapi-i686-pc-windows-gnu",
 "winapi-x86_64-pc-windows-gnu",
]

[[package]]
name = "winapi-i686-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3b87c63620426dd9b991e5ce0329eff545bccbbb34f3be09ff6fb6ab51b7b6"

[[package]]
name = "winapi-util"
version = "0.1.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c2a7b1c03c876122aa43f3020e6c3c3ee5c05081c9a00739faf7503aeba10d22"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "winapi-x86_64-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"

[[package]]
name = "windows-core"
version = "0.62.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8e83a14d34d0623b51dce9581199302a221863196a1dde71a7663a4c2be9deb"
dependencies = [
 "windows-implement",
 "windows-interface",
 "windows-link",
 "windows-result",
 "windows-strings",
]

[[package]]
name = "windows-implement"
version = "0.60.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "053e2e040ab57b9dc951b72c264860db7eb3b0200ba345b4e4c3b14f67855ddf"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-interface"
version = "0.59.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f316c4a2570ba26bbec722032c4099d8c8bc095efccdc15688708623367e358"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-result"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7781fa89eaf60850ac3d2da7af8e5242a5ea78d1a11c49bf2910bb5a73853eb5"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-strings"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7837d08f69c77cf6b07689544538e017c1bfcf57e34b4c0ff58e6c2cd3b37091"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-sys"
version = "0.52.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "282be5f36a8ce781fad8c8ae18fa3f9beff57ec1b52cb3de0789201425d9a33d"
dependencies = [
 "windows-targets",
]

[[package]]
name = "windows-sys"
version = "0.59.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e38bc4d79ed67fd075bcc251a1c39b32a1776bbe92e5bef1f0bf1f8c531853b"
dependencies = [
 "windows-targets",
]

[[package]]
name = "windows-sys"
version = "0.61.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae137229bcbd6cdf0f7b80a31df61766145077ddf49416a728b02cb3921ff3fc"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-targets"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b724f72796e036ab90c1021d4780d4d3d648aca59e491e6b98e725b84e99973"
dependencies = [
 "windows_aarch64_gnullvm",
 "windows_aarch64_msvc",
 "windows_i686_gnu",
 "windows_i686_gnullvm",
 "windows_i686_msvc",
 "windows_x86_64_gnu",
 "windows_x86_64_gnullvm",
 "windows_x86_64_msvc",
]

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a4622180e7a0ec044bb555404c800bc9fd9ec262ec147edd5989ccd0c02cd3"

[[package]]
name = "windows_aarch64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09ec2a7bb152e2252b53fa7803150007879548bc709c039df7627cabbd05d469"

[[package]]
name = "windows_i686_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e9b5ad5ab802e97eb8e295ac6720e509ee4c243f69d781394014ebfe8bbfa0b"

[[package]]
name = "windows_i686_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0eee52d38c090b3caa76c563b86c3a4bd71ef1a819287c19d586d7334ae8ed66"

[[package]]
name = "windows_i686_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "240948bc05c5e7c6dabba28bf89d89ffce3e303022809e73deaefe4f6ec56c66"

[[package]]
name = "windows_x86_64_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "147a5c80aabfbf0c7d901cb5895d1de30ef2907eb21fbbab29ca94c5b08b1a78"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "24d5b23dc417412679681396f2b49f3de8c1473deb516bd34410872eff51ed0d"

[[package]]
name = "windows_x86_64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "589f6da84c646204747d1270a2a5661ea66ed1cced2631d546fdfb155959f9ec"

[[package]]
name = "winnow"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23b97319f7b8343df12cc98938e5c3eb436064524c8d2b4e30a1d3a36eecdf81"
dependencies = [
 "memchr",
]

[[package]]
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "writeable"
version = "0.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ffae5123b2d3fc086436f8834ae3ab053a283cfac8fe0a0b8eaae044768a4c4"

[[package]]
name = "yoke"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "709fe23a0424b6a435d82152b1bd3fdfb0833487d5fa90d05d42762a9891fef5"
dependencies = [
 "stable_deref_trait",
 "yoke-derive",
 "zerofrom",
]

[[package]]
name = "yoke-derive"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "de844c262c8848816172cef550288e7dc6c7b7814b4ee56b3e1553f275f1858e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "synstructure",
]

[[package]]
name = "zerofrom"
version = "0.1.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ec05a11813ea801ff6d75110ad09cd0824ddba17dfe17128ea0d5f68e6c5272"
dependencies = [
 "zerofrom-derive",
]

[[package]]
name = "zerofrom-derive"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11532158c46691caf0f2593ea8358fed6bbf68a0315e80aae9bd41fbade684a1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "synstructure",
]

[[package]]
name = "zeroize"
version = "1.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e13c156562582aa81c60cb29407084cdb54c4164760106ab78e6c5b0858cf64e"

[[package]]
name = "zerotrie"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0f9152d31db0792fa83f70fb2f83148effb5c1f5b8c7686c3459e361d9bc20bf"
dependencies = [
 "displaydoc",
 "yoke",
 "zerofrom",
]

[[package]]
name = "zerovec"
version = "0.11.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "90f911cbc359ab6af17377d242225f4d75119aec87ea711a880987b18cd7b239"
dependencies = [
 "yoke",
 "zerofrom",
 "zerovec-derive",
]

[[package]]
name = "zerovec-derive"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "625dc425cab0dca6dc3c3319506e6593dcb08a9f387ea3b284dbd52a92c40555"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
