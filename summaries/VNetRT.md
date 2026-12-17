# VNetRT — Project context archive

> Generated 2026-12-18 from `Projects/VNetRT`. Complete included text files are embedded below.

## Project metadata

- Name: `VNetRT`
- Greek sin: iota
- Era: II — The Sins of Eternity and Decay
- Sin: Iota
- Subtitle: A Rust discrete-event network simulator and Gym-style routing environment for experimenting with RL agent interfaces.
- Description: VNetRT provides directed graph topologies, router queues, packets, links, event scheduling, seeded traffic generators, shortest-path and alternative routing policies, reward functions, full/local observation builders, and a Ratatui network visualizer. The included TUI example manually schedules traffic and chooses demonstration actions, so it is.
- GitHub repository: https://github.com/IhitplayzYT/VNetRT
- Technology stack: Rust 2024, petgraph, priority-queue, rand, rand_distr, Ratatui, Crossterm, Reinforcement Learning Concepts
- Source directory: `Projects/VNetRT/`
- Included readable files: 33 (186,237 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
VNetRT/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/consts.rs
  src/environment/
  src/environment/entities.rs
  src/environment/environ.rs
  src/environment/mod.rs
  src/environment/routing_env.rs
  src/environment/stats.rs
  src/examples/
  src/examples/basic_usage.rs
  src/lib.rs
  src/rl/
  src/rl/mod.rs
  src/rl/observation.rs
  src/rl/reward.rs
  src/simulator/
  src/simulator/clock.rs
  src/simulator/event.rs
  src/simulator/link.rs
  src/simulator/mod.rs
  src/simulator/packet.rs
  src/simulator/router.rs
  src/simulator/routing.rs
  src/simulator/sim.rs
  src/simulator/topology.rs
  src/simulator/topology_builder.rs
  src/simulator/traffic.rs
  src/visualization/
  src/visualization/mod.rs
  src/visualization/render.rs
  src/visualization/tui_render.rs
  Structure.txt
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 139,812 bytes across files.
- `target/` — pruned directory; 392,549,345 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# VNetRT

VNetRT (Virtual Network Routing with Reinforcement Learning) is a Rust-based network routing simulator designed for training and evaluating reinforcement learning algorithms. It provides a Gym-like environment interface that separates the RL algorithm from the network simulation internals, enabling flexible experimentation with different routing strategies.

## Purpose

VNetRT enables research and development in:
- **Reinforcement Learning for Network Routing**: Train RL agents (DQN, PPO, A2C, etc.) to make intelligent routing decisions
- **Network Simulation**: Simulate various network topologies, traffic patterns, and routing scenarios
- **Performance Evaluation**: Measure latency, throughput, congestion, and packet delivery metrics
- **Algorithm Comparison**: Test different routing algorithms under controlled conditions

The architecture follows a clean separation of concerns:
```
RL Algorithm (PPO/DQN/A2C/etc.)
    ↓
Environment Layer (Gym-like API)
    ↓
Network Simulator (Routers, Links, Packets)
    ↓
Metrics / Visualization
```

## Features

- **Gym-like Environment API**: Standard `reset()`, `step()`, `observation()`, `action_space()` interface
- **Multiple Topologies**: Ring, Mesh, Star, and Tree network topologies
- **Traffic Generators**: Uniform, Poisson, Burst, and Random traffic patterns
- **Reward Functions**: Latency-based, Congestion-based, Throughput-based, and Composite rewards
- **Observation Builders**: Full network observation or local node-specific observation
- **Event-Driven Simulation**: Efficient discrete event simulation with priority queue
- **TUI Visualization**: Real-time terminal-based visualization with ratatui
- **Deterministic**: Seeded RNG for reproducible experiments

## Dependencies

```toml
[dependencies]
uuid = { version = "1", features = ["v7","v4","serde"] }
petgraph = "0.6"
rand = "0.8"
rand_distr = "0.4"
priority-queue = "1.3"
ratatui = "0.26"
crossterm = "0.27"
```

## Installation

### Prerequisites
- Rust 1.70 or later (edition 2024)
- Cargo package manager

### Build from source

```bash
# Clone the repository
git clone <repository-url>
cd VNetRT

# Build the library
cargo build

# Run tests
cargo test

# Check for errors
cargo check
```

## Usage

### Basic Example

```rust
use VNetRT::{NetworkEnv, NetworkEnvConfig, TopologyType, TrafficType, RewardType, ObservationType};
use VNetRT::environment::environ::environment::Environment;

fn main() {
    // Create environment configuration
    let config = NetworkEnvConfig {
        topology_type: TopologyType::Ring,
        num_nodes: 5,
        bandwidth: 100.0,
        latency: 10.0,
        traffic_type: TrafficType::Uniform { rate: 1.0 },
        reward_type: RewardType::Composite {
            r_delivery: 10.0,
            r_latency: 0.01,
            r_drop: 5.0,
            r_congest: 2.0,
        },
        observation_type: ObservationType::Full,
        max_steps: 1000,
        seed: 42,
    };

    // Create environment
    let mut env = NetworkEnv::new(config);

    // Reset environment
    let observation = env.reset();

    // Run simulation
    for step in 0..1000 {
        // Get action from your RL agent here
        let action = /* your agent's action */;
        
        // Step environment
        let result = env.step(action);
        
        if result.terminated {
            break;
        }
    }

    // Get statistics
    let stats = env.statistics();
    println!("Delivered: {}", stats.delivered);
    println!("Dropped: {}", stats.dropped);
    println!("Avg Latency: {:.2}", stats.avg_latency);
}
```

### Running the Example

```bash
# Run the basic usage example with TUI visualization
cargo run --example basic_usage
```

The example demonstrates:
- Creating a tree topology with 6 nodes
- Setting up uniform traffic generation
- Using latency-based reward function
- Interactive TUI with pause/resume controls
- Various action types (Route, Broadcast, SetWeight, DisableLink, EnableLink)

### Configuration Options

#### Topology Types
- `Ring`: Nodes connected in a ring
- `Mesh`: Fully connected mesh network
- `Star`: Central hub with spoke nodes
- `Tree`: Hierarchical tree structure

#### Traffic Types
- `Uniform { rate }`: Constant rate traffic
- `Poisson { lambda }`: Poisson process traffic
- `Burst { probability, size }`: Bursty traffic patterns
- `Random { min, max }`: Random traffic between bounds
- `None`: No automatic traffic generation

#### Reward Types
- `Latency { r_latency, r_delivery }`: Reward based on latency and delivery
- `Congestion { r_congest, r_delivery }`: Reward based on congestion levels
- `Throughput { r_throughput, drop_penalty }`: Reward based on throughput
- `Composite { r_delivery, r_latency, r_drop, r_congest }`: Combined reward function

#### Observation Types
- `Full`: Complete network state observation
- `Local { node_id }`: Observation from a specific node's perspective

## Architecture

### Environment Layer
The environment provides the Gym-like interface that RL algorithms interact with:

```rust
pub trait Environment {
    type Observation;
    type Action;
    type Info;

    fn reset(&mut self) -> Self::Observation;
    fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info>;
    fn action_space(&self) -> ActionSpace;
    fn observation_space(&self) -> ObservationSpace;
    fn is_done(&self) -> bool;
    fn seed(&mut self, seed: u64);
    fn render(&self);
    fn close(&mut self);
}
```

### Simulator Components

- **Topology**: Network graph structure using petgraph
- **Router**: Network nodes with queues and routing tables
- **Link**: Connections between routers with bandwidth, latency, and loss
- **Packet**: Data packets with source, destination, TTL, and priority
- **TrafficGenerator**: Creates network traffic patterns
- **EventQueue**: Priority queue for event-driven simulation
- **Statistics**: Tracks delivery, drops, latency, throughput

### Action Space

Actions available to the RL agent:
- `Route { packet, next_hop }`: Route packet to next node
- `Broadcast(packet)`: Broadcast packet to all neighbors
- `Drop(packet)`: Drop a packet
- `SetWeight { link, weight }`: Modify link weight
- `DisableLink(link)`: Disable a link
- `EnableLink(link)`: Enable a link

### Observation Space

Observations include:
- **Node Features**: Queue length, buffer usage, CPU load, congestion
- **Edge Features**: Latency, bandwidth, loss, utilization
- **Packet Features**: Source, destination, TTL, size, priority

## Project Structure

```
src/
├── environment/          # Environment layer (Gym-like API)
│   ├── environ.rs       # Core Environment trait
│   ├── entities.rs      # Actions, observations, IDs
│   ├── stats.rs         # Statistics structures
│   └── routing_env.rs   # Routing environment implementation
├── simulator/           # Network simulation engine
│   ├── sim.rs           # Main simulator
│   ├── topology.rs      # Network topology
│   ├── router.rs        # Router implementation
│   ├── link.rs          # Link implementation
│   ├── packet.rs        # Packet structure
│   ├── traffic.rs       # Traffic generators
│   ├── event.rs         # Event queue
│   ├── clock.rs         # Simulation clock
│   ├── topology_builder.rs  # Topology builders
│   └── routing.rs       # Routing logic
├── rl/                  # RL-specific components
│   ├── reward.rs        # Reward functions
│   └── observation.rs   # Observation builders
├── visualization/       # Visualization tools
│   ├── render.rs        # Rendering interface
│   └── tui_render.rs    # Terminal UI renderer
├── consts.rs            # Constants
├── lib.rs               # Library entry point
└── examples/
    └── basic_usage.rs   # Usage example
```

## Advanced Usage

### Custom Reward Function

```rust
use VNetRT::rl::reward::reward::RewardFn;

struct CustomReward;

impl RewardFn for CustomReward {
    fn compute(&self, simulator: &Simulator) -> f32 {
        // Your custom reward logic
        let delivery_bonus = simulator.statistics.delivered as f32 * 10.0;
        let latency_penalty = simulator.statistics.avg_latency * 0.5;
        delivery_bonus - latency_penalty
    }
}
```

### Custom Traffic Generator

```rust
use VNetRT::simulator::traffic::traffic::TrafficGenerator;

struct CustomTraffic;

impl TrafficGenerator for CustomTraffic {
    fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {
        // Your custom traffic generation logic
        vec![]
    }
}
```

### Seeding for Reproducibility

```rust
let mut env = NetworkEnv::new(config);
env = env.with_seed(12345); // Set seed for reproducible results
```

## Statistics

The environment tracks the following metrics:
- **Delivered**: Number of packets successfully delivered
- **Dropped**: Number of packets dropped
- **Avg Latency**: Average packet delivery latency
- **Throughput**: Packets delivered per time unit
- **Utilization**: Network link utilization

## License

This project is licensed under GPL-3.0-only. See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust style guidelines
- All tests pass (`cargo test`)
- New features include documentation
- Consider adding examples for new features

## Future Work

- [ ] Add more RL algorithm implementations (DQN, PPO, A2C)
- [ ] Support for multi-agent routing
- [ ] Graph neural network policy integration
- [ ] Additional topology types (scale-free, small-world)
- [ ] Real-world trace replay
- [ ] Web-based visualization
- [ ] Distributed simulation support

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 22,258 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/consts.rs`
- 1: `pub mod Const{`
- 2: `pub const QUE_LEN: usize = 50;`
- 3: `pub const BANDWIDTH: f32 = 100.0_f32;`
- 4: `pub const TTL: u8 = 255;`
- 5: `pub const PACKET_SZ: u32 = 1024 * 1024; // 1MB packets`
- 6: `pub const DBG_STR: &str = r#"`

### `src/lib.rs`
- 1: `pub mod environment;`
- 2: `pub mod consts;`
- 3: `pub mod rl;`
- 4: `pub mod simulator;`
- 5: `pub mod visualization;`
- 17: `pub enum TopologyType {`
- 24: `pub enum TrafficType {`
- 32: `pub enum RewardType {`
- 39: `pub enum ObservationType {`
- 44: `pub struct NetworkEnvConfig {`
- 56: `impl Default for NetworkEnvConfig {`
- 57: `fn default() -> Self {`
- 62: `pub struct NetworkEnv {`
- 71: `impl NetworkEnv {`
- 72: `pub fn new(config: NetworkEnvConfig) -> Self {`
- 109: `pub fn with_seed(mut self, seed: u64) -> Self {`
- 116: `impl Environment for NetworkEnv {`
- 117: `type Observation = Observation;`
- 118: `type Action = Action;`
- 119: `type Info = HashMap<String, String>;`
- 121: `fn reset(&mut self) -> Self::Observation {`
- 128: `fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info> {`
- 145: `fn action_space(&self) -> ActionSpace {`
- 151: `fn observation_space(&self) -> ObservationSpace {`
- 157: `fn is_done(&self) -> bool {`
- 161: `fn seed(&mut self, seed: u64) {`
- 166: `fn render(&self) {`
- 176: `fn close(&mut self) {`
- 180: `fn reward(&self) -> f32 {`
- 184: `fn observation(&self) -> Observation {`
- 188: `fn statistics(&self) -> Statistics {`

### `src/environment/entities.rs`
- 1: `pub mod Entity{`
- 6: `pub type NodeId = Uuid;`
- 7: `pub type EdgeId = Uuid;`
- 8: `pub type PacketId = Uuid;`
- 11: `pub enum ActionSpace {`
- 18: `pub struct Observation {`
- 26: `pub struct Node {`
- 32: `impl Node{`
- 33: `pub fn new(neighbors: Option<Vec<EdgeId>>,state:Option<NodeState>) -> Self{`
- 36: `pub fn from(neighbors: Option<Vec<EdgeId>>,state:NodeState) -> Self{`
- 41: `impl Default for Node{`
- 42: `fn default() -> Self {`
- 50: `pub struct NodeState {`
- 57: `impl NodeState{`
- 58: `pub fn new(queue_len:usize,buffer_usage:f32,cpu_load:f32,congestion:f32) -> Self {`
- 63: `impl Default for NodeState{`
- 64: `fn default() -> Self {`
- 73: `pub struct Edge {`
- 80: `impl Edge{`
- 81: `pub fn new(src: NodeId,dst:NodeId,state: Option<EdgeState>) -> Self{`
- 90: `pub struct EdgeState {`
- 97: `impl EdgeState{`
- 98: `pub fn new(latency: f32,bandwidth: Option<f32>,loss_rate:f32,utilisation:f32) -> Self{`
- 103: `impl Default for EdgeState{`
- 104: `fn default() -> Self {`
- 113: `pub struct Packet {`
- 122: `impl Packet{`
- 123: `pub fn new(src: NodeId,dst: NodeId,ttl: Option<u8>,sz_bytes: Option<u32>,prio: Option<Priority>) -> Self{`
- 130: `pub enum Priority {`
- 137: `impl Default for Priority{`
- 138: `fn default() -> Self {`
- 146: `pub struct Network {`
- 152: `impl Network{`
- 153: `fn new() -> Self{`
- 157: `pub fn from(nodes:Vec<Node>,edges:Vec<Edge>,adj_list: Vec<Vec<EdgeId>>) -> Self{`
- 164: `pub struct PacketFeatures{`
- 174: `pub struct NodeFeatures {`
- 183: `pub struct EdgeFeatures {`
- 195: `pub enum Action {`

### `src/environment/environ.rs`
- 1: `pub mod environment {`
- 6: `pub enum DataType {`
- 14: `pub struct ObservationSpace {`
- 19: `pub trait Environment {`
- 20: `type Observation;`
- 21: `type Action;`
- 22: `type Info;`
- 23: `fn reset(&mut self) -> Self::Observation;`
- 24: `fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info>;`
- 25: `fn action_space(&self) -> ActionSpace;`
- 26: `fn observation_space(&self) -> ObservationSpace;`
- 27: `fn is_done(&self) -> bool;`
- 28: `fn seed(&mut self, seed: u64);`
- 29: `fn render(&self);`
- 30: `fn close(&mut self);`
- 31: `fn reward(&self) -> f32;`
- 32: `fn observation(&self) -> Observation;`
- 33: `fn statistics(&self) -> Statistics;`
- 36: `pub struct StepResult<S, I> {`

### `src/environment/mod.rs`
- 1: `pub mod environ;`
- 2: `pub mod entities;`
- 3: `pub mod stats;`
- 4: `pub mod routing_env;`

### `src/environment/routing_env.rs`
- 1: `pub mod routing_env {`
- 13: `pub struct RoutingEnv {`
- 22: `impl RoutingEnv {`
- 23: `pub fn new(topology: Topology,routers: HashMap<NodeId, Router>,traffic_generator: Box<dyn TrafficGenerator>,reward_fn: Box<dyn RewardFn>,observation_builder: Box<dyn ObservationBuilder>,max_steps: usize,seed: u64) -> Self {`
- 27: `pub fn with_seed(mut self, seed: u64) -> Self {`
- 34: `impl Environment for RoutingEnv {`
- 35: `type Observation = Observation;`
- 36: `type Action = Action;`
- 37: `type Info = HashMap<String, String>;`
- 39: `fn reset(&mut self) -> Self::Observation {`
- 46: `fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info> {`
- 67: `fn action_space(&self) -> ActionSpace {`
- 75: `fn observation_space(&self) -> ObservationSpace {`
- 82: `fn is_done(&self) -> bool {`
- 86: `fn seed(&mut self, seed: u64) {`
- 91: `fn render(&self) {`
- 101: `fn close(&mut self) {`
- 105: `fn reward(&self) -> f32 {`
- 109: `fn observation(&self) -> Observation {`
- 113: `fn statistics(&self) -> Statistics {`

### `src/environment/stats.rs`
- 1: `pub mod Stats{`
- 4: `pub struct Statistics {`
- 12: `impl Statistics{`
- 13: `pub fn new(delivered:Option<usize>,dropped:Option<usize>,avg_latency:Option<f32>,throughput: Option<f32>,utilization:Option<f32>) -> Self{`
- 18: `impl Default for Statistics{`
- 19: `fn default() -> Self {`

### `src/examples/basic_usage.rs`
- 13: `fn main() {`

### `src/rl/mod.rs`
- 1: `pub mod reward;`
- 2: `pub mod observation;`

### `src/rl/observation.rs`
- 1: `pub mod observation {`
- 5: `pub trait ObservationBuilder {`
- 6: `fn build(&self, simulator: &Simulator) -> Observation;`
- 9: `pub struct FullObservationBuilder;`
- 11: `impl ObservationBuilder for FullObservationBuilder {`
- 12: `fn build(&self, simulator: &Simulator) -> Observation {`
- 32: `pub struct LocalObservationBuilder {`
- 36: `impl LocalObservationBuilder {`
- 37: `pub fn new(node_id: NodeId) -> Self {`
- 42: `impl ObservationBuilder for LocalObservationBuilder {`
- 43: `fn build(&self, simulator: &Simulator) -> Observation {`
- 55: `fn node_id_placeholder() -> &'static NodeId {`
- 57: `static ID: NodeId = Uuid::nil();`

### `src/rl/reward.rs`
- 1: `pub mod reward {`
- 4: `pub trait RewardFn {`
- 5: `fn compute(&self, simulator: &Simulator) -> f32;`
- 8: `pub struct LatencyReward {`
- 13: `impl LatencyReward {`
- 14: `pub fn new(r_latency: f32, r_delivery: f32) -> Self {`
- 22: `impl RewardFn for LatencyReward {`
- 23: `fn compute(&self, simulator: &Simulator) -> f32 {`
- 29: `pub struct CongestionReward {`
- 34: `impl CongestionReward {`
- 35: `pub fn new(r_congest: f32, r_delivery: f32) -> Self {`
- 40: `impl RewardFn for CongestionReward {`
- 41: `fn compute(&self, simulator: &Simulator) -> f32 {`
- 51: `pub struct ThroughputReward {`
- 56: `impl ThroughputReward {`
- 57: `pub fn new(r_throuput: f32, drop_penalty: f32) -> Self {`
- 62: `impl RewardFn for ThroughputReward {`
- 63: `fn compute(&self, simulator: &Simulator) -> f32 {`
- 69: `pub struct CompositeReward {`
- 76: `impl CompositeReward {`
- 77: `pub fn new(r_delivery: f32,r_latency: f32,r_drop: f32,r_congest: f32) -> Self {`
- 82: `impl Default for CompositeReward {`
- 83: `fn default() -> Self {`
- 88: `impl RewardFn for CompositeReward {`
- 89: `fn compute(&self, simulator: &Simulator) -> f32 {`

### `src/simulator/clock.rs`
- 1: `pub mod clock {`
- 3: `pub struct Clock {`
- 7: `impl Clock {`
- 8: `pub fn new() -> Self {`
- 11: `pub fn advance(&mut self, delta: u64) {`
- 14: `pub fn set(&mut self, time: u64) {`
- 17: `pub fn get(&self) -> u64 {`
- 20: `pub fn reset(&mut self) {`
- 23: `pub fn regress(&mut self,delta: u64){`

### `src/simulator/event.rs`
- 1: `pub mod event {`
- 7: `pub enum Event {`
- 16: `impl Default for Event{`
- 17: `fn default() -> Self {`
- 22: `pub struct EventQueue {`
- 26: `impl EventQueue {`
- 27: `pub fn new() -> Self {`
- 33: `pub fn push(&mut self, event: Event, timestamp: u64) {`
- 36: `pub fn pop(&mut self) -> Option<(Event, u64)> {`
- 39: `pub fn peek(&self) -> Option<(&Event, u64)> {`
- 42: `pub fn is_empty(&self) -> bool {`
- 45: `pub fn len(&self) -> usize {`
- 48: `pub fn clear(&mut self) {`
- 53: `impl Default for EventQueue {`
- 54: `fn default() -> Self {`

### `src/simulator/link.rs`
- 1: `pub mod link {`
- 5: `pub struct Link {`
- 17: `pub enum LinkState {`
- 22: `impl Link {`
- 23: `pub fn new(id: EdgeId, source: NodeId, target: NodeId, bandwidth: f32, latency: f32) -> Self {`
- 27: `pub fn transmit(&mut self, packet_size: f32, current_time: u64) -> u64 {`
- 36: `pub fn drop_prob(&self) -> f32 {`
- 44: `pub fn avail_band(&self) -> f32 {`
- 48: `pub fn set_state(&mut self, state: LinkState) {`
- 52: `pub fn update_util(&mut self, utilization: f32) {`

### `src/simulator/mod.rs`
- 1: `pub mod sim;`
- 2: `pub mod topology;`
- 3: `pub mod router;`
- 4: `pub mod link;`
- 5: `pub mod event;`
- 6: `pub mod traffic;`
- 7: `pub mod clock;`
- 8: `pub mod packet;`
- 9: `pub mod topology_builder;`
- 10: `pub mod routing;`

### `src/simulator/packet.rs`
- 1: `pub mod packet {`
- 5: `pub struct Packet {`
- 16: `impl Packet {`
- 17: `pub fn new(id: PacketId,src: NodeId,dst: NodeId,size: usize,ttl: u8,created_at: u64) -> Self {`
- 21: `pub fn decr_ttl(&mut self) -> bool {`
- 30: `pub fn expired(&self) -> bool {`
- 34: `pub fn move_to(&mut self, node: NodeId) {`
- 39: `pub fn age(&self, current_time: u64) -> u64 {`

### `src/simulator/router.rs`
- 1: `pub mod router {`
- 6: `pub struct Router {`
- 15: `pub struct PacketQueue {`
- 21: `pub struct QueuedPacket {`
- 28: `pub struct RoutingTable {`
- 33: `pub struct RouterStatistics {`
- 40: `impl Router {`
- 41: `pub fn new(id: NodeId, capacity: usize) -> Self {`
- 45: `pub fn receive(&mut self, p_id: PacketId, prio: u8, t: u64) -> bool {`
- 55: `pub fn dequeue(&mut self) -> Option<QueuedPacket> {`
- 59: `pub fn update_routing_table(&mut self, dst: NodeId, nxt_hops: Vec<EdgeId>) {`
- 63: `pub fn get_next_hops(&self, dst: NodeId) -> Option<&Vec<EdgeId>> {`
- 68: `impl PacketQueue {`
- 69: `pub fn new(capacity: usize) -> Self {`
- 73: `pub fn enqueue(&mut self, packet_id: PacketId, priority: u8, enqueued_at: u64) -> bool {`
- 83: `pub fn peek(&self) -> Option<&QueuedPacket>{`
- 87: `pub fn dequeue(&mut self) -> Option<QueuedPacket> {`
- 91: `pub fn is_full(&self) -> bool {`
- 95: `pub fn is_empty(&self) -> bool{`
- 99: `pub fn len(&self) -> usize {`
- 103: `pub fn utilization(&self) -> f32 {`
- 112: `impl RoutingTable {`
- 113: `pub fn new() -> Self {`
- 117: `pub fn add_route(&mut self, dst: NodeId, next_hop: EdgeId) {`

### `src/simulator/routing.rs`
- 1: `pub mod routing {`
- 8: `pub trait RoutingAlgorithm: Any {`
- 9: `fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId>;`
- 10: `fn as_any(&self) -> &dyn Any;`
- 13: `pub struct ShortestPathRouting {`
- 17: `impl ShortestPathRouting {`
- 18: `pub fn new() -> Self {`
- 24: `pub fn clear_cache(&mut self) {`
- 29: `impl Default for ShortestPathRouting {`
- 30: `fn default() -> Self {`
- 35: `impl RoutingAlgorithm for ShortestPathRouting {`
- 36: `fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId> {`
- 68: `fn as_any(&self) -> &dyn Any {`
- 73: `pub struct RandomRouting;`
- 75: `impl RoutingAlgorithm for RandomRouting {`
- 76: `fn find_next_hop(&self, topology: &Topology, current: NodeId, _destination: NodeId) -> Option<EdgeId> {`
- 103: `fn as_any(&self) -> &dyn Any {`
- 108: `pub struct LoadBalancingRouting {`
- 112: `impl LoadBalancingRouting {`
- 113: `pub fn new() -> Self {`
- 117: `pub fn update_utilization(&mut self, edge_id: EdgeId, utilization: f32) {`
- 121: `pub fn get_utilization(&self, edge_id: EdgeId) -> f32 {`
- 125: `pub fn clear_utilization(&mut self) {`
- 129: `pub fn increment_utilization(&mut self, edge_id: EdgeId, delta: f32) {`
- 134: `pub fn decrement_utilization(&mut self, edge_id: EdgeId, delta: f32) {`
- 141: `impl Default for LoadBalancingRouting {`
- 142: `fn default() -> Self {`
- 148: `impl RoutingAlgorithm for LoadBalancingRouting {`
- 149: `fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId> {`
- 185: `fn as_any(&self) -> &dyn Any {`
- 190: `pub struct LongestWeightRouting;`
- 192: `impl RoutingAlgorithm for LongestWeightRouting{`
- 193: `fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId> {`
- 223: `fn as_any(&self) -> &dyn Any {`

### `src/simulator/sim.rs`
- 1: `pub mod simulator {`
- 14: `pub struct Simulator {`
- 26: `impl Simulator {`
- 27: `pub fn new(topology: Topology,routers: HashMap<NodeId, Router>,traffic_generator: Box<dyn TrafficGenerator>,routing_algo: Option<Box<dyn RoutingAlgorithm>>) -> Self {`
- 32: `pub fn reset(&mut self) {`
- 44: `pub fn tick(&mut self) {`
- 48: `pub fn is_done(&self) -> bool {`
- 52: `pub fn seed(&mut self, seed: u64) {`
- 56: `pub fn tick_while(&mut self) {`
- 64: `pub fn inject_packet(&mut self, packet: Packet) {`
- 77: `pub fn route_packet(&mut self, packet_id: PacketId, next_hop: NodeId) -> bool {`
- 114: `pub fn auto_route_packet(&mut self, packet_id: PacketId) -> bool {`
- 140: `pub fn drop_packet(&mut self, packet_id: PacketId) {`
- 146: `pub fn apply_action(&mut self, action: &Action) {`
- 169: `fn broadcast_packet(&mut self, packet_id: PacketId) {`
- 178: `fn set_link_weight(&mut self, link_id:EdgeId, weight: f32) {`
- 186: `pub fn process_event(&mut self, event: Event) {`
- 209: `fn handle_packet_arrival(&mut self, packet_id: PacketId) {`
- 223: `fn handle_packet_departure(&mut self, packet_id: PacketId) {`
- 242: `fn generate_traffic(&mut self) {`
- 257: `fn handle_link_failure(&mut self, link_id: crate::environment::entities::Entity::EdgeId) {`
- 283: `fn handle_link_recovery(&mut self, link_id: crate::environment::entities::Entity::EdgeId) {`

### `src/simulator/topology.rs`
- 1: `pub mod topology {`
- 6: `pub struct Topology {`
- 13: `pub struct NodeData {`
- 19: `pub struct EdgeData {`
- 26: `impl Topology {`
- 27: `pub fn new() -> Self {`
- 31: `pub fn add_node(&mut self, node: NodeData) -> NodeIndex {`
- 38: `pub fn add_edge(&mut self, eid: EdgeId, src: NodeId, dst: NodeId, data: EdgeData) -> EdgeIndex {`
- 48: `pub fn get_node(&self, node_id: NodeId) -> Option<&NodeData> {`
- 52: `pub fn get_all_nodes(&self) -> Vec<Option<&NodeData>>{`
- 56: `pub fn get_edge(&self, edge_id: EdgeId) -> Option<&EdgeData> {`
- 60: `pub fn get_all_edges(&self) -> Vec<Option<&EdgeData>>{`
- 64: `pub fn neighbors(&self, node_id: NodeId) -> Vec<NodeId> {`
- 72: `pub fn node_count(&self) -> usize {`
- 76: `pub fn edge_count(&self) -> usize {`
- 80: `pub fn get_node_index(&self, node_id: NodeId) -> Option<NodeIndex> {`
- 84: `pub fn get_edge_data(&self, edge_id: EdgeId) -> Option<&EdgeData> {`
- 89: `impl Default for Topology {`
- 90: `fn default() -> Self {`

### `src/simulator/topology_builder.rs`
- 1: `pub mod topology_builder {`
- 9: `pub struct TopologyBuilder {`
- 14: `impl TopologyBuilder {`
- 15: `pub fn new() -> Self {`
- 19: `pub fn add_node(mut self, capacity: usize) -> Self {`
- 25: `pub fn add_node_with_id(mut self, id: NodeId, capacity: usize) -> Self {`
- 30: `pub fn add_edge(mut self, source: NodeId, target: NodeId, bandwidth: f32, latency: f32) -> Self {`
- 37: `pub fn build(self) -> (Topology, HashMap<NodeId, Router>) {`
- 56: `pub fn build_ring(num_nodes: usize, bandwidth: f32, latency: f32) -> (Topology, HashMap<NodeId, Router>) {`
- 75: `pub fn build_mesh(num_nodes: usize, bandwidth: f32, latency: f32) -> (Topology, HashMap<NodeId, Router>) {`
- 98: `pub fn build_star(num_nodes: usize, bandwidth: f32, latency: f32) -> (Topology, HashMap<NodeId, Router>) {`
- 118: `pub fn build_tree(num_nodes: usize,bandwidth: f32,latency: f32) -> (Topology,HashMap<NodeId,Router>){`
- 152: `impl Default for TopologyBuilder {`
- 153: `fn default() -> Self {`

### `src/simulator/traffic.rs`
- 1: `pub mod traffic {`
- 9: `pub trait TrafficGenerator {`
- 10: `fn generate(&mut self, simulator: &Simulator) -> Vec<Packet>;`
- 11: `fn set_rng(&mut self,seed:u64);`
- 12: `fn get_rng(&self) -> u64;`
- 16: `pub struct DummyTrafficGenerator;`
- 17: `impl TrafficGenerator for DummyTrafficGenerator {`
- 18: `fn generate(&mut self, _simulator: &Simulator) -> Vec<Packet> {`
- 22: `fn get_rng(&self) -> u64 {`
- 25: `fn set_rng(&mut self,_seed:u64) {`
- 30: `pub struct UniformTraffic {`
- 36: `impl UniformTraffic {`
- 37: `pub fn new(rate: f32, nodes: Vec<NodeId>, seed: u64) -> Self {`
- 42: `impl TrafficGenerator for UniformTraffic {`
- 43: `fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {`
- 64: `fn get_rng(&self) -> u64 {`
- 68: `fn set_rng(&mut self,seed:u64) {`
- 74: `pub struct PoissonTraffic {`
- 79: `impl PoissonTraffic {`
- 80: `pub fn new(lambda: f32, nodes: Vec<NodeId>, seed: u64) -> Self {`
- 85: `impl TrafficGenerator for PoissonTraffic {`
- 86: `fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {`
- 111: `fn get_rng(&self) -> u64 {`
- 115: `fn set_rng(&mut self,seed:u64) {`
- 121: `pub struct BurstTraffic {`
- 128: `impl BurstTraffic {`
- 129: `pub fn new(burst_probability: f32, burst_size: usize, nodes: Vec<NodeId>, rng_seed: u64) -> Self {`
- 134: `impl TrafficGenerator for BurstTraffic {`
- 135: `fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {`
- 157: `fn get_rng(&self) -> u64 {`
- 161: `fn set_rng(&mut self,seed:u64) {`
- 168: `pub struct RandomTrafficGenerator{`
- 175: `impl RandomTrafficGenerator{`
- 176: `pub fn new(mn:usize,mx:usize,nodes: Vec<NodeId>,rng_seed: u64) -> Self{`
- 180: `pub fn rand_mn(&mut self){`
- 188: `pub fn rand_mx(&mut self,ul:usize){`
- 199: `impl TrafficGenerator for RandomTrafficGenerator{`
- 200: `fn get_rng(&self) -> u64 {`
- 204: `fn set_rng(&mut self,seed:u64) {`
- 208: `fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {`

### `src/visualization/mod.rs`
- 1: `pub mod render;`
- 2: `pub mod tui_render;`

### `src/visualization/render.rs`
- 1: `pub mod render {`
- 4: `pub trait Renderer {`
- 5: `fn render(&self, simulator: &Simulator);`
- 8: `pub struct ConsoleRenderer;`
- 10: `impl Renderer for ConsoleRenderer {`
- 11: `fn render(&self, simulator: &Simulator) {`
- 20: `pub struct NullRenderer;`
- 22: `impl Renderer for NullRenderer {`
- 23: `fn render(&self, _simulator: &Simulator) {`

### `src/visualization/tui_render.rs`
- 1: `pub mod tui_render {`
- 23: `pub struct TuiRenderer {`
- 34: `enum SelectedItem {`
- 39: `impl TuiRenderer {`
- 40: `pub fn new() -> Result<Self, io::Error> {`
- 49: `pub fn render(&mut self, simulator: &Simulator) -> Result<(), io::Error> {`
- 62: `fn draw_ui_static(f: &mut Frame, simulator: &Simulator, selected_item: Option<SelectedItem>, is_transmitting: bool, is_paused: bool, packet_animations: &HashMap<(NodeId, NodeId), f32>, scroll_offset: usize) {`
- 77: `fn draw_network_static(f: &mut Frame, area: Rect, simulator: &Simulator, selected_item: Option<SelectedItem>, is_transmitting: bool, is_paused: bool, packet_animations: &HashMap<(NodeId, NodeId), f32>) {`
- 295: `fn draw_line_static(f: &mut Frame, start: (i32, i32), end: (i32, i32), color: Color, area: Rect) {`
- 345: `fn draw_stats_bar_static(f: &mut Frame, area: Rect, simulator: &Simulator) {`
- 367: `fn draw_sidebar_static(f: &mut Frame, area: Rect, simulator: &Simulator, selected_item: Option<SelectedItem>, scroll_offset: usize) {`
- 451: `fn update_animations(&mut self, simulator: &Simulator) {`
- 489: `pub fn is_paused(&self) -> bool {`
- 493: `pub fn handle_input(&mut self, simulator: &Simulator) -> Result<bool, io::Error> {`
- 510: `fn select_next_node(&mut self, simulator: &Simulator) {`
- 529: `fn select_next_edge(&mut self, simulator: &Simulator) {`
- 549: `impl Drop for TuiRenderer {`
- 550: `fn drop(&mut self) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 380 bytes; 20 lines; SHA-256 `e1cb344741526484d07bd0e2c3d27d00e04ae9a45772dbfcb4c61c172ac369a6`.

```toml
[package]
name = "VNetRT"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
uuid = { version = "1", features = ["v7","v4","serde"] }
petgraph = "0.6"
rand = "0.8"
rand_distr = "0.4"
priority-queue = "1.3"
ratatui = "0.26"
crossterm = "0.27"

[[example]]
name = "basic_usage"
path = "src/examples/basic_usage.rs"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `e8bf64521da0e46436518380cc0bc48af51088b3e062ee8f4dc10b83007a7bd3`.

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

VNetRT :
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

    VNetRT Copyright (C) 2026 Ihit R Acharya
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

- 66 bytes; 4 lines; SHA-256 `dc0f3cecc041e1f2effe30b581bd6ceabbd0d4eb4dbe92d3c518f51870b6d729`.

```text
.PHONY: run-example

run-example:
	cargo run --example basic_usage
```

### `README.md`

- 9,764 bytes; 315 lines; SHA-256 `25cf1482a63f64eeb3d68805cbaf433ab666096fd37717e200d5b30ac623b4f4`.

````md
# VNetRT

VNetRT (Virtual Network Routing with Reinforcement Learning) is a Rust-based network routing simulator designed for training and evaluating reinforcement learning algorithms. It provides a Gym-like environment interface that separates the RL algorithm from the network simulation internals, enabling flexible experimentation with different routing strategies.

## Purpose

VNetRT enables research and development in:
- **Reinforcement Learning for Network Routing**: Train RL agents (DQN, PPO, A2C, etc.) to make intelligent routing decisions
- **Network Simulation**: Simulate various network topologies, traffic patterns, and routing scenarios
- **Performance Evaluation**: Measure latency, throughput, congestion, and packet delivery metrics
- **Algorithm Comparison**: Test different routing algorithms under controlled conditions

The architecture follows a clean separation of concerns:
```
RL Algorithm (PPO/DQN/A2C/etc.)
    ↓
Environment Layer (Gym-like API)
    ↓
Network Simulator (Routers, Links, Packets)
    ↓
Metrics / Visualization
```

## Features

- **Gym-like Environment API**: Standard `reset()`, `step()`, `observation()`, `action_space()` interface
- **Multiple Topologies**: Ring, Mesh, Star, and Tree network topologies
- **Traffic Generators**: Uniform, Poisson, Burst, and Random traffic patterns
- **Reward Functions**: Latency-based, Congestion-based, Throughput-based, and Composite rewards
- **Observation Builders**: Full network observation or local node-specific observation
- **Event-Driven Simulation**: Efficient discrete event simulation with priority queue
- **TUI Visualization**: Real-time terminal-based visualization with ratatui
- **Deterministic**: Seeded RNG for reproducible experiments

## Dependencies

```toml
[dependencies]
uuid = { version = "1", features = ["v7","v4","serde"] }
petgraph = "0.6"
rand = "0.8"
rand_distr = "0.4"
priority-queue = "1.3"
ratatui = "0.26"
crossterm = "0.27"
```

## Installation

### Prerequisites
- Rust 1.70 or later (edition 2024)
- Cargo package manager

### Build from source

```bash
# Clone the repository
git clone <repository-url>
cd VNetRT

# Build the library
cargo build

# Run tests
cargo test

# Check for errors
cargo check
```

## Usage

### Basic Example

```rust
use VNetRT::{NetworkEnv, NetworkEnvConfig, TopologyType, TrafficType, RewardType, ObservationType};
use VNetRT::environment::environ::environment::Environment;

fn main() {
    // Create environment configuration
    let config = NetworkEnvConfig {
        topology_type: TopologyType::Ring,
        num_nodes: 5,
        bandwidth: 100.0,
        latency: 10.0,
        traffic_type: TrafficType::Uniform { rate: 1.0 },
        reward_type: RewardType::Composite {
            r_delivery: 10.0,
            r_latency: 0.01,
            r_drop: 5.0,
            r_congest: 2.0,
        },
        observation_type: ObservationType::Full,
        max_steps: 1000,
        seed: 42,
    };

    // Create environment
    let mut env = NetworkEnv::new(config);

    // Reset environment
    let observation = env.reset();

    // Run simulation
    for step in 0..1000 {
        // Get action from your RL agent here
        let action = /* your agent's action */;
        
        // Step environment
        let result = env.step(action);
        
        if result.terminated {
            break;
        }
    }

    // Get statistics
    let stats = env.statistics();
    println!("Delivered: {}", stats.delivered);
    println!("Dropped: {}", stats.dropped);
    println!("Avg Latency: {:.2}", stats.avg_latency);
}
```

### Running the Example

```bash
# Run the basic usage example with TUI visualization
cargo run --example basic_usage
```

The example demonstrates:
- Creating a tree topology with 6 nodes
- Setting up uniform traffic generation
- Using latency-based reward function
- Interactive TUI with pause/resume controls
- Various action types (Route, Broadcast, SetWeight, DisableLink, EnableLink)

### Configuration Options

#### Topology Types
- `Ring`: Nodes connected in a ring
- `Mesh`: Fully connected mesh network
- `Star`: Central hub with spoke nodes
- `Tree`: Hierarchical tree structure

#### Traffic Types
- `Uniform { rate }`: Constant rate traffic
- `Poisson { lambda }`: Poisson process traffic
- `Burst { probability, size }`: Bursty traffic patterns
- `Random { min, max }`: Random traffic between bounds
- `None`: No automatic traffic generation

#### Reward Types
- `Latency { r_latency, r_delivery }`: Reward based on latency and delivery
- `Congestion { r_congest, r_delivery }`: Reward based on congestion levels
- `Throughput { r_throughput, drop_penalty }`: Reward based on throughput
- `Composite { r_delivery, r_latency, r_drop, r_congest }`: Combined reward function

#### Observation Types
- `Full`: Complete network state observation
- `Local { node_id }`: Observation from a specific node's perspective

## Architecture

### Environment Layer
The environment provides the Gym-like interface that RL algorithms interact with:

```rust
pub trait Environment {
    type Observation;
    type Action;
    type Info;

    fn reset(&mut self) -> Self::Observation;
    fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info>;
    fn action_space(&self) -> ActionSpace;
    fn observation_space(&self) -> ObservationSpace;
    fn is_done(&self) -> bool;
    fn seed(&mut self, seed: u64);
    fn render(&self);
    fn close(&mut self);
}
```

### Simulator Components

- **Topology**: Network graph structure using petgraph
- **Router**: Network nodes with queues and routing tables
- **Link**: Connections between routers with bandwidth, latency, and loss
- **Packet**: Data packets with source, destination, TTL, and priority
- **TrafficGenerator**: Creates network traffic patterns
- **EventQueue**: Priority queue for event-driven simulation
- **Statistics**: Tracks delivery, drops, latency, throughput

### Action Space

Actions available to the RL agent:
- `Route { packet, next_hop }`: Route packet to next node
- `Broadcast(packet)`: Broadcast packet to all neighbors
- `Drop(packet)`: Drop a packet
- `SetWeight { link, weight }`: Modify link weight
- `DisableLink(link)`: Disable a link
- `EnableLink(link)`: Enable a link

### Observation Space

Observations include:
- **Node Features**: Queue length, buffer usage, CPU load, congestion
- **Edge Features**: Latency, bandwidth, loss, utilization
- **Packet Features**: Source, destination, TTL, size, priority

## Project Structure

```
src/
├── environment/          # Environment layer (Gym-like API)
│   ├── environ.rs       # Core Environment trait
│   ├── entities.rs      # Actions, observations, IDs
│   ├── stats.rs         # Statistics structures
│   └── routing_env.rs   # Routing environment implementation
├── simulator/           # Network simulation engine
│   ├── sim.rs           # Main simulator
│   ├── topology.rs      # Network topology
│   ├── router.rs        # Router implementation
│   ├── link.rs          # Link implementation
│   ├── packet.rs        # Packet structure
│   ├── traffic.rs       # Traffic generators
│   ├── event.rs         # Event queue
│   ├── clock.rs         # Simulation clock
│   ├── topology_builder.rs  # Topology builders
│   └── routing.rs       # Routing logic
├── rl/                  # RL-specific components
│   ├── reward.rs        # Reward functions
│   └── observation.rs   # Observation builders
├── visualization/       # Visualization tools
│   ├── render.rs        # Rendering interface
│   └── tui_render.rs    # Terminal UI renderer
├── consts.rs            # Constants
├── lib.rs               # Library entry point
└── examples/
    └── basic_usage.rs   # Usage example
```

## Advanced Usage

### Custom Reward Function

```rust
use VNetRT::rl::reward::reward::RewardFn;

struct CustomReward;

impl RewardFn for CustomReward {
    fn compute(&self, simulator: &Simulator) -> f32 {
        // Your custom reward logic
        let delivery_bonus = simulator.statistics.delivered as f32 * 10.0;
        let latency_penalty = simulator.statistics.avg_latency * 0.5;
        delivery_bonus - latency_penalty
    }
}
```

### Custom Traffic Generator

```rust
use VNetRT::simulator::traffic::traffic::TrafficGenerator;

struct CustomTraffic;

impl TrafficGenerator for CustomTraffic {
    fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {
        // Your custom traffic generation logic
        vec![]
    }
}
```

### Seeding for Reproducibility

```rust
let mut env = NetworkEnv::new(config);
env = env.with_seed(12345); // Set seed for reproducible results
```

## Statistics

The environment tracks the following metrics:
- **Delivered**: Number of packets successfully delivered
- **Dropped**: Number of packets dropped
- **Avg Latency**: Average packet delivery latency
- **Throughput**: Packets delivered per time unit
- **Utilization**: Network link utilization

## License

This project is licensed under GPL-3.0-only. See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust style guidelines
- All tests pass (`cargo test`)
- New features include documentation
- Consider adding examples for new features

## Future Work

- [ ] Add more RL algorithm implementations (DQN, PPO, A2C)
- [ ] Support for multi-agent routing
- [ ] Graph neural network policy integration
- [ ] Additional topology types (scale-free, small-world)
- [ ] Real-world trace replay
- [ ] Web-based visualization
- [ ] Distributed simulation support
````

### `src/consts.rs`

- 942 bytes; 31 lines; SHA-256 `a1b8ba6a3b9b2a2d62cc39781f5b2141e76fd82ca2467ba694766763abc5dab5`.

```rust
pub mod Const{
    pub const QUE_LEN: usize = 50;
    pub const BANDWIDTH: f32 = 100.0_f32;
    pub const TTL: u8 = 255;
    pub const PACKET_SZ: u32 = 1024 * 1024; // 1MB packets
    pub const DBG_STR: &str = r#"
VNetRT - Network Routing Simulator TUI Help

Keyboard Controls:
  n       - Select next node to view details
  e       - Select next edge to view details
  UP/DN   - Scroll the sidebar up/down
  q       - Quit the simulation

Display:
  - Network topology shown in circle layout
  - Nodes: Green=healthy, Yellow=busy (>70%), Red=full
  - Edges: Gray=active, Red=failed
  - Yellow dots indicate packets in transit
  - Bottom bar shows real-time statistics
  - Right sidebar shows selected node/edge details

Action Types Demonstrated:
  - Route: Route packet to next hop
  - Broadcast: Send packet to all neighbors
  - SetWeight: Change link latency
  - DisableLink: Mark link as failed
  - EnableLink: Restore failed link
"#;

}
```

### `src/environment/entities.rs`

- 4,490 bytes; 205 lines; SHA-256 `fe395004e26567c62b1e6d46a6a7c8c07f7f83f131092b9b5f0d776b41274757`.

```rust
pub mod Entity{

use crate::consts::Const::{BANDWIDTH, PACKET_SZ, QUE_LEN, TTL};
use uuid::Uuid;

pub type NodeId = Uuid;
pub type EdgeId = Uuid;
pub type PacketId = Uuid;

#[derive(Debug, Clone)]
pub enum ActionSpace {
    Discrete(usize),
    Continuous {low: Vec<f32>,high: Vec<f32>},
    MultiDiscrete(Vec<usize>)
}

#[derive(Debug, Clone)]
pub struct Observation {
    pub node_features: Vec<NodeFeatures>,
    pub edge_features: Vec<EdgeFeatures>,
    pub packet: PacketFeatures,
}


#[derive(Debug, Clone)]
pub struct Node {
    pub id: Uuid,
    pub neighbors: Vec<EdgeId>,
    pub state: NodeState,
}

    impl Node{
        pub fn new(neighbors: Option<Vec<EdgeId>>,state:Option<NodeState>) -> Self{
            Self { id: Uuid::new_v4(), neighbors: neighbors.unwrap_or(vec![]), state: state.unwrap_or_default()}
        }
        pub fn from(neighbors: Option<Vec<EdgeId>>,state:NodeState) -> Self{
            Self { id: Uuid::new_v4(), neighbors: neighbors.unwrap_or(vec![]), state }
        }
    }

    impl Default for Node{
        fn default() -> Self {
            Self { id: Uuid::new_v4(), neighbors: vec![], state: NodeState::default()}
        }
    }



#[derive(Debug, Clone)]
pub struct NodeState {
    pub queue_len: usize,
    pub buffer_usage: f32, // 0.0..1.0
    pub cpu_load: f32,     // 0.0..1.0
    pub congestion: f32,   // 0.0..1.0
}

impl NodeState{
    pub fn new(queue_len:usize,buffer_usage:f32,cpu_load:f32,congestion:f32) -> Self {
        Self { queue_len, buffer_usage, cpu_load, congestion }
    }
}

impl Default for NodeState{
    fn default() -> Self {
        Self { queue_len: QUE_LEN, buffer_usage: 0.0, cpu_load: 0.0, congestion: 0.0 } 
    }
}




#[derive(Debug, Clone)]
pub struct Edge {
    pub id: EdgeId,
    pub src: NodeId,
    pub dst: NodeId,
    pub state: EdgeState,
}

impl Edge{
    pub fn new(src: NodeId,dst:NodeId,state: Option<EdgeState>) -> Self{
        Self { id: Uuid::new_v4(), src, dst, state: state.unwrap_or_default()}
    }
}




#[derive(Debug, Clone)]
pub struct EdgeState {
    pub latency_ms: f32,
    pub bandwidth_mbps: f32,
    pub loss_rate: f32,    // 0.0..1.0
    pub utilization: f32,  // 0.0..1.0
}

impl EdgeState{
    pub fn new(latency: f32,bandwidth: Option<f32>,loss_rate:f32,utilisation:f32) -> Self{
        Self { latency_ms: latency, bandwidth_mbps: bandwidth.unwrap_or(BANDWIDTH), loss_rate, utilization: utilisation} 
    }
}

impl Default for EdgeState{
    fn default() -> Self {
        Self { latency_ms: 0.0, bandwidth_mbps: BANDWIDTH, loss_rate: 0.0, utilization: 0.0 }
    }
}




#[derive(Debug, Clone)]
pub struct Packet {
    pub id: Uuid,
    pub src: NodeId,
    pub dst: NodeId,
    pub ttl: u8,
    pub size_bytes: u32,
    pub priority: Priority,
}

impl Packet{
    pub fn new(src: NodeId,dst: NodeId,ttl: Option<u8>,sz_bytes: Option<u32>,prio: Option<Priority>) -> Self{
       Self { id: Uuid::new_v4(), src, dst, ttl: ttl.unwrap_or(TTL), size_bytes: sz_bytes.unwrap_or(PACKET_SZ), priority: prio.unwrap_or_default() } 

    }
}

#[derive(Debug, Copy, Clone, PartialEq, Eq, PartialOrd, Ord)]
pub enum Priority {
    Low,
    Normal,
    High,
    Critical,
}

impl Default for Priority{
    fn default() -> Self {
        Self::Normal
    }
}



#[derive(Debug)]
pub struct Network {
    pub nodes: Vec<Node>,
    pub edges: Vec<Edge>,
    pub adj_list: Vec<Vec<EdgeId>>,
}

impl Network{
    fn new() -> Self{
        Self{nodes:vec![],edges:vec![],adj_list:vec![]}
    }

    pub fn from(nodes:Vec<Node>,edges:Vec<Edge>,adj_list: Vec<Vec<EdgeId>>) -> Self{
        Self { nodes, edges, adj_list }
    }

}

#[derive(Debug,Clone)]
pub struct PacketFeatures{
    pub src: NodeId,
    pub dst: NodeId,
    pub curr: NodeId,
    pub ttl: u8,
    pub size_bytes: u32,
    pub priority: Priority,
}

#[derive(Debug, Clone)]
pub struct NodeFeatures {
    pub queue_len: f32,
    pub queue_cap: f32,
    pub buffer_usage: f32,
    pub cpu_load: f32,
    pub congestion: f32,
}

#[derive(Debug, Clone)]
pub struct EdgeFeatures {
    pub src: NodeId,
    pub dst: NodeId,
    pub latency: f32,
    pub bandwidth: f32,
    pub loss: f32,
    pub utilization: f32,
    pub jitter: f32,
    pub is_up:bool
}

    #[derive(Debug, Clone)]
    pub enum Action {
        Route { packet: PacketId, next_hop: NodeId },
        Drop(PacketId),
        Broadcast(PacketId),
        SetWeight { link: EdgeId, weight: f32 },
        DisableLink(EdgeId),
        EnableLink(EdgeId),
    }


}
```

### `src/environment/environ.rs`

- 1,171 bytes; 43 lines; SHA-256 `0f4a090c141f05a68d3857ada985540c83de22c0ae83b3fef19b708942c34836`.

```rust
pub mod environment {
    use crate::environment::entities::Entity::{ActionSpace, Observation};
    use crate::environment::stats::Stats::Statistics;

    #[derive(Debug, Clone)]
    pub enum DataType {
        F32,
        F64,
        UInt8,
        Int32,
    }

    #[derive(Debug, Clone)]
    pub struct ObservationSpace {
        pub shape: Vec<usize>,
        pub dtype: DataType,
    }

    pub trait Environment {
        type Observation;
        type Action;
        type Info;
        fn reset(&mut self) -> Self::Observation;
        fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info>;
        fn action_space(&self) -> ActionSpace;
        fn observation_space(&self) -> ObservationSpace;
        fn is_done(&self) -> bool;
        fn seed(&mut self, seed: u64);
        fn render(&self);
        fn close(&mut self);
        fn reward(&self) -> f32;
        fn observation(&self) -> Observation;
        fn statistics(&self) -> Statistics;
    }

    pub struct StepResult<S, I> {
        pub observation: S,
        pub reward: f32,
        pub terminated: bool,
        pub truncated: bool,
        pub info: I,
    }
}
```

### `src/environment/mod.rs`

- 70 bytes; 4 lines; SHA-256 `c8660af24c7e960f9af6fc5251a41b16246955c9b083c91b6343ce5949b1b354`.

```rust
pub mod environ;
pub mod entities;
pub mod stats;
pub mod routing_env;
```

### `src/environment/routing_env.rs`

- 4,694 bytes; 117 lines; SHA-256 `ffd2a2fb678a7a1cdd413b354b9b8de6ad50d64749b0e1d0e645595970365314`.

```rust
pub mod routing_env {
    use crate::environment::environ::environment::{Environment, StepResult, DataType, ObservationSpace};
    use crate::environment::entities::Entity::{ActionSpace, Observation, NodeId, Action};
    use crate::environment::stats::Stats::Statistics;
    use crate::simulator::sim::simulator::Simulator;
    use crate::simulator::topology::topology::Topology;
    use crate::simulator::router::router::Router;
    use crate::simulator::traffic::traffic::TrafficGenerator;
    use crate::rl::reward::reward::RewardFn;
    use crate::rl::observation::observation::ObservationBuilder;
    use std::collections::HashMap;

    pub struct RoutingEnv {
        pub simulator: Simulator,
        pub reward_fn: Box<dyn RewardFn>,
        pub observation_builder: Box<dyn ObservationBuilder>,
        pub max_steps: usize,
        pub current_step: usize,
        pub seed: u64,
    }

    impl RoutingEnv {
        pub fn new(topology: Topology,routers: HashMap<NodeId, Router>,traffic_generator: Box<dyn TrafficGenerator>,reward_fn: Box<dyn RewardFn>,observation_builder: Box<dyn ObservationBuilder>,max_steps: usize,seed: u64) -> Self {
            Self {simulator:Simulator::new(topology, routers, traffic_generator,None),reward_fn,observation_builder,max_steps,current_step: 0,seed}
        }

        pub fn with_seed(mut self, seed: u64) -> Self {
            self.seed = seed;
            self.simulator.seed(seed);
            self
        }
    }

    impl Environment for RoutingEnv {
        type Observation = Observation;
        type Action = Action;
        type Info = HashMap<String, String>;

        fn reset(&mut self) -> Self::Observation {
            self.simulator.reset();
            self.current_step = 0;
            self.seed(self.seed);
            self.observation()
        }

        fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info> {
            self.simulator.apply_action(&action);
            self.simulator.tick();
            
            // Calculate reward
            let reward = self.reward_fn.compute(&self.simulator);
            // Get observation
            let observation = self.observation();
            // Check termination conditions
            self.current_step += 1;
            let terminated = self.current_step >= self.max_steps || self.simulator.is_done();
            let truncated = false;
            
            // Build info
            let mut info = HashMap::new();
            info.insert("step".to_string(), self.current_step.to_string());
            info.insert("reward".to_string(), reward.to_string());
            
            StepResult {observation,reward,terminated,truncated,info}
        }

        fn action_space(&self) -> ActionSpace {
            // Calculate action space based on number of packets and possible next hops
            let n_pkts = self.simulator.packets.len();
            let n_routers = self.simulator.routers.len();
            // Each packet can be routed to any router, dropped, or broadcast
            ActionSpace::Discrete(n_pkts * (n_routers + 2))
        }

        fn observation_space(&self) -> ObservationSpace {
            let n_nodes = self.simulator.topology.node_indices.len();
            let n_edges = self.simulator.topology.edge_indices.len();
            // Observation includes node features, edge features, and packet features
            ObservationSpace {shape: vec![n_nodes + n_edges + 1],dtype: DataType::F32}
        }

        fn is_done(&self) -> bool {
            self.current_step >= self.max_steps || self.simulator.packets.is_empty()
        }

        fn seed(&mut self, seed: u64) {
            self.seed = seed;
            self.simulator.seed(seed);
        }

        fn render(&self) {
            println!("=== RoutingEnv State ===");
            println!("Step: {}/{}", self.current_step, self.max_steps);
            println!("Packets: {}", self.simulator.packets.len());
            println!("Delivered: {}", self.simulator.statistics.delivered);
            println!("Dropped: {}", self.simulator.statistics.dropped);
            println!("Avg Latency: {:.2}", self.simulator.statistics.avg_latency);
            println!("Throughput: {:.2}", self.simulator.statistics.throughput);
        }

        fn close(&mut self) {
            self.simulator.reset();
        }

        fn reward(&self) -> f32 {
            self.reward_fn.compute(&self.simulator)
        }

        fn observation(&self) -> Observation {
            self.observation_builder.build(&self.simulator)
        }

        fn statistics(&self) -> Statistics {
            self.simulator.statistics.clone()
        }
    }
}
```

### `src/environment/stats.rs`

- 831 bytes; 27 lines; SHA-256 `672dc0e34048f91dba03f7ab781d4cb32c655a06844e49c9ce03d4a03112560d`.

```rust
pub mod Stats{

    #[derive(Debug, Clone)]
    pub struct Statistics {
        pub delivered: usize,
        pub dropped: usize,
        pub avg_latency: f32,
        pub throughput: f32,
        pub utilization: f32,
    }

    impl Statistics{
        pub fn new(delivered:Option<usize>,dropped:Option<usize>,avg_latency:Option<f32>,throughput: Option<f32>,utilization:Option<f32>) -> Self{
            Self { delivered: delivered.unwrap_or_default(), dropped: dropped.unwrap_or_default(), avg_latency: avg_latency.unwrap_or_default(), throughput: throughput.unwrap_or_default(), utilization: utilization.unwrap_or_default() }
        }
    }

    impl Default for Statistics{
        fn default() -> Self {
            Self { delivered: 0, dropped: 0, avg_latency: 0.0, throughput: 0.0, utilization: 0.0 }
        }
    }




}
```

### `src/examples/basic_usage.rs`

- 4,937 bytes; 124 lines; SHA-256 `c270072c55df033bf54acc2606decd4ea9c1c4a2ca2a59cf55757a1de67ffd25`.

```rust
use VNetRT::environment::routing_env::routing_env::RoutingEnv;
use VNetRT::environment::environ::environment::Environment;
use VNetRT::environment::entities::Entity::Action;

use VNetRT::simulator::topology_builder::topology_builder::TopologyBuilder;
use VNetRT::simulator::traffic::traffic::UniformTraffic;
use VNetRT::rl::reward::reward::LatencyReward;
use VNetRT::rl::observation::observation::FullObservationBuilder;
use VNetRT::visualization::tui_render::tui_render::TuiRenderer;
use std::thread;
use std::time::Duration;

fn main() {
    println!("=== VNetRT - Network Routing Simulator ===\n");

    // Create a simple ring topology with 5 nodes
    println!("Creating ring topology with 5 nodes...");
    let (topology, routers) = TopologyBuilder::build_tree(6, 100.0, 10.0);
    println!("Topology created: {} nodes, {} edges",
             topology.node_count(), topology.edge_count());
    // Create traffic generator
    let node_ids: Vec<_> = routers.keys().cloned().collect();
    let traffic_generator = Box::new(UniformTraffic::new(1.0, node_ids, 42));
    // Create reward function
    let reward_fn = Box::new(LatencyReward::new(0.5, 1.0));
    // Create observation builder
    let observation_builder = Box::new(FullObservationBuilder);
    // Create environment
    let mut env = RoutingEnv::new(topology,routers,traffic_generator,reward_fn,observation_builder,100,42);

    println!("\n=== Starting Simulation ===\n");
    let initial_obs = env.reset();
    println!("Initial observation: {} node features, {} edge features",initial_obs.node_features.len(),initial_obs.edge_features.len());

    // Initialize TUI renderer
    let mut tui_renderer = match TuiRenderer::new() {
        Ok(renderer) => renderer,
        Err(e) => {
            eprintln!("Failed to initialize TUI renderer: {}", e);
            return;
        }
    };

    let mut step = 0;
    let running = true;
    let router_ids: Vec<_> = env.simulator.routers.keys().cloned().collect();

    while running {
        // Handle input first to check for pause state
        match tui_renderer.handle_input(&env.simulator) {
            Ok(should_continue) => {
                if !should_continue {
                    break;
                }
            }
            Err(e) => {
                eprintln!("Input error: {}", e);
                break;
            }
        }

        // Render with TUI
        if let Err(e) = tui_renderer.render(&env.simulator) {
            eprintln!("Render error: {}", e);
            break;
        }

        // Only step environment if not paused
        if !tui_renderer.is_paused() {
            // Demonstrate different action types
            let action = if let Some((packet_id, _)) = env.simulator.packets.iter().next() {
                match step % 5 {
                    0 => Action::Route {
                        packet: *packet_id,
                        next_hop: router_ids[0],
                    },
                    1 => Action::Broadcast(*packet_id),
                    2 => {
                        // Set weight on first edge
                        if let Some(edge_id) = env.simulator.topology.edge_indices.keys().next() {
                            Action::SetWeight { link: *edge_id, weight: 20.0 }
                        } else {
                            Action::Route { packet: *packet_id, next_hop: router_ids[1] }
                        }
                    },
                    3 => {
                        // Disable first link
                        if let Some(edge_id) = env.simulator.topology.edge_indices.keys().next() {
                            Action::DisableLink(*edge_id)
                        } else {
                            Action::Route { packet: *packet_id, next_hop: router_ids[2] }
                        }
                    },
                    4 => {
                        // Enable first link
                        if let Some(edge_id) = env.simulator.topology.edge_indices.keys().next() {
                            Action::EnableLink(*edge_id)
                        } else {
                            Action::Route { packet: *packet_id, next_hop: router_ids[0] }
                        }
                    },
                    _ => Action::Route { packet: *packet_id, next_hop: router_ids[step % router_ids.len()] },
                }
            } else {
                // No packets, generate traffic
                env.simulator.scheduler.push(VNetRT::simulator::event::event::Event::GenTraffic, env.simulator.clock.get() + 100);
                Action::Route { packet: router_ids[0], next_hop: router_ids[1] }
            };

            // Step environment
            let step_result = env.step(action);

            if step_result.terminated {
                break;
            }

            step += 1;
        }

        thread::sleep(Duration::from_millis(100));
    }

    env.close();
}
```

### `src/lib.rs`

- 7,489 bytes; 191 lines; SHA-256 `59401c8505886562910aeb6c856ae1195f605de7122a270cfb42c00b6dd49cde`.

```rust
pub mod environment;
pub mod consts;
pub mod rl;
pub mod simulator;
pub mod visualization;

use crate::environment::environ::environment::{Environment, StepResult, DataType, ObservationSpace};
use crate::environment::entities::Entity::{ActionSpace, Observation, NodeId, Action};
use crate::environment::stats::Stats::Statistics;
use crate::simulator::sim::simulator::Simulator;
use crate::simulator::traffic::traffic::{TrafficGenerator, UniformTraffic, PoissonTraffic, BurstTraffic, RandomTrafficGenerator, DummyTrafficGenerator};
use crate::simulator::topology_builder::topology_builder::TopologyBuilder;
use crate::rl::reward::reward::{RewardFn, LatencyReward, CongestionReward, ThroughputReward, CompositeReward};
use crate::rl::observation::observation::{ObservationBuilder, FullObservationBuilder, LocalObservationBuilder};
use std::collections::HashMap;

pub enum TopologyType {
    Ring,
    Mesh,
    Star,
    Tree,
}

pub enum TrafficType {
    Uniform { rate: f32 },
    Poisson { lambda: f32 },
    Burst { probability: f32, size: usize },
    Random { min: usize, max: usize },
    None,
}

pub enum RewardType {
    Latency { r_latency: f32, r_delivery: f32 },
    Congestion { r_congest: f32, r_delivery: f32 },
    Throughput { r_throughput: f32, drop_penalty: f32 },
    Composite { r_delivery: f32, r_latency: f32, r_drop: f32, r_congest: f32 },
}

pub enum ObservationType {
    Full,
    Local { node_id: NodeId },
}

pub struct NetworkEnvConfig {
    pub topology_type: TopologyType,
    pub num_nodes: usize,
    pub bandwidth: f32,
    pub latency: f32,
    pub traffic_type: TrafficType,
    pub reward_type: RewardType,
    pub observation_type: ObservationType,
    pub max_steps: usize,
    pub seed: u64,
}

impl Default for NetworkEnvConfig {
    fn default() -> Self {
        Self {topology_type: TopologyType::Ring,num_nodes: 5,bandwidth: 100.0,latency: 10.0,traffic_type: TrafficType::Uniform { rate: 1.0 },reward_type: RewardType::Composite {r_delivery: 10.0,r_latency: 0.01,r_drop: 5.0,r_congest: 2.0},observation_type: ObservationType::Full,max_steps: 1000,seed: 42}
    }
}

pub struct NetworkEnv {
    simulator: Simulator,
    reward_fn: Box<dyn RewardFn>,
    observation_builder: Box<dyn ObservationBuilder>,
    max_steps: usize,
    current_step: usize,
    seed: u64,
}

impl NetworkEnv {
    pub fn new(config: NetworkEnvConfig) -> Self {
        let (topology, routers) = match config.topology_type {
            TopologyType::Ring => TopologyBuilder::build_ring(config.num_nodes, config.bandwidth, config.latency),
            TopologyType::Mesh => TopologyBuilder::build_mesh(config.num_nodes, config.bandwidth, config.latency),
            TopologyType::Star => TopologyBuilder::build_star(config.num_nodes, config.bandwidth, config.latency),
            TopologyType::Tree => TopologyBuilder::build_tree(config.num_nodes, config.bandwidth, config.latency),
        };

        let node_ids: Vec<NodeId> = topology.node_indices.keys().cloned().collect();
        let traffic_generator: Box<dyn TrafficGenerator> = match config.traffic_type {
            TrafficType::Uniform { rate } => Box::new(UniformTraffic::new(rate, node_ids, config.seed)),
            TrafficType::Poisson { lambda } => Box::new(PoissonTraffic::new(lambda, node_ids, config.seed)),
            TrafficType::Burst { probability, size } => Box::new(BurstTraffic::new(probability, size, node_ids, config.seed)),
            TrafficType::Random { min, max } => Box::new(RandomTrafficGenerator::new(min, max, node_ids, config.seed)),
            TrafficType::None => Box::new(DummyTrafficGenerator),
        };

        let reward_fn: Box<dyn RewardFn> = match config.reward_type {
            RewardType::Latency { r_latency, r_delivery } => Box::new(LatencyReward::new(r_latency, r_delivery)),
            RewardType::Congestion { r_congest, r_delivery } => Box::new(CongestionReward::new(r_congest, r_delivery)),
            RewardType::Throughput { r_throughput, drop_penalty } => Box::new(ThroughputReward::new(r_throughput, drop_penalty)),
            RewardType::Composite { r_delivery, r_latency, r_drop, r_congest } => {
                Box::new(CompositeReward::new(r_delivery, r_latency, r_drop, r_congest))
            }
        };

        let observation_builder: Box<dyn ObservationBuilder> = match config.observation_type {
            ObservationType::Full => Box::new(FullObservationBuilder),
            ObservationType::Local { node_id } => Box::new(LocalObservationBuilder::new(node_id)),
        };

        let simulator = Simulator::new(topology, routers, traffic_generator, None);
        let seed = config.seed;

        Self {simulator,reward_fn,observation_builder,max_steps: config.max_steps,current_step: 0,seed}
    }

    pub fn with_seed(mut self, seed: u64) -> Self {
        self.seed = seed;
        self.simulator.seed(seed);
        self
    }
}

impl Environment for NetworkEnv {
    type Observation = Observation;
    type Action = Action;
    type Info = HashMap<String, String>;

    fn reset(&mut self) -> Self::Observation {
        self.simulator.reset();
        self.current_step = 0;
        self.seed(self.seed);
        self.observation()
    }

    fn step(&mut self, action: Self::Action) -> StepResult<Self::Observation, Self::Info> {
        self.simulator.apply_action(&action);
        self.simulator.tick();
        
        let reward = self.reward_fn.compute(&self.simulator);
        let observation = self.observation();
        self.current_step += 1;
        let terminated = self.current_step >= self.max_steps || self.simulator.is_done();
        let truncated = false;
        
        let mut info = HashMap::new();
        info.insert("step".to_string(), self.current_step.to_string());
        info.insert("reward".to_string(), reward.to_string());
        
        StepResult { observation, reward, terminated, truncated, info }
    }

    fn action_space(&self) -> ActionSpace {
        let n_pkts = self.simulator.packets.len();
        let n_routers = self.simulator.routers.len();
        ActionSpace::Discrete(n_pkts * (n_routers + 2))
    }

    fn observation_space(&self) -> ObservationSpace {
        let n_nodes = self.simulator.topology.node_indices.len();
        let n_edges = self.simulator.topology.edge_indices.len();
        ObservationSpace { shape: vec![n_nodes + n_edges + 1], dtype: DataType::F32 }
    }

    fn is_done(&self) -> bool {
        self.current_step >= self.max_steps || self.simulator.packets.is_empty()
    }

    fn seed(&mut self, seed: u64) {
        self.seed = seed;
        self.simulator.seed(seed);
    }

    fn render(&self) {
        println!("=== NetworkEnv State ===");
        println!("Step: {}/{}", self.current_step, self.max_steps);
        println!("Packets: {}", self.simulator.packets.len());
        println!("Delivered: {}", self.simulator.statistics.delivered);
        println!("Dropped: {}", self.simulator.statistics.dropped);
        println!("Avg Latency: {:.2}", self.simulator.statistics.avg_latency);
        println!("Throughput: {:.2}", self.simulator.statistics.throughput);
    }

    fn close(&mut self) {
        self.simulator.reset();
    }

    fn reward(&self) -> f32 {
        self.reward_fn.compute(&self.simulator)
    }

    fn observation(&self) -> Observation {
        self.observation_builder.build(&self.simulator)
    }

    fn statistics(&self) -> Statistics {
        self.simulator.statistics.clone()
    }
}
```

### `src/rl/mod.rs`

- 36 bytes; 2 lines; SHA-256 `45fb98bff3365d6f25f1a8d05c82ec591946bccde902146874fcdfb242214a83`.

```rust
pub mod reward;
pub mod observation;
```

### `src/rl/observation.rs`

- 3,298 bytes; 60 lines; SHA-256 `71559723a19b409896addd11cd6cc2d053a1147fb732c6ace88cba34922fb5fd`.

```rust
pub mod observation {
    use crate::environment::entities::Entity::{EdgeFeatures, NodeFeatures, NodeId, Observation, PacketFeatures, Priority};
    use crate::simulator::sim::simulator::Simulator;

    pub trait ObservationBuilder {
        fn build(&self, simulator: &Simulator) -> Observation;
    }

    pub struct FullObservationBuilder;

    impl ObservationBuilder for FullObservationBuilder {
        fn build(&self, simulator: &Simulator) -> Observation {
            let node_features: Vec<NodeFeatures> = simulator.routers.values().map(|router| NodeFeatures {queue_len: router.queue.len() as f32,queue_cap: router.queue.capacity as f32,buffer_usage: router.queue.utilization(),cpu_load: 0.0,congestion: router.queue.utilization()}).collect();
            let edge_features: Vec<EdgeFeatures> = simulator.topology.node_indices.keys().flat_map(|node_id| {
                    simulator.topology.neighbors(*node_id).into_iter().map(move |dst| {
                        EdgeFeatures {src: *node_id,dst,latency: 0.0,bandwidth: 0.0,loss: 0.0,utilization: 0.0,jitter: 0.0,is_up: true}
                    })
                }).collect();
            let packet = if let Some((packet_id, _)) = simulator.packets.iter().next() {
                if let Some(pkt) = simulator.packets.get(packet_id) {
                    PacketFeatures {src: pkt.src,dst: pkt.dst,curr: pkt.cur_node, ttl: pkt.ttl,size_bytes: pkt.size as u32,priority: Priority::Normal}
                } else {
                    PacketFeatures {src: *node_id_placeholder(),dst: *node_id_placeholder(),curr: *node_id_placeholder(),ttl: 0,size_bytes: 0,priority: Priority::Normal}
                }
            } else {
                PacketFeatures {src: *node_id_placeholder(),dst: *node_id_placeholder(),curr: *node_id_placeholder(),ttl: 0,size_bytes: 0,priority:Priority::Normal}
            };
            Observation {node_features,edge_features,packet}
        }
    }

    pub struct LocalObservationBuilder {
        pub node_id: NodeId,
    }

    impl LocalObservationBuilder {
        pub fn new(node_id: NodeId) -> Self {
            Self { node_id }
        }
    }

    impl ObservationBuilder for LocalObservationBuilder {
        fn build(&self, simulator: &Simulator) -> Observation {
            let node_features = if let Some(router) = simulator.routers.get(&self.node_id) {
                vec![NodeFeatures {queue_len: router.queue.len() as f32,queue_cap: router.queue.capacity as f32,buffer_usage: router.queue.utilization(),cpu_load: 0.0,congestion: router.queue.utilization()}]
            } else {
                vec![]
            };
            let edge_features = simulator.topology.neighbors(self.node_id).into_iter().map(|dst| EdgeFeatures {src: self.node_id,dst,latency: 0.0,bandwidth: 0.0,loss: 0.0,utilization: 0.0,jitter: 0.0,is_up: true}).collect();
            let packet_features = PacketFeatures {src: *node_id_placeholder(),dst: *node_id_placeholder(),curr: self.node_id,ttl: 0,size_bytes: 0,priority: crate::environment::entities::Entity::Priority::Normal};
            Observation {node_features,edge_features,packet: packet_features}
        }
    }

    fn node_id_placeholder() -> &'static NodeId {
        use uuid::Uuid;
        static ID: NodeId = Uuid::nil();
        &ID
    }
}
```

### `src/rl/reward.rs`

- 2,996 bytes; 96 lines; SHA-256 `59cbeb296eb6ef5e1371f817520a37df6aa15f53857726f69dd4e8591aaccd35`.

```rust
pub mod reward {

use crate::simulator::sim::simulator::Simulator;
    pub trait RewardFn {
        fn compute(&self, simulator: &Simulator) -> f32;
    }

    pub struct LatencyReward {
        pub r_latency: f32,
        pub r_delivery: f32,
    }

    impl LatencyReward {
        pub fn new(r_latency: f32, r_delivery: f32) -> Self {
            Self {
                r_latency,
                r_delivery,
            }
        }
    }

    impl RewardFn for LatencyReward {
        fn compute(&self, simulator: &Simulator) -> f32 {
            let stats = &simulator.statistics;
            (self.r_delivery * stats.delivered as f32) + (-self.r_latency * stats.avg_latency.max(0.0))
        }
    }

    pub struct CongestionReward {
        pub r_congest: f32,
        pub r_delivery: f32,
    }

    impl CongestionReward {
        pub fn new(r_congest: f32, r_delivery: f32) -> Self {
            Self {r_congest,r_delivery}
        }
    }

    impl RewardFn for CongestionReward {
        fn compute(&self, simulator: &Simulator) -> f32 {
            let stats = &simulator.statistics;
            let reward = self.r_delivery * stats.delivered as f32;
            let tot_util: f32 = simulator.routers.values().map(|r| r.queue.utilization()).sum();
            
            let avg_util = if simulator.routers.is_empty() {0.0} else {tot_util / simulator.routers.len() as f32};
            reward + (-self.r_congest * avg_util)
        }
    }

    pub struct ThroughputReward {
        pub r_throuput: f32,
        pub drop_penalty: f32,
    }

    impl ThroughputReward {
        pub fn new(r_throuput: f32, drop_penalty: f32) -> Self {
            Self {r_throuput,drop_penalty}
        }
    }

    impl RewardFn for ThroughputReward {
        fn compute(&self, simulator: &Simulator) -> f32 {
            let stats = &simulator.statistics;
            (self.r_throuput * stats.throughput) + (-self.drop_penalty * stats.dropped as f32)
        }
    }

    pub struct CompositeReward {
        pub r_delivery: f32,
        pub r_latency: f32,
        pub r_drop: f32,
        pub r_congest: f32,
    }

    impl CompositeReward {
        pub fn new(r_delivery: f32,r_latency: f32,r_drop: f32,r_congest: f32) -> Self {
            Self { r_delivery, r_latency, r_drop, r_congest }
        }
    }

    impl Default for CompositeReward {
        fn default() -> Self {
            Self::new(10.0, 0.01, 5.0, 2.0)
        }
    }

    impl RewardFn for CompositeReward {
        fn compute(&self, simulator: &Simulator) -> f32 {
            let stats = &simulator.statistics;            
            let tot_util: f32 = simulator.routers.values().map(|r| r.queue.utilization()).sum();
            let avg_util = if simulator.routers.is_empty() {0.0} else {tot_util / simulator.routers.len() as f32};
            (self.r_delivery* stats.delivered as f32) + (-self.r_latency * stats.avg_latency) + (-self.r_drop * stats.dropped as f32) + (-self.r_congest * avg_util)
        }
    }
}
```

### `src/simulator/clock.rs`

- 827 bytes; 28 lines; SHA-256 `d73be417836b6f4996e78535a9ccd3502a9e3aed5fd801f8480b0d94ccdb00cf`.

```rust
pub mod clock {
    #[derive(Debug, Clone, Copy, Default)]
    pub struct Clock {
        pub current_time: u64,
    }

    impl Clock {
        pub fn new() -> Self {
            Self { current_time: 0 }
        }
        pub fn advance(&mut self, delta: u64) {
            self.current_time = self.current_time.saturating_add(delta);
        }
        pub fn set(&mut self, time: u64) {
            self.current_time = time;
        }
        pub fn get(&self) -> u64 {
            self.current_time
        }
        pub fn reset(&mut self) {
            self.current_time = 0;
        }
        pub fn regress(&mut self,delta: u64){
            // TODO: Can implem a timeline like debug/viewing feature to inspect model development
            self.current_time = self.current_time.saturating_sub(delta);
        }
    }
}
```

### `src/simulator/event.rs`

- 1,516 bytes; 58 lines; SHA-256 `8640888c9c39fde2c8137af9ac32c786286fa0bd6b011d14fe0bbe7a7ff39fe4`.

```rust
pub mod event {
    use crate::{environment::entities::Entity::{EdgeId, PacketId}, simulator::event::event::Event::GenTraffic};
    use priority_queue::PriorityQueue;
    use std::cmp::Reverse;

    #[derive(Debug, Clone, PartialEq, Eq, Hash)]
    pub enum Event {
        PacketIn(PacketId),
        PacketOut(PacketId),
        GenTraffic,
        LinkFail(EdgeId),
        LinkRecover(EdgeId),
        Timeout(PacketId),
    }

    impl Default for Event{
        fn default() -> Self {
            GenTraffic
        }
    }

    pub struct EventQueue {
        queue: PriorityQueue<Event, Reverse<u64>>,
    }

    impl EventQueue {
        pub fn new() -> Self {
            Self {
                queue: PriorityQueue::new(),
            }
        }

        pub fn push(&mut self, event: Event, timestamp: u64) {
            self.queue.push(event, Reverse(timestamp));
        }
        pub fn pop(&mut self) -> Option<(Event, u64)> {
            self.queue.pop().map(|(event, Reverse(time))| (event, time))
        }
        pub fn peek(&self) -> Option<(&Event, u64)> {
            self.queue.peek().map(|(event, Reverse(time))| (event, *time))
        }
        pub fn is_empty(&self) -> bool {
            self.queue.is_empty()
        }
        pub fn len(&self) -> usize {
            self.queue.len()
        }
        pub fn clear(&mut self) {
            self.queue.clear();
        }
    }

    impl Default for EventQueue {
        fn default() -> Self {
            Self::new()
        }
    }
}
```

### `src/simulator/link.rs`

- 1,563 bytes; 56 lines; SHA-256 `a1c7fbdce7a44ac3b8dc05e17f9d786c891aafc183eea4512c7c9e27bfba5804`.

```rust
pub mod link {
    use crate::environment::entities::Entity::{EdgeId, NodeId};

    #[derive(Debug, Clone)]
    pub struct Link {
        pub id: EdgeId,
        pub source: NodeId,
        pub target: NodeId,
        pub bandwidth: f32,
        pub latency: f32,
        pub utilization: f32,
        pub packet_loss: f32,
        pub state: LinkState,
    }

    #[derive(Debug, Clone, PartialEq)]
    pub enum LinkState {
        Live,
        Down,
    }

    impl Link {
        pub fn new(id: EdgeId, source: NodeId, target: NodeId, bandwidth: f32, latency: f32) -> Self {
            Self {id,source,target,bandwidth,latency,utilization: 0.0,packet_loss: 0.0,state: LinkState::Live}
        }

        pub fn transmit(&mut self, packet_size: f32, current_time: u64) -> u64 {
            if self.state == LinkState::Down {
                return u64::MAX;
            }
        
            let transmit_t= (packet_size / self.bandwidth) * 1000.0;
            (current_time as f32 + self.latency + transmit_t) as u64
        }

        pub fn drop_prob(&self) -> f32 {
            if self.state == LinkState::Down {
                1.0
            } else {
                self.packet_loss
            }
        }

        pub fn avail_band(&self) -> f32 {
            self.bandwidth * (1.0 - self.utilization)
        }

        pub fn set_state(&mut self, state: LinkState) {
            self.state = state;
        }

        pub fn update_util(&mut self, utilization: f32) {
            self.utilization = utilization.clamp(0.0, 1.0);
        }
    }
}
```

### `src/simulator/mod.rs`

- 166 bytes; 10 lines; SHA-256 `a163a48555c27ed608ddc1f688e61d316e758489e548d0eb8db6f85d035e4c24`.

```rust
pub mod sim;
pub mod topology;
pub mod router;
pub mod link;
pub mod event;
pub mod traffic;
pub mod clock;
pub mod packet;
pub mod topology_builder;
pub mod routing;
```

### `src/simulator/packet.rs`

- 1,087 bytes; 43 lines; SHA-256 `ae1c3c3a012314fd951a5cf1cd35f01cdf4ff9a5b091849bb5efa4c6753a37ab`.

```rust
pub mod packet {
    use crate::environment::entities::Entity::{NodeId, PacketId};

    #[derive(Debug, Clone)]
    pub struct Packet {
        pub id: PacketId,
        pub src: NodeId,
        pub dst: NodeId,
        pub cur_node: NodeId,
        pub size: usize,
        pub ttl: u8,
        pub created_at: u64,
        pub hops: u32,
    }

    impl Packet {
        pub fn new(id: PacketId,src: NodeId,dst: NodeId,size: usize,ttl: u8,created_at: u64) -> Self {
            Self {id,src,dst,cur_node: src,size,ttl,created_at,hops: 0}
        }

        pub fn decr_ttl(&mut self) -> bool {
            if self.ttl > 0 {
                self.ttl -= 1;
                true
            } else {
                false
            }            
        }

        pub fn expired(&self) -> bool {
            self.ttl == 0
        }

        pub fn move_to(&mut self, node: NodeId) {
            self.cur_node = node;
            self.hops += 1;
        }

        pub fn age(&self, current_time: u64) -> u64 {
            current_time.saturating_sub(self.created_at)
        }
    }
}
```

### `src/simulator/router.rs`

- 3,408 bytes; 121 lines; SHA-256 `4d882aa25a8cd15b15303e47a70459ee5e9f89ed5ab2a6bdf86d0962b3769f6b`.

```rust
pub mod router {
    use crate::environment::entities::Entity::{EdgeId, NodeId, PacketId};
    use std::collections::HashMap;

    #[derive(Debug, Clone)]
    pub struct Router {
        pub id: NodeId,
        pub interfaces: Vec<EdgeId>,
        pub queue: PacketQueue,
        pub routing_table: RoutingTable,
        pub stats: RouterStatistics,
    }

    #[derive(Debug, Clone)]
    pub struct PacketQueue {
        pub packets: Vec<QueuedPacket>,
        pub capacity: usize,
    }

    #[derive(Debug, Clone)]
    pub struct QueuedPacket {
        pub packet_id: PacketId,
        pub enqueued_at: u64,
        pub priority: u8,
    }

    #[derive(Debug, Clone)]
    pub struct RoutingTable {
        pub entries: HashMap<NodeId, Vec<EdgeId>>,
    }

    #[derive(Debug, Clone, Default)]
    pub struct RouterStatistics {
        pub packets_received: u64,
        pub packets_sent: u64,
        pub packets_dropped: u64,
        pub total_queue_time: u64,
    }

    impl Router {
        pub fn new(id: NodeId, capacity: usize) -> Self {
            Self {id,interfaces: Vec::new(),queue: PacketQueue::new(capacity),routing_table: RoutingTable::new(),stats: RouterStatistics::default()}
        }

        pub fn receive(&mut self, p_id: PacketId, prio: u8, t: u64) -> bool {
            if self.queue.is_full() {
                self.stats.packets_dropped += 1;
                return false;
            }
            self.queue.enqueue(p_id, prio, t);
            self.stats.packets_received += 1;
            true
        }

        pub fn dequeue(&mut self) -> Option<QueuedPacket> {
            self.queue.dequeue()
        }

        pub fn update_routing_table(&mut self, dst: NodeId, nxt_hops: Vec<EdgeId>) {
            self.routing_table.entries.insert(dst, nxt_hops);
        }

        pub fn get_next_hops(&self, dst: NodeId) -> Option<&Vec<EdgeId>> {
            self.routing_table.entries.get(&dst)
        }
    }

    impl PacketQueue {
        pub fn new(capacity: usize) -> Self {
            Self {packets: Vec::new(),capacity}
        }

        pub fn enqueue(&mut self, packet_id: PacketId, priority: u8, enqueued_at: u64) -> bool {
            if self.is_full() {
                return false;
            }
            let pack = QueuedPacket {packet_id,enqueued_at,priority};
            self.packets.push(pack);
            self.packets.sort_by(|a, b| b.priority.cmp(&a.priority));
            true
        }
        
        pub fn peek(&self) -> Option<&QueuedPacket>{
            self.packets.last()
        }

        pub fn dequeue(&mut self) -> Option<QueuedPacket> {
            self.packets.pop()
        }

        pub fn is_full(&self) -> bool {
            self.packets.len() >= self.capacity
        }

        pub fn is_empty(&self) -> bool{
            self.packets.is_empty()
        }

        pub fn len(&self) -> usize {
            self.packets.len()
        }

        pub fn utilization(&self) -> f32 {
            if self.capacity == 0 {
                0.0
            } else {
                self.packets.len() as f32 / self.capacity as f32
            }
        }
    }

    impl RoutingTable {
        pub fn new() -> Self {
            Self {entries: HashMap::new()}
        }

        pub fn add_route(&mut self, dst: NodeId, next_hop: EdgeId) {
            self.entries.entry(dst).or_insert_with(Vec::new).push(next_hop);
        }
    }
}
```

### `src/simulator/routing.rs`

- 8,249 bytes; 229 lines; SHA-256 `e99849036c45a2f2f7d284111a91f8665fb06ff47f8ff69f8f980059cf77736a`.

```rust
pub mod routing {
    use crate::environment::entities::Entity::{NodeId, EdgeId};
    use crate::simulator::topology::topology::Topology;
    use petgraph::algo::dijkstra;
    use std::collections::HashMap;
    use std::any::Any;

    pub trait RoutingAlgorithm: Any {
        fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId>;
        fn as_any(&self) -> &dyn Any;
    }

    pub struct ShortestPathRouting {
        path_cache: HashMap<(NodeId, NodeId), Vec<NodeId>>,
    }

    impl ShortestPathRouting {
        pub fn new() -> Self {
            Self {
                path_cache: HashMap::new(),
            }
        }

        pub fn clear_cache(&mut self) {
            self.path_cache.clear();
        }
    }

    impl Default for ShortestPathRouting {
        fn default() -> Self {
            Self::new()
        }
    }

    impl RoutingAlgorithm for ShortestPathRouting {
        fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId> {

            let neighbors = topology.neighbors(current);
            if neighbors.is_empty(){
                return None
            }

            let current_idx = *topology.node_indices.get(&current)?;
            let dest_idx = *topology.node_indices.get(&destination)?;
            let scores = dijkstra(&topology.graph,current_idx,Some(dest_idx),|e| e.weight().latency as u64,);

            let neighbors = topology.neighbors(current);
            let best_neighbor = neighbors.into_iter().min_by_key(|neighbor| {
                    let neighbor_idx = *topology.node_indices.get(neighbor)?;
                    scores.get(&neighbor_idx).copied()
                })?;

            // Find the edge connecting current to best_neighbor
            for edge_idx in topology.graph.edge_indices() {
                if let Some((source_idx, target_idx)) = topology.graph.edge_endpoints(edge_idx) {
                    let src = topology.graph.node_weight(source_idx)?.id;
                    let tgt = topology.graph.node_weight(target_idx)?.id;
                    if src == current && tgt == best_neighbor {
                        if let Some(edge_data) = topology.graph.edge_weight(edge_idx) {
                            return Some(edge_data.id);
                        }
                    }
                }
            }
            None
        }

        fn as_any(&self) -> &dyn Any {
            self
        }
    }

    pub struct RandomRouting;

    impl RoutingAlgorithm for RandomRouting {
        fn find_next_hop(&self, topology: &Topology, current: NodeId, _destination: NodeId) -> Option<EdgeId> {

            let neighbors = topology.neighbors(current);
            if neighbors.is_empty() {
                return None;
            }
            
            // Pick a random neighbor
            let random_idx = rand::random::<usize>() % neighbors.len();
            let next_hop = neighbors.get(random_idx)?;
            
            // Find edge to that neighbor
            for edge_idx in topology.graph.edge_indices() {
                if let Some((source_idx, target_idx)) = topology.graph.edge_endpoints(edge_idx) {
                    let src = topology.graph.node_weight(source_idx)?.id;
                    let tgt = topology.graph.node_weight(target_idx)?.id;
                    if src == current && tgt == *next_hop {
                        if let Some(edge_data) = topology.graph.edge_weight(edge_idx) {
                            return Some(edge_data.id);
                        }
                    }
                }
            }
            
            None
        }

        fn as_any(&self) -> &dyn Any {
            self
        }
    }

    pub struct LoadBalancingRouting {
        utilization: HashMap<EdgeId, f32>,
    }

    impl LoadBalancingRouting {
        pub fn new() -> Self {
            Self {utilization: HashMap::new()}
        }

        pub fn update_utilization(&mut self, edge_id: EdgeId, utilization: f32) {
            self.utilization.insert(edge_id, utilization);
        }

        pub fn get_utilization(&self, edge_id: EdgeId) -> f32 {
            self.utilization.get(&edge_id).copied().unwrap_or(0.0)
        }

        pub fn clear_utilization(&mut self) {
            self.utilization.clear();
        }

        pub fn increment_utilization(&mut self, edge_id: EdgeId, delta: f32) {
            let entry = self.utilization.entry(edge_id).or_insert(0.0);
            *entry = (*entry + delta).min(1.0);
        }

        pub fn decrement_utilization(&mut self, edge_id: EdgeId, delta: f32) {
            let entry = self.utilization.entry(edge_id).or_insert(0.0);
            *entry = (*entry - delta).min(1.0);
        }

    }

    impl Default for LoadBalancingRouting {
        fn default() -> Self {
            Self::new()
        }
    }


    impl RoutingAlgorithm for LoadBalancingRouting {
        fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId> {
            let neighbors = topology.neighbors(current);
            if neighbors.is_empty() {
                return None;
            }

            let current_idx = *topology.node_indices.get(&current)?;
            let dest_idx = *topology.node_indices.get(&destination)?;
            // Calculate costs considering both latency and utilization
            let scores = dijkstra(&topology.graph,current_idx,Some(dest_idx),
                |e| {
                    let base_latency = e.weight().latency as u64;
                    let utilization = self.get_utilization(e.weight().id);
                    base_latency + ((utilization * 10.0) as u64)
                },
            );

            let best_neighbor = neighbors.into_iter().min_by_key(|neighbor| {
                let neighbor_idx = *topology.node_indices.get(neighbor)?;
                scores.get(&neighbor_idx).copied()
            })?;

            for edge_idx in topology.graph.edge_indices() {
                if let Some((source_idx, target_idx)) = topology.graph.edge_endpoints(edge_idx) {
                    let src = topology.graph.node_weight(source_idx)?.id;
                    let tgt = topology.graph.node_weight(target_idx)?.id;
                    if src == current && tgt == best_neighbor {
                        if let Some(edge_data) = topology.graph.edge_weight(edge_idx) {
                            return Some(edge_data.id);
                        }
                    }
                }
            }
            None
        }

        fn as_any(&self) -> &dyn Any {
            self
        }
    }

    pub struct LongestWeightRouting;

    impl RoutingAlgorithm for LongestWeightRouting{
        fn find_next_hop(&self, topology: &Topology, current: NodeId, destination: NodeId) -> Option<EdgeId> {
           let neighbors = topology.neighbors(current);
           if neighbors.is_empty(){
            return None
           }
           
            let current_idx = *topology.node_indices.get(&current)?;
            let dest_idx = *topology.node_indices.get(&destination)?;
            let scores = dijkstra(&topology.graph,current_idx,Some(dest_idx),|e| e.weight().latency as u64);

            let best_neighbor = neighbors.into_iter().max_by_key(|neighbor| {
                    let neighbor_idx = *topology.node_indices.get(neighbor)?;
                    scores.get(&neighbor_idx).copied()
                })?;

            // Find the edge connecting current to best_neighbor
            for edge_idx in topology.graph.edge_indices() {
                if let Some((source_idx, target_idx)) = topology.graph.edge_endpoints(edge_idx) {
                    let src = topology.graph.node_weight(source_idx)?.id;
                    let tgt = topology.graph.node_weight(target_idx)?.id;
                    if src == current && tgt == best_neighbor {
                        if let Some(edge_data) = topology.graph.edge_weight(edge_idx) {
                            return Some(edge_data.id);
                        }
                    }
                }
            }
            None
        }

        fn as_any(&self) -> &dyn Any {
            self
        }
    }


}
```

### `src/simulator/sim.rs`

- 13,098 bytes; 291 lines; SHA-256 `1322eb97471cfa6083eeaa7c5c1aa74971a489217902b10f209e249520495dfa`.

```rust
pub mod simulator {
    use crate::environment::entities::Entity::{Action, EdgeId, NodeId, PacketId};
    use crate::environment::stats::Stats::Statistics;
    use crate::simulator::clock::clock::Clock;
    use crate::simulator::event::event::{Event, EventQueue};
    use crate::simulator::packet::packet::Packet;
    use crate::simulator::router::router::Router;
    use crate::simulator::topology::topology::Topology;
    use crate::simulator::traffic::traffic::{TrafficGenerator, DummyTrafficGenerator};
    use crate::simulator::routing::routing::RoutingAlgorithm;
    use crate::simulator::routing::routing::ShortestPathRouting;
    use std::collections::HashMap;

    pub struct Simulator {
        pub topology: Topology, // The entire Network Graph
        pub routers: HashMap<NodeId, Router>, // Router Nodes
        pub traffic_generator: Box<dyn TrafficGenerator>, // Traffic generator for test
        pub scheduler: EventQueue,
        pub clock: Clock,
        pub statistics: Statistics,
        pub packets: HashMap<PacketId, Packet>,
        pub packet_locations: HashMap<PacketId, NodeId>,
        pub routing_algorithm: Box<dyn RoutingAlgorithm>,
    }

    impl Simulator {
        pub fn new(topology: Topology,routers: HashMap<NodeId, Router>,traffic_generator: Box<dyn TrafficGenerator>,routing_algo: Option<Box<dyn RoutingAlgorithm>>) -> Self {
            Self {topology,routers,traffic_generator,scheduler: EventQueue::new(),clock: Clock::new(),statistics: Statistics::default(),packets: HashMap::new(),packet_locations: HashMap::new(),routing_algorithm: routing_algo.unwrap_or(Box::new(ShortestPathRouting::new()))}
        }

        // Resets all routers and packets are dropped/emptied
        pub fn reset(&mut self) {
            self.clock.reset();
            self.scheduler.clear();
            self.packets.clear();
            self.packet_locations.clear();
            self.statistics = Statistics::default();
            for router in self.routers.values_mut() {
                router.queue.packets.clear();
                router.stats = Default::default();
            }
        }
        
        pub fn tick(&mut self) {
            self.tick_while();
        }

        pub fn is_done(&self) -> bool {
            self.packets.is_empty() && self.scheduler.is_empty()
        }

        pub fn seed(&mut self, seed: u64) {
            self.traffic_generator.set_rng(seed);
        }

        pub fn tick_while(&mut self) {
            while let Some((event, timestamp)) = self.scheduler.pop() {
                self.clock.set(timestamp);
                self.process_event(event);
            }
        }

        // Adds a packet to be transmitted( Doesnt't Trabnsmit it simply adds packet to the scheduler and its routing structs)
        pub fn inject_packet(&mut self, packet: Packet) {
            let packet_id = packet.id;
            let current_node = packet.cur_node;
            if let Some(router) = self.routers.get_mut(&current_node) {
                if router.receive(packet_id, 0, self.clock.get()) {
                    self.packets.insert(packet_id, packet);
                    self.packet_locations.insert(packet_id, current_node);
                    self.scheduler.push(Event::PacketIn(packet_id), self.clock.get());
                }
            }
        }

        // Routes the injected packets
        pub fn route_packet(&mut self, packet_id: PacketId, next_hop: NodeId) -> bool {
            if let Some(packet) = self.packets.get_mut(&packet_id) {
                let current_node = packet.cur_node;
                let edge_id = self.topology.edge_indices.iter().find(|&(_, &edge_idx)| {
                    if let Some((source, target)) = self.topology.graph.edge_endpoints(edge_idx) {
                        let source_id = self.topology.graph.node_weight(source).unwrap().id;
                        let target_id = self.topology.graph.node_weight(target).unwrap().id;
                        (source_id == current_node && target_id == next_hop) ||
                        (target_id == current_node && source_id == next_hop)
                    } else {
                        false
                    }
                }).map(|(id, _)| *id);
                if let Some(edge_id) = edge_id {
                    if let Some(edge_idx) = self.topology.edge_indices.get(&edge_id) {
                        if let Some(edge_data) = self.topology.graph.edge_weight(*edge_idx) {
                            if edge_data.failed {
                                return false;
                            }
                        }
                    }
                    packet.move_to(next_hop);
                    self.packet_locations.insert(packet_id, next_hop);
                    if let Some(link_data) = self.topology.get_edge(edge_id) {
                        let transmission_time = (packet.size as f32 / link_data.bandwidth) * 1000.0;
                        let arrival_time = self.clock.get() + (link_data.latency + transmission_time) as u64;
                        self.scheduler.push(Event::PacketIn(packet_id), arrival_time);
                    }
                    true
                } else {
                    false
                }
            } else {
                false
            }
        }

        pub fn auto_route_packet(&mut self, packet_id: PacketId) -> bool {
            if let Some(packet) = self.packets.get(&packet_id) {
                let current = packet.cur_node;
                let destination = packet.dst;
                
                if let Some(edge_id) = self.routing_algorithm.find_next_hop(&self.topology, current, destination) {
                    if let Some(edge_idx) = self.topology.edge_indices.get(&edge_id) {
                        if let Some((source, target)) = self.topology.graph.edge_endpoints(*edge_idx) {
                            let source_id = self.topology.graph.node_weight(source).unwrap().id;
                            let target_id = self.topology.graph.node_weight(target).unwrap().id;
                            let next_hop = if source_id == current { target_id } else { source_id };
                            self.route_packet(packet_id, next_hop)
                        } else {
                            false
                        }
                    } else {
                        false
                    }
                } else {
                    false
                }
            } else {
                false
            }
        }

        pub fn drop_packet(&mut self, packet_id: PacketId) {
            self.packets.remove(&packet_id);
            self.packet_locations.remove(&packet_id);
            self.statistics.dropped += 1;
        }

        pub fn apply_action(&mut self, action: &Action) {
            match action {
                Action::Route { packet, next_hop } => {
                    self.route_packet(*packet, *next_hop);
                }
                Action::Drop(packet_id) => {
                    self.drop_packet(*packet_id);
                }
                Action::Broadcast(packet_id) => {
                    self.broadcast_packet(*packet_id);
                }
                Action::SetWeight { link, weight } => {
                    self.set_link_weight(*link, *weight);
                }
                Action::DisableLink(link_id) => {
                    self.handle_link_failure(*link_id);
                }
                Action::EnableLink(link_id) => {
                    self.handle_link_recovery(*link_id);
                }
            }
        }

        fn broadcast_packet(&mut self, packet_id: PacketId) {
            if let Some(location) = self.packet_locations.get(&packet_id) {
                let neighbors = self.topology.neighbors(*location);
                for neighbor in neighbors {
                    self.route_packet(packet_id, neighbor);
                }
            }
        }

        fn set_link_weight(&mut self, link_id:EdgeId, weight: f32) {
            if let Some(edge_idx) = self.topology.edge_indices.get(&link_id) {
                if let Some(edge_data) = self.topology.graph.edge_weight_mut(*edge_idx) {
                    edge_data.latency = weight;
                }
            }
        }

        pub fn process_event(&mut self, event: Event) {
            match event {
                Event::PacketIn(packet_id) => {
                    self.handle_packet_arrival(packet_id);
                }
                Event::PacketOut(packet_id) => {
                    self.handle_packet_departure(packet_id);
                }
                Event::GenTraffic => {
                    self.generate_traffic();
                }
                Event::LinkFail(link_id) => {
                    self.handle_link_failure(link_id);
                }
                Event::LinkRecover(link_id) => {
                    self.handle_link_recovery(link_id);
                }
                Event::Timeout(packet_id) => {
                    self.drop_packet(packet_id);
                }
            }
        }

        fn handle_packet_arrival(&mut self, packet_id: PacketId) {
            if let Some(location) = self.packet_locations.get(&packet_id) {
                if let Some(packet) = self.packets.get_mut(&packet_id) {
                    if packet.dst == *location {
                        self.statistics.delivered += 1;
                        let latency = packet.age(self.clock.get()) as f32;
                        self.statistics.avg_latency = (self.statistics.avg_latency * (self.statistics.delivered - 1) as f32 + latency) / self.statistics.delivered as f32;
                        self.packets.remove(&packet_id);
                        self.packet_locations.remove(&packet_id);
                    }
                }
            }
        }

        fn handle_packet_departure(&mut self, packet_id: PacketId) {
            if let Some(location) = self.packet_locations.get(&packet_id) {
                if let Some(router) = self.routers.get_mut(location) {
                    if let Some(queued_packet) = router.dequeue() {
                        let queue_time = self.clock.get().saturating_sub(queued_packet.enqueued_at);
                        router.stats.total_queue_time += queue_time;
                        router.stats.packets_sent += 1;
                        if let Some(packet) = self.packets.get_mut(&packet_id) {
                            if !packet.decr_ttl() {
                                self.drop_packet(packet_id);
                                return;
                            }
                        }
                        self.auto_route_packet(packet_id);
                    }
                }
            }
        }

        fn generate_traffic(&mut self) {
            let clock_time = self.clock.get();
            let mut traffic_gen = std::mem::replace(&mut self.traffic_generator, Box::new(DummyTrafficGenerator));
            let simulator_ref: *const Simulator = self;
            let packets = unsafe {
                let simulator_ref = &*simulator_ref;
                traffic_gen.generate(simulator_ref)
            };
            self.traffic_generator = traffic_gen;
            for packet in packets {
                self.inject_packet(packet);
            }
            self.clock.set(clock_time);
        }

        fn handle_link_failure(&mut self, link_id: crate::environment::entities::Entity::EdgeId) {
            if let Some(edge_idx) = self.topology.edge_indices.get(&link_id) {
                if let Some(edge_data) = self.topology.graph.edge_weight_mut(*edge_idx) {
                    edge_data.failed = true;
                }
            }
            let packets_to_drop: Vec<PacketId> = self.packets.iter().filter(|(_, packet)| {
                    // Check if packet is currently traversing the failed link
                    if let Some(&edge_idx) = self.topology.edge_indices.get(&link_id) {
                        if let Some((source, target)) = self.topology.graph.edge_endpoints(edge_idx) {
                            let source_id = self.topology.graph.node_weight(source).unwrap().id;
                            let _target_id = self.topology.graph.node_weight(target).unwrap().id;
                            packet.cur_node == source_id && packet.dst != source_id
                        } else {
                            false
                        }
                    } else {
                        false
                    }
                }).map(|(&id, _)| id).collect();
        
            for packet_id in packets_to_drop {
                self.drop_packet(packet_id);
            }
        }

        fn handle_link_recovery(&mut self, link_id: crate::environment::entities::Entity::EdgeId) {
            if let Some(edge_idx) = self.topology.edge_indices.get(&link_id) {
                if let Some(edge_data) = self.topology.graph.edge_weight_mut(*edge_idx) {
                    edge_data.failed = false;
                }
            }
        }
    }
}
```

### `src/simulator/topology.rs`

- 3,174 bytes; 94 lines; SHA-256 `68ea4c3a03c2436a5701044a669967ca4f44cd66f76184ba56ada4d5a17ffa8b`.

```rust
pub mod topology {
    use crate::environment::entities::Entity::{EdgeId, NodeId};
    use petgraph::graph::{DiGraph, NodeIndex,EdgeIndex};
    use std::collections::HashMap;

    pub struct Topology {
        pub graph: DiGraph<NodeData, EdgeData>,
        pub node_indices: HashMap<NodeId, NodeIndex>,
        pub edge_indices: HashMap<EdgeId, EdgeIndex>,
    }

    #[derive(Debug, Clone)]
    pub struct NodeData {
        pub id: NodeId,
        pub capacity: usize,
    }

    #[derive(Debug, Clone, Copy, Default)]
    pub struct EdgeData {
        pub id: EdgeId,
        pub bandwidth: f32,
        pub latency: f32,
        pub failed: bool,
    }

    impl Topology {
        pub fn new() -> Self {
            Self {graph: DiGraph::new(),node_indices: HashMap::new(),edge_indices: HashMap::new()}
        }

        pub fn add_node(&mut self, node: NodeData) -> NodeIndex {
            let node_id = node.id;
            let index = self.graph.add_node(node);
            self.node_indices.insert(node_id, index);
            index
        }

        pub fn add_edge(&mut self, eid: EdgeId, src: NodeId, dst: NodeId, data: EdgeData) -> EdgeIndex {
            if let (Some(&src_idx), Some(&dst_idx)) = (self.node_indices.get(&src),self.node_indices.get(&dst)) {
                let edge_index = self.graph.add_edge(src_idx, dst_idx, data);
                self.edge_indices.insert(eid, edge_index);
                edge_index
            } else {
                panic!("Source or target node not found in topology");
            }
        }

        pub fn get_node(&self, node_id: NodeId) -> Option<&NodeData> {
            self.node_indices.get(&node_id).and_then(|&idx| self.graph.node_weight(idx))
        }

        pub fn get_all_nodes(&self) -> Vec<Option<&NodeData>>{
            self.node_indices.iter().map(|(_,&v)| {self.graph.node_weight(v)}).collect()
        }

        pub fn get_edge(&self, edge_id: EdgeId) -> Option<&EdgeData> {
            self.edge_indices.get(&edge_id).and_then(|&idx| self.graph.edge_weight(idx))
        }

        pub fn get_all_edges(&self) -> Vec<Option<&EdgeData>>{  
            self.edge_indices.iter().map(|(_,&v)| {self.graph.edge_weight(v)}).collect()
        }

        pub fn neighbors(&self, node_id: NodeId) -> Vec<NodeId> {
            if let Some(&idx) = self.node_indices.get(&node_id) {
                self.graph.neighbors(idx).filter_map(|neighbor_idx| {self.graph.node_weight(neighbor_idx).map(|data| data.id)}).collect()
            } else {
                vec![]
            }
        }

        pub fn node_count(&self) -> usize {
            self.graph.node_count()
        }

        pub fn edge_count(&self) -> usize {
            self.graph.edge_count()
        }

        pub fn get_node_index(&self, node_id: NodeId) -> Option<NodeIndex> {
            self.node_indices.get(&node_id).copied()
        }

        pub fn get_edge_data(&self, edge_id: EdgeId) -> Option<&EdgeData> {
            self.edge_indices.get(&edge_id).and_then(|idx| self.graph.edge_weight(*idx))
        }
    }

    impl Default for Topology {
        fn default() -> Self {
            Self::new()
        }
    }
}
```

### `src/simulator/topology_builder.rs`

- 5,797 bytes; 157 lines; SHA-256 `7d6fbd16f177c2a0df38c4ab8370f75cb46124aac431f2c8b995eeb80b92534c`.

```rust
pub mod topology_builder {
    use crate::consts::Const::QUE_LEN;
    use crate::environment::entities::Entity::{NodeId, EdgeId};
    use crate::simulator::topology::topology::{Topology, NodeData, EdgeData};
    use crate::simulator::router::router::Router;
    use uuid::Uuid;
    use std::collections::HashMap;

    pub struct TopologyBuilder {
        nodes: Vec<NodeData>,
        edges: Vec<(EdgeId, NodeId, NodeId, EdgeData)>,
    }

    impl TopologyBuilder {
        pub fn new() -> Self {
            Self {nodes: Vec::new(),edges: Vec::new()}
        }

        pub fn add_node(mut self, capacity: usize) -> Self {
            let id = Uuid::new_v4();
            self.nodes.push(NodeData { id , capacity });
            self
        }

        pub fn add_node_with_id(mut self, id: NodeId, capacity: usize) -> Self {
            self.nodes.push(NodeData { id , capacity });
            self
        }

        pub fn add_edge(mut self, source: NodeId, target: NodeId, bandwidth: f32, latency: f32) -> Self {
            let id = Uuid::new_v4();
            let x = EdgeData { id, bandwidth, latency, failed: false };
            self.edges.push((id, source, target, x));
            self
        }

        pub fn build(self) -> (Topology, HashMap<NodeId, Router>) {
            let mut topology = Topology::new();
            let mut routers = HashMap::new();
            // Add Nodes
            for node in &self.nodes {
                topology.add_node(node.clone());
                let router = Router::new(node.id, node.capacity);
                routers.insert(node.id, router);
            }
            // Add Edges
            for (edge_id, source, target, edge_data) in self.edges {
                topology.add_edge(edge_id, source, target, edge_data.clone());
                if let Some(router) = routers.get_mut(&source) {
                    router.interfaces.push(edge_id);
                }
            }
            (topology, routers)
        }

        pub fn build_ring(num_nodes: usize, bandwidth: f32, latency: f32) -> (Topology, HashMap<NodeId, Router>) {
            let mut builder = Self::new();
            let mut node_ids = Vec::new();

            // Create deterministic UUIDs based on index for consistent ordering
            for i in 0..num_nodes {
                let n_id = Uuid::from_u128(i as u128);
                node_ids.push(n_id);
                builder = builder.add_node_with_id(n_id, QUE_LEN);
            }

            for i in 0..num_nodes {
                let source = node_ids[i];
                let target = node_ids[(i + 1) % num_nodes];
                builder = builder.add_edge(source, target, bandwidth, latency);
            }
            builder.build()
        }

        pub fn build_mesh(num_nodes: usize, bandwidth: f32, latency: f32) -> (Topology, HashMap<NodeId, Router>) {
            let mut builder = Self::new();
            let mut node_ids = Vec::new();
            
            // Create deterministic UUIDs based on index for consistent ordering
            for i in 0..num_nodes {
                let node_id = Uuid::from_u128(i as u128);
                node_ids.push(node_id);
                builder = builder.add_node_with_id(node_id, QUE_LEN);
            }

            for i in 0..num_nodes {
                for j in (i + 1)..num_nodes {
                    let source = node_ids[i];
                    let target = node_ids[j];
                    builder = builder.add_edge(source, target, bandwidth, latency);
                    builder = builder.add_edge(target, source, bandwidth, latency);
                }
            }

            builder.build()
        }

        pub fn build_star(num_nodes: usize, bandwidth: f32, latency: f32) -> (Topology, HashMap<NodeId, Router>) {
            let mut builder = Self::new();
            let mut node_ids = Vec::new();
            
            // Create deterministic UUIDs based on index for consistent ordering
            for i in 0..num_nodes {
                let node_id = Uuid::from_u128(i as u128);
                node_ids.push(node_id);
                builder = builder.add_node_with_id(node_id, QUE_LEN);
            }
            let center = node_ids[0];

            for i in 1..num_nodes {
                let leaf = node_ids[i];
                builder = builder.add_edge(center, leaf, bandwidth, latency);
                builder = builder.add_edge(leaf, center, bandwidth, latency);
            }
            builder.build()
        }

        pub fn build_tree(num_nodes: usize,bandwidth: f32,latency: f32) -> (Topology,HashMap<NodeId,Router>){
            let mut builder = Self::new();
            let mut node_ids = vec![];

            // Create deterministic UUIDs based on index for consistent ordering
            for i in 0..num_nodes{
                let node_id = Uuid::from_u128(i as u128);
                node_ids.push(node_id);
                builder = builder.add_node_with_id(node_id, QUE_LEN);
            }

            for i in 0..(num_nodes/2) {
                // lchild
                if 2 * i + 1 < num_nodes{
                    builder = builder.add_edge(node_ids[i], node_ids[2 * i + 1], bandwidth, latency);
                    builder = builder.add_edge(node_ids[2 * i + 1],node_ids[i], bandwidth, latency);
                }

                // rchild 
                if 2 * i + 2 < num_nodes{
                    builder = builder.add_edge(node_ids[i], node_ids[2 * i + 2], bandwidth, latency);
                    builder = builder.add_edge(node_ids[2 * i + 2],node_ids[i], bandwidth, latency);
                }
            }
            builder.build()
        }



    }




    impl Default for TopologyBuilder {
        fn default() -> Self {
            Self::new()
        }
    }
}
```

### `src/simulator/traffic.rs`

- 7,409 bytes; 233 lines; SHA-256 `e1113ba6815a9c62f43c4844d8b18ab1d3e44ddb0af7759399577bdc0c506ad7`.

```rust
pub mod traffic {
    use crate::environment::entities::Entity::NodeId;
    use crate::simulator::sim::simulator::Simulator;
    use crate::simulator::packet::packet::Packet;
    use uuid::Uuid;
    use rand::Rng;
    use rand::SeedableRng;

    pub trait TrafficGenerator {
        fn generate(&mut self, simulator: &Simulator) -> Vec<Packet>;
        fn set_rng(&mut self,seed:u64);
        fn get_rng(&self) -> u64;
    }


    pub struct DummyTrafficGenerator;
    impl TrafficGenerator for DummyTrafficGenerator {
        fn generate(&mut self, _simulator: &Simulator) -> Vec<Packet> {
            Vec::new()
        }

        fn get_rng(&self) -> u64 {
            0
        }
        fn set_rng(&mut self,_seed:u64) {
        }

    }

    pub struct UniformTraffic {
        pub rate: f32,
        pub nodes: Vec<NodeId>,
        pub rng_seed: u64,
    }

    impl UniformTraffic {
        pub fn new(rate: f32, nodes: Vec<NodeId>, seed: u64) -> Self {
            Self {rate,nodes,rng_seed: seed,}
        }
    }

    impl TrafficGenerator for UniformTraffic {
        fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {
            let mut rng = rand::rngs::StdRng::seed_from_u64(self.rng_seed);
            let mut packets = Vec::new();
            if self.nodes.len() < 2 {
                return packets;
            }
            let num_packets = (self.rate * 10.0) as usize;
            for _ in 0..num_packets {
                let src_idx = rng.gen_range(0..self.nodes.len());
                let mut dst_idx = rng.gen_range(0..self.nodes.len());
                while dst_idx == src_idx {
                    dst_idx = rng.gen_range(0..self.nodes.len());
                }
                let packet_id = Uuid::new_v4();
                let packet = Packet::new(packet_id,self.nodes[src_idx],self.nodes[dst_idx],1024,255,simulator.clock.get());
                packets.push(packet);
            }
            self.rng_seed = rng.r#gen();
            packets
        }
    
    fn get_rng(&self) -> u64 {
        self.rng_seed
    }

    fn set_rng(&mut self,seed:u64) {
        self.rng_seed = seed;
    }
    
    }

    pub struct PoissonTraffic {
        pub lambda: f32,
        pub nodes: Vec<NodeId>,
        pub rng_seed: u64,
    }
    impl PoissonTraffic {
        pub fn new(lambda: f32, nodes: Vec<NodeId>, seed: u64) -> Self {
            Self {lambda,nodes,rng_seed: seed}
        }
    }

    impl TrafficGenerator for PoissonTraffic {
        fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {
            let mut rng = rand::rngs::StdRng::seed_from_u64(self.rng_seed);
            let mut packets = Vec::new();            
            if self.nodes.len() < 2 {
                return packets;
            }
            use rand_distr::{Poisson, Distribution};
            let poisson = Poisson::new(self.lambda).unwrap();
            let num_packets = poisson.sample(&mut rng) as usize;
            for _ in 0..num_packets {
                let src_idx = rng.gen_range(0..self.nodes.len());
                let mut dst_idx = rng.gen_range(0..self.nodes.len());
                while dst_idx == src_idx {
                    dst_idx = rng.gen_range(0..self.nodes.len());
                }
                let packet_id = Uuid::new_v4();
                let packet = Packet::new(packet_id,self.nodes[src_idx],self.nodes[dst_idx],1024,255,simulator.clock.get(),
                );
                packets.push(packet);
            }

            self.rng_seed = rng.r#gen();
            packets
        }

        fn get_rng(&self) -> u64 {
            self.rng_seed
        }

        fn set_rng(&mut self,seed:u64) {
            self.rng_seed = seed;
        }

    }

    pub struct BurstTraffic {
        pub burst_probability: f32,
        pub burst_size: usize,
        pub nodes: Vec<NodeId>,
        pub rng_seed: u64,
    }

    impl BurstTraffic {
        pub fn new(burst_probability: f32, burst_size: usize, nodes: Vec<NodeId>, rng_seed: u64) -> Self {
            Self {burst_probability,burst_size,nodes,rng_seed}
        }
    }

    impl TrafficGenerator for BurstTraffic {
        fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {
            let mut rng = rand::rngs::StdRng::seed_from_u64(self.rng_seed);
            let mut packets = Vec::new(); 
            if self.nodes.len() < 2 {
                return packets;
            }
            if rng.r#gen::<f32>() < self.burst_probability {
                for _ in 0..self.burst_size {
                    let src_idx = rng.gen_range(0..self.nodes.len());
                    let mut dst_idx = rng.gen_range(0..self.nodes.len());
                    while dst_idx == src_idx {
                        dst_idx = rng.gen_range(0..self.nodes.len());
                    }       
                    let packet_id = Uuid::new_v4();
                    let packet = Packet::new(packet_id,self.nodes[src_idx],self.nodes[dst_idx],1024,255,simulator.clock.get());
                    packets.push(packet);
                }
            }
            self.rng_seed = rng.r#gen();
            packets
        }

        fn get_rng(&self) -> u64 {
            self.rng_seed
        }

        fn set_rng(&mut self,seed:u64) {
            self.rng_seed = seed;
        }

    }

    // This Generator is Dangerous may generate superficially large amount packets[Check mx and mn before usage]
    pub struct RandomTrafficGenerator{
        pub mn: usize,
        pub mx: usize,
        pub nodes: Vec<NodeId>,
        pub rng_seed: u64,
    }

    impl RandomTrafficGenerator{
        pub fn new(mn:usize,mx:usize,nodes: Vec<NodeId>,rng_seed: u64) -> Self{
            Self { mn, mx, nodes, rng_seed }
        }

        pub fn rand_mn(&mut self){
            let mut rng = rand::rngs::StdRng::seed_from_u64(self.rng_seed);
            self.mn = self.mx;
            while self.mn < self.mx{
                self.mn = rng.r#gen::<usize>()
            }
        }

        pub fn rand_mx(&mut self,ul:usize){
            let mut rng = rand::rngs::StdRng::seed_from_u64(self.rng_seed);
            self.mx = ul;
            while self.mx < ul{
                self.mx = rng.r#gen::<usize>()
            }
        }

    }


    impl TrafficGenerator for RandomTrafficGenerator{
        fn get_rng(&self) -> u64 {
            self.rng_seed
        }

        fn set_rng(&mut self,seed:u64) {
            self.rng_seed = seed;
        }

        fn generate(&mut self, simulator: &Simulator) -> Vec<Packet> {
            let mut rng = rand::rngs::StdRng::seed_from_u64(self.rng_seed);
            let mut packets = Vec::new();
            if self.nodes.len() < 2 {
                return packets;
            }
            let num_packets = rng.gen_range(self.mn..self.mx+1);
            for _ in 0..num_packets {
                let src_idx = rng.gen_range(0..self.nodes.len());
                let mut dst_idx = rng.gen_range(0..self.nodes.len());
                while dst_idx == src_idx {
                    dst_idx = rng.gen_range(0..self.nodes.len());
                }
                let packet_id = Uuid::new_v4();
                let packet = Packet::new(packet_id,self.nodes[src_idx],self.nodes[dst_idx],1024,255,simulator.clock.get());
                packets.push(packet);
            }
            self.rng_seed = rng.r#gen();
            packets
        }
    }




}
```

### `src/visualization/mod.rs`

- 36 bytes; 2 lines; SHA-256 `08ef76b0e564c06f4999ffb9bbd4849485f16eb5e62a152fc47e731309b61653`.

```rust
pub mod render;
pub mod tui_render;
```

### `src/visualization/render.rs`

- 1,285 bytes; 27 lines; SHA-256 `1e3ebc935829f29467b2178a0d7eb1de1ebed4be2c6b80443dfdfd91cc784537`.

```rust
pub mod render {
    use crate::simulator::sim::simulator::Simulator;

    pub trait Renderer {
        fn render(&self, simulator: &Simulator);
    }

    pub struct ConsoleRenderer;

    impl Renderer for ConsoleRenderer {
        fn render(&self, simulator: &Simulator) {
            println!("=== Network Simulator State ===\nTime: {}\nStatistics:\n  Packets Delivered: {}\n  Packets Dropped: {}\n  Avg Latency: {:.2} ms\n  Throughput: {:.2}\n  Utilization: {:.2}\n\nRouters:\n", simulator.clock.get(),simulator.statistics.delivered,simulator.statistics.dropped,simulator.statistics.avg_latency,simulator.statistics.throughput,simulator.statistics.utilization);
            for (node_id, router) in &simulator.routers {
                println!("  Node {:?}: Queue {}/{}, Util {:.2}%", node_id, router.queue.len(), router.queue.capacity,router.queue.utilization() * 100.0);
            }
            println!("\nPackets in flight: {}\nEvents pending: {}\n==============================\n", simulator.packets.len(),simulator.scheduler.len());
        }
    }

    pub struct NullRenderer;

    impl Renderer for NullRenderer {
        fn render(&self, _simulator: &Simulator) {
            // Used as None, Option<T> to reduce overhead during performance sections
        }
    }
}
```

### `src/visualization/tui_render.rs`

- 27,243 bytes; 560 lines; SHA-256 `a102e061602de0388ac472868cdd24d0749aa8e90ae800c7191666040902f82b`.

```rust
pub mod tui_render {
    use crate::simulator::sim::simulator::Simulator;
    use crate::environment::entities::Entity::{NodeId, EdgeId};
    use ratatui::{
        backend::CrosstermBackend,
        layout::{Alignment, Constraint, Direction, Layout, Rect},
        style::{Color, Modifier, Style},
        text::{Line, Span},
        widgets::{Block, Borders, Paragraph, Wrap},
        Frame,
        Terminal,
    };
    use std::collections::HashMap;
    use std::io;
    use std::time::{Duration, Instant};
    use rand;
    use crossterm::{
        event::{self, DisableMouseCapture, EnableMouseCapture, Event, KeyCode},
        execute,
        terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
    };

    pub struct TuiRenderer {
        terminal: Terminal<CrosstermBackend<io::Stdout>>,
        selected_item: Option<SelectedItem>,
        scroll_offset: usize,
        packet_animations: HashMap<(NodeId, NodeId), f32>,
        last_update: Instant,
        is_transmitting: bool,
        is_paused: bool,
    }

    #[derive(Clone, Copy)]
    enum SelectedItem {
        Node(NodeId),
        Edge(EdgeId),
    }

    impl TuiRenderer {
        pub fn new() -> Result<Self, io::Error> {
            enable_raw_mode()?;
            let mut stdout = io::stdout();
            execute!(stdout, EnterAlternateScreen, EnableMouseCapture)?;
            let backend = CrosstermBackend::new(stdout);
            let terminal = Terminal::new(backend)?;
            Ok(Self {terminal,selected_item: None,scroll_offset: 0,packet_animations: HashMap::new(),last_update: Instant::now(),is_transmitting: false,is_paused: false})
        }

        pub fn render(&mut self, simulator: &Simulator) -> Result<(), io::Error> {
            self.update_animations(simulator);

            let selected_item = self.selected_item;
            let is_transmitting = self.is_transmitting;
            let is_paused = self.is_paused;
            let packet_animations = self.packet_animations.clone();
            let scroll_offset = self.scroll_offset;
            
            self.terminal.draw(|f| {Self::draw_ui_static(f, simulator, selected_item, is_transmitting, is_paused, &packet_animations, scroll_offset);})?;
            Ok(())
        }

        fn draw_ui_static(f: &mut Frame, simulator: &Simulator, selected_item: Option<SelectedItem>, is_transmitting: bool, is_paused: bool, packet_animations: &HashMap<(NodeId, NodeId), f32>, scroll_offset: usize) {
            let size = f.size();
            
            let chunks = Layout::default().direction(Direction::Horizontal).constraints([Constraint::Percentage(75),Constraint::Percentage(25)]).split(size);

            let left_chunks = Layout::default().direction(Direction::Vertical).constraints([Constraint::Percentage(90),Constraint::Percentage(10)]).split(chunks[0]);

            // Draw network topology
            Self::draw_network_static(f, left_chunks[0], simulator, selected_item, is_transmitting, is_paused, packet_animations);
            // Draw stats bar
            Self::draw_stats_bar_static(f, left_chunks[1], simulator);
            // Draw sidebar
            Self::draw_sidebar_static(f, chunks[1], simulator, selected_item, scroll_offset);
        }

        fn draw_network_static(f: &mut Frame, area: Rect, simulator: &Simulator, selected_item: Option<SelectedItem>, is_transmitting: bool, is_paused: bool, packet_animations: &HashMap<(NodeId, NodeId), f32>) {
            let block = Block::default()
                .title("Network Topology")
                .borders(Borders::ALL);
            f.render_widget(&block, area);

            let inner = block.inner(area);
            if inner.height < 3 || inner.width < 3 {
                return;
            }

            // Calculate node positions based on topology type
            let mut nodes: Vec<_> = simulator.routers.keys().cloned().collect();
            nodes.sort_by_key(|id| id.as_u128()); // Sort by numeric value for deterministic ordering
            let node_count = nodes.len();
            if node_count == 0 {
                return;
            }

            let center_x = inner.x + inner.width / 2;
            let center_y = inner.y + inner.height / 2;
            
            let mut node_positions: HashMap<NodeId, (i32, i32)> = HashMap::new();
            
            // Detect topology type and use appropriate layout
            let edge_count = simulator.topology.edge_count();
            let is_ring = edge_count == node_count;
            let is_mesh = edge_count >= node_count * (node_count - 1);
            let is_star = edge_count == (node_count - 1) * 2;
            
            if is_star && node_count > 2 {
                // Star layout: center in middle, leaves in circle
                let radius = std::cmp::min(inner.width, inner.height) as i32 / 2 - 2;
                node_positions.insert(nodes[0], (center_x as i32, center_y as i32)); // Center
                
                for (i, node_id) in nodes.iter().enumerate().skip(1) {
                    let angle = 2.0 * std::f64::consts::PI * (i - 1) as f64 / (node_count - 1) as f64;
                    let x = center_x as i32 + (radius as f64 * angle.cos()) as i32;
                    let y = center_y as i32 + (radius as f64 * angle.sin()) as i32;
                    node_positions.insert(*node_id, (x, y));
                }
            } else if !is_ring && !is_mesh && node_count > 3 {
                // Tree layout: hierarchical binary tree (heap structure)
                // Position each node relative to its parent for proper tree structure
                let levels = ((node_count as f64).log2().ceil() as usize).max(1);
                let level_height = (inner.height as i32 - 4) / (levels as i32);
                
                // Start with root at center top
                let root_x = center_x as i32;
                let root_y = inner.y as i32 + 2;
                node_positions.insert(nodes[0], (root_x, root_y));
                
                // Position each child relative to its parent
                for i in 1..node_count {
                    let parent_idx = (i - 1) / 2;
                    let is_left_child = i % 2 == 1;
                    
                    // Get parent position
                    let (parent_x, parent_y) = if let Some(&pos) = node_positions.get(&nodes[parent_idx]) {
                        pos
                    } else {
                        (root_x, root_y) // fallback
                    };
                    
                    // Calculate level for this node
                    let level = ((i + 1) as f64).log2().floor() as usize;
                    
                    // Horizontal offset decreases with depth
                    let offset = (inner.width as i32) / (2_usize.pow(level as u32 + 2) as i32);
                    
                    // Position child relative to parent
                    let x = if is_left_child {
                        parent_x - offset
                    } else {
                        parent_x + offset
                    };
                    
                    // Vertical position based on level
                    let y = inner.y as i32 + 2 + level_height * (level as i32);
                    
                    node_positions.insert(nodes[i], (x, y));
                }
            } else {
                // Circle layout (for ring and mesh)
                let radius = std::cmp::min(inner.width, inner.height) as i32 / 2 - 3;
                for (i, node_id) in nodes.iter().enumerate() {
                    let angle = 2.0 * std::f64::consts::PI * i as f64 / node_count as f64;
                    let x = center_x as i32 + (radius as f64 * angle.cos()) as i32;
                    let y = center_y as i32 + (radius as f64 * angle.sin()) as i32;
                    node_positions.insert(*node_id, (x, y));
                }
            }

            // Draw edges first (sorted for consistent rendering)
            let mut edges: Vec<_> = simulator.topology.edge_indices.iter().collect();
            edges.sort_by_key(|(edge_id, _)| edge_id.as_u128());
            for (_edge_id, edge_idx) in edges {
                if let Some((source, target)) = simulator.topology.graph.edge_endpoints(*edge_idx) {
                    if let (Some(src_data), Some(tgt_data)) = (
                        simulator.topology.graph.node_weight(source),
                        simulator.topology.graph.node_weight(target),
                    ) {
                        if let (Some(&src_pos), Some(&tgt_pos)) = (
                            node_positions.get(&src_data.id),
                            node_positions.get(&tgt_data.id),
                        ) {
                            // Check if edge is failed
                            let is_failed = simulator.topology.graph.edge_weight(*edge_idx)
                                .map(|e| e.failed).unwrap_or(false);
                            
                            let edge_color = if is_failed {
                                Color::Red
                            } else {
                                Color::Gray
                            };

                            // Ensure consistent edge direction by sorting source/target by UUID
                            let (start_pos, end_pos, start_id, end_id) = if src_data.id.as_bytes() < tgt_data.id.as_bytes() {
                                (src_pos, tgt_pos, src_data.id, tgt_data.id)
                            } else {
                                (tgt_pos, src_pos, tgt_data.id, src_data.id)
                            };

                            // Draw edge line
                            Self::draw_line_static(f, start_pos, end_pos, edge_color, inner);

                            // Draw packet animation if transmitting
                            if is_transmitting {
                                if let Some(&progress) = packet_animations.get(&(start_id, end_id)) {
                                    let packet_x = start_pos.0 + ((end_pos.0 - start_pos.0) as f32 * progress) as i32;
                                    let packet_y = start_pos.1 + ((end_pos.1 - start_pos.1) as f32 * progress) as i32;
                                    
                                    if packet_x >= inner.x as i32 && packet_x < (inner.x + inner.width) as i32
                                        && packet_y >= inner.y as i32 && packet_y < (inner.y + inner.height) as i32 {
                                        let packet_area = Rect {
                                            x: packet_x as u16,
                                            y: packet_y as u16,
                                            width: 1,
                                            height: 1,
                                        };
                                        let packet = Paragraph::new("●")
                                            .style(Style::default().fg(Color::Yellow));
                                        f.render_widget(packet, packet_area);
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Draw nodes with labels (sorted for consistent rendering)
            let mut routers_vec: Vec<_> = simulator.routers.iter().collect();
            routers_vec.sort_by_key(|(node_id, _)| node_id.as_u128());
            for (i, (node_id, router)) in routers_vec.iter().enumerate() {
                if let Some(&(x, y)) = node_positions.get(node_id) {
                    if x >= inner.x as i32 && x < (inner.x + inner.width) as i32
                        && y >= inner.y as i32 && y < (inner.y + inner.height) as i32 {
                        
                        let node_area = Rect {
                            x: x as u16,
                            y: y as u16,
                            width: 3,
                            height: 1,
                        };
                        
                        let is_selected = matches!(selected_item, Some(SelectedItem::Node(id)) if id == **node_id);
                        let node_color = if router.queue.is_full() {
                            Color::Red
                        } else if router.queue.utilization() > 0.7 {
                            Color::Yellow
                        } else {
                            Color::Green
                        };

                        let style = if is_selected {
                            Style::default().fg(node_color).add_modifier(Modifier::REVERSED)
                        } else {
                            Style::default().fg(node_color)
                        };

                        let node = Paragraph::new("●")
                            .style(style);
                        f.render_widget(node, node_area);
                        
                        // Draw node label below the node
                        let label_area = Rect {
                            x: x as u16,
                            y: (y + 1) as u16,
                            width: 2,
                            height: 1,
                        };
                        let label = Paragraph::new(format!("{}", i + 1))
                            .style(Style::default().fg(Color::Cyan));
                        f.render_widget(label, label_area);
                    }
                }
            }

            let indicator_text = if is_paused {
                "⏸ PAUSED"
            } else if is_transmitting {
                " TRANSMITTING"
            } else {
                "○ IDLE"
            };
            let indicator = Paragraph::new(indicator_text)
                .style(Style::default().fg(if is_paused { Color::Red } else if is_transmitting { Color::Yellow } else { Color::Gray }))
                .alignment(Alignment::Right);
            let indicator_area = Rect {
                x: inner.x + inner.width - 15,
                y: inner.y,
                width: 15,
                height: 1,
            };
            f.render_widget(indicator, indicator_area);
        }

        fn draw_line_static(f: &mut Frame, start: (i32, i32), end: (i32, i32), color: Color, area: Rect) {
            let dx = (end.0 - start.0).abs();
            let dy = (end.1 - start.1).abs();
            let sx = if start.0 < end.0 { 1 } else { -1 };
            let sy = if start.1 < end.1 { 1 } else { -1 };
            let mut err = dx - dy;
            let mut x = start.0;
            let mut y = start.1;

            loop {
                if x >= area.x as i32 && x < (area.x + area.width) as i32
                    && y >= area.y as i32 && y < (area.y + area.height) as i32 {
                    let line_area = Rect {
                        x: x as u16,
                        y: y as u16,
                        width: 1,
                        height: 1,
                    };
                    
                    // Choose appropriate line character based on direction
                    let line_char = if dx > dy * 2 {
                        "─"  // Mostly horizontal
                    } else if dy > dx * 2 {
                        "│"  // Mostly vertical
                    } else if (sx > 0 && sy > 0) || (sx < 0 && sy < 0) {
                        "╲"  // Diagonal down-right or up-left
                    } else {
                        "╱"  // Diagonal down-left or up-right
                    };
                    
                    let line = Paragraph::new(line_char)
                        .style(Style::default().fg(color));
                    f.render_widget(line, line_area);
                }

                if x == end.0 && y == end.1 {
                    break;
                }
                let e2 = 2 * err;
                if e2 > -dy {
                    err -= dy;
                    x += sx;
                }
                if e2 < dx {
                    err += dx;
                    y += sy;
                }
            }
        }

        fn draw_stats_bar_static(f: &mut Frame, area: Rect, simulator: &Simulator) {
            let stats_text = vec![
                Line::from(vec![
                    Span::styled("Time: ", Style::default().fg(Color::Cyan)),
                    Span::styled(format!("{}", simulator.clock.get()), Style::default().fg(Color::White)),
                    Span::styled(" | Delivered: ", Style::default().fg(Color::Green)),
                    Span::styled(format!("{}", simulator.statistics.delivered), Style::default().fg(Color::White)),
                    Span::styled(" | Dropped: ", Style::default().fg(Color::Red)),
                    Span::styled(format!("{}", simulator.statistics.dropped), Style::default().fg(Color::White)),
                    Span::styled(" | Avg Latency: ", Style::default().fg(Color::Yellow)),
                    Span::styled(format!("{:.2}ms", simulator.statistics.avg_latency), Style::default().fg(Color::White)),
                    Span::styled(" | Packets: ", Style::default().fg(Color::Magenta)),
                    Span::styled(format!("{}", simulator.packets.len()), Style::default().fg(Color::White)),
                ]),
            ];

            let stats = Paragraph::new(stats_text)
                .block(Block::default().borders(Borders::ALL).title("Statistics"))
                .alignment(Alignment::Center);
            f.render_widget(stats, area);
        }

        fn draw_sidebar_static(f: &mut Frame, area: Rect, simulator: &Simulator, selected_item: Option<SelectedItem>, scroll_offset: usize) {
            let block = Block::default()
                .title("Node/Edge Details")
                .borders(Borders::ALL);
            f.render_widget(&block, area);

            let inner = block.inner(area);
            
            let content = match &selected_item {
                Some(SelectedItem::Node(node_id)) => {
                    if let Some(router) = simulator.routers.get(node_id) {
                        // Find node index for display
                        let node_index = simulator.routers.keys().position(|id| id == node_id).map(|i| i + 1).unwrap_or(0);
                        vec![
                            Line::from(vec![Span::styled("Node #:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{}", node_index), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Queue Length:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{}/{}", router.queue.len(), router.queue.capacity), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Queue Utilization:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{:.1}%", router.queue.utilization() * 100.0), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Packets Received:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{}", router.stats.packets_received), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Packets Sent:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{}", router.stats.packets_sent), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Packets Dropped:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{}", router.stats.packets_dropped), Style::default().fg(Color::White))]),
                        ]
                    } else {
                        vec![Line::from("Node not found")]
                    }
                }
                Some(SelectedItem::Edge(edge_id)) => {
                    if let Some(edge_data) = simulator.topology.get_edge(*edge_id) {
                        vec![
                            Line::from(vec![Span::styled("Edge ID:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{:?}", edge_id), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Bandwidth:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{:.1} Mbps", edge_data.bandwidth), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Latency:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(format!("{:.1} ms", edge_data.latency), Style::default().fg(Color::White))]),
                            Line::from(""),
                            Line::from(vec![Span::styled("Status:", Style::default().fg(Color::Cyan))]),
                            Line::from(vec![Span::styled(
                                if edge_data.failed { "FAILED" } else { "ACTIVE" },
                                Style::default().fg(if edge_data.failed { Color::Red } else { Color::Green })
                            )]),
                        ]
                    } else {
                        vec![Line::from("Edge not found")]
                    }
                }
                None => {
                    vec![
                        Line::from(""),
                        Line::from("Use arrow keys to"),
                        Line::from("navigate nodes/edges"),
                        Line::from(""),
                        Line::from("Press 'n' to select"),
                        Line::from("next node"),
                        Line::from(""),
                        Line::from("Press 'e' to select"),
                        Line::from("next edge"),
                        Line::from(""),
                        Line::from("Press SPACE to"),
                        Line::from("pause/resume"),
                        Line::from(""),
                        Line::from("Press 'q' to quit"),
                    ]
                }
            };

            let paragraph = Paragraph::new(content)
                .wrap(Wrap { trim: false })
                .scroll((scroll_offset as u16, 0));
            f.render_widget(paragraph, inner);
        }

        fn update_animations(&mut self, simulator: &Simulator) {
            // Don't update animations when paused
            if self.is_paused {
                return;
            }

            let now = Instant::now();
            let delta = now.duration_since(self.last_update).as_secs_f32();
            self.last_update = now;

            self.is_transmitting = !simulator.packets.is_empty();

            // Update packet animations
            let mut to_remove = Vec::new();
            for ((src, dst), progress) in self.packet_animations.iter_mut() {
                *progress += delta * 2.0; // Speed of animation
                if *progress >= 1.0 {
                    to_remove.push((*src, *dst));
                }
            }
            for key in to_remove {
                self.packet_animations.remove(&key);
            }

            // Add new animations if transmitting (sorted for consistency)
            if self.is_transmitting && self.packet_animations.len() < 5 {
                let mut nodes: Vec<_> = simulator.routers.keys().cloned().collect();
                nodes.sort_by_key(|id| id.as_u128());
                if nodes.len() >= 2 {
                    let src = nodes[rand::random::<usize>() % nodes.len()];
                    let dst = nodes[rand::random::<usize>() % nodes.len()];
                    if src != dst {
                        self.packet_animations.insert((src, dst), 0.0);
                    }
                }
            }
        }

        pub fn is_paused(&self) -> bool {
            self.is_paused
        }

        pub fn handle_input(&mut self, simulator: &Simulator) -> Result<bool, io::Error> {
            if event::poll(Duration::from_millis(100))? {
                if let Event::Key(key) = event::read()? {
                    match key.code {
                        KeyCode::Char('q') => return Ok(false),
                        KeyCode::Char(' ') => self.is_paused = !self.is_paused,
                        KeyCode::Char('n') => self.select_next_node(simulator),
                        KeyCode::Char('e') => self.select_next_edge(simulator),
                        KeyCode::Down => self.scroll_offset = self.scroll_offset.saturating_add(1),
                        KeyCode::Up => self.scroll_offset = self.scroll_offset.saturating_sub(1),
                        _ => {}
                    }
                }
            }
            Ok(true)
        }

        fn select_next_node(&mut self, simulator: &Simulator) {
            let mut nodes: Vec<_> = simulator.routers.keys().cloned().collect();
            nodes.sort_by_key(|id| id.as_u128());
            if nodes.is_empty() {
                return;
            }
            
            match &self.selected_item {
                Some(SelectedItem::Node(current)) => {
                    if let Some(idx) = nodes.iter().position(|id| id == current) {
                        let next_idx = (idx + 1) % nodes.len();
                        self.selected_item = Some(SelectedItem::Node(nodes[next_idx]));
                    }
                }
                _ => self.selected_item = Some(SelectedItem::Node(nodes[0])),
            }
            self.scroll_offset = 0;
        }

        fn select_next_edge(&mut self, simulator: &Simulator) {
            let mut edges: Vec<_> = simulator.topology.edge_indices.keys().cloned().collect();
            edges.sort_by_key(|id| id.as_u128());
            if edges.is_empty() {
                return;
            }
            
            match &self.selected_item {
                Some(SelectedItem::Edge(current)) => {
                    if let Some(idx) = edges.iter().position(|id| id == current) {
                        let next_idx = (idx + 1) % edges.len();
                        self.selected_item = Some(SelectedItem::Edge(edges[next_idx]));
                    }
                }
                _ => self.selected_item = Some(SelectedItem::Edge(edges[0])),
            }
            self.scroll_offset = 0;
        }
    }

    impl Drop for TuiRenderer {
        fn drop(&mut self) {
            disable_raw_mode().unwrap();
            execute!(
                self.terminal.backend_mut(),
                LeaveAlternateScreen,
                DisableMouseCapture
            ).unwrap();
            self.terminal.show_cursor().unwrap();
        }
    }
}
```

### `Structure.txt`

- 12,920 bytes; 1,072 lines; SHA-256 `e452a15753f50c1166651be9b0e0695ac8daf28339e83f8912e7c89338342781`.

````text

```
RL Algorithm
      ▲
      │
Environment Trait (Gym API)
      ▲
      │
Network Simulator
```

The RL code should **know nothing** about routers, packets, links, or queues. It only talks to the environment through a small API.

## Core trait

```rust
pub trait Environment {
    type State;
    type Action;
    type Info;

    fn reset(&mut self) -> Self::State;

    fn step(
        &mut self,
        action: Self::Action,
    ) -> StepResult<Self::State, Self::Info>;

    fn action_space(&self) -> ActionSpace;

    fn observation_space(&self) -> ObservationSpace;

    fn is_done(&self) -> bool;

    fn seed(&mut self, seed: u64);

    fn render(&self);

    fn close(&mut self);
}
```

---

## StepResult

```rust
pub struct StepResult<S, I> {
    pub state: S,
    pub reward: f32,
    pub terminated: bool,
    pub truncated: bool,
    pub info: I,
}
```

Exactly what PPO/DQN expect.

---

## State

Don't expose the simulator internals.

Instead create a compact observation.

```rust
pub struct Observation {
    pub node_features: Vec<NodeObservation>,
    pub edge_features: Vec<EdgeObservation>,
    pub packet: PacketObservation,
}
```

Example

```
Node
------
queue length
buffer usage
cpu load
congestion
...

Edge
------
latency
bandwidth
loss
utilization
...

Packet
--------
source
destination
ttl
size
priority
```

The agent only sees observations.

---

## Actions

Define an enum.

```rust
pub enum Action {
    NextHop(NodeId),
}
```

Later you can extend

```rust
pub enum Action {
    NextHop(NodeId),
    DropPacket,
    Broadcast,
    UpdateWeight(LinkId, f32),
}
```

---

## Simulator

Keep this completely independent.

```
Simulator

Router

Packet

Link

Queue

Topology

TrafficGenerator
```

The environment simply owns a simulator.

```
RoutingEnv
    simulator: Simulator
```

---

## Reset

```rust
fn reset(&mut self) -> Observation
```

Should

* regenerate topology (optional)
* clear queues
* generate traffic
* reset statistics
* return first observation

---

## Step

Internally

```
receive action

↓

apply routing decision

↓

advance simulator

↓

move packets

↓

update queues

↓

generate new packets

↓

compute reward

↓

return observation
```

The RL code doesn't know any of this happened.

---

## Additional useful methods

```
fn reward(&self) -> f32;

fn observation(&self) -> Observation;

fn statistics(&self) -> Statistics;

fn simulator(&self) -> &Simulator;
```

The last one is useful for debugging but shouldn't be used during training.

---

## Statistics

```rust
pub struct Statistics {
    pub delivered: usize,
    pub dropped: usize,
    pub avg_latency: f32,
    pub throughput: f32,
    pub utilization: f32,
}
```

Useful for evaluation.

---

## Action Space

Rather than

```
usize
```

create

```rust
pub enum ActionSpace {
    Discrete(usize),

    Continuous {
        low: Vec<f32>,
        high: Vec<f32>,
    },
}
```

Future proofs the framework.

---

## Observation Space

Similarly

```rust
pub struct ObservationSpace {
    pub shape: Vec<usize>,
}
```

---

## Project layout

```
src/

environment/
    mod.rs
    env.rs
    observation.rs
    action.rs
    reward.rs

simulation/
    simulator.rs
    topology.rs
    router.rs
    packet.rs
    link.rs
    queue.rs
    traffic.rs
    event.rs

rl/
    environment.rs      // trait
    replay_buffer.rs
    trajectory.rs

metrics/
    statistics.rs

visualization/
    render.rs
```

---

## Design recommendation

Avoid letting the agent directly manipulate the simulator. Instead, keep the interaction boundary small:

```
reset()

↓

Observation

↓

Action

↓

step()

↓

Observation
Reward
Done
Info
```

Everything else—packet movement, routing tables, congestion, failures, event scheduling, traffic generation, and statistics—remains encapsulated inside the simulator.

This separation has two major advantages:

* You can swap in different algorithms (DQN, PPO, A2C, etc.) without changing the simulator.
* You can replace the simulator (custom, Mininet-backed, ns-3-backed) while keeping the same RL interface.

That architecture closely mirrors mature RL frameworks while remaining idiomatic Rust and extensible for future work such as multi-agent routing or graph neural network policies.


For a routing RL framework, I would separate the code into **five independent domains**, each with a single responsibility.

```text
                 RL Algorithm
                      │
            (PPO/DQN/A2C/etc.)
                      │
                      ▼
              Environment Layer
                      │
          Observation / Reward API
                      │
                      ▼
              Network Simulator
                      │
     Routers, Links, Packets, Events
                      │
                      ▼
            Metrics / Visualization
```

The RL algorithm should never know how packets move internally. It should only interact through observations, actions, and rewards.

---

# 1. Environment

This is the Gym equivalent.

```rust
pub trait Environment {
    type Observation;
    type Action;
    type Info;

    fn reset(&mut self) -> Self::Observation;

    fn step(
        &mut self,
        action: Self::Action,
    ) -> StepResult<Self::Observation, Self::Info>;

    fn render(&self);

    fn close(&mut self);

    fn seed(&mut self, seed: u64);

    fn action_space(&self) -> ActionSpace;

    fn observation_space(&self) -> ObservationSpace;

    fn statistics(&self) -> Statistics;
}
```

The RL algorithm only ever calls

```text
reset()

step()

statistics()
```

Nothing else.

---

# StepResult

```rust
pub struct StepResult<O, I> {
    pub observation: O,
    pub reward: f32,
    pub terminated: bool,
    pub truncated: bool,
    pub info: I,
}
```

Exactly like Gymnasium.

---

# Observation

The observation should **not** expose every simulator detail.

Instead expose features.

```rust
pub struct Observation {
    pub nodes: Vec<NodeObservation>,
    pub edges: Vec<EdgeObservation>,
    pub packets: Vec<PacketObservation>,
}
```

---

## NodeObservation

```rust
pub struct NodeObservation {
    pub id: NodeId,

    pub queue_length: u32,

    pub queue_capacity: u32,

    pub utilization: f32,

    pub packets_received: u64,

    pub packets_sent: u64,

    pub dropped_packets: u64,

    pub cpu_usage: f32,

    pub memory_usage: f32,

    pub routing_table_size: usize,
}
```

Notice:

No packet buffers.

No packet structs.

No pointers.

Only numbers.

---

## EdgeObservation

```rust
pub struct EdgeObservation {

    pub source: NodeId,

    pub target: NodeId,

    pub bandwidth: f32,

    pub utilization: f32,

    pub latency_ms: f32,

    pub packet_loss: f32,

    pub jitter: f32,

    pub is_up: bool,
}
```

---

## PacketObservation

```rust
pub struct PacketObservation {

    pub source: NodeId,

    pub destination: NodeId,

    pub current_node: NodeId,

    pub ttl: u8,

    pub priority: u8,

    pub size: usize,
}
```

---

# Action

Start simple.

```rust
pub enum Action {

    Route {

        packet: PacketId,

        next_hop: NodeId,
    },
}
```

Later

```rust
pub enum Action {

    Route {
        packet: PacketId,
        next_hop: NodeId,
    },

    Drop(PacketId),

    Broadcast(PacketId),

    SetWeight {
        link: LinkId,
        weight: f32,
    },

    DisableLink(LinkId),

    EnableLink(LinkId),
}
```

---

# ActionSpace

```rust
pub enum ActionSpace {

    Discrete {

        actions: usize,
    },

    Continuous {

        low: Vec<f32>,

        high: Vec<f32>,
    },

    MultiDiscrete {

        actions: Vec<usize>,
    },
}
```

---

# ObservationSpace

```rust
pub struct ObservationSpace {

    pub shape: Vec<usize>,

    pub dtype: DataType,
}
```

where

```rust
pub enum DataType {

    Float32,

    Float64,

    UInt8,

    Int32,
}
```

---

# Reward

Don't hardcode reward inside simulator.

Create

```rust
pub trait RewardFunction {

    fn compute(
        &self,
        simulator: &Simulator,
    ) -> f32;
}
```

Then

```text
LatencyReward

CongestionReward

ThroughputReward

CompositeReward
```

Example

```text
Reward

=

10*delivery

-0.01*latency

-5*dropped

-2*congestion
```

---

# Simulator

This is where the actual networking happens.

```rust
pub struct Simulator {

    topology: Topology,

    routers: Vec<Router>,

    traffic: TrafficGenerator,

    scheduler: EventQueue,

    clock: SimulationClock,

    statistics: Statistics,
}
```

Main methods

```rust
fn reset()

fn tick()

fn advance_until_event()

fn inject_packet()

fn route_packet()

fn apply_action()

fn observation()

fn statistics()
```

---

# Router

```rust
pub struct Router {

    pub id: NodeId,

    pub interfaces: Vec<LinkId>,

    pub queue: PacketQueue,

    pub routing_table: RoutingTable,

    pub statistics: RouterStatistics,
}
```

Methods

```rust
receive()

enqueue()

dequeue()

forward()

drop()

update_table()
```

---

# Link

```rust
pub struct Link {

    pub id: LinkId,

    pub bandwidth: f32,

    pub latency: f32,

    pub utilization: f32,

    pub packet_loss: f32,

    pub state: LinkState,
}
```

Methods

```rust
transmit()

drop_probability()

delay()

available_bandwidth()
```

---

# Packet

```rust
pub struct Packet {

    pub id: PacketId,

    pub source: NodeId,

    pub destination: NodeId,

    pub current_node: NodeId,

    pub size: usize,

    pub ttl: u8,

    pub created_at: u64,
}
```

Methods

```rust
decrement_ttl()

expired()
```

---

# Traffic Generator

```rust
pub trait TrafficGenerator {

    fn generate(
        &mut self,
        simulator: &Simulator,
    ) -> Vec<Packet>;
}
```

Implementations

```text
UniformTraffic

PoissonTraffic

BurstyTraffic

RealTraceTraffic
```

---

# Topology

```rust
pub struct Topology {

    graph: petgraph::Graph<Router, Link>,
}
```

Methods

```rust
neighbors()

shortest_path()

remove_link()

add_link()

random_topology()
```

---

# Event Queue

Instead of advancing every millisecond,

store events.

```text
PacketArrival

PacketDeparture

LinkFailure

LinkRecovery

GenerateTraffic

Timeout
```

```rust
enum Event {

    PacketArrival(PacketId),

    PacketDeparture(PacketId),

    GenerateTraffic,

    LinkFailure(LinkId),

    LinkRecovery(LinkId),
}
```

Priority queue ordered by timestamp.

---

# Statistics

```rust
pub struct Statistics {

    delivered: usize,

    dropped: usize,

    generated: usize,

    average_latency: f32,

    throughput: f32,

    utilization: f32,

    average_queue: f32,

    link_failures: usize,
}
```

---

# Renderer

```rust
pub trait Renderer {

    fn render(
        &self,
        simulator: &Simulator,
    );
}
```

Implementations

```text
ConsoleRenderer

GUIRenderer

SVGRenderer

WebRenderer
```

---

# RL Algorithm

The PPO/DQN implementation depends only on

```rust
Environment
Observation
Action
StepResult
ActionSpace
ObservationSpace
```

Nothing else.

---

# Complete interaction flow

```text
           PPO

            │

            ▼

      env.reset()

            │

            ▼

Observation

            │

            ▼

policy(observation)

            │

            ▼

Action

            │

            ▼

env.step(action)

            │

            ▼

Simulator.apply_action()

            │

            ▼

Simulator.tick()

            │

            ▼

RewardFunction.compute()

            │

            ▼

Observation

Reward

Done

            │

            ▼

PPO stores transition

            │

            ▼

Repeat
```

## A few architectural changes I'd recommend

The design above is a solid starting point, but for a reusable framework I'd make a few changes:

* **Separate immutable topology from mutable state.** The graph (nodes, links, capacities) changes rarely, while queues, utilization, and packets change every simulation step. This reduces copying and makes reset faster.
* **Use opaque IDs instead of indices.** Define `NodeId`, `LinkId`, and `PacketId` as newtypes rather than `usize` so APIs can't accidentally mix them.
* **Support multiple observation builders.** Different agents may need different observations (flat vectors, graph features, local observations). Define an `ObservationBuilder` trait instead of hardcoding one observation type.
* **Support pluggable reward functions and termination conditions.** These should be traits passed into the environment rather than embedded in the simulator.
* **Make the simulator deterministic.** Every source of randomness (traffic generation, failures, topology generation) should come from a single seeded RNG so experiments are reproducible.
* **Use an event-driven simulator** rather than fixed time steps if you want to scale to large networks efficiently. This is how many production-grade network simulators operate.

````

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 22,258 bytes; 840 lines; SHA-256 `025db73e6a2e696b963df14f11a126f9c270f22bf333e7b4bfa47013bd46ccfb`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "VNetRT"
version = "0.1.0"
dependencies = [
 "crossterm",
 "petgraph",
 "priority-queue",
 "rand",
 "rand_distr",
 "ratatui",
 "uuid",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "bitflags"
version = "2.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b588b76d00fde79687d7646a9b5bdf3cc0f655e0bbd080335a95d7e96f3587da"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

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
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "compact_str"
version = "0.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f86b9c4c00838774a6d902ef931eff7470720c51d90c2e32cfe15dc304737b3f"
dependencies = [
 "castaway",
 "cfg-if",
 "itoa",
 "ryu",
 "static_assertions",
]

[[package]]
name = "crossterm"
version = "0.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f476fe445d41c9e991fd07515a6f463074b782242ccf4a5b7b1d1012e70824df"
dependencies = [
 "bitflags",
 "crossterm_winapi",
 "libc",
 "mio",
 "parking_lot",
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
name = "either"
version = "1.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e5e8f6c15a24b9a3ee5efec809ccd006d3b30e8b3bb63c39af737c7f87daa1d"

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
name = "fixedbitset"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ce7134b9999ecaf8bcd65542e436736ef32ddca1b3e06094cb6ec5755203b80"

[[package]]
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "futures-core"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2cd50c473c80f6d7c3670a752354b8e569b1a7cbfdc0419ec88e5edad85e0dc7"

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
 "futures-core",
 "futures-task",
 "pin-project-lite",
 "slab",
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
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi",
]

[[package]]
name = "hashbrown"
version = "0.12.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a9ee70c43aaf417c914396645a0fa852624801b24ebb7ae78fe8272889ac888"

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
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "indexmap"
version = "1.9.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bd070e393353796e801d209ad339e89596eb4c8d430d18ede6a1cced8fafbd99"
dependencies = [
 "autocfg",
 "hashbrown 0.12.3",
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
name = "itertools"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ba291022dbbd398a455acf126c1e341954079855bc60dfdda641363bd6922569"
dependencies = [
 "either",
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
version = "0.3.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53b44bfcdb3f8d5837a46dae1ca9660a837176eee74a28b229bc626816589102"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"

[[package]]
name = "libm"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"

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
name = "mio"
version = "0.8.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4a650543ca06a924e8b371db273b2756685faae30f8487da1b56505a8f78b0c"
dependencies = [
 "libc",
 "log",
 "wasi",
 "windows-sys 0.48.0",
]

[[package]]
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
 "libm",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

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
name = "petgraph"
version = "0.6.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4c5cc86750666a3ed20bdaf5ca2a0344f9c67674cae0515bec2da16fbaa47db"
dependencies = [
 "fixedbitset",
 "indexmap 2.14.0",
]

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

[[package]]
name = "ppv-lite86"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
dependencies = [
 "zerocopy",
]

[[package]]
name = "priority-queue"
version = "1.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a0bda9164fe05bc9225752d54aae413343c36f684380005398a6a8fde95fe785"
dependencies = [
 "autocfg",
 "indexmap 1.9.3",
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
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "rand"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22f6172bdec972074665ed81ed53b71da00bfc44b65a753cfde883ec4c702a1a"
dependencies = [
 "libc",
 "rand_chacha",
 "rand_core",
]

[[package]]
name = "rand_chacha"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6c10a63a0fa32252be49d21e7709d4d4baf8d231c2dbce1eaa8141b9b127d88"
dependencies = [
 "ppv-lite86",
 "rand_core",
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
name = "rand_distr"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32cb0b9bc82b0a0876c2dd994a7e7a2683d3e7390ca40e6886785ef0c7e3ee31"
dependencies = [
 "num-traits",
 "rand",
]

[[package]]
name = "ratatui"
version = "0.26.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f44c9e68fd46eda15c646fbb85e1040b657a58cdc8c98db1d97a55930d991eef"
dependencies = [
 "bitflags",
 "cassowary",
 "compact_str",
 "crossterm",
 "itertools 0.12.1",
 "lru",
 "paste",
 "stability",
 "strum",
 "unicode-segmentation",
 "unicode-truncate",
 "unicode-width",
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
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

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
name = "stability"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d904e7009df136af5297832a3ace3370cd14ff1546a232f4f185036c2736fcac"
dependencies = [
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "static_assertions"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2eb9349b6444b326872e140eb1cf5e7c522154d69e7a0ffb0fb81c06b37543f"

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
 "itertools 0.13.0",
 "unicode-segmentation",
 "unicode-width",
]

[[package]]
name = "unicode-width"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7dd6e30e90baa6f72411720665d41d89b9a3d039dc45b8faea1ddd07f617f6af"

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
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "wasm-bindgen"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b067c0c11094aef6b7a801c1e34a26affafdf3d051dba08456b868789aaf9a4"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "167ce5e579f6bcf889c4f7175a8a5a585de84e8ff93976ce393efa5f2837aab1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f3997c7839262f4ef12cf90b818d6340c18e80f263f1a94bf157d0ec4420380e"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc1b4cb0cc549fcf58d7dfc081778139b3d283a081644e833e84682ad71cea24"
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
name = "winapi-x86_64-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-sys"
version = "0.48.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "677d2418bec65e3338edb076e806bc1ec15693c5d0104683f2efe857f61056a9"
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
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9a2fa6e2155d7247be68c096456083145c183cbbbc2764150dda45a87197940c"
dependencies = [
 "windows_aarch64_gnullvm",
 "windows_aarch64_msvc",
 "windows_i686_gnu",
 "windows_i686_msvc",
 "windows_x86_64_gnu",
 "windows_x86_64_gnullvm",
 "windows_x86_64_msvc",
]

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2b38e32f0abccf9987a4e3079dfb67dcd799fb61361e53e2882c3cbaf0d905d8"

[[package]]
name = "windows_aarch64_msvc"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc35310971f3b2dbbf3f0690a219f40e2d9afcf64f9ab7cc1be722937c26b4bc"

[[package]]
name = "windows_i686_gnu"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a75915e7def60c94dcef72200b9a8e58e5091744960da64ec734a6c6e9b3743e"

[[package]]
name = "windows_i686_msvc"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f55c233f70c4b27f66c523580f78f1004e8b5a8b659e05a4eb49d4166cca406"

[[package]]
name = "windows_x86_64_gnu"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53d40abd2583d23e4718fddf1ebec84dbff8381c07cae67ff7768bbf19c6718e"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b7b52767868a23d5bab768e390dc5f5c55825b6d30b86c844ff2dc7414044cc"

[[package]]
name = "windows_x86_64_msvc"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed94fce61571a4006852b7389a063ab983c02eb1bb37b47f8272ce92d06d9538"

[[package]]
name = "zerocopy"
version = "0.8.55"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b5a105cd7b140f6eeec8acff2ea38135d3cab283ada58540f629fe51e46696eb"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.55"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0fe976fb70c78cd64cccfe3a6fc142244e8a77b70959b30faf9d0ac37ee228eb"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]
```
