# XnkRs — Project context archive

> Generated 2026-12-18 from `Projects/XnkRs`. Complete included text files are embedded below.

## Project metadata

- Name: `XnkRs`
- Greek sin: tau
- Era: IV — The Sins of the Finality
- Sin: Tau
- Subtitle: XnkRs sketches a versioned HTTP API around Axum and Tokio, with DTO validation, JWT helpers, in-memory session state, AES-GCM plus gzip payload helpers, user/account domain…
- Description: XnkRs sketches a versioned HTTP API around Axum and Tokio, with DTO validation, JWT helpers, in-memory session state, AES-GCM plus gzip payload helpers, user/account domain models, and routes for login, signup, refresh, logout, session checks, profiles, password changes, password recovery, and two-factor authentication.
- GitHub repository: https://github.com/IhitplayzYT/XnkRs
- Technology stack: Rust 2024, Axum, Tokio, JWT, AES-GCM, Serde, Validator, In-Memory Sessions
- Source directory: `Projects/XnkRs/`
- Included readable files: 19 (184,814 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
XnkRs/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/backend/
  src/backend/auth.rs
  src/backend/controller.rs
  src/backend/crypto.rs
  src/backend/dao.rs
  src/backend/dto.rs
  src/backend/endpoints.rs
  src/backend/entities.rs
  src/backend/errors.rs
  src/backend/mapper.rs
  src/backend/mod.rs
  src/helper.rs
  src/main.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 107,351 bytes across files.
- `target/` — pruned directory; 824,834,212 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`



## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 80,946 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 8: `const ERR:i32 = -1;`
- 12: `pub struct CLI{`
- 17: `pub fn Help(){`
- 23: `impl CLI{`
- 24: `pub fn new() -> Self{`
- 28: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 7: `mod helper;`
- 8: `mod backend;`
- 11: `async fn main() {`

### `src/backend/auth.rs`
- 1: `pub mod Auth{`
- 10: `pub struct Claims {`
- 21: `pub struct TokenPair {`
- 28: `pub struct JwtConfig {`
- 35: `impl Default for JwtConfig {`
- 36: `fn default() -> Self {`
- 46: `impl JwtConfig {`
- 47: `pub fn new(secret: String, access_expiry_hours: i64, refresh_expiry_days: i64, issuer: String) -> Self {`
- 56: `fn encoding_key(&self) -> EncodingKey {`
- 60: `fn decoding_key(&self) -> DecodingKey {`
- 66: `pub fn generate_access_token(`
- 95: `pub fn generate_refresh_token(`
- 122: `pub fn generate_token_pair(`
- 140: `pub fn validate_access_token(token: &str, config: &JwtConfig) -> Result<Claims, String> {`
- 152: `pub fn validate_refresh_token(token: &str, config: &JwtConfig) -> Result<Claims, String> {`
- 168: `pub fn extract_user_id(token: &str, config: &JwtConfig) -> Result<Uuid, String> {`
- 174: `pub fn extract_session_id(token: &str, config: &JwtConfig) -> Result<Uuid, String> {`
- 180: `pub fn is_token_expired(token: &str, config: &JwtConfig) -> Result<bool, String> {`
- 188: `pub struct Session {`
- 199: `impl Session {`
- 200: `pub fn new(user_id: Uuid, device_info: Option<String>, ip_address: Option<String>, expiry_hours: i64) -> Self {`
- 216: `pub fn update_activity(&mut self) {`
- 220: `pub fn is_expired(&self) -> bool {`
- 224: `pub fn revoke(&mut self) {`
- 230: `pub struct SessionStore {`
- 234: `impl SessionStore {`
- 235: `pub fn new() -> Self {`
- 241: `pub fn create_session(&mut self, session: Session) -> Uuid {`
- 247: `pub fn get_session(&self, session_id: Uuid) -> Option<&Session> {`
- 251: `pub fn get_session_mut(&mut self, session_id: Uuid) -> Option<&mut Session> {`
- 255: `pub fn revoke_session(&mut self, session_id: Uuid) -> Result<(), String> {`
- 264: `pub fn revoke_all_user_sessions(&mut self, user_id: Uuid) {`
- 272: `pub fn cleanup_expired_sessions(&mut self) {`
- 277: `pub fn get_active_sessions(&self, user_id: Uuid) -> Vec<&Session> {`
- 285: `impl Default for SessionStore {`
- 286: `fn default() -> Self {`
- 292: `mod tests {`
- 296: `fn test_generate_and_validate_token() {`
- 315: `fn test_token_pair_generation() {`
- 333: `fn test_session_creation() {`
- 343: `fn test_session_store() {`

### `src/backend/controller.rs`
- 1: `pub mod Controller{`
- 28: `pub struct AppState {`
- 34: `impl AppState {`
- 35: `pub fn new(jwt_config: JwtConfig, encryption_key: EncryptionKey) -> Self {`
- 45: `pub fn init_controller(ip: String, g: UrlGetter, state: AppState) -> Router {`
- 65: `async fn fallback(uri: axum::http::Uri) -> impl IntoResponse {`
- 74: `async fn decrypt_payload<T: for<'de> serde::Deserialize<'de>>(`
- 102: `fn encrypt_response<T: serde::Serialize>(`
- 132: `async fn handle_login(`
- 214: `async fn handle_logout(`
- 286: `async fn handle_signup(`
- 323: `async fn handle_refresh_token(`
- 410: `async fn handle_verify_session(`
- 466: `async fn handle_revoke_session(`
- 520: `async fn handle_get_profile(`
- 573: `async fn handle_update_profile(`
- 611: `async fn handle_change_password(`
- 665: `async fn handle_verify_2fa(`
- 708: `async fn handle_enable_2fa(`
- 750: `async fn handle_disable_2fa(`
- 787: `async fn handle_forgot_password(`

### `src/backend/crypto.rs`
- 1: `pub mod Crypto{`
- 14: `pub struct EncryptionKey {`
- 19: `pub struct EncryptedData {`
- 26: `impl EncryptionKey {`
- 27: `pub fn new() -> Self {`
- 33: `pub fn from_bytes(key: [u8; 32]) -> Self { Self { key } }`
- 35: `pub fn as_bytes(&self) -> &[u8; 32] { &self.key }`
- 38: `pub fn from_password(password: &str, salt: &[u8]) -> Self {`
- 50: `pub fn encrypt(data: &[u8], key: &EncryptionKey) -> Result<(Vec<u8>, Vec<u8>), String> {`
- 57: `pub fn decrypt(data: &[u8], nonce: &[u8], key: &EncryptionKey) -> Result<Vec<u8>, String> {`
- 64: `pub fn compress(data: &[u8]) -> Result<Vec<u8>, String> {`
- 71: `pub fn uncompress(data: &[u8]) -> Result<Vec<u8>, String> {`
- 79: `pub fn encrypt_and_compress(data: &[u8], key: &EncryptionKey) -> Result<EncryptedData, String> {`
- 85: `pub fn decrypt_and_uncompress(data: &str,nonce: &str,key: &EncryptionKey) -> Result<Vec<u8>, String> {`
- 90: `pub fn hash(data: &[u8]) -> String {`
- 97: `pub fn verify_hash(data: &[u8], hash_d: &str) -> bool { hash(data) == hash_d }`

### `src/backend/dto.rs`
- 1: `pub mod Dto{`
- 10: `pub struct EncryptedPayload {`
- 17: `pub struct LoginRequest {`
- 28: `pub struct SignupRequest {`
- 41: `pub struct DeviceInfo {`
- 50: `pub struct LoginResponse {`
- 60: `pub struct UserResponse {`
- 70: `pub struct RefreshTokenRequest {`
- 75: `pub struct RefreshTokenResponse {`
- 82: `pub struct LogoutRequest {`
- 88: `pub struct VerifySessionRequest {`
- 93: `pub struct VerifySessionResponse {`
- 100: `pub struct ChangePasswordRequest {`
- 107: `pub struct ForgotPasswordRequest {`
- 113: `pub struct ResetPasswordRequest {`
- 120: `pub struct Verify2FARequest {`
- 127: `pub struct Enable2FARequest {`
- 132: `pub struct Enable2FAResponse {`
- 139: `pub struct ApiResponse<T> {`
- 147: `pub struct ErrorResponse {`

### `src/backend/endpoints.rs`
- 1: `pub mod Endpoints{`
- 3: `pub struct UrlGetter{`
- 7: `impl UrlGetter{`
- 8: `pub fn new(version: Option<String>) -> Self{`
- 12: `pub fn normalize(&self,url: &str) -> String{`
- 19: `pub const LOGIN: &str = "/login";`
- 22: `pub const LOGOUT: &str = "/logout";`
- 25: `pub const SIGNUP: &str = "/signup";`
- 28: `pub const FORGOT_PASS: &str = "/reset";`
- 31: `pub const REFRESH_TOKEN: &str = "/refresh";`
- 34: `pub const VERIFY_SESSION: &str = "/verify";`
- 37: `pub const REVOKE_SESSION: &str = "/revoke";`
- 40: `pub const PROFILE: &str = "/profile";`
- 43: `pub const UPDATE_PROFILE: &str = "/profile/update";`
- 46: `pub const CHANGE_PASSWORD: &str = "/change-password";`
- 49: `pub const VERIFY_2FA: &str = "/verify-2fa";`
- 52: `pub const ENABLE_2FA: &str = "/enable-2fa";`
- 55: `pub const DISABLE_2FA: &str = "/disable-2fa";`
- 58: `pub const HOME: &str = "/home";`
- 61: `pub const SETTINGS: &str = "/settings";`
- 64: `pub const SETTINGS_ENDPOINTS: &[&str] = &["/name","/dob","/address","/pfp","/maritial_status","/gender","/email","/phone_no"];`
- 67: `pub const PRODUCTS:&[&str] = &["/product/loans","product/fixed_deposits","product/accounts","product/forex"];`
- 70: `pub const LOANS_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/custom_plan","/purchase","/track{id}","/get_all","/emi","/cancel"];`
- 73: `pub const FD_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/calculator","/custom_plan","/purchase","/track{id}","/get_all","/cancel"];`
- 76: `pub const ACCOUNTS_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/buy","/deactivate","/activate","/update_details"];`
- 79: `pub const FOREX_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/calculator","/purchase","/track{id}","/get_all"];`

### `src/backend/entities.rs`
- 1: `pub mod Entities{`
- 8: `pub struct User{`
- 16: `impl User{`
- 22: `pub fn new(email:String,phone: String,is_customer: bool) -> Self{`
- 31: `pub fn get_id(&self) -> Uuid{ self.id}`
- 33: `pub fn set_id(&mut self,id: Uuid){ self.id = id; }`
- 35: `pub fn new_id(&mut self,is_customer: bool){ self.id = if !is_customer {Uuid::now_v7()} else{Uuid::new_v4()};}`
- 38: `pub fn get_email(&self) -> String {self.email.clone()}`
- 40: `pub fn set_email(&mut self,email:String) {self.email = email;}`
- 43: `pub fn get_phone_no(&self) -> String {self.phone.clone()}`
- 45: `pub fn set_phone_no(&mut self,phone:String) {self.phone = phone;}`
- 51: `pub struct Audit{`
- 62: `impl Audit{`
- 64: `pub fn new(uid: Uuid,ldbid: Uuid,ws_id:Uuid) -> Self{`
- 70: `pub enum Role{`
- 76: `pub struct UserMetaData{`
- 82: `impl Default for UserMetaData{`
- 83: `fn default() -> Self {`
- 89: `pub struct Customer{`
- 98: `impl Customer{`
- 106: `pub fn new(email:String,phone: String,is_customer: bool,ldbid: Option<Uuid>,ws_id: Option<Uuid>,money: Money) -> Self{`
- 115: `pub fn new_from(user: User,user_metadata: UserMetaData,audit_fields: Audit,customer_type: Customer_t,balance:AccountBalance) -> Self{`
- 124: `pub fn validate_phone_no_v2(phone: &str) -> Result<(), ValidationError> {`
- 136: `pub fn validate_phone_no_v1(phone: &str) -> Result<(),ValidationError>{`
- 160: `pub struct Relationship{`
- 165: `impl Relationship{`
- 167: `pub fn new(relate: Relate) -> Self{`
- 173: `pub enum Relate{`
- 186: `pub struct Product{`
- 194: `impl Product{`
- 201: `pub fn new(product_category_id: Uuid,name: String,desc:String,product_type: Product_t) -> Self{`
- 208: `pub enum Product_t{`
- 216: `pub enum Customer_t{`
- 224: `pub struct Account{`
- 233: `pub enum Account_T{`
- 241: `pub enum ProductConfig{`
- 249: `pub struct AccountBalance {`
- 261: `impl AccountBalance{`
- 262: `pub fn new(curr: Option<Currency>) -> AccountBalance{`
- 269: `pub enum Currency {`
- 277: `impl Default for Currency{`
- 278: `fn default() -> Self {`
- 284: `pub struct Money {`
- 289: `impl Money{`
- 290: `pub fn new(units: i64,currency: Currency) -> Self{`
- 295: `impl Default for Money{`
- 296: `fn default() -> Self {`
- 303: `pub struct Loan{`
- 317: `impl Loan{`
- 318: `pub fn new(customer_id: Uuid, config: &ProductConfig) -> Self{`
- 331: `pub fn pay_emi(&mut self, payment: Money) -> Result<(), String>{`
- 344: `pub enum LoanStatus{`
- 352: `pub struct FD{`
- 365: `impl FD{`
- 366: `pub fn new(customer_id: Uuid, config: &ProductConfig, auto_renew: bool) -> Self{`
- 377: `pub fn mature(&mut self){ self.status = FDStatus::Matured; }`
- 379: `pub fn withdraw(&mut self) -> Result<Money, String>{`
- 393: `pub enum FDStatus{`
- 401: `pub struct Forex{`
- 412: `impl Forex{`
- 413: `pub fn new(customer_id: Uuid, config: &ProductConfig, exchange_rate: f64) -> Self{`
- 421: `pub fn complete(&mut self){ self.status = ForexStatus::Completed; }`
- 422: `pub fn cancel(&mut self){ self.status = ForexStatus::Cancelled; }`
- 426: `pub enum ForexStatus{`

### `src/backend/errors.rs`
- 1: `pub mod Error{`
- 2: `pub enum BackendErrors{`

### `src/backend/mod.rs`
- 1: `pub mod mapper;`
- 2: `pub mod errors;`
- 3: `pub mod entities;`
- 4: `pub mod endpoints;`
- 5: `pub mod dto;`
- 6: `pub mod dao;`
- 7: `pub mod controller;`
- 8: `pub mod crypto;`
- 9: `pub mod auth;`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 737 bytes; 30 lines; SHA-256 `453ed9d1f5c98fc38d027fd95f881488f9b2d63d236fffaf3eed07b4091b8ea8`.

```toml
[package]
name = "XnkRs"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
axum = "0.8.9"
reqwest = "0.13.5"
tower = "0.5.3"
tokio = { version = "1.0" , features = ["full"]}
validator = { version = "0.20", features = ["derive"] }
tonic = "0.14.6"
prost = "0.14.4"
chrono = { version = "0.4", features = ["serde"] }
serde = { version = "1" , features = ["derive"] }
serde_json = "1"
anyhow = "1"
uuid = { version = "1.0" , features = ["v4","v7","serde"]}
supabase-client-sdk = { version = "0.1", features = ["auth", "storage", "realtime"] }
phonenumber = "0.3.10"
jsonwebtoken = "9"
aes-gcm = "0.10"
flate2 = "1.0"
rand = "0.8"
sha2 = "0.10"
base64 = "0.22"
hex = "0.4"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,026 bytes; 674 lines; SHA-256 `268ce58548ddf7c8534ecc1be85b4a1a067b18b5910dad84f8251d414c12a3c8`.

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

FD_Bank :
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

    FD_Bank Copyright (C) 2026 Ihit R Acharya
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

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```md

```

### `src/backend/auth.rs`

- 10,936 bytes; 355 lines; SHA-256 `b7e56fcd0cde2363eb9680a26294985c9d7abff67faae7313b7a5f4382f23afa`.

```rust
pub mod Auth{
    use chrono::{Duration, Utc};
    use jsonwebtoken::{decode, encode, Algorithm, DecodingKey, EncodingKey, Header, Validation};
    use serde::{Deserialize, Serialize};
    use uuid::Uuid;
    use std::collections::HashMap;

    /// JWT Claims structure
    #[derive(Debug, Serialize, Deserialize)]
    pub struct Claims {
        pub sub: String, // User ID
        pub email: String,
        pub role: String,
        pub session_id: Uuid,
        pub iat: i64, // Issued at
        pub exp: i64, // Expiration
        pub iss: String, // Issuer
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct TokenPair {
        pub access_token: [REDACTED],
        pub refresh_token: String,
        pub expires_in: i64,
    }

    /// JWT Configuration
    pub struct JwtConfig {
        pub secret: String,
        pub access_token_expiry_hours: i64,
        pub refresh_token_expiry_days: i64,
        pub issuer: String,
    }

    impl Default for JwtConfig {
        fn default() -> Self {
            Self {
                secret: std::env::var("JWT_SECRET").unwrap_or_else(|_| "your-secret-key-change-in-production".to_string()),
                access_token_expiry_hours: 24,
                refresh_token_expiry_days: 7,
                issuer: "XnkRs".to_string(),
            }
        }
    }

    impl JwtConfig {
        pub fn new(secret: String, access_expiry_hours: i64, refresh_expiry_days: i64, issuer: String) -> Self {
            Self {
                secret,
                access_token_expiry_hours: access_expiry_hours,
                refresh_token_expiry_days: refresh_expiry_days,
                issuer,
            }
        }

        fn encoding_key(&self) -> EncodingKey {
            EncodingKey::from_secret(self.secret.as_ref())
        }

        fn decoding_key(&self) -> DecodingKey {
            DecodingKey::from_secret(self.secret.as_ref())
        }
    }

    /// Generate access token
    pub fn generate_access_token(
        user_id: Uuid,
        email: &str,
        role: &str,
        session_id: Uuid,
        config: &JwtConfig,
    ) -> Result<String, String> {
        let now = Utc::now();
        let exp = now + Duration::hours(config.access_token_expiry_hours);

        let claims = Claims {
            sub: user_id.to_string(),
            email: email.to_string(),
            role: role.to_string(),
            session_id,
            iat: now.timestamp(),
            exp: exp.timestamp(),
            iss: config.issuer.clone(),
        };

        encode(
            &Header::default(),
            &claims,
            &config.encoding_key(),
        )
        .map_err(|e| format!("Failed to generate access token: {}", e))
    }

    /// Generate refresh token
    pub fn generate_refresh_token(
        user_id: Uuid,
        session_id: Uuid,
        config: &JwtConfig,
    ) -> Result<String, String> {
        let now = Utc::now();
        let exp = now + Duration::days(config.refresh_token_expiry_days);

        let claims = Claims {
            sub: user_id.to_string(),
            email: "".to_string(),
            role: "refresh".to_string(),
            session_id,
            iat: now.timestamp(),
            exp: exp.timestamp(),
            iss: config.issuer.clone(),
        };

        encode(
            &Header::default(),
            &claims,
            &config.encoding_key(),
        )
        .map_err(|e| format!("Failed to generate refresh token: {}", e))
    }

    /// Generate token pair
    pub fn generate_token_pair(
        user_id: Uuid,
        email: &str,
        role: &str,
        session_id: Uuid,
        config: &JwtConfig,
    ) -> Result<TokenPair, String> {
        let access_token = [REDACTED], email, role, session_id, config)?;
        let refresh_token = generate_refresh_token(user_id, session_id, config)?;

        Ok(TokenPair {
            access_token,
            refresh_token,
            expires_in: config.access_token_expiry_hours * 3600,
        })
    }

    /// Validate access token and return claims
    pub fn validate_access_token(token: &str, config: &JwtConfig) -> Result<Claims, String> {
        let token_data = decode::<Claims>(
            token,
            &config.decoding_key(),
            &Validation::new(Algorithm::HS256),
        )
        .map_err(|e| format!("Token validation failed: {}", e))?;

        Ok(token_data.claims)
    }

    /// Validate refresh token and return claims
    pub fn validate_refresh_token(token: &str, config: &JwtConfig) -> Result<Claims, String> {
        let token_data = decode::<Claims>(
            token,
            &config.decoding_key(),
            &Validation::new(Algorithm::HS256),
        )
        .map_err(|e| format!("Refresh token validation failed: {}", e))?;

        if token_data.claims.role != "refresh" {
            return Err("Invalid refresh token".to_string());
        }

        Ok(token_data.claims)
    }

    /// Extract user ID from token
    pub fn extract_user_id(token: &str, config: &JwtConfig) -> Result<Uuid, String> {
        let claims = validate_access_token(token, config)?;
        Uuid::parse_str(&claims.sub).map_err(|e| format!("Invalid user ID in token: {}", e))
    }

    /// Extract session ID from token
    pub fn extract_session_id(token: &str, config: &JwtConfig) -> Result<Uuid, String> {
        let claims = validate_access_token(token, config)?;
        Ok(claims.session_id)
    }

    /// Check if token is expired
    pub fn is_token_expired(token: &str, config: &JwtConfig) -> Result<bool, String> {
        let claims = validate_access_token(token, config)?;
        let now = Utc::now().timestamp();
        Ok(now > claims.exp)
    }

    /// Session management structure
    #[derive(Debug, Clone)]
    pub struct Session {
        pub session_id: Uuid,
        pub user_id: Uuid,
        pub device_info: Option<String>,
        pub ip_address: Option<String>,
        pub created_at: chrono::DateTime<Utc>,
        pub expires_at: chrono::DateTime<Utc>,
        pub last_activity: chrono::DateTime<Utc>,
        pub is_active: bool,
    }

    impl Session {
        pub fn new(user_id: Uuid, device_info: Option<String>, ip_address: Option<String>, expiry_hours: i64) -> Self {
            let now = Utc::now();
            let expires_at = now + Duration::hours(expiry_hours);
            
            Self {
                session_id: Uuid::now_v7(),
                user_id,
                device_info,
                ip_address,
                created_at: now,
                expires_at,
                last_activity: now,
                is_active: true,
            }
        }

        pub fn update_activity(&mut self) {
            self.last_activity = Utc::now();
        }

        pub fn is_expired(&self) -> bool {
            Utc::now() > self.expires_at
        }

        pub fn revoke(&mut self) {
            self.is_active = false;
        }
    }

    /// In-memory session store (in production, use Redis or database)
    pub struct SessionStore {
        sessions: HashMap<Uuid, Session>,
    }

    impl SessionStore {
        pub fn new() -> Self {
            Self {
                sessions: HashMap::new(),
            }
        }

        pub fn create_session(&mut self, session: Session) -> Uuid {
            let session_id = session.session_id;
            self.sessions.insert(session_id, session);
            session_id
        }

        pub fn get_session(&self, session_id: Uuid) -> Option<&Session> {
            self.sessions.get(&session_id)
        }

        pub fn get_session_mut(&mut self, session_id: Uuid) -> Option<&mut Session> {
            self.sessions.get_mut(&session_id)
        }

        pub fn revoke_session(&mut self, session_id: Uuid) -> Result<(), String> {
            if let Some(session) = self.sessions.get_mut(&session_id) {
                session.revoke();
                Ok(())
            } else {
                Err("Session not found".to_string())
            }
        }

        pub fn revoke_all_user_sessions(&mut self, user_id: Uuid) {
            for session in self.sessions.values_mut() {
                if session.user_id == user_id {
                    session.revoke();
                }
            }
        }

        pub fn cleanup_expired_sessions(&mut self) {
            let now = Utc::now();
            self.sessions.retain(|_, session| session.expires_at > now);
        }

        pub fn get_active_sessions(&self, user_id: Uuid) -> Vec<&Session> {
            self.sessions
                .values()
                .filter(|s| s.user_id == user_id && s.is_active && !s.is_expired())
                .collect()
        }
    }

    impl Default for SessionStore {
        fn default() -> Self {
            Self::new()
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn test_generate_and_validate_token() {
            let config = JwtConfig::default();
            let user_id = Uuid::new_v4();
            let session_id = Uuid::new_v4();
            
            let token = generate_access_token(
                user_id,
                "test@example.com",
                "user",
                session_id,
                &config,
            ).unwrap();
            
            let claims = validate_access_token(&token, &config).unwrap();
            assert_eq!(claims.sub, user_id.to_string());
            assert_eq!(claims.email, "test@example.com");
        }

        #[test]
        fn test_token_pair_generation() {
            let config = JwtConfig::default();
            let user_id = Uuid::new_v4();
            let session_id = Uuid::new_v4();
            
            let token_pair = generate_token_pair(
                user_id,
                "test@example.com",
                "user",
                session_id,
                &config,
            ).unwrap();
            
            assert!(!token_pair.access_token.is_empty());
            assert!(!token_pair.refresh_token.is_empty());
        }

        #[test]
        fn test_session_creation() {
            let user_id = Uuid::new_v4();
            let session = Session::new(user_id, Some("Device".to_string()), Some("127.0.0.1".to_string()), 24);
            
            assert_eq!(session.user_id, user_id);
            assert!(session.is_active);
            assert!(!session.is_expired());
        }

        #[test]
        fn test_session_store() {
            let mut store = SessionStore::new();
            let user_id = Uuid::new_v4();
            let session = Session::new(user_id, None, None, 24);
            
            let session_id = store.create_session(session);
            let retrieved = store.get_session(session_id);
            
            assert!(retrieved.is_some());
            assert_eq!(retrieved.unwrap().user_id, user_id);
        }
    }
}
```

### `src/backend/controller.rs`

- 28,923 bytes; 820 lines; SHA-256 `2d33a82d14f4c568d8a1f397ed8fdeddd17ef5cd5c3fd6bb8816d2e19de5607f`.

```rust
pub mod Controller{
    use axum::{Json, Router, extract::State, http::{StatusCode, HeaderMap}, response::IntoResponse};
    use std::sync::Arc;
    use tokio::sync::RwLock;
    use uuid::Uuid;
    use validator::Validate;

    use crate::backend::endpoints::Endpoints::{
        LOGIN, LOGOUT, SIGNUP, REFRESH_TOKEN, VERIFY_SESSION, REVOKE_SESSION,
        PROFILE, UPDATE_PROFILE, CHANGE_PASSWORD, VERIFY_2FA, ENABLE_2FA, DISABLE_2FA,
        FORGOT_PASS, UrlGetter
    };
    use crate::backend::dto::Dto::{
        EncryptedPayload, LoginRequest, LoginResponse, UserResponse,
        RefreshTokenRequest, RefreshTokenResponse, LogoutRequest,
        VerifySessionRequest, VerifySessionResponse, ChangePasswordRequest,
        ForgotPasswordRequest, ResetPasswordRequest, Verify2FARequest,
        Enable2FARequest, Enable2FAResponse, SignupRequest, ApiResponse, ErrorResponse
    };
    use crate::backend::crypto::Crypto::{ EncryptionKey, decrypt_and_uncompress, encrypt_and_compress};
    use crate::backend::auth::Auth::{JwtConfig, TokenPair, Session, SessionStore, generate_token_pair,
        validate_access_token, validate_refresh_token, extract_user_id, extract_session_id,
    };
    use crate::backend::entities::Entities::{User, Role, UserMetaData};

    /// Application state containing session store and JWT config
    #[derive(Clone)]
    pub struct AppState {
        pub session_store: Arc<RwLock<SessionStore>>,
        pub jwt_config: Arc<JwtConfig>,
        pub encryption_key: Arc<EncryptionKey>,
    }

    impl AppState {
        pub fn new(jwt_config: JwtConfig, encryption_key: EncryptionKey) -> Self {
            Self {
                session_store: Arc::new(RwLock::new(SessionStore::new())),
                jwt_config: Arc::new(jwt_config),
                encryption_key: Arc::new(encryption_key),
            }
        }
    }

    /// Initialize the controller with all routes
    pub fn init_controller(ip: String, g: UrlGetter, state: AppState) -> Router {
        axum::Router::new()
            .route(&g.normalize(LOGIN), axum::routing::post(handle_login))
            .route(&g.normalize(LOGOUT), axum::routing::post(handle_logout))
            .route(&g.normalize(SIGNUP), axum::routing::post(handle_signup))
            .route(&g.normalize(REFRESH_TOKEN), axum::routing::post(handle_refresh_token))
            .route(&g.normalize(VERIFY_SESSION), axum::routing::post(handle_verify_session))
            .route(&g.normalize(REVOKE_SESSION), axum::routing::post(handle_revoke_session))
            .route(&g.normalize(PROFILE), axum::routing::get(handle_get_profile))
            .route(&g.normalize(UPDATE_PROFILE), axum::routing::put(handle_update_profile))
            .route(&g.normalize(CHANGE_PASSWORD), axum::routing::post(handle_change_password))
            .route(&g.normalize(VERIFY_2FA), axum::routing::post(handle_verify_2fa))
            .route(&g.normalize(ENABLE_2FA), axum::routing::post(handle_enable_2fa))
            .route(&g.normalize(DISABLE_2FA), axum::routing::post(handle_disable_2fa))
            .route(&g.normalize(FORGOT_PASS), axum::routing::post(handle_forgot_password))
            .fallback(fallback)
            .with_state(state)
    }

    /// Fallback handler for unknown routes
    async fn fallback(uri: axum::http::Uri) -> impl IntoResponse {
        (StatusCode::NOT_FOUND, Json(ErrorResponse {
            error: "Route not found".to_string(),
            code: "NOT_FOUND".to_string(),
            details: Some(format!("No route for {}", uri)),
        }))
    }

    /// Middleware to decrypt encrypted payload
    async fn decrypt_payload<T: for<'de> serde::Deserialize<'de>>(
        payload: EncryptedPayload,
        encryption_key: &EncryptionKey,
    ) -> Result<T, (StatusCode, Json<ErrorResponse>)> {
        let decrypted_bytes = decrypt_and_uncompress(
            &payload.encrypted_data,
            &payload.nonce,
            encryption_key,
        ).map_err(|e| (
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                error: "Decryption failed".to_string(),
                code: "DECRYPTION_ERROR".to_string(),
                details: Some(e),
            })
        ))?;

        serde_json::from_slice::<T>(&decrypted_bytes).map_err(|e| (
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                error: "Invalid payload".to_string(),
                code: "INVALID_PAYLOAD".to_string(),
                details: Some(format!("JSON parsing error: {}", e)),
            })
        ))
    }

    /// Middleware to encrypt response payload
    fn encrypt_response<T: serde::Serialize>(
        data: T,
        encryption_key: &EncryptionKey,
    ) -> Result<Json<EncryptedPayload>, (StatusCode, Json<ErrorResponse>)> {
        let json_bytes = serde_json::to_vec(&data).map_err(|e| (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(ErrorResponse {
                error: "Serialization failed".to_string(),
                code: "SERIALIZATION_ERROR".to_string(),
                details: Some(format!("JSON serialization error: {}", e)),
            })
        ))?;

        let encrypted = encrypt_and_compress(&json_bytes, encryption_key).map_err(|e| (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(ErrorResponse {
                error: "Encryption failed".to_string(),
                code: "ENCRYPTION_ERROR".to_string(),
                details: Some(e),
            })
        ))?;

        Ok(Json(EncryptedPayload {
            encrypted_data: encrypted.encrypted_data,
            nonce: encrypted.nonce,
            compressed: encrypted.compressed,
        }))
    }

    /// Handle login with encrypted payload, JWT generation, and session management
    async fn handle_login(
        State(state): State<AppState>,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        // Decrypt and decompress the payload
        let login_request: LoginRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        // Validate the request
        if let Err(errors) = login_request.validate() {
            return (
                StatusCode::BAD_REQUEST,
                Json(ErrorResponse {
                    error: "Validation failed".to_string(),
                    code: "VALIDATION_ERROR".to_string(),
                    details: Some(format!("{:?}", errors)),
                })
            );
        }

        // TODO: Implement actual user authentication against database
        // For now, we'll create a mock user
        let user_id = Uuid::new_v4();
        let user = User::new(login_request.email.clone(), "+919876543210".to_string(), true);
        let role = Role::User;
        
        // Create session
        let device_info_str = login_request.device_info.as_ref().map(|d| serde_json::to_string(d).unwrap_or_default());
        let session = Session::new(user_id, device_info_str, None, 24);
        
        let mut session_store = state.session_store.write().await;
        let session_id = session_store.create_session(session);
        drop(session_store);

        // Generate JWT tokens
        let token_pair = match generate_token_pair(
            user_id,
            &login_request.email,
            "user",
            session_id,
            &state.jwt_config,
        ) {
            Ok(pair) => pair,
            Err(e) => {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(ErrorResponse {
                        error: "Token generation failed".to_string(),
                        code: "TOKEN_ERROR".to_string(),
                        details: Some(e),
                    })
                );
            }
        };

        // Build response
        let login_response = LoginResponse {
            access_token: [REDACTED],
            refresh_token: token_pair.refresh_token,
            token_type: "Bearer".to_string(),
            expires_in: token_pair.expires_in,
            user: UserResponse {
                id: user_id,
                email: login_request.email,
                phone: user.get_phone_no(),
                role: format!("{:?}", role),
                is_verified: true,
                created_at: chrono::Utc::now(),
            },
            session_id,
        };

        // Encrypt response
        match encrypt_response(login_response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle logout
    async fn handle_logout(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        // Extract token from Authorization header
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        // Decrypt payload
        let logout_request: LogoutRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        // Validate token and extract session
        let session_id = match extract_session_id(token, &state.jwt_config) {
            Ok(id) => id,
            Err(e) => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Invalid token".to_string(),
                        code: "INVALID_TOKEN".to_string(),
                        details: Some(e),
                    })
                );
            }
        };

        // Revoke session
        let mut session_store = state.session_store.write().await;
        match session_store.revoke_session(session_id) {
            Ok(_) => {
                let response = ApiResponse {
                    success: true,
                    message: "Logged out successfully".to_string(),
                    data: None::<String>,
                    error: None,
                };
                match encrypt_response(response, &state.encryption_key) {
                    Ok(encrypted) => (StatusCode::OK, encrypted),
                    Err(e) => e,
                }
            }
            Err(e) => (
                StatusCode::NOT_FOUND,
                Json(ErrorResponse {
                    error: "Session not found".to_string(),
                    code: "SESSION_NOT_FOUND".to_string(),
                    details: Some(e),
                })
            ),
        }
    }

    /// Handle signup
    async fn handle_signup(
        State(state): State<AppState>,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let signup_request: SignupRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        if let Err(errors) = signup_request.validate() {
            return (
                StatusCode::BAD_REQUEST,
                Json(ErrorResponse {
                    error: "Validation failed".to_string(),
                    code: "VALIDATION_ERROR".to_string(),
                    details: Some(format!("{:?}", errors)),
                })
            );
        }

        // TODO: Implement actual user creation in database
        let user_id = Uuid::new_v4();
        
        let response = ApiResponse {
            success: true,
            message: "User created successfully".to_string(),
            data: Some(user_id.to_string()),
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::CREATED, encrypted),
            Err(e) => e,
        }
    }

    /// Handle refresh token
    async fn handle_refresh_token(
        State(state): State<AppState>,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let refresh_request: RefreshTokenRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        // Validate refresh token
        let claims = match validate_refresh_token(&refresh_request.refresh_token, &state.jwt_config) {
            Ok(c) => c,
            Err(e) => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Invalid refresh token".to_string(),
                        code: "INVALID_REFRESH_TOKEN".to_string(),
                        details: Some(e),
                    })
                );
            }
        };

        // Check if session is still active
        let session_store = state.session_store.read().await;
        let session = match session_store.get_session(claims.session_id) {
            Some(s) => s,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Session not found".to_string(),
                        code: "SESSION_NOT_FOUND".to_string(),
                        details: None,
                    })
                );
            }
        };

        if !session.is_active || session.is_expired() {
            return (
                StatusCode::UNAUTHORIZED,
                Json(ErrorResponse {
                    error: "Session expired or revoked".to_string(),
                    code: "SESSION_EXPIRED".to_string(),
                    details: None,
                })
            );
        }
        drop(session_store);

        // Generate new token pair
        let user_id = Uuid::parse_str(&claims.sub).unwrap_or_default();
        let token_pair = match generate_token_pair(
            user_id,
            &claims.email,
            "user",
            claims.session_id,
            &state.jwt_config,
        ) {
            Ok(pair) => pair,
            Err(e) => {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(ErrorResponse {
                        error: "Token generation failed".to_string(),
                        code: "TOKEN_ERROR".to_string(),
                        details: Some(e),
                    })
                );
            }
        };

        let response = RefreshTokenResponse {
            access_token: [REDACTED],
            refresh_token: token_pair.refresh_token,
            expires_in: token_pair.expires_in,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle verify session
    async fn handle_verify_session(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        let verify_request: VerifySessionRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        let session_store = state.session_store.read().await;
        let session = match session_store.get_session(verify_request.session_id) {
            Some(s) => s,
            None => {
                return (
                    StatusCode::NOT_FOUND,
                    Json(ErrorResponse {
                        error: "Session not found".to_string(),
                        code: "SESSION_NOT_FOUND".to_string(),
                        details: None,
                    })
                );
            }
        };

        let response = VerifySessionResponse {
            valid: session.is_active && !session.is_expired(),
            expires_at: session.expires_at,
            last_activity: session.last_activity,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle revoke session
    async fn handle_revoke_session(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        let user_id = match extract_user_id(token, &state.jwt_config) {
            Ok(id) => id,
            Err(e) => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Invalid token".to_string(),
                        code: "INVALID_TOKEN".to_string(),
                        details: Some(e),
                    })
                );
            }
        };

        let mut session_store = state.session_store.write().await;
        session_store.revoke_all_user_sessions(user_id);

        let response = ApiResponse {
            success: true,
            message: "All sessions revoked successfully".to_string(),
            data: None::<String>,
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle get profile
    async fn handle_get_profile(
        State(state): State<AppState>,
        headers: HeaderMap,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        let user_id = match extract_user_id(token, &state.jwt_config) {
            Ok(id) => id,
            Err(e) => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Invalid token".to_string(),
                        code: "INVALID_TOKEN".to_string(),
                        details: Some(e),
                    })
                );
            }
        };

        // TODO: Fetch user from database
        let user_response = UserResponse {
            id: user_id,
            email: "user@example.com".to_string(),
            phone: "+919876543210".to_string(),
            role: "User".to_string(),
            is_verified: true,
            created_at: chrono::Utc::now(),
        };

        match encrypt_response(user_response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle update profile
    async fn handle_update_profile(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let _token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        // TODO: Implement profile update logic
        let response = ApiResponse {
            success: true,
            message: "Profile updated successfully".to_string(),
            data: None::<String>,
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle change password
    async fn handle_change_password(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let _token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        let change_request: ChangePasswordRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        if let Err(errors) = change_request.validate() {
            return (
                StatusCode::BAD_REQUEST,
                Json(ErrorResponse {
                    error: "Validation failed".to_string(),
                    code: "VALIDATION_ERROR".to_string(),
                    details: Some(format!("{:?}", errors)),
                })
            );
        }

        // TODO: Implement password change logic
        let response = ApiResponse {
            success: true,
            message: "Password changed successfully".to_string(),
            data: None::<String>,
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle verify 2FA
    async fn handle_verify_2fa(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let _token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        let verify_request: Verify2FARequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        // TODO: Implement 2FA verification logic
        let response = ApiResponse {
            success: true,
            message: "2FA verified successfully".to_string(),
            data: None::<String>,
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle enable 2FA
    async fn handle_enable_2fa(
        State(state): State<AppState>,
        headers: HeaderMap,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let _token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        let enable_request: Enable2FARequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        // TODO: Implement 2FA enable logic
        let response = Enable2FAResponse {
            secret: "JBSWY3DPEHPK3PXP".to_string(),
            qr_code_url: "otpauth://totp/XnkRs:user@example.com?secret=JBSWY3DPEHPK3PXP&issuer=XnkRs".to_string(),
            backup_codes: vec!["123456".to_string(), "789012".to_string()],
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle disable 2FA
    async fn handle_disable_2fa(
        State(state): State<AppState>,
        headers: HeaderMap,
    ) -> impl IntoResponse {
        let auth_header = headers.get("authorization")
            .and_then(|h| h.to_str().ok())
            .and_then(|h| h.strip_prefix("Bearer "));

        let _token = match auth_header {
            Some(t) => t,
            None => {
                return (
                    StatusCode::UNAUTHORIZED,
                    Json(ErrorResponse {
                        error: "Missing authorization token".to_string(),
                        code: "MISSING_TOKEN".to_string(),
                        details: None,
                    })
                );
            }
        };

        // TODO: Implement 2FA disable logic
        let response = ApiResponse {
            success: true,
            message: "2FA disabled successfully".to_string(),
            data: None::<String>,
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }

    /// Handle forgot password
    async fn handle_forgot_password(
        State(state): State<AppState>,
        Json(payload): Json<EncryptedPayload>,
    ) -> impl IntoResponse {
        let forgot_request: ForgotPasswordRequest = match decrypt_payload(payload, &state.encryption_key).await {
            Ok(req) => req,
            Err(e) => return e,
        };

        if let Err(errors) = forgot_request.validate() {
            return (
                StatusCode::BAD_REQUEST,
                Json(ErrorResponse {
                    error: "Validation failed".to_string(),
                    code: "VALIDATION_ERROR".to_string(),
                    details: Some(format!("{:?}", errors)),
                })
            );
        }

        // TODO: Implement forgot password logic (send email with reset link)
        let response = ApiResponse {
            success: true,
            message: "Password reset email sent successfully".to_string(),
            data: None::<String>,
            error: None,
        };

        match encrypt_response(response, &state.encryption_key) {
            Ok(encrypted) => (StatusCode::OK, encrypted),
            Err(e) => e,
        }
    }
}
```

### `src/backend/crypto.rs`

- 3,591 bytes; 99 lines; SHA-256 `3a39d23b000d1c7b23f92d32a60b18bbbb20bb430c7b1c22c3328bc26da7393d`.

```rust
pub mod Crypto{
    use aes_gcm::{aead::{Aead, AeadCore, KeyInit},Aes256Gcm, Nonce};
    use base64::{engine::general_purpose::STANDARD, Engine};
    use flate2::read::GzDecoder;
    use flate2::write::GzEncoder;
    use flate2::Compression;
    use rand::Rng;
    use serde::{Deserialize, Serialize};
    use sha2::{Digest, Sha256};
    use std::io::{Read, Write};


    #[derive(Clone)]
    pub struct EncryptionKey {
        key: [u8; 32],
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct EncryptedData {
        pub encrypted_data: String,
        pub nonce: String,
        pub compressed: bool,
    }


    impl EncryptionKey {
        pub fn new() -> Self {
            let mut key = [0u8; 32];
            rand::thread_rng().fill(&mut key);
            Self { key }
        }

        pub fn from_bytes(key: [u8; 32]) -> Self { Self { key } }

        pub fn as_bytes(&self) -> &[u8; 32] { &self.key }

        /// SHA256 on password+salt
        pub fn from_password(password: [REDACTED], salt: &[u8]) -> Self {
            let mut hasher = Sha256::new();
            hasher.update(password.as_bytes());
            hasher.update(salt);
            let mut key = [0u8; 32];
            key.copy_from_slice(&hasher.finalize());
            Self { key }
        }

    }

    /// Encrypt using AES256 gcm
    pub fn encrypt(data: &[u8], key: &EncryptionKey) -> Result<(Vec<u8>, Vec<u8>), String> {
        let cipher = Aes256Gcm::new(key.as_bytes().into());
        let nonce = Aes256Gcm::generate_nonce(&mut rand::thread_rng());
        cipher.encrypt(&nonce, data).map(|encrypted| (encrypted, nonce.to_vec())).map_err(|e| format!("Encryption failed: {}", e))
    }

    /// Decrypt AES256 gcm
    pub fn decrypt(data: &[u8], nonce: &[u8], key: &EncryptionKey) -> Result<Vec<u8>, String> {
        let cipher = Aes256Gcm::new(key.as_bytes().into());
        let nonce = Nonce::from_slice(nonce);
        cipher.decrypt(nonce, data).map_err(|e| format!("Decryption failed: {}", e))
    }

    /// Compress data using gzip
    pub fn compress(data: &[u8]) -> Result<Vec<u8>, String> {
        let mut enc = GzEncoder::new(Vec::new(), Compression::default());
        enc.write_all(data).map_err(|e| format!("Compression failed: {}", e))?;
        enc.finish().map_err(|e| format!("Compression failed: {}", e))
    }

    /// Uncompress data using gzip
    pub fn uncompress(data: &[u8]) -> Result<Vec<u8>, String> {
        let mut dec = GzDecoder::new(data);
        let mut buff = Vec::new();
        dec.read_to_end(&mut buff).map_err(|e| format!("Uncompression failed: {}", e))?;
        Ok(buff)
    }

    /// Compresses data then encrypts 
    pub fn encrypt_and_compress(data: &[u8], key: &EncryptionKey) -> Result<EncryptedData, String> {
        let (encryp, nonce) = encrypt(&compress(data)?, key)?;
        Ok(EncryptedData {encrypted_data: STANDARD.encode(&encryp),nonce: STANDARD.encode(&nonce),compressed: true})
    }

    /// Decryppts then uncompresses 
    pub fn decrypt_and_uncompress(data: &str,nonce: &str,key: &EncryptionKey) -> Result<Vec<u8>, String> {
        uncompress(&decrypt(& STANDARD.decode(data).map_err(|e| format!("Base64 decode failed: {}", e))?, &STANDARD.decode(nonce).map_err(|e| format!("Base64 decode nonce failed: {}", e))?, key)?)
    }

    /// SHA256 hash of data
    pub fn hash(data: &[u8]) -> String {
        let mut hasher = Sha256::new();
        hasher.update(data);
        hex::encode(hasher.finalize())
    }

    /// Verify hash
    pub fn verify_hash(data: &[u8], hash_d: &str) -> bool { hash(data) == hash_d }

}
```

### `src/backend/dao.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/backend/dto.rs`

- 4,206 bytes; 153 lines; SHA-256 `59dbeb15f59895ee80b0cd0b11183950629390ef2e54855dd7b14349180da224`.

```rust
pub mod Dto{
    use serde::{Deserialize, Serialize};
    use uuid::Uuid;
    use chrono::{DateTime, Utc};
    use crate::backend::entities::Entities::validate_phone_no_v2;
    use validator::Validate;

    /// Encrypted payload structure for client server comm
    #[derive(Debug, Serialize, Deserialize)]
    pub struct EncryptedPayload {
        pub encrypted_data: String,
        pub nonce: String,
        pub compressed: bool,
    }

    #[derive(Debug, Serialize, Deserialize, Validate)]
    pub struct LoginRequest {
        #[validate(email)]
        pub email: String,
        #[validate(length(max=255,min=8))]
        pub password: [REDACTED],
        pub remember_me: Option<bool>,
        pub device_info: Option<DeviceInfo>,
    }

    /// Signup request DTO
    #[derive(Debug, Serialize, Deserialize, Validate)]
    pub struct SignupRequest {
        #[validate(email)]
        pub email: String,
        #[validate(length(min = 8))]
        pub password: [REDACTED],
        #[validate(custom(function = "validate_phone_no_v2"))]
        pub phone: String,
        pub full_name: String,
        pub device_info: Option<DeviceInfo>,
    }

    /// Device information for sess tracking
    #[derive(Debug, Serialize, Deserialize, Clone)]
    pub struct DeviceInfo {
        pub device_type: String,
        pub os: String,
        pub browser: Option<String>,
        pub ip_address: Option<String>,
        pub user_agent: Option<String>,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct LoginResponse {
        pub access_token: [REDACTED],
        pub refresh_token: String,
        pub token_type: String,
        pub expires_in: i64,
        pub user: UserResponse,
        pub session_id: Uuid,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct UserResponse {
        pub id: Uuid,
        pub email: String,
        pub phone: String,
        pub role: String,
        pub is_verified: bool,
        pub created_at: DateTime<Utc>,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct RefreshTokenRequest {
        pub refresh_token: String,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct RefreshTokenResponse {
        pub access_token: [REDACTED],
        pub refresh_token: String,
        pub expires_in: i64,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct LogoutRequest {
        pub refresh_token: String,
        pub session_id: Uuid,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct VerifySessionRequest {
        pub session_id: Uuid,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct VerifySessionResponse {
        pub valid: bool,
        pub expires_at: DateTime<Utc>,
        pub last_activity: DateTime<Utc>,
    }

    #[derive(Debug, Serialize, Deserialize, Validate)]
    pub struct ChangePasswordRequest {
        pub current_password: String,
        #[validate(length(min = 8))]
        pub new_password: String,
    }

    #[derive(Debug, Serialize, Deserialize, Validate)]
    pub struct ForgotPasswordRequest {
        #[validate(email)]
        pub email: String,
    }

    #[derive(Debug, Serialize, Deserialize, Validate)]
    pub struct ResetPasswordRequest {
        pub token: String,
        #[validate(length(min = 8))]
        pub new_password: String,
    }

    #[derive(Debug, Serialize, Deserialize, Validate)]
    pub struct Verify2FARequest {
        pub code: String,
        #[validate(length(min = 6, max = 6))]
        pub totp_code: String,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct Enable2FARequest {
        pub password: [REDACTED],
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct Enable2FAResponse {
        pub secret: String,
        pub qr_code_url: String,
        pub backup_codes: Vec<String>,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct ApiResponse<T> {
        pub success: bool,
        pub message: String,
        pub data: Option<T>,
        pub error: Option<String>,
    }

    #[derive(Debug, Serialize, Deserialize)]
    pub struct ErrorResponse {
        pub error: String,
        pub code: String,
        pub details: Option<String>,
    }

}
```

### `src/backend/endpoints.rs`

- 2,544 bytes; 81 lines; SHA-256 `ce5e0ebc5724b21f10e4b070b95405dcf38630611a98afe4b0059abb3a44d009`.

```rust
pub mod Endpoints{

    pub struct UrlGetter{
        pub version: String,
    }

    impl UrlGetter{
        pub fn new(version: Option<String>) -> Self{
            Self { version: version.unwrap_or("".to_string()) }
        }
        
        pub fn normalize(&self,url: &str) -> String{
            format!("/{}/{}",self.version,url)
        }
    }


    /// Login page endpoint
    pub const LOGIN: &str = "/login";

    /// Login out endpoint
    pub const LOGOUT: &str = "/logout";

    /// Signup page endpoint
    pub const SIGNUP: &str = "/signup";
    
    /// Reset acc/alt acc endpoint
    pub const FORGOT_PASS: &str = "/reset";

    /// Refresh token endpoint
    pub const REFRESH_TOKEN: &str = "/refresh";

    /// Verify session endpoint
    pub const VERIFY_SESSION: &str = "/verify";

    /// Revoke session endpoint
    pub const REVOKE_SESSION: &str = "/revoke";

    /// Get user profile endpoint
    pub const PROFILE: &str = "/profile";

    /// Update profile endpoint
    pub const UPDATE_PROFILE: &str = "/profile/update";

    /// Change password endpoint
    pub const CHANGE_PASSWORD: &str = "/change-password";

    /// 2FA verify endpoint
    pub const VERIFY_2FA: &str = "/verify-2fa";

    /// Enable 2FA endpoint
    pub const ENABLE_2FA: &str = "/enable-2fa";

    /// Disable 2FA endpoint
    pub const DISABLE_2FA: &str = "/disable-2fa";

    /// Customer home endpoint
    pub const HOME: &str = "/home";

    /// Customer settings endpoint
    pub const SETTINGS: &str = "/settings";

    /// Sub-endpoints in settings
    pub const SETTINGS_ENDPOINTS: &[&str] = &["/name","/dob","/address","/pfp","/maritial_status","/gender","/email","/phone_no"];    

    /// Products Prefix
    pub const PRODUCTS:&[&str] = &["/product/loans","product/fixed_deposits","product/accounts","product/forex"];
    
    /// Sub-endpoints in loans product
    pub const LOANS_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/custom_plan","/purchase","/track{id}","/get_all","/emi","/cancel"];

    /// Sub-endpoints in FD product
    pub const FD_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/calculator","/custom_plan","/purchase","/track{id}","/get_all","/cancel"];

    /// Sub-endpoints in Account product
    pub const ACCOUNTS_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/buy","/deactivate","/activate","/update_details"];

    /// Sub-endpoints in forex product
    pub const FOREX_ENDPOINTS:&[&str] = &["/offers","/information","TnC","/calculator","/purchase","/track{id}","/get_all"];

}
```

### `src/backend/entities.rs`

- 15,479 bytes; 433 lines; SHA-256 `bbec826c958e7544760c435280009d1fdc6ea1a23fb752902344877213003ff0`.

```rust
pub mod Entities{
use chrono::{DateTime, NaiveDateTime, Utc};
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use validator::{Validate,ValidationError};

    #[derive(Debug,Serialize,Deserialize,Validate)]
    pub struct User{
        id: Uuid,
        #[validate(email)]
        email: String,
        #[validate(custom(function="validate_phone_no_v2"))]
        phone: String,
    }

    impl User{
        /// Used to create a new User
        /// Args:
        ///     email: String = The email of user to be created
        ///     phone: String = The phone_no inclusive of countrycode,for user to be created
        ///     is_customer: bool = Uuid generation changes based on if user is customer or not
        pub fn new(email:String,phone: String,is_customer: bool) -> Self{
            // Based on if user is customer we allot uuid
            // v4 is completely random
            // v7 is timestamp based prefix + random 
            // We add timestamp to temp users
            Self { id: if !is_customer {Uuid::now_v7()} else{Uuid::new_v4()} , email, phone }
        }

        // Id Getter
        pub fn get_id(&self) -> Uuid{ self.id}
        // Id Setter
        pub fn set_id(&mut self,id: Uuid){ self.id = id; }
        // Regenrate Id 
        pub fn new_id(&mut self,is_customer: bool){ self.id = if !is_customer {Uuid::now_v7()} else{Uuid::new_v4()};}

        // Email Getter
        pub fn get_email(&self) -> String {self.email.clone()}
        // Email Setter
        pub fn set_email(&mut self,email:String) {self.email = email;}

        // Phone getter
        pub fn get_phone_no(&self) -> String {self.phone.clone()}
        // Phone Setter
        pub fn set_phone_no(&mut self,phone:String) {self.phone = phone;}
    }


    /// Audit Fields for Structures
    #[derive(Debug,Deserialize,Serialize)]
    pub struct Audit{
        pub uid: Uuid,
        pub uuid: Uuid,
        pub ldbid: Uuid,
        pub ws_id: Uuid,
        pub effective_date: DateTime<Utc>,
        pub created_at: DateTime<Utc>,
        pub updated_at: DateTime<Utc>,
        pub host_timestamp: NaiveDateTime,
    }

    impl Audit{
        /// Create new Audit struct
        pub fn new(uid: Uuid,ldbid: Uuid,ws_id:Uuid) -> Self{
            Self { uid,uuid: Uuid::now_v7(), ldbid , ws_id, effective_date: Utc::now(), created_at: Utc::now(), updated_at: Utc::now(), host_timestamp: Utc::now().naive_local()}
        }
    }

    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum Role{
        Admin,
        User,
    }

    #[derive(Debug,Serialize,Deserialize)]
    pub struct UserMetaData{
        pub role: Role,
        pub is_valid: bool,
        pub user_meta_data_id: Uuid
    }

    impl Default for UserMetaData{
        fn default() -> Self {
            Self { role: Role::User, is_valid: true,user_meta_data_id: Uuid::new_v4()}
        }
    }

    #[derive(Debug,Serialize,Deserialize)]
    pub struct Customer{
        user: User,
        user_metadata: UserMetaData,
        audit_fields: Audit,
        customer_type: Customer_t,
        balance: AccountBalance,
        relationships: Vec<Relationship>
    }

    impl Customer{
        /// Used to create a new Customer 
        /// Args:
        ///     email: String = The email of user to be created
        ///     phone: String = The phone_no inclusive of countrycode,for user to be created
        ///     is_customer: bool = Uuid generation changes based on if user is customer or not
        ///     ldbid: Option<Uuid> = Uuid of logical database where customer to be storred else a new one is generated
        ///     ws_id: Option<Uuid> = Uuid of workspace from where customer creation request is sent from else a new one is generated
        pub fn new(email:String,phone: String,is_customer: bool,ldbid: Option<Uuid>,ws_id: Option<Uuid>,money: Money) -> Self{
            let user = User::new(email, phone, is_customer);
            let (uuid,ldbid,ws_id) = (user.get_id(),ldbid.unwrap_or(Uuid::new_v4()),ws_id.unwrap_or(Uuid::new_v4()));
            let mut balance = AccountBalance::new(Some(money.currency));
            balance.available = money;
            Self { user,user_metadata: UserMetaData::default() , audit_fields:Audit::new(uuid, ldbid, ws_id),customer_type: Customer_t::Normal,relationships:vec![],balance}   
        }

        /// Create new user from the individual components if present
        pub fn new_from(user: User,user_metadata: UserMetaData,audit_fields: Audit,customer_type: Customer_t,balance:AccountBalance) -> Self{
            Self { user, user_metadata, audit_fields,customer_type,relationships:vec![],balance}
        }
    }



    /// Validate international phone number standards
    /// v2 api used Internally to validate phone numbers
    pub fn validate_phone_no_v2(phone: &str) -> Result<(), ValidationError> {
        match phonenumber::parse(None, phone) {
            Ok(number) if phonenumber::is_valid(&number) => Ok(()),
            _ => Err(ValidationError::new("invalid_phone_number")),
        }
    }



    #[deprecated]
    /// Internal validation function to validate phone numbers
    /// v1 supporting simple logic
    pub fn validate_phone_no_v1(phone: &str) -> Result<(),ValidationError>{
        let phone = if phone.starts_with("+") {phone.strip_prefix("+").unwrap()}else{phone};
        if let Some(z) = phone.find("-"){
            let (country_code,phone_no) = phone.split_at(z);
            if phone_no.len() != 10{
                return Err(ValidationError::new("Phone number has to be ten digits long"));
            }
            if !phone_no.as_bytes().iter().all(|&x| x >= b'0' && x <= b'9'){
                return Err(ValidationError::new("Phone number is a numeric only"));
            }
            let numeric_country_code = country_code.parse::<u16>().map_err(|_| {
                ValidationError::new("Country code is a numeric only data")
            })?;

            if numeric_country_code < 1 || numeric_country_code > 999{
               return Err(ValidationError::new("Country code lies between 1 to 999 only"));
            }
        }else{
            return Err(ValidationError::new("No hiphen seperating country code and number is detected!"))
        }
        Ok(())
    }

    #[derive(Debug,Serialize,Deserialize)]
    pub struct Relationship{
        pub action_id: Uuid,
        pub relate: Relate,
    }

    impl Relationship{
        // Make a new Relationship
        pub fn new(relate: Relate) -> Self{
            Self { action_id: Uuid::now_v7(), relate}
        }
    }

    #[derive(Debug,Serialize,Deserialize,Clone, Copy)]
    pub enum Relate{
        Debtor(Uuid,Uuid),
        Creditor(Uuid,Uuid),
        Trustee(Uuid,Uuid),
        Beneficiary(Uuid,Uuid),
        Bailor(Uuid,Uuid),
        Bailey(Uuid,Uuid),
        Signator(Uuid,Uuid),
        Nominee(Uuid,Uuid),
        Joint(Uuid,Uuid)        
    }


    pub struct Product{
        pub product_category_id: Uuid,
        pub product_id: Uuid,
        pub name: String,
        pub desc: String,
        pub product_type: Product_t,
    }

    impl Product{
        /// Created a new product
        /// Args:
        ///     product_category_id: Uuid  = The general topmost category of the product
        ///     name: String = Name of the product 
        ///     desc: String = Description of the product 
        ///     product_type: Product_t = Type of product
        pub fn new(product_category_id: Uuid,name: String,desc:String,product_type: Product_t) -> Self{
            Self { product_category_id, product_id: Uuid::new_v4(), name, desc, product_type }
        }

    }


    pub enum Product_t{
        Account(Account),
        Loan(Loan),
        FD(FD),
        Forex(Forex)
    }

    #[derive(Debug,Clone, Copy,Deserialize,Serialize)]
    pub enum Customer_t{
        Normal,
        HNI,
        FrequentUser,
        NonFrequentUser
    }

    #[derive(Debug,Serialize,Deserialize)]
    pub struct Account{
        account_id: Uuid,
        customer: Customer,
        acc_type: Account_T,
        product_conf: ProductConfig
    }


    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum Account_T{
        Savings,
        Current,
        Checking,
        Deposit,
    }

    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum ProductConfig{
        Account{min_balance: Money,pricing: Money},
        Loan{amount: Money, tenure: i64, interest:f32},
        FD{amount: Money, tenure: i64, interest:f32},
        Forex{amt: Money,to_convert: Currency}
    }

    #[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
    pub struct AccountBalance {
        /// Posted balance according to the account ledger.
        pub booked: Money,
        /// Amount currently available for spending or withdrawal.
        pub available: Money,
        /// Funds reserved for pending transactions or authorizations.
        pub held: Money,
        /// Pending credits/debits, tracked separately from posted entries.
        pub pending: Money,
        pub as_of: DateTime<Utc>,
    }

    impl AccountBalance{
        pub fn new(curr: Option<Currency>) -> AccountBalance{
            let curr = curr.unwrap_or_default();
            Self { booked: Money::new(0, curr), available: Money::new(0, curr), held: Money::new(0,curr), pending: Money::new(0, curr), as_of: Utc::now() }
        }
    }

    #[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
    pub enum Currency {
        INR, // 2 dp
        USD, // 2 dp
        JPY, // 0 dp
        BTC, // 9 dp
        KWD  // 3 dp
    }

    impl Default for Currency{
        fn default() -> Self {
            Self::INR
        }
    }

    #[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
    pub struct Money {
        pub units: i64,
        pub currency: Currency,
    }

    impl Money{
        pub fn new(units: i64,currency: Currency) -> Self{  
            Self { units, currency }
        }
    }

    impl Default for Money{
        fn default() -> Self {
            Self { units: 0, currency: Currency::INR }
        }
    }


    #[derive(Debug,Serialize,Deserialize)]
    pub struct Loan{
        pub loan_id: Uuid,
        pub customer_id: Uuid,
        pub amount: Money,
        pub tenure_months: i64,
        pub interest_rate: f32,
        pub emi: Money,
        pub outstanding_principal: Money,
        pub status: LoanStatus,
        pub start_date: DateTime<Utc>,
        pub end_date: DateTime<Utc>,
        pub next_emi_date: DateTime<Utc>,
    }

    impl Loan{
        pub fn new(customer_id: Uuid, config: &ProductConfig) -> Self{
            if let ProductConfig::Loan{amount, tenure, interest} = config{
                let start_date = Utc::now();
                let end_date = start_date + chrono::Duration::days(*tenure * 30);
                let monthly_interest = interest / 100.0 / 12.0;  // Compounding period per month
                let emi_amount = (amount.units as f64 * monthly_interest as f64 * (1.0 + monthly_interest as f64).powi(*tenure as i32)) / ((1.0 + monthly_interest as f64).powi(*tenure as i32) - 1.0);
                Self {loan_id: Uuid::now_v7(),customer_id,amount: *amount,tenure_months: *tenure,interest_rate: *interest,emi: Money::new(emi_amount as i64, amount.currency),outstanding_principal: *amount,status: LoanStatus::Active,start_date,end_date,next_emi_date: start_date + chrono::Duration::days(30)}
            } else {
                panic!("Invalid ProductConfig for Loan")
            }
        }
        
        /// Expected converted payment
        pub fn pay_emi(&mut self, payment: Money) -> Result<(), String>{
            if payment.units >= self.emi.units{
                self.outstanding_principal.units -= payment.units;
                self.next_emi_date = self.next_emi_date + chrono::Duration::days(30);
                if self.outstanding_principal.units <= 0{ self.status = LoanStatus::Paid; }
                Ok(())
            } else {
                Err("Payment amount is less than EMI".to_string())
            }
        }
    }

    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum LoanStatus{
        Active,
        Paid,
        Defaulted,
        Closed,
    }

    #[derive(Debug,Serialize,Deserialize)]
    pub struct FD{
        pub fd_id: Uuid,
        pub customer_id: Uuid,
        pub principal: Money,
        pub tenure_months: i64,
        pub interest_rate: f32,
        pub maturity_amount: Money,
        pub status: FDStatus,
        pub start_date: DateTime<Utc>,
        pub maturity_date: DateTime<Utc>,
        pub is_auto_renew: bool,
    }

    impl FD{
        pub fn new(customer_id: Uuid, config: &ProductConfig, auto_renew: bool) -> Self{
            if let ProductConfig::FD{amount, tenure, interest} = config{
                let start_date = Utc::now();
                let maturity_date = start_date + chrono::Duration::days(*tenure * 30);
                let maturity_amount_units = amount.units as f64 * (1.0 + (*interest as f64  / 100.0) * (*tenure as f64 / 12.0));
                Self {fd_id: Uuid::now_v7(),customer_id,principal: *amount,tenure_months: *tenure,interest_rate: *interest,maturity_amount: Money::new(maturity_amount_units as i64, amount.currency),status: FDStatus::Active,start_date,maturity_date,is_auto_renew: auto_renew}
            } else {
                panic!("Invalid ProductConfig for FD")
            }
        }

        pub fn mature(&mut self){ self.status = FDStatus::Matured; }

        pub fn withdraw(&mut self) -> Result<Money, String>{
            match self.status{
                FDStatus::Matured => {
                    self.status = FDStatus::Withdrawn;
                    Ok(self.maturity_amount)
                },
                FDStatus::Active => Err("FD has not matured yet".to_string()),
                FDStatus::Withdrawn => Err("FD already withdrawn".to_string()),
                FDStatus::Closed => Err("FD is closed".to_string()),
            }
        }
    }

    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum FDStatus{
        Active,
        Matured,
        Withdrawn,
        Closed,
    }

    #[derive(Debug,Serialize,Deserialize)]
    pub struct Forex{
        pub forex_id: Uuid,
        pub customer_id: Uuid,
        pub from_amount: Money,
        pub to_currency: Currency,
        pub to_amount: Money,
        pub exchange_rate: f64,
        pub status: ForexStatus,
        pub transaction_date: DateTime<Utc>,
    }

    impl Forex{
        pub fn new(customer_id: Uuid, config: &ProductConfig, exchange_rate: f64) -> Self{
            if let ProductConfig::Forex{amt, to_convert} = config{
                let to_amount_units = (amt.units as f64 * exchange_rate) as i64;
                Self {forex_id: Uuid::now_v7(),customer_id,from_amount: *amt,to_currency: *to_convert,to_amount: Money::new(to_amount_units, *to_convert),exchange_rate,status: ForexStatus::Pending,transaction_date: Utc::now()}
            } else {
                panic!("Invalid ProductConfig for Forex")
            }
        }
        pub fn complete(&mut self){ self.status = ForexStatus::Completed; }
        pub fn cancel(&mut self){ self.status = ForexStatus::Cancelled; }
    }

    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum ForexStatus{
        Pending,
        Completed,
        Cancelled,
        Failed,
    }

}
```

### `src/backend/errors.rs`

- 267 bytes; 10 lines; SHA-256 `43ae31a4a1b315767b02dcad31410c65f62242a79daedf161c6204c4462ea02c`.

```rust
pub mod Error{
    pub enum BackendErrors{
        AccountNotFound,
        InvalidBalance,
        FatalCrash(String),
        InvalidOperation(String,String), // on,why invalid
        MalformedRequest(String,String), // expected,got
        Custom(String) 
    }
}
```

### `src/backend/mapper.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `src/backend/mod.rs`

- 144 bytes; 9 lines; SHA-256 `2f460adea9611552ecdac82107792bc421c4392e402f19759f8340daa76d9697`.

```rust
pub mod mapper;
pub mod errors;
pub mod entities;
pub mod endpoints;
pub mod dto;
pub mod dao;
pub mod controller;
pub mod crypto;
pub mod auth;
```

### `src/helper.rs`

- 850 bytes; 54 lines; SHA-256 `b8cbf4099ea88c03f7cafc3e58279c22fdd285aa03688171af215e99a56a0968`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false  }
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else{
                    Help();
                }
           } 


        }



    }


    





}
```

### `src/main.rs`

- 1,152 bytes; 38 lines; SHA-256 `dc423ff30f610ad342b94e93cbbd962f6817a93a76cab2dfcde76848a8b346d1`.

```rust
use crate::helper::Helper::CLI;
use crate::backend::controller::Controller::{AppState, init_controller};
use crate::backend::endpoints::Endpoints::UrlGetter;
use crate::backend::auth::Auth::JwtConfig;
use crate::backend::crypto::Crypto::EncryptionKey;

mod helper;
mod backend;

#[tokio::main]
async fn main() {
    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg {
        println!("{clargs:?}");
    }

    // Initialize JWT configuration
    let jwt_config = JwtConfig::default();
    
    // Initialize encryption key
    let encryption_key = EncryptionKey::new();
    
    // Initialize application state
    let app_state = AppState::new(jwt_config, encryption_key);
    
    // Initialize URL getter with version
    let url_getter = UrlGetter::new(Some("v1".to_string()));
    
    // Initialize controller with all routes
    let app = init_controller("0.0.0.0:3000".to_string(), url_getter, app_state);
    
    // Start the server
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    println!("Server running on http://0.0.0.0:3000");
    axum::serve(listener, app).await.unwrap();
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 80,946 bytes; 3,299 lines; SHA-256 `593ad70efc5cdbec3bbb0c2cc8c76c9b78f38e67239d3295ec5af719a82272e4`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "XnkRs"
version = "0.1.0"
dependencies = [
 "aes-gcm",
 "anyhow",
 "axum",
 "base64 0.22.1",
 "chrono",
 "flate2",
 "hex",
 "jsonwebtoken",
 "phonenumber",
 "prost",
 "rand 0.8.8",
 "reqwest 0.13.5",
 "serde",
 "serde_json",
 "sha2",
 "supabase-client-sdk",
 "tokio",
 "tonic",
 "tower",
 "uuid",
 "validator",
]

[[package]]
name = "adler2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"

[[package]]
name = "aead"
version = "0.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d122413f284cf2d62fb1b7db97e02edb8cda96d769b16e443a4f6195e35662b0"
dependencies = [
 "crypto-common",
 "generic-array",
]

[[package]]
name = "aes"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b169f7a6d4742236a0a00c541b845991d0ac43e546831af1249753ab4c3aa3a0"
dependencies = [
 "cfg-if",
 "cipher",
 "cpufeatures 0.2.17",
]

[[package]]
name = "aes-gcm"
version = "0.10.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "831010a0f742e1209b3bcea8fab6a8e149051ba6099432c8cb2cc117dec3ead1"
dependencies = [
 "aead",
 "aes",
 "cipher",
 "ctr",
 "ghash",
 "subtle",
]

[[package]]
name = "aho-corasick"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
dependencies = [
 "memchr",
]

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
name = "async-trait"
version = "0.1.92"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "82f6aeea286b8eb4dd3431a1be1b59d290ace00f5bfd8e2a159bc2a05e2c1667"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
]

[[package]]
name = "atomic-polyfill"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8cf2bce30dfe09ef0bfaef228b9d414faaf7e563035494d7fe092dba54b300f4"
dependencies = [
 "critical-section",
]

[[package]]
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "aws-lc-rs"
version = "1.18.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b281d307588d634de920874890732659e2e7672f72b5e10e81badc1a8a83621e"
dependencies = [
 "aws-lc-sys",
 "zeroize",
]

[[package]]
name = "aws-lc-sys"
version = "0.45.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9bff6c3b54fad79a2e60b8102caf565819711497c1f5f092f49508e2f5c31b27"
dependencies = [
 "cc",
 "cmake",
 "dunce",
 "fs_extra",
 "pkg-config",
]

[[package]]
name = "axum"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "31b698c5f9a010f6573133b09e0de5408834d0c82f8d7475a89fc1867a71cd90"
dependencies = [
 "axum-core",
 "bytes",
 "form_urlencoded",
 "futures-util",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-util",
 "itoa",
 "matchit",
 "memchr",
 "mime",
 "percent-encoding",
 "pin-project-lite",
 "serde_core",
 "serde_json",
 "serde_path_to_error",
 "serde_urlencoded",
 "sync_wrapper",
 "tokio",
 "tower",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "axum-core"
version = "0.5.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "08c78f31d7b1291f7ee735c1c6780ccde7785daae9a9206026862dab7d8792d1"
dependencies = [
 "bytes",
 "futures-core",
 "http",
 "http-body",
 "http-body-util",
 "mime",
 "pin-project-lite",
 "sync_wrapper",
 "tower-layer",
 "tower-service",
 "tracing",
]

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
version = "2.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3ded4057c258ba199e2d26386d3af3780957ecaee6c4ef4041c6b4b8b97c0b06"

[[package]]
name = "block-buffer"
version = "0.10.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3078c7629b62d3f0439517fa394996acacc5cbc91c5a20d8c658e77abd503a71"
dependencies = [
 "generic-array",
]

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
name = "cc"
version = "1.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f74872d07caf508b30a21f6836e7d7016a2eaf7d9ff4f48deaa58cd8a0407630"
dependencies = [
 "find-msvc-tools",
 "jobserver",
 "libc",
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4e7648175b45a9a48536d676f68d918270699102aa8dab5496df06904c914600"

[[package]]
name = "cfg_aliases"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f079e83a288787bcd14a6aea84cee5c87a67c5a3e660c30f557a3d24761b3527"

[[package]]
name = "chacha20"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "65c35e4b699c7e15ccbe7ee35c005e4fc0a278d22238a2857e6ce2dadeda1b06"
dependencies = [
 "cfg-if",
 "cpufeatures 0.3.1",
 "rand_core 0.10.1",
]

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
name = "cipher"
version = "0.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773f3b9af64447d2ce9850330c473515014aa235e6a783b02db81ff39e4a3dad"
dependencies = [
 "crypto-common",
 "inout",
]

[[package]]
name = "cmake"
version = "0.1.58"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c0f78a02292a74a88ac736019ab962ece0bc380e3f977bf72e376c5d78ff0678"
dependencies = [
 "cc",
]

[[package]]
name = "cobs"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0fa961b519f0b462e3a3b4a34b64d119eeaca1d59af726fe450bbba07a9fc0a1"
dependencies = [
 "thiserror",
]

[[package]]
name = "combine"
version = "4.6.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfc320937d09e6de266b31b9afb480f197d7a861be86be7cb2ea7e5d1bfffc5e"
dependencies = [
 "bytes",
 "memchr",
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
name = "core_detect"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f8f80099a98041a3d1622845c271458a2d73e688351bf3cb999266764b81d48"

[[package]]
name = "cpufeatures"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
dependencies = [
 "libc",
]

[[package]]
name = "cpufeatures"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5ca28b0ae3115b884660db4118d803791fd6756b6e88f39c0f3f7859060d7566"
dependencies = [
 "libc",
]

[[package]]
name = "crc32fast"
version = "1.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "01a7799fd6b852db0e61728dde9a204c423b44d689dbd432522543614b490e78"
dependencies = [
 "cfg-if",
]

[[package]]
name = "critical-section"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "790eea4361631c5e7d22598ecd5723ff611904e3344ce8720784c93e3d83d40b"

[[package]]
name = "crypto-common"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
dependencies = [
 "generic-array",
 "rand_core 0.6.4",
 "typenum",
]

[[package]]
name = "ctr"
version = "0.9.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0369ee1ad671834580515889b80f2ea915f23b8be8d0daa4bbaf2ac5c7590835"
dependencies = [
 "cipher",
]

[[package]]
name = "darling"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "25ae13da2f202d56bd7f91c25fba009e7717a1e4a1cc98a76d844b65ae912e9d"
dependencies = [
 "darling_core",
 "darling_macro",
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
name = "darling_macro"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3984ec7bd6cfa798e62b4a642426a5be0e68f9401cfc2a01e3fa9ea2fcdb8d"
dependencies = [
 "darling_core",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "data-encoding"
version = "2.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4583a4551df46e2792f82ceeac45e850d2e2d5debba0b91f102385cda5b11f06"

[[package]]
name = "deranged"
version = "0.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7cd812cc2bc1d69d4764bd80df88b4317eaef9e773c75226407d9bc0876b211c"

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
 "syn 3.0.6",
]

[[package]]
name = "dunce"
version = "1.0.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92773504d58c093f6de2459af4af33faa518c13451eb8f2b5698ed3d36e7c813"

[[package]]
name = "either"
version = "1.19.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e9c71c2167ca323c882b99918929403426e2373ea17242ff5653e0d5e1058be"

[[package]]
name = "embedded-io"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ef1a6892d9eef45c8fa6b9e0086428a2cca8491aca8f787c534a3d6d0bcb3ced"

[[package]]
name = "embedded-io"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "edd0f118536f44f5ccd48bcb8b111bdc3de888b58c74639dfb034a357d0f206d"

[[package]]
name = "encoding_rs"
version = "0.8.42"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e985e0451871ad22fb8d2b6b076e2028a502a0d3950998c2c5c0a4f9b5d9679"
dependencies = [
 "cfg-if",
 "core_detect",
 "multiversion_no_op",
 "rustversion",
 "scopeguard",
 "simdutf8",
]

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
name = "fastrand"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"

[[package]]
name = "find-msvc-tools"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aedcfb3409746eddb02b9e19ebda1c3394f759a152e48ee875a0844d1b955484"

[[package]]
name = "flate2"
version = "1.1.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e634e2e0ebac1ee034020da1ca582e17ffe4e0f5e985823721e168928136dcb"
dependencies = [
 "crc32fast",
 "miniz_oxide",
 "zlib-rs",
]

[[package]]
name = "fnv"
version = "1.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f9eec918d3f24069decb9af1554cad7c880e2da24a9afd88aca000531ab82c1"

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
name = "fs_extra"
version = "1.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "42703706b716c37f96a77aea830392ad231f44c9e9a67872fa5548707e11b11c"

[[package]]
name = "futures-channel"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1f9e3d69d39e4862ffed03ed071a76f9a13ba1d9109d355b0f0aa6b15e393c4"
dependencies = [
 "futures-core",
]

[[package]]
name = "futures-core"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"

[[package]]
name = "futures-macro"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9fb9654ba8355388abeb8dcb4fc62f511300867002afc858860463bdd9fe0c44"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
]

[[package]]
name = "futures-sink"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1944426bf7d03f1d14f708785e4b33efd750b36d48a157b836b3efc15ede8e1d"

[[package]]
name = "futures-task"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cd417de3d1d015fc3bfd2b1ea46dfc7bab72ef86f1cc7cc9c78e728b34a6d1fd"

[[package]]
name = "futures-util"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d50a92467f8ba5dd6e3ee5d4bd04d73ab2e4e1c44474a0674821dfce14b79bc"
dependencies = [
 "futures-core",
 "futures-macro",
 "futures-sink",
 "futures-task",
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
 "js-sys",
 "libc",
 "wasi",
 "wasm-bindgen",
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
 "js-sys",
 "libc",
 "r-efi 6.0.0",
 "rand_core 0.10.1",
 "wasm-bindgen",
]

[[package]]
name = "ghash"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0d8a4362ccb29cb0b265253fb0a2728f592895ee6854fd9bc13f2ffda266ff1"
dependencies = [
 "opaque-debug",
 "polyval",
]

[[package]]
name = "h2"
version = "0.4.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7d29020232d6aa3fb1daca64c1127cf662cf97f254ae16c18c05b8ab635fc118"
dependencies = [
 "atomic-waker",
 "bytes",
 "fnv",
 "futures-core",
 "futures-sink",
 "http",
 "indexmap",
 "slab",
 "tokio",
 "tokio-util",
 "tracing",
]

[[package]]
name = "hash32"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b0c35f58762feb77d74ebe43bdbc3210f09be9fe6742234d573bacc26ed92b67"
dependencies = [
 "byteorder",
]

[[package]]
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

[[package]]
name = "heapless"
version = "0.7.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cdc6457c0eb62c71aac4bc17216026d8410337c4126773b9c5daba343f17964f"
dependencies = [
 "atomic-polyfill",
 "hash32",
 "rustc_version",
 "serde",
 "spin",
 "stable_deref_trait",
]

[[package]]
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "hex"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f24254aa9a54b5c858eaee2f5bccdb46aaf0e486a595ed5fd8f86ba55232a70"

[[package]]
name = "http"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "918d3568bebf352712bc2ef3d46a8bcf1a75b373be6539de198e9105cbbf9ce0"
dependencies = [
 "bytes",
 "itoa",
]

[[package]]
name = "http-body"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ca2a8f2913ee65f60facd6a5905613afaa448497a0230cc41ce022d93290bc2c"
dependencies = [
 "bytes",
 "http",
]

[[package]]
name = "http-body-util"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23169fe34a5fbcdd3f3862e78fb9b6fccd5f02a6dc6f732547005d45631ce71c"
dependencies = [
 "bytes",
 "futures-core",
 "http",
 "http-body",
 "pin-project-lite",
]

[[package]]
name = "httparse"
version = "1.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6dbf3de79e51f3d586ab4cb9d5c3e2c14aa28ed23d180cf89b4df0454a69cc87"

[[package]]
name = "httpdate"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df3b46402a9d5adb4c86a0cf463f42e19994e3ee891101b1841f30a545cb49a9"

[[package]]
name = "hyper"
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2c3e324da4c95177d6291d4c8730197c0d1822f8a9766814a4a44fa5ab797c9c"
dependencies = [
 "atomic-waker",
 "bytes",
 "futures-channel",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "httparse",
 "httpdate",
 "itoa",
 "pin-project-lite",
 "smallvec",
 "tokio",
 "want",
]

[[package]]
name = "hyper-rustls"
version = "0.27.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dfa8e654703247911e29c23fbeaa261834bd9bb74efba2f9acddc37bfb127f53"
dependencies = [
 "http",
 "hyper",
 "hyper-util",
 "rustls",
 "tokio",
 "tokio-rustls",
 "tower-service",
 "webpki-roots 1.0.9",
]

[[package]]
name = "hyper-timeout"
version = "0.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2b90d566bffbce6a75bd8b09a05aa8c2cb1fabb6cb348f8840c9e4c90a0d83b0"
dependencies = [
 "hyper",
 "hyper-util",
 "pin-project-lite",
 "tokio",
 "tower-service",
]

[[package]]
name = "hyper-tls"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "70206fc6890eaca9fde8a0bf71caa2ddfc9fe045ac9e5c70df101a7dbde866e0"
dependencies = [
 "bytes",
 "http-body-util",
 "hyper",
 "hyper-util",
 "native-tls",
 "tokio",
 "tokio-native-tls",
 "tower-service",
]

[[package]]
name = "hyper-util"
version = "0.1.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ddc03d96684f9226b8a787cdb71488417b53ab5ea8fdb1dac946cb9431cc8bff"
dependencies = [
 "base64 0.23.1",
 "bytes",
 "futures-channel",
 "futures-util",
 "http",
 "http-body",
 "httparse",
 "hyper",
 "ipnet",
 "libc",
 "percent-encoding",
 "pin-project-lite",
 "socket2",
 "system-configuration",
 "tokio",
 "tower-service",
 "tracing",
 "windows-registry",
]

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
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fa68d21081c4a05d5a901a1c62add574c77048b6a1c67be3b50ce0b60d4ca513"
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
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d56e28588da92eee5c3201a6eff33fabdd49b62269c8938d4ff050ce4d900deb"
dependencies = [
 "displaydoc",
 "litemap",
 "tinystr",
 "writeable",
 "zerovec",
]

[[package]]
name = "icu_normalizer"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12f9cf5f235641ed274641dd81c3f28d870e276763d0797aeeab72317b1c646f"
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
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1563da1ed3e0b3bf3d74c9b85917ac9c56464d2f57242270c09c9e752f8021a0"

[[package]]
name = "icu_properties"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e7ca276ad3145661a65914e6daf131ca5120cd3dcee8f8f3214b8875184a148"
dependencies = [
 "displaydoc",
 "icu_collections",
 "icu_locale_core",
 "icu_properties_data",
 "icu_provider",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "icu_properties_data"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e590f038c1464a96894fd6d10127e90a8be4509f56ff7ecef851b15cee0b7caa"

[[package]]
name = "icu_provider"
version = "2.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d27bbb9d3abbefac45d55f647c9de1d44aafcd1186eb91879afef17c396c3e73"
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
name = "indexmap"
version = "2.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc4e190f5d26ca7051642629da2c52fc03bde85a03197c99408dcd291734c855"
dependencies = [
 "equivalent",
 "hashbrown",
]

[[package]]
name = "inout"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "879f10e63c20629ecabbb64a8010319738c66a5cd0c29b02d63d272b03751d01"
dependencies = [
 "generic-array",
]

[[package]]
name = "ipnet"
version = "2.12.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "791930b43c0d5973160d90a8f3894509f2b273430f5c5c73b668636d0287c5c0"

[[package]]
name = "itertools"
version = "0.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2b192c782037fadd9cfa75548310488aabdbf3d2da73885b31bd0abd03351285"
dependencies = [
 "either",
]

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "jni"
version = "0.22.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5efd9a482cf3a427f00d6b35f14332adc7902ce91efb778580e180ff90fa3498"
dependencies = [
 "cfg-if",
 "combine",
 "jni-macros",
 "jni-sys",
 "log",
 "simd_cesu8",
 "thiserror",
 "walkdir",
 "windows-link",
]

[[package]]
name = "jni-macros"
version = "0.22.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a00109accc170f0bdb141fed3e393c565b6f5e072365c3bd58f5b062591560a3"
dependencies = [
 "proc-macro2",
 "quote",
 "rustc_version",
 "simd_cesu8",
 "syn 2.0.119",
]

[[package]]
name = "jni-sys"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6377a88cb3910bee9b0fa88d4f42e1d2da8e79915598f65fb0c7ee14c878af2"
dependencies = [
 "jni-sys-macros",
]

[[package]]
name = "jni-sys-macros"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "38c0b942f458fe50cdac086d2f946512305e5631e720728f2a61aabcd47a6264"
dependencies = [
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "jobserver"
version = "0.1.35"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1c00acbd29eabad4a2392fa0e921c874934dbbf4194312ad20f04a0ed67a3cb3"
dependencies = [
 "getrandom 0.4.3",
 "libc",
]

[[package]]
name = "js-sys"
version = "0.3.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7883d941dae510fb2d978fc3fe018c71c9e2892fd38854de3e8b92c2e5ad9cc5"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "jsonwebtoken"
version = "9.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a87cc7a48537badeae96744432de36f4be2b4a34a05a5ef32e9dd8a1c169dde"
dependencies = [
 "base64 0.22.1",
 "js-sys",
 "pem",
 "ring",
 "serde",
 "serde_json",
 "simple_asn1",
]

[[package]]
name = "libc"
version = "0.2.190"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce5d3ddc6d3fa000eb1536d85e147bfe31aacaba692ed6a876f95cb7c855be78"

[[package]]
name = "linked-hash-map"
version = "0.5.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0717cef1bc8b636c6e1c1bbdefc09e6322da8a9321966e8928ef80d20f7f770f"

[[package]]
name = "linux-raw-sys"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"

[[package]]
name = "litemap"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "47d9d19d1d6efa0109d2f65ff4c85cddd50bd572e5a00127ab10987290bcefae"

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
version = "0.4.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9f8bd3e56ce4dfc153cf470fffbfa98c7620958b312ca5c3a4b8d5181fd13c6"

[[package]]
name = "lru-cache"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "31e24f1ad8321ca0e8a1e0ac13f23cb668e6f5466c2c57319f6a5cf1cc8e3b1c"
dependencies = [
 "linked-hash-map",
]

[[package]]
name = "lru-slab"
version = "0.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4050469837a6ff301cd14c1f8f24f88549e6d548f24f64e2148eb0f72cebc51f"

[[package]]
name = "matchit"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "47e1ffaa40ddd1f3ed91f717a33c8c0ee23fff369e3aa8772b9605cc1d22f4c3"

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
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b63fbc4a50860e98e7b2aa7804ded1db5cbc3aff9193adaff57a6931bf7c4b4c"
dependencies = [
 "adler2",
 "simd-adler32",
]

[[package]]
name = "mio"
version = "1.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1788edb87fdc09c7e26304471e2f5be8cdefb1b6930d6e3985fc02ff53bf86ee"
dependencies = [
 "libc",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "multiversion_no_op"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "743fb55ba31b18fb1ecef6bdc9aa2743314978ac084044301a7eee33fb99a20d"

[[package]]
name = "native-tls"
version = "0.2.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "465500e14ea162429d264d44189adc38b199b62b1c21eea9f69e4b73cb03bbf2"
dependencies = [
 "libc",
 "log",
 "openssl",
 "openssl-probe",
 "openssl-sys",
 "schannel",
 "security-framework",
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
name = "num-bigint"
version = "0.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c89e69e7e0f03bea5ef08013795c25018e101932225a656383bd384495ecc367"
dependencies = [
 "num-integer",
 "num-traits",
]

[[package]]
name = "num-conv"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "521739c6d2bac4aa25192232afe6841231376b2b26d4d9fae5ecf8ca5772e441"

[[package]]
name = "num-integer"
version = "0.1.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ce2d95d4b3734dc35aa2f45e1aa22cd416814592a4f9d9205e11affd5b8e10b"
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
name = "oncemutex"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "44d11de466f4a3006fe8a5e7ec84e93b79c70cb992ae0aa0eb631ad2df8abfe2"

[[package]]
name = "opaque-debug"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c08d65885ee38876c4f86fa503fb49d7b507c2b62552df7c70b2fce627e06381"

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
name = "phonenumber"
version = "0.3.10+9.0.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "66d85d3cc5477bfe2f357939e7f02a5a566632508633af1a2c37577d0bef87d9"
dependencies = [
 "either",
 "fnv",
 "nom",
 "once_cell",
 "postcard",
 "quick-xml",
 "regex",
 "regex-cache",
 "serde",
 "serde_derive",
 "strum",
 "thiserror",
]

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
name = "pkg-config"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

[[package]]
name = "polyval"
version = "0.6.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9d1fe60d06143b2430aa532c94cfe9e29783047f06c0d7fd359a9a51b729fa25"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
 "opaque-debug",
 "universal-hash",
]

[[package]]
name = "postcard"
version = "1.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6764c3b5dd454e283a30e6dfe78e9b31096d9e32036b5d1eaac7a6119ccb9a24"
dependencies = [
 "cobs",
 "embedded-io 0.4.0",
 "embedded-io 0.6.1",
 "heapless",
 "serde",
]

[[package]]
name = "potential_utf"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d83eb9bc6d8e5cf568e7a1101d60ee05e81ed50ea106026f3d18deeb046d7661"
dependencies = [
 "zerovec",
]

[[package]]
name = "powerfmt"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4a6394b9e965e73d0a289ee54f589087e2c676aedf60885baf52c76b771e4958"

[[package]]
name = "ppv-lite86"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
dependencies = [
 "zerocopy",
]

[[package]]
name = "proc-macro-error-attr3"
version = "3.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e564d14133360e1ae169ffde5da25881b5fa47261665b8e5713c212c27799da"
dependencies = [
 "proc-macro2",
 "quote",
]

[[package]]
name = "proc-macro-error3"
version = "3.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f0d4471b3436c22106b21913b1dda531558918ae9b7ec55d58aa84b43552233"
dependencies = [
 "proc-macro-error-attr3",
 "proc-macro2",
 "quote",
 "syn 3.0.6",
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
name = "prost"
version = "0.14.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "528ac67416ff8646872a3c02cad9cc4ee5dc9f9540c9b10771855c95cb2e5ae1"
dependencies = [
 "bytes",
 "prost-derive",
]

[[package]]
name = "prost-derive"
version = "0.14.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b570b25f7617e43d59005d0990ccb79e950a423952cea19671b7a876da390adf"
dependencies = [
 "anyhow",
 "itertools",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "quick-xml"
version = "0.41.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e660451e55124f798a69a5af3f49ccfbefbd41910eefd25caf2393e1f3473ec1"
dependencies = [
 "memchr",
]

[[package]]
name = "quinn"
version = "0.11.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4051e23e9185c255a7e33ef59cdbca87a22d359052eecd22fc6b901fb37d9d11"
dependencies = [
 "bytes",
 "cfg_aliases",
 "pin-project-lite",
 "quinn-proto",
 "quinn-udp",
 "rustc-hash",
 "rustls",
 "socket2",
 "thiserror",
 "tokio",
 "tracing",
 "web-time",
]

[[package]]
name = "quinn-proto"
version = "0.11.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e750cca55fe4f0439a15d0bb529da9651e79993e8e72c61a899a36d462befbe"
dependencies = [
 "aws-lc-rs",
 "bytes",
 "getrandom 0.4.3",
 "lru-slab",
 "rand 0.10.3",
 "rand_pcg",
 "ring",
 "rustc-hash",
 "rustls",
 "rustls-pki-types",
 "slab",
 "thiserror",
 "tinyvec",
 "tracing",
 "web-time",
]

[[package]]
name = "quinn-udp"
version = "0.5.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "af66907df18639dcf4db56ca65490cabc4b27a97dbadd96f2926cca73298f016"
dependencies = [
 "cfg_aliases",
 "libc",
 "once_cell",
 "socket2",
 "tracing",
 "windows-sys 0.61.2",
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
name = "rand"
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e058c7de0b26af77780c769414d6257830bb240f3c38477dbc2c16e5f54d6d4c"
dependencies = [
 "libc",
 "rand_chacha 0.3.1",
 "rand_core 0.6.4",
]

[[package]]
name = "rand"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9ef1d0d795eb7d84685bca4f72f3649f064e6641543d3a8c415898726a57b41"
dependencies = [
 "rand_chacha 0.9.0",
 "rand_core 0.9.5",
]

[[package]]
name = "rand"
version = "0.10.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "65c9fb96cbc91e3478eaae79a69fcd3f1ae4ad052e471fe6732fff548984b4af"
dependencies = [
 "chacha20",
 "getrandom 0.4.3",
 "rand_core 0.10.1",
]

[[package]]
name = "rand_chacha"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6c10a63a0fa32252be49d21e7709d4d4baf8d231c2dbce1eaa8141b9b127d88"
dependencies = [
 "ppv-lite86",
 "rand_core 0.6.4",
]

[[package]]
name = "rand_chacha"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3022b5f1df60f26e1ffddd6c66e8aa15de382ae63b3a0c1bfc0e4d3e3f325cb"
dependencies = [
 "ppv-lite86",
 "rand_core 0.9.5",
]

[[package]]
name = "rand_core"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec0be4795e2f6a28069bec0b5ff3e2ac9bafc99e6a9a7dc3547996c5c816922c"
dependencies = [
 "getrandom 0.2.17",
]

[[package]]
name = "rand_core"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "76afc826de14238e6e8c374ddcc1fa19e374fd8dd986b0d2af0d02377261d83c"
dependencies = [
 "getrandom 0.3.4",
]

[[package]]
name = "rand_core"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63b8176103e19a2643978565ca18b50549f6101881c443590420e4dc998a3c69"

[[package]]
name = "rand_pcg"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "caa0f4137e1c0a72f4c651489402276c8e8e1cf081f3b0ba156d2cbeef09e86a"
dependencies = [
 "rand_core 0.10.1",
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
 "regex-syntax 0.8.11",
]

[[package]]
name = "regex-automata"
version = "0.4.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad8553b9b26413251cbf30e620595c7a41b3887f03da04579c0e6b0d6a06b4b2"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-syntax 0.8.11",
]

[[package]]
name = "regex-cache"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2f7b62d69743b8b94f353b6b7c3deb4c5582828328bcb8d5fedf214373808793"
dependencies = [
 "lru-cache",
 "oncemutex",
 "regex",
 "regex-syntax 0.6.29",
]

[[package]]
name = "regex-syntax"
version = "0.6.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f162c6dd7b008981e4d40210aca20b4bd0f9b60ca9271061b07f78537722f2e1"

[[package]]
name = "regex-syntax"
version = "0.8.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d6f6ff9a378485b298a5286656da665ba74413d36db0979633275d2e708145d4"

[[package]]
name = "reqwest"
version = "0.12.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eddd3ca559203180a307f12d114c268abf583f59b03cb906fd0b3ff8646c1147"
dependencies = [
 "base64 0.22.1",
 "bytes",
 "encoding_rs",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-rustls",
 "hyper-tls",
 "hyper-util",
 "js-sys",
 "log",
 "mime",
 "native-tls",
 "percent-encoding",
 "pin-project-lite",
 "quinn",
 "rustls",
 "rustls-pki-types",
 "serde",
 "serde_json",
 "serde_urlencoded",
 "sync_wrapper",
 "tokio",
 "tokio-native-tls",
 "tokio-rustls",
 "tower",
 "tower-http",
 "tower-service",
 "url",
 "wasm-bindgen",
 "wasm-bindgen-futures",
 "web-sys",
 "webpki-roots 1.0.9",
]

[[package]]
name = "reqwest"
version = "0.13.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "16a1cfa75cc186dd73d5818e510e042e40927bccc9c236b061cea97e1eb08029"
dependencies = [
 "base64 0.23.1",
 "bytes",
 "encoding_rs",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-rustls",
 "hyper-util",
 "js-sys",
 "log",
 "mime",
 "percent-encoding",
 "pin-project-lite",
 "quinn",
 "rustls",
 "rustls-pki-types",
 "rustls-platform-verifier",
 "sync_wrapper",
 "tokio",
 "tokio-rustls",
 "tower",
 "tower-http",
 "tower-service",
 "url",
 "wasm-bindgen",
 "wasm-bindgen-futures",
 "web-sys",
]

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
name = "rustc-hash"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b1e7f9a428571be2dc5bc0505c13fb6bf936822b894ec87abf8a08a4e51742d"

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
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "891efababe418670775f199f0d233d84843c227a0949a883ce15b37c78d6629d"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys",
 "windows-sys 0.61.2",
]

[[package]]
name = "rustls"
version = "0.23.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d41d731c7d2f962d1ccc364cec258de3c0e93b38c2fb3ba97ac74513048d634"
dependencies = [
 "aws-lc-rs",
 "once_cell",
 "ring",
 "rustls-pki-types",
 "rustls-webpki",
 "subtle",
 "zeroize",
]

[[package]]
name = "rustls-native-certs"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dab5152771c58876a2146916e53e35057e1a4dfa2b9df0f0305b07f611fdea4d"
dependencies = [
 "openssl-probe",
 "rustls-pki-types",
 "schannel",
 "security-framework",
]

[[package]]
name = "rustls-pki-types"
version = "1.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2f4925028c7eb5d1fcdaf196971378ed9d2c1c4efc7dc5d011256f76c99c0a96"
dependencies = [
 "web-time",
 "zeroize",
]

[[package]]
name = "rustls-platform-verifier"
version = "0.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1167586491e2b18b8bfbb293e8180ec17c201c4f076d7cb3070ca964e7598f98"
dependencies = [
 "core-foundation 0.10.1",
 "core-foundation-sys",
 "jni",
 "log",
 "once_cell",
 "rustls",
 "rustls-native-certs",
 "rustls-platform-verifier-android",
 "rustls-webpki",
 "security-framework",
 "security-framework-sys",
 "webpki-root-certs",
 "windows-sys 0.61.2",
]

[[package]]
name = "rustls-platform-verifier-android"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eec689c0bc40ff2458a5977b6619cb718087084a18e02a131c599b62d05e1a5f"

[[package]]
name = "rustls-webpki"
version = "0.103.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f3c3cf1d8b1e7d4927e2d154c3fcb02979afb9939629c62cd9048d4f07b60ac2"
dependencies = [
 "aws-lc-rs",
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
name = "same-file"
version = "1.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93fc1dc3aaa9bfed95e02e6eadabb4baf7e3078b0bd1b4d7b6b0b68378900502"
dependencies = [
 "winapi-util",
]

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
 "syn 3.0.6",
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
name = "serde_path_to_error"
version = "0.1.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "10a9ff822e371bb5403e391ecd83e182e0e77ba7f6fe0160b795797109d1b457"
dependencies = [
 "itoa",
 "serde",
 "serde_core",
]

[[package]]
name = "serde_urlencoded"
version = "0.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3491c14715ca2294c4d6a88f15e84739788c1d030eed8c110436aafdaa2f3fd"
dependencies = [
 "form_urlencoded",
 "itoa",
 "ryu",
 "serde",
]

[[package]]
name = "sha1"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
 "digest",
]

[[package]]
name = "sha2"
version = "0.10.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
 "digest",
]

[[package]]
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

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
name = "simd_cesu8"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11031e251abf8611c80f460e19dbdeb54a66db918e49c65a7065b46ac7aec520"
dependencies = [
 "rustc_version",
 "simdutf8",
]

[[package]]
name = "simdutf8"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e3a9fe34e3e7a50316060351f37187a3f546bce95496156754b601a5fa71b76e"

[[package]]
name = "simple_asn1"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d585997b0ac10be3c5ee635f1bab02d512760d14b7c468801ac8a01d9ae5f1d"
dependencies = [
 "num-bigint",
 "num-traits",
 "thiserror",
 "time",
]

[[package]]
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

[[package]]
name = "smallvec"
version = "1.16.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9395f0f0eee849a9b707b2f06bb92a6a422090e2123bb2ef8e87a0e61892a8e"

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
name = "spin"
version = "0.9.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3763264f6b73151db08c50ff20d7d8a0b8796e021cdea7ceedad07b80155fa0e"
dependencies = [
 "lock_api",
]

[[package]]
name = "stable_deref_trait"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2be8dc25455e1f91df71bfa12ad37d7af1092ae736f3a6cd0e37bc7810596"

[[package]]
name = "strsim"
version = "0.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"

[[package]]
name = "strum"
version = "0.27.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "af23d6f6c1a224baef9d3f61e287d2761385a5b88fdab4eb4c6f11aeb54c4bcf"
dependencies = [
 "strum_macros",
]

[[package]]
name = "strum_macros"
version = "0.27.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7695ce3845ea4b33927c055a39dc438a45b059f7c1b3d91d38d10355fb8cbca7"
dependencies = [
 "heck",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

[[package]]
name = "supabase-client-auth"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e750485d17d8f08d0a09c7937c0f141fe5c62ae6fb795b775a91c4e1e59b3729"
dependencies = [
 "base64 0.22.1",
 "chrono",
 "rand 0.9.5",
 "reqwest 0.12.28",
 "serde",
 "serde_json",
 "sha2",
 "supabase-client-core",
 "thiserror",
 "tokio",
 "tracing",
 "url",
 "uuid",
]

[[package]]
name = "supabase-client-core"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "98d2f928c026a8a67253bade688f3ac9b80d4e83960d21b1f5a29b53e0f0981a"
dependencies = [
 "chrono",
 "reqwest 0.12.28",
 "serde",
 "serde_json",
 "thiserror",
 "tokio",
 "tracing",
 "url",
 "uuid",
]

[[package]]
name = "supabase-client-derive"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b54469823110093805e72ef39bd2e7ccd0f843c74065b0ca786184fa8740737"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "supabase-client-query"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4dfeaddb19f3a56d00c4806d31037e1e95a890c1e2767ffbacc7beb815967465"
dependencies = [
 "chrono",
 "reqwest 0.12.28",
 "serde",
 "serde_json",
 "supabase-client-core",
 "thiserror",
 "tokio",
 "tracing",
 "url",
 "uuid",
]

[[package]]
name = "supabase-client-realtime"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3fabb7916544489d3bc800ac54e81a5322b602d1ce989f185fcf73c16e27585"
dependencies = [
 "chrono",
 "futures-util",
 "serde",
 "serde_json",
 "supabase-client-core",
 "thiserror",
 "tokio",
 "tokio-tungstenite",
 "tracing",
 "url",
]

[[package]]
name = "supabase-client-sdk"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ecf2ab78af3c3a4f93a219fba784cfaa79e7df1952287f54bd24f7941b78ba12"
dependencies = [
 "supabase-client-auth",
 "supabase-client-core",
 "supabase-client-derive",
 "supabase-client-query",
 "supabase-client-realtime",
 "supabase-client-storage",
]

[[package]]
name = "supabase-client-storage"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8435d63fda23b83f3496fb07d5657273811784fa2236109a4f68c72d90b79a7a"
dependencies = [
 "reqwest 0.12.28",
 "serde",
 "serde_json",
 "supabase-client-core",
 "thiserror",
 "tracing",
 "url",
]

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
version = "3.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8593e8e72159ed2257d083c7a454a85cbf854f37a0966d8d483aff8c8a3ebcee"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "sync_wrapper"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0bf256ce5efdfa370213c1dabab5935a12e49f2c58d15e9eac2870d3b4f27263"
dependencies = [
 "futures-core",
]

[[package]]
name = "synstructure"
version = "0.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "901704edd0dfe137f1987838ee4f259e4e063c31371bdb423f7ae38ec6f77f02"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
]

[[package]]
name = "system-configuration"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a13f3d0daba03132c0aa9767f98351b3488edc2c100cda2d2ec2b04f3d8d3c8b"
dependencies = [
 "bitflags",
 "core-foundation 0.9.4",
 "system-configuration-sys",
]

[[package]]
name = "system-configuration-sys"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e1d1b10ced5ca923a1fcb8d03e96b8d3268065d724548c0211415ff6ac6bac4"
dependencies = [
 "core-foundation-sys",
 "libc",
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
 "rustix",
 "windows-sys 0.61.2",
]

[[package]]
name = "thiserror"
version = "2.0.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09e52cb86a36cede5cb101bf8908837b3e4c6e5e59fe7fd85c23fb56200d189e"
dependencies = [
 "thiserror-impl",
]

[[package]]
name = "thiserror-impl"
version = "2.0.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fe5197923287db20a58125f0bc85c062f7f2c892de97b18c356f9efb14b28524"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
]

[[package]]
name = "time"
version = "0.3.55"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cdb87b95ec50ddfa440816d227a17b2ccbdda963a316a727fda0fc4334f7d134"
dependencies = [
 "deranged",
 "num-conv",
 "powerfmt",
 "serde_core",
 "time-core",
 "time-macros",
]

[[package]]
name = "time-core"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e1c906769ad99c88eaa54e728060edef082f8e358ff32030cb7c7d315e81109"

[[package]]
name = "time-macros"
version = "0.2.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e689342a48d2ea927c87ea50cabf8594854bf940e9310208848d680d668ed85"
dependencies = [
 "num-conv",
 "time-core",
]

[[package]]
name = "tinystr"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1e27c91459209c2986af3dcf603a5a74a4368754ce37414f59acc971167f643"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tinyvec"
version = "1.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fd3ca314f692efd6c868f8408f53fe444634a845f96c028b97d35f6a1f79f0ee"

[[package]]
name = "tokio"
version = "1.53.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e95f91fcc7a621e8b030f6aa23c71fe9838ae2fb4d8118b75602a328f5144044"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "parking_lot",
 "pin-project-lite",
 "signal-hook-registry",
 "socket2",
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
 "syn 3.0.6",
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
name = "tokio-rustls"
version = "0.26.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c9cc2678c2cdd569ef8215e2afd7954ada2ae20b4fdd2c5fe6139a3b02d105db"
dependencies = [
 "rustls",
 "tokio",
]

[[package]]
name = "tokio-stream"
version = "0.1.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a3d06f0b082ba57c26b79407372e57cf2a1e28124f78e9479fe80322cf53420b"
dependencies = [
 "futures-core",
 "pin-project-lite",
 "tokio",
]

[[package]]
name = "tokio-tungstenite"
version = "0.26.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7a9daff607c6d2bf6c16fd681ccb7eecc83e4e2cdc1ca067ffaadfca5de7f084"
dependencies = [
 "futures-util",
 "log",
 "rustls",
 "rustls-pki-types",
 "tokio",
 "tokio-rustls",
 "tungstenite",
 "webpki-roots 0.26.11",
]

[[package]]
name = "tokio-util"
version = "0.7.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "494815d09bf52b5548659851081238f0ca39ff638363907596da739561c62c52"
dependencies = [
 "bytes",
 "futures-core",
 "futures-sink",
 "libc",
 "pin-project-lite",
 "tokio",
]

[[package]]
name = "tonic"
version = "0.14.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac2a5518c70fa84342385732db33fb3f44bc4cc748936eb5833d2df34d6445ef"
dependencies = [
 "async-trait",
 "axum",
 "base64 0.22.1",
 "bytes",
 "h2",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-timeout",
 "hyper-util",
 "percent-encoding",
 "pin-project",
 "socket2",
 "sync_wrapper",
 "tokio",
 "tokio-stream",
 "tower",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "tower"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ebe5ef63511595f1344e2d5cfa636d973292adc0eec1f0ad45fae9f0851ab1d4"
dependencies = [
 "futures-core",
 "futures-util",
 "indexmap",
 "pin-project-lite",
 "slab",
 "sync_wrapper",
 "tokio",
 "tokio-util",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "tower-http"
version = "0.6.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4cfcf7e2740e6fc6d4d688b4ef00650406bb94adf4731e43c096c3a19fe40840"
dependencies = [
 "bitflags",
 "bytes",
 "futures-util",
 "http",
 "http-body",
 "pin-project-lite",
 "tower",
 "tower-layer",
 "tower-service",
 "url",
]

[[package]]
name = "tower-layer"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "121c2a6cda46980bb0fcd1647ffaf6cd3fc79a013de288782836f6df9c48780e"

[[package]]
name = "tower-service"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8df9b6e13f2d32c91b9bd719c00d1958837bc7dec474d94952798cc8e69eeec3"

[[package]]
name = "tracing"
version = "0.1.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63e71662fa4b2a2c3a26f570f037eb95bb1f85397f3cd8076caed2f026a6d100"
dependencies = [
 "log",
 "pin-project-lite",
 "tracing-attributes",
 "tracing-core",
]

[[package]]
name = "tracing-attributes"
version = "0.1.31"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7490cfa5ec963746568740651ac6781f701c9c5ea257c58e057f3ba8cf69e8da"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "tracing-core"
version = "0.1.36"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "db97caf9d906fbde555dd62fa95ddba9eecfd14cb388e4f491a66d74cd5fb79a"
dependencies = [
 "once_cell",
]

[[package]]
name = "try-lock"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e421abadd41a4225275504ea4d6566923418b7f05506fbc9c0fe86ba7396114b"

[[package]]
name = "tungstenite"
version = "0.26.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4793cb5e56680ecbb1d843515b23b6de9a75eb04b66643e256a396d43be33c13"
dependencies = [
 "bytes",
 "data-encoding",
 "http",
 "httparse",
 "log",
 "rand 0.9.5",
 "rustls",
 "rustls-pki-types",
 "sha1",
 "thiserror",
 "utf-8",
]

[[package]]
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

[[package]]
name = "unicode-ident"
version = "1.0.26"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d245f478577f809a851594d02313b640fb437e0bb33866753cff937863096954"

[[package]]
name = "universal-hash"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc1de2c688dc15305988b563c3854064043356019f97a4b46276fe734c4f07ea"
dependencies = [
 "crypto-common",
 "subtle",
]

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
name = "utf-8"
version = "0.7.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09cc8ee72d2a9becf2f2febe0205bbed8fc6615b7cb429ad062dc7b7ddd036a9"

[[package]]
name = "utf8_iter"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6c140620e7ffbb22c2dee59cafe6084a59b5ffc27a8859a5f0d494b5d52b6be"

[[package]]
name = "uuid"
version = "1.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "97277d36b9c3ace13e58fa6e753f8b0bbbf302a18dd193240d70f9e29681059a"
dependencies = [
 "getrandom 0.4.3",
 "js-sys",
 "serde_core",
 "wasm-bindgen",
]

[[package]]
name = "validator"
version = "0.20.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "43fb22e1a008ece370ce08a3e9e4447a910e92621bb49b85d6e48a45397e7cfa"
dependencies = [
 "idna",
 "once_cell",
 "regex",
 "serde",
 "serde_derive",
 "serde_json",
 "url",
 "validator_derive",
]

[[package]]
name = "validator_derive"
version = "0.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "240e4b81c20a1d6d50d1d7265c658dfbd204e8b9ac4d80f3c931f39462196335"
dependencies = [
 "darling",
 "proc-macro-error3",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
name = "walkdir"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29790946404f91d9c5d06f9874efddea1dc06c5efe94541a7d6863108e3a5e4b"
dependencies = [
 "same-file",
 "winapi-util",
]

[[package]]
name = "want"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec4cdd0dd910afe868b7ef477227d8d538b46b3075031afee8a9f2acb0a2ed0b"
dependencies = [
 "try-lock",
]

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
version = "0.2.129"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9bb54f33acc68fd454578d9820b0bde1a1a3d17aa17bb7b6595806d02886d409"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-futures"
version = "0.4.79"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3cbab34de2d982e9b48e18d216d04c4a6f641066ff19ffb699980f591ee3610e"
dependencies = [
 "js-sys",
 "tokio",
 "wasm-bindgen",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.129"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2e29d0c35b16e224a7eeb5cd2d25e3e1968fbd65604117b44d3b789d00ee8535"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.129"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6f501a8bc3719dba86ef8ae4728879c08001bea749eb1333ac5b91e040e2a6b7"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 3.0.6",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.129"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23f0c9c52aa7cd7d77769a4cfe2a9adb1b331f489a41d912ce14513d5ab995c6"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "web-sys"
version = "0.3.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88261b9deccee56594c11a3460c462c41f58d148598fe70ad77070126a68aba4"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "web-time"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a6580f308b1fad9207618087a65c04e7a10bc77e02c8e84e9b00dd4b12fa0bb"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "webpki-root-certs"
version = "1.0.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b96554aa2acc8ccdb7e1c9a58a7a68dd5d13bccc69cd124cb09406db612a1c9b"
dependencies = [
 "rustls-pki-types",
]

[[package]]
name = "webpki-roots"
version = "0.26.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "521bc38abb08001b01866da9f51eb7c5d647a19260e00054a8c7fd5f9e57f7a9"
dependencies = [
 "webpki-roots 1.0.9",
]

[[package]]
name = "webpki-roots"
version = "1.0.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7dcd9d09a39985f5344844e66b0c530a33843579125f23e21e9f0f220850f22a"
dependencies = [
 "rustls-pki-types",
]

[[package]]
name = "winapi-util"
version = "0.1.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c2a7b1c03c876122aa43f3020e6c3c3ee5c05081c9a00739faf7503aeba10d22"
dependencies = [
 "windows-sys 0.61.2",
]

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
name = "windows-registry"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "02752bf7fbdcce7f2a27a742f798510f3e5ad88dbe84871e5168e2120c3d5720"
dependencies = [
 "windows-link",
 "windows-result",
 "windows-strings",
]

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
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "writeable"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3ad82d2a33cdc9674dc7465672f271e096168fcdbe0f799d9e6db8c5892679dc"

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
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec8ebde2db3681e8c9980cc27822030e68752690ddfa9473e739aeb4dbde6d71"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
 "synstructure",
]

[[package]]
name = "zerocopy"
version = "0.8.62"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "86502bf56ac7c77571a32e2647bb2a15894565e981fb2a48d7bde2d91c965a9d"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.62"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5457206954b06561e2608c7e19cf58b1926586d999c246eebe4502f7e2039d1a"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
version = "0.1.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f75b4683f6c7f45248d4d64056a24298c6281e0993356d7d1b4a1a962ef10d4a"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
 "synstructure",
]

[[package]]
name = "zeroize"
version = "1.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e13084392c5e4bc371903e2935a5eaeed24905a7511356b883835e18a78f6879"

[[package]]
name = "zerotrie"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4ea269c3bd32f0a32c321907a2ae912ba6f4649bb0fc764a15627e99a7095a3f"
dependencies = [
 "displaydoc",
 "yoke",
 "zerofrom",
]

[[package]]
name = "zerovec"
version = "0.11.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bb0464e17806c1d976d5cba29399c7f08e516e279e2ba493f63123b5fca67dd8"
dependencies = [
 "yoke",
 "zerofrom",
 "zerovec-derive",
]

[[package]]
name = "zerovec-derive"
version = "0.11.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "34df6fc39dbd26ddc9c10e6a2984476e13acce22e64e4487636ef494369225da"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.6",
]

[[package]]
name = "zlib-rs"
version = "0.6.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b268e58e7c693d7c271f93ffc4ba3b380412554231c85bf61ca7af91042a4112"

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
