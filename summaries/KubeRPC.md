# KubeRPC — Project context archive

> Generated 2026-12-18 from `Projects/KubeRPC`. Complete included text files are embedded below.

## Project metadata

- Name: `KubeRPC`
- Greek sin: tau
- Era: IV — The Sins of the Finality
- Sin: Tau
- Subtitle: A Kubernetes-inspired cluster control-plane experiment with a Rust gRPC server and a Go command-line client.
- Description: KubeRPC pairs KubeR, a Rust/Tonic service, with GoRPC, a Go CLI backed by a parallel Protocol Buffers definition. The implemented API stores pod and node records in MySQL, exposes basic create/get/list/delete and status calls, accepts node registration and heartbeats, and assigns pending pods to the first ready node whose advertised CPU and memory fit.
- GitHub repository: https://github.com/IhitplayzYT/KuberRPC
- Technology stack: Rust, Go, Tonic, gRPC, Protocol Buffers, Tokio, MySQL
- Source directory: `Projects/KubeRPC/`
- Included readable files: 36 (282,121 bytes)
- Excluded paths/assets: 4 (16,771,617 bytes)

## Directory and file inventory

```text
KubeRPC/
  .env [excluded; 0 bytes]
  .gitignore
  docker-compose.yml
  GoRPC/
  GoRPC/.env [excluded; 0 bytes]
  GoRPC/cmd/
  GoRPC/cmd/handler.go
  GoRPC/cmd/helper.go
  GoRPC/cmd/main.go
  GoRPC/cmd/prints.go
  GoRPC/compile_command
  GoRPC/docker-compose.yml
  GoRPC/gen/
  GoRPC/gen/cluster.pb.go
  GoRPC/gen/cluster_grpc.pb.go
  GoRPC/go.mod
  GoRPC/go.sum
  GoRPC/internal/
  GoRPC/internal/client/
  GoRPC/internal/client/client.go
  GoRPC/kuberctl [excluded; 16,771,617 bytes]
  GoRPC/LICENSE
  GoRPC/Makefile
  GoRPC/proto/
  GoRPC/proto/cluster.proto
  GoRPC/README.md
  KubeR/
  KubeR/.env [excluded; 0 bytes]
  KubeR/build.rs
  KubeR/Cargo.lock
  KubeR/Cargo.toml
  KubeR/docker-compose.yml
  KubeR/LICENSE
  KubeR/Makefile
  KubeR/PLAN.md
  KubeR/proto/
  KubeR/proto/cluster.proto
  KubeR/README.md
  KubeR/src/
  KubeR/src/api.rs
  KubeR/src/db.rs
  KubeR/src/helper.rs
  KubeR/src/main.rs
  KubeR/src/models.rs
  KubeR/src/runtime.rs
  KubeR/src/scheduler.rs
  LICENSE
  Makefile
  README.md
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 10,927,328 bytes across files.
- `KubeR/target/` — pruned directory; 2,744,799,227 bytes across files.

## Dependency and build files

- `Makefile`
- `GoRPC/go.mod`
- `GoRPC/Makefile`
- `KubeR/Cargo.toml`
- `KubeR/Makefile`

## README documentation and usage

### `README.md`


### `GoRPC/README.md`

# GoRPC - KubeR CLI Tool

GoRPC is a command-line interface for interacting with KubeR, a tiny Kubernetes implementation. It uses gRPC to communicate with the KubeR control plane.

## Building

```bash
go build -o kuberctl cmd/*
```

## Usage

```bash
./kuberctl [global flags] <resource> <action> [flags]
```

### Global Flags

- `-server string`: gRPC server address (default "[::1]:50051")

### Resources

#### Pod Commands

**Create a pod:**
```bash
./kuberctl pod create <name> --image <image> [flags]
```

Flags:
- `-namespace string`: Namespace for the pod (default "default")
- `-image string`: Container image (required)
- `-cpu uint`: CPU units in millicores (default 1000)
- `-memory uint`: Memory in MB (default 512)

Example:
```bash
./kuberctl pod create my-pod --image nginx --cpu 2000 --memory 1024
```

**List pods:**
```bash
./kuberctl pod list [--namespace <namespace>]
```

**Get pod details:**
```bash
./kuberctl pod get <pod-id>
```

**Delete a pod:**
```bash
./kuberctl pod delete <pod-id>
```

#### Node Commands

**Register a node:**
```bash
./kuberctl node register <addr> [flags]
```

Flags:
- `-cpu uint`: CPU units in millicores (default 1000)
- `-memory uint`: Memory in MB (default 512)

Example:
```bash
./kuberctl node register 192.168.1.100:50052 --cpu 4000 --memory 8192
```

**List nodes:**
```bash
./kuberctl node list
```

**Get node details:**
```bash
./kuberctl node get <node-id>
```

## Protocol Buffer Compilation

To regenerate the protobuf code:

```bash
protoc \
  --go_out=. \
  --go_opt=paths=source_relative \
  --go-grpc_out=. \
  --go-grpc_opt=paths=source_relative \
  proto/cluster.proto
```

Or use the provided compile command:
```bash
./compile_command
```

## Requirements
- Go 1.26.5 or later
- gRPC server (KubeR) running on the specified address

## Connection

The CLI connects to the KubeR gRPC server using insecure credentials by default. Ensure the KubeR server is running before using the CLI.

Default server address: `[::1]:50051`

You can specify a different server using the `-server` flag:

```bash
./kuberctl -server 192.168.1.100:50051 pod list
```
### `KubeR/README.md`



## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `GoRPC/.env` — sensitive configuration; 0 bytes
- `GoRPC/go.sum` — generated data or dependency lockfile; 1,233 bytes
- `GoRPC/kuberctl` — binary or non-UTF-8 asset; 16,771,617 bytes
- `KubeR/.env` — sensitive configuration; 0 bytes
- `KubeR/Cargo.lock` — generated data or dependency lockfile; 63,687 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `GoRPC/cmd/handler.go`
- 12: `func (c *CLI) handlePodCommand(ctx context.Context, client *client.ClusterClient) {`
- 81: `func (c *CLI) handleNodeCommand(ctx context.Context, client *client.ClusterClient) {`

### `GoRPC/cmd/helper.go`
- 8: `type Command int`
- 15: `type CLI struct {`
- 33: `func (c *CLI) ParseArgs() {`
- 93: `func If[T any](cond bool,if_true T,is_false T) T{`

### `GoRPC/cmd/main.go`
- 12: `func main() {`

### `GoRPC/cmd/prints.go`
- 10: `func printPod(pod *gen.Pod) {`
- 32: `func printNode(node *gen.Node) {`
- 53: `func usage() {`
- 72: `func usagePod() {`
- 89: `func usageNode() {`

### `GoRPC/gen/cluster.pb.go`
- 24: `type CreatePodRequest struct {`
- 33: `func (x *CreatePodRequest) Reset() {`
- 40: `func (x *CreatePodRequest) String() string {`
- 44: `func (*CreatePodRequest) ProtoMessage() {}`
- 46: `func (x *CreatePodRequest) ProtoReflect() protoreflect.Message {`
- 59: `func (*CreatePodRequest) Descriptor() ([]byte, []int) {`
- 63: `func (x *CreatePodRequest) GetName() string {`
- 70: `func (x *CreatePodRequest) GetNamespace() string {`
- 77: `func (x *CreatePodRequest) GetContainers() []*ContainerSpec {`
- 84: `type PodId struct {`
- 91: `func (x *PodId) Reset() {`
- 98: `func (x *PodId) String() string {`
- 102: `func (*PodId) ProtoMessage() {}`
- 104: `func (x *PodId) ProtoReflect() protoreflect.Message {`
- 117: `func (*PodId) Descriptor() ([]byte, []int) {`
- 121: `func (x *PodId) GetPodId() string {`
- 128: `type DeletePodResponse struct {`
- 135: `func (x *DeletePodResponse) Reset() {`
- 142: `func (x *DeletePodResponse) String() string {`
- 146: `func (*DeletePodResponse) ProtoMessage() {}`
- 148: `func (x *DeletePodResponse) ProtoReflect() protoreflect.Message {`
- 161: `func (*DeletePodResponse) Descriptor() ([]byte, []int) {`
- 165: `func (x *DeletePodResponse) GetSuccess() bool {`
- 172: `type ListPodsRequest struct {`
- 179: `func (x *ListPodsRequest) Reset() {`
- 186: `func (x *ListPodsRequest) String() string {`
- 190: `func (*ListPodsRequest) ProtoMessage() {}`
- 192: `func (x *ListPodsRequest) ProtoReflect() protoreflect.Message {`
- 205: `func (*ListPodsRequest) Descriptor() ([]byte, []int) {`
- 209: `func (x *ListPodsRequest) GetNamespace() string {`
- 216: `type ListPodsResponse struct {`
- 223: `func (x *ListPodsResponse) Reset() {`
- 230: `func (x *ListPodsResponse) String() string {`
- 234: `func (*ListPodsResponse) ProtoMessage() {}`
- 236: `func (x *ListPodsResponse) ProtoReflect() protoreflect.Message {`
- 249: `func (*ListPodsResponse) Descriptor() ([]byte, []int) {`
- 253: `func (x *ListPodsResponse) GetPods() []*Pod {`
- 260: `type RegisterNodeRequest struct {`
- 270: `func (x *RegisterNodeRequest) Reset() {`
- 277: `func (x *RegisterNodeRequest) String() string {`
- 281: `func (*RegisterNodeRequest) ProtoMessage() {}`
- 283: `func (x *RegisterNodeRequest) ProtoReflect() protoreflect.Message {`
- 296: `func (*RegisterNodeRequest) Descriptor() ([]byte, []int) {`
- 300: `func (x *RegisterNodeRequest) GetAddr() string {`
- 307: `func (x *RegisterNodeRequest) GetCpuT() uint64 {`
- 314: `func (x *RegisterNodeRequest) GetMem() uint64 {`
- 321: `func (x *RegisterNodeRequest) GetLabels() map[string]string {`
- 328: `type HeartbeatRequest struct {`
- 337: `func (x *HeartbeatRequest) Reset() {`
- 344: `func (x *HeartbeatRequest) String() string {`
- 348: `func (*HeartbeatRequest) ProtoMessage() {}`
- 350: `func (x *HeartbeatRequest) ProtoReflect() protoreflect.Message {`
- 363: `func (*HeartbeatRequest) Descriptor() ([]byte, []int) {`
- 367: `func (x *HeartbeatRequest) GetNodeId() string {`
- 374: `func (x *HeartbeatRequest) GetCpuT() uint64 {`
- 381: `func (x *HeartbeatRequest) GetMem() uint64 {`
- 388: `type HeartbeatResponse struct {`
- 395: `func (x *HeartbeatResponse) Reset() {`
- 402: `func (x *HeartbeatResponse) String() string {`
- 406: `func (*HeartbeatResponse) ProtoMessage() {}`
- 408: `func (x *HeartbeatResponse) ProtoReflect() protoreflect.Message {`
- 421: `func (*HeartbeatResponse) Descriptor() ([]byte, []int) {`
- 425: `func (x *HeartbeatResponse) GetAccepted() bool {`
- 432: `type NodeId struct {`
- 439: `func (x *NodeId) Reset() {`
- 446: `func (x *NodeId) String() string {`
- 450: `func (*NodeId) ProtoMessage() {}`
- 452: `func (x *NodeId) ProtoReflect() protoreflect.Message {`
- 465: `func (*NodeId) Descriptor() ([]byte, []int) {`
- 469: `func (x *NodeId) GetNodeId() string {`
- 476: `type ListNodesRequest struct {`
- 482: `func (x *ListNodesRequest) Reset() {`
- 489: `func (x *ListNodesRequest) String() string {`
- 493: `func (*ListNodesRequest) ProtoMessage() {}`
- 495: `func (x *ListNodesRequest) ProtoReflect() protoreflect.Message {`
- 508: `func (*ListNodesRequest) Descriptor() ([]byte, []int) {`
- 512: `type ListNodesResponse struct {`
- 519: `func (x *ListNodesResponse) Reset() {`
- 526: `func (x *ListNodesResponse) String() string {`
- 530: `func (*ListNodesResponse) ProtoMessage() {}`
- 532: `func (x *ListNodesResponse) ProtoReflect() protoreflect.Message {`
- 545: `func (*ListNodesResponse) Descriptor() ([]byte, []int) {`
- 549: `func (x *ListNodesResponse) GetNodes() []*Node {`
- 556: `type Ack struct {`
- 563: `func (x *Ack) Reset() {`
- 570: `func (x *Ack) String() string {`
- 574: `func (*Ack) ProtoMessage() {}`
- 576: `func (x *Ack) ProtoReflect() protoreflect.Message {`
- 589: `func (*Ack) Descriptor() ([]byte, []int) {`
- 593: `func (x *Ack) GetSuccess() bool {`
- 600: `type Pod struct {`
- 613: `func (x *Pod) Reset() {`
- 620: `func (x *Pod) String() string {`
- 624: `func (*Pod) ProtoMessage() {}`
- 626: `func (x *Pod) ProtoReflect() protoreflect.Message {`
- 639: `func (*Pod) Descriptor() ([]byte, []int) {`
- 643: `func (x *Pod) GetId() string {`
- 650: `func (x *Pod) GetName() string {`
- 657: `func (x *Pod) GetNamespace() string {`
- 664: `func (x *Pod) GetSpec() *PodSpec {`
- 671: `func (x *Pod) GetStatus() *PodStatus {`
- 678: `func (x *Pod) GetPhase() string {`
- 685: `func (x *Pod) GetNodeId() string {`
- 692: `type PodSpec struct {`
- 699: `func (x *PodSpec) Reset() {`
- 706: `func (x *PodSpec) String() string {`
- 710: `func (*PodSpec) ProtoMessage() {}`
- 712: `func (x *PodSpec) ProtoReflect() protoreflect.Message {`
- 725: `func (*PodSpec) Descriptor() ([]byte, []int) {`
- 729: `func (x *PodSpec) GetContainers() []*ContainerSpec {`
- 736: `type ContainerSpec struct {`
- 748: `func (x *ContainerSpec) Reset() {`
- 755: `func (x *ContainerSpec) String() string {`
- 759: `func (*ContainerSpec) ProtoMessage() {}`
- 761: `func (x *ContainerSpec) ProtoReflect() protoreflect.Message {`
- 774: `func (*ContainerSpec) Descriptor() ([]byte, []int) {`
- 778: `func (x *ContainerSpec) GetName() string {`
- 785: `func (x *ContainerSpec) GetImage() string {`
- 792: `func (x *ContainerSpec) GetCommand() []string {`
- 799: `func (x *ContainerSpec) GetArgs() []string {`
- 806: `func (x *ContainerSpec) GetCpuT() uint64 {`
- 813: `func (x *ContainerSpec) GetMem() uint64 {`
- 820: `type PodStatus struct {`
- 830: `func (x *PodStatus) Reset() {`
- 837: `func (x *PodStatus) String() string {`
- 841: `func (*PodStatus) ProtoMessage() {}`
- 843: `func (x *PodStatus) ProtoReflect() protoreflect.Message {`
- 856: `func (*PodStatus) Descriptor() ([]byte, []int) {`
- 860: `func (x *PodStatus) GetPodId() string {`
- 867: `func (x *PodStatus) GetPhase() string {`
- 874: `func (x *PodStatus) GetMssg() string {`
- 881: `func (x *PodStatus) GetStatuses() []*ContainerStatus {`
- 888: `type ContainerStatus struct {`
- 898: `func (x *ContainerStatus) Reset() {`
- 905: `func (x *ContainerStatus) String() string {`
- 909: `func (*ContainerStatus) ProtoMessage() {}`
- 911: `func (x *ContainerStatus) ProtoReflect() protoreflect.Message {`
- 924: `func (*ContainerStatus) Descriptor() ([]byte, []int) {`
- 928: `func (x *ContainerStatus) GetName() string {`
- 935: `func (x *ContainerStatus) GetReady() bool {`
- 942: `func (x *ContainerStatus) GetEcode() int32 {`
- 949: `func (x *ContainerStatus) GetMssg() string {`
- 956: `type Node struct {`
- 969: `func (x *Node) Reset() {`
- 976: `func (x *Node) String() string {`
- 980: `func (*Node) ProtoMessage() {}`
- 982: `func (x *Node) ProtoReflect() protoreflect.Message {`
- 995: `func (*Node) Descriptor() ([]byte, []int) {`
- 999: `func (x *Node) GetId() string {`
- 1006: `func (x *Node) GetAddr() string {`
- 1013: `func (x *Node) GetCap() *Resources {`
- 1020: `func (x *Node) GetAvailib() *Resources {`
- 1027: `func (x *Node) GetStatus() string {`
- 1034: `func (x *Node) GetLabels() map[string]string {`
- 1041: `func (x *Node) GetLastPing() int64 {`
- 1048: `type Resources struct {`
- 1056: `func (x *Resources) Reset() {`
- 1063: `func (x *Resources) String() string {`
- 1067: `func (*Resources) ProtoMessage() {}`
- 1069: `func (x *Resources) ProtoReflect() protoreflect.Message {`
- 1082: `func (*Resources) Descriptor() ([]byte, []int) {`
- 1086: `func (x *Resources) GetCpuT() uint64 {`
- 1093: `func (x *Resources) GetMem() uint64 {`
- 1199: `func file_proto_cluster_proto_rawDescGZIP() []byte {`
- 1265: `func init() { file_proto_cluster_proto_init() }`
- 1266: `func file_proto_cluster_proto_init() {`
- 1270: `type x struct{}`

### `GoRPC/gen/cluster_grpc.pb.go`
- 36: `type ClusterApiClient interface {`
- 47: `type clusterApiClient struct {`
- 51: `func NewClusterApiClient(cc grpc.ClientConnInterface) ClusterApiClient {`
- 55: `func (c *clusterApiClient) CreatePod(ctx context.Context, in *CreatePodRequest, opts ...grpc.CallOption) (*PodId, error) {`
- 65: `func (c *clusterApiClient) GetPod(ctx context.Context, in *PodId, opts ...grpc.CallOption) (*Pod, error) {`
- 75: `func (c *clusterApiClient) DeletePod(ctx context.Context, in *PodId, opts ...grpc.CallOption) (*DeletePodResponse, error) {`
- 85: `func (c *clusterApiClient) ListPods(ctx context.Context, in *ListPodsRequest, opts ...grpc.CallOption) (*ListPodsResponse, error) {`
- 95: `func (c *clusterApiClient) RegisterNode(ctx context.Context, in *RegisterNodeRequest, opts ...grpc.CallOption) (*NodeId, error) {`
- 105: `func (c *clusterApiClient) GetNode(ctx context.Context, in *NodeId, opts ...grpc.CallOption) (*Node, error) {`
- 115: `func (c *clusterApiClient) ListNodes(ctx context.Context, in *ListNodesRequest, opts ...grpc.CallOption) (*ListNodesResponse, error) {`
- 125: `func (c *clusterApiClient) ReportPodStatus(ctx context.Context, in *PodStatus, opts ...grpc.CallOption) (*Ack, error) {`
- 138: `type ClusterApiServer interface {`
- 155: `type UnimplementedClusterApiServer struct{}`
- 157: `func (UnimplementedClusterApiServer) CreatePod(context.Context, *CreatePodRequest) (*PodId, error) {`
- 160: `func (UnimplementedClusterApiServer) GetPod(context.Context, *PodId) (*Pod, error) {`
- 163: `func (UnimplementedClusterApiServer) DeletePod(context.Context, *PodId) (*DeletePodResponse, error) {`
- 166: `func (UnimplementedClusterApiServer) ListPods(context.Context, *ListPodsRequest) (*ListPodsResponse, error) {`
- 169: `func (UnimplementedClusterApiServer) RegisterNode(context.Context, *RegisterNodeRequest) (*NodeId, error) {`
- 172: `func (UnimplementedClusterApiServer) GetNode(context.Context, *NodeId) (*Node, error) {`
- 175: `func (UnimplementedClusterApiServer) ListNodes(context.Context, *ListNodesRequest) (*ListNodesResponse, error) {`
- 178: `func (UnimplementedClusterApiServer) ReportPodStatus(context.Context, *PodStatus) (*Ack, error) {`
- 181: `func (UnimplementedClusterApiServer) mustEmbedUnimplementedClusterApiServer() {}`
- 182: `func (UnimplementedClusterApiServer) testEmbeddedByValue()                    {}`
- 187: `type UnsafeClusterApiServer interface {`
- 191: `func RegisterClusterApiServer(s grpc.ServiceRegistrar, srv ClusterApiServer) {`
- 202: `func _ClusterApi_CreatePod_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 220: `func _ClusterApi_GetPod_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 238: `func _ClusterApi_DeletePod_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 256: `func _ClusterApi_ListPods_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 274: `func _ClusterApi_RegisterNode_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 292: `func _ClusterApi_GetNode_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 310: `func _ClusterApi_ListNodes_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`
- 328: `func _ClusterApi_ReportPodStatus_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {`

### `GoRPC/internal/client/client.go`
- 13: `type ClusterClient struct {`
- 18: `func New(addr string) (*ClusterClient, error) {`
- 26: `func (c *ClusterClient) Close() error {`
- 30: `func (c *ClusterClient) CreatePod(ctx context.Context, name, namespace string, containers []*gen.ContainerSpec) (*gen.PodId, error) {`
- 34: `func (c *ClusterClient) GetPod(ctx context.Context, podID string) (*gen.Pod, error) {`
- 38: `func (c *ClusterClient) DeletePod(ctx context.Context, podID string) (*gen.DeletePodResponse, error) {`
- 42: `func (c *ClusterClient) ListPods(ctx context.Context, namespace string) (*gen.ListPodsResponse, error) {`
- 46: `func (c *ClusterClient) RegisterNode(ctx context.Context, addr string, cpu, mem uint64, labels map[string]string) (*gen.NodeId, error) {`
- 50: `func (c *ClusterClient) GetNode(ctx context.Context, nodeID string) (*gen.Node, error) {`
- 54: `func (c *ClusterClient) ListNodes(ctx context.Context) (*gen.ListNodesResponse, error) {`
- 58: `func (c *ClusterClient) ReportPodStatus(ctx context.Context, status *gen.PodStatus) (*gen.Ack, error) {`
- 62: `func (c *ClusterClient) WithTimeout(timeout time.Duration) (context.Context, context.CancelFunc) {`

### `KubeR/build.rs`
- 2: `fn main() {`

### `KubeR/src/api.rs`
- 10: `pub struct ClusterService {`
- 15: `impl ClusterService {`
- 16: `pub fn new(db: Arc<StateStore>) -> Self {`
- 19: `fn convert_pod_to_proto(pod: &Pod) -> ClusterPod {ClusterPod {id: pod.id.clone(),name: pod.name.clone(),namespace: pod.namespace.clone(),spec: Some(ClusterPodSpec {containers: pod.spec.containers.iter().map(|c| ClusterContainerSpec {name: c`
- 20: `fn convert_node_to_proto(node: &Node) -> ClusterNode {ClusterNode {id: node.id.clone(),addr: node.addr.clone(),cap: Some(ClusterResources {cpu_t: node.cap.cpu_t,mem: node.cap.mem}),availib: Some(ClusterResources {cpu_t: node.availib.cpu_t,m`
- 21: `fn convert_proto_to_pod_spec(req: &CreatePodRequest) -> PodSpec { PodSpec {containers: req.containers.iter().map(|c| ContainerSpec {name: c.name.clone(),image: c.image.clone(),command: c.command.clone(),args: c.args.clone(),resources: Resou`
- 25: `impl ClusterApi for ClusterService {`
- 26: `async fn create_pod(&self, request: Request<CreatePodRequest>) -> Result<Response<PodId>, Status> {`
- 45: `async fn get_pod(&self, request: Request<PodId>) -> Result<Response<ClusterPod>, Status> {`
- 51: `async fn delete_pod(&self, request: Request<PodId>) -> Result<Response<DeletePodResponse>, Status> {`
- 57: `async fn list_pods(&self, request: Request<ListPodsRequest>) -> Result<Response<ListPodsResponse>, Status> {`
- 68: `async fn register_node(&self, request: Request<RegisterNodeRequest>) -> Result<Response<NodeId>, Status> {`
- 76: `async fn heartbeat(&self, request: Request<HeartbeatRequest>) -> Result<Response<HeartbeatResponse>, Status> {`
- 93: `async fn get_node(&self, request: Request<NodeId>) -> Result<Response<ClusterNode>, Status> {`
- 97: `async fn list_nodes(&self, _request: Request<ListNodesRequest>) -> Result<Response<ListNodesResponse>, Status> {`
- 103: `async fn report_pod_status(&self, request: tonic::Request<ClusterPodStatus>) -> Result<Response<Ack>, Status> {`
- 116: `pub fn create_service(db: Arc<StateStore>) -> ClusterApiServer<ClusterService> {`

### `KubeR/src/db.rs`
- 6: `pub enum DbError {`
- 15: `pub type Result<T> = std::result::Result<T, DbError>;`
- 17: `pub struct StateStore {`
- 21: `impl StateStore {`
- 22: `pub async fn new(db_url: &str) -> Result<Self> {`
- 28: `async fn init_schema(pool: &Pool<MySql>) -> Result<()> {`
- 56: `pub async fn get_node(&self, id: &NodeId) -> Result<Option<Node>> {`
- 68: `pub async fn put_node(&self, node: &Node) -> Result<()> {`
- 84: `pub async fn delete_node(&self, id: &NodeId) -> Result<()> {`
- 89: `pub async fn list_nodes(&self) -> Result<Vec<Node>> {`
- 98: `pub async fn get_pod(&self, id: &PodId) -> Result<Option<Pod>> {`
- 109: `pub async fn put_pod(&self, pod: &Pod) -> Result<()> {`
- 124: `pub async fn delete_pod(&self, id: &PodId) -> Result<()> {`
- 129: `pub async fn list_pods(&self) -> Result<Vec<Pod>> {`
- 138: `pub async fn list_pods_by_namespace(&self, namespace: &str) -> Result<Vec<Pod>> {`

### `KubeR/src/helper.rs`
- 1: `pub mod Helper{`
- 3: `const DBG_STR: &str = "";`
- 4: `const OK:i32 = 0;`
- 5: `const ERR:i32 = -1;`
- 9: `pub struct CLI{`
- 14: `pub fn Help(){`
- 20: `impl CLI{`
- 21: `pub fn new() -> Self{`
- 25: `pub fn Parse_Args(&mut self){`

### `KubeR/src/main.rs`
- 1: `mod api;`
- 2: `mod db;`
- 3: `mod models;`
- 4: `mod runtime;`
- 5: `mod scheduler;`
- 6: `mod helper;`
- 7: `pub mod cluster {`
- 16: `async fn main() -> Result<(), Box<dyn std::error::Error>> {`

### `KubeR/src/models.rs`
- 4: `pub type NodeId = String;`
- 5: `pub type PodId = String;`
- 8: `pub struct Node {`
- 19: `pub struct Resources {`
- 25: `pub enum NodeStatus {`
- 31: `impl NodeStatus {`
- 32: `pub fn as_str(&self) -> &'static str {`
- 40: `pub fn from_str(s: &str) -> Self {`
- 50: `pub struct Pod {`
- 61: `pub struct PodSpec {`
- 66: `pub struct ContainerSpec {`
- 75: `pub struct PodStatus {`
- 82: `pub struct ContainerStatus {`
- 90: `pub enum PodPhase {`
- 101: `impl PodPhase {`
- 102: `pub fn as_str(&self) -> &'static str {`
- 115: `pub fn from_str(s: &str) -> Self {`

### `KubeR/src/runtime.rs`
- 9: `pub enum RuntimeError {`
- 18: `pub type Result<T> = std::result::Result<T, RuntimeError>;`
- 20: `pub struct ProcessRuntime {`
- 25: `struct ProcessInfo {`
- 30: `impl ProcessRuntime {`
- 31: `pub fn new() -> Self {`
- 35: `pub async fn start_pod(&self, pod_id: &str, containers: &[ContainerSpec]) -> Result<()> {`
- 56: `pub async fn stop_pod(&self, pod_id: &str) -> Result<()> {`
- 69: `pub async fn get_pod_status(&self, pod_id: &str) -> Result<PodStatus> {`
- 83: `pub async fn get_pod_logs(&self, pod_id: &str, container_name: &str) -> Result<Vec<String>> {`

### `KubeR/src/scheduler.rs`
- 5: `pub enum SchedulerError {`
- 11: `pub type Result<T> = std::result::Result<T, SchedulerError>;`
- 13: `pub struct Scheduler;`
- 15: `impl Scheduler {`
- 16: `pub fn new() -> Self {`
- 20: `pub async fn schedule(&self, pod: &Pod, nodes: &[Node]) -> Result<Option<NodeId>> {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 69 bytes; 6 lines; SHA-256 `9291d03f8bd9348818073ab1d609b5a17b5b2b6a56c1ad489ca0a5403ac5542c`.

```text
target/
.env
Kuber/.git
Kuber/.gitignore
GoRPC/.git
GoRPC/.gitignore
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `GoRPC/cmd/handler.go`

- 2,988 bytes; 129 lines; SHA-256 `9cdcb25fd6a3e617f558aa559f76205d040b82592d9aea449b51429f929a0907`.

```go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/IhitplayzYT/GoRPC/gen"
	"github.com/IhitplayzYT/GoRPC/internal/client"
)

func (c *CLI) handlePodCommand(ctx context.Context, client *client.ClusterClient) {
	switch c.action {
	case "create":
		if c.pod_name == "" || c.img == "" {
			fmt.Println("Pod name and image are required for create command")
			usagePod()
			os.Exit(1)
		}
		container := &gen.ContainerSpec{Name:c.pod_name + "-container",Image:c.img,Command:c.command,Args:c.args,CpuT:c.cpu_t,Mem:c.mem}

		pod_id, err := client.CreatePod(ctx, c.pod_name, c.ns, []*gen.ContainerSpec{container})
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to create pod: %v\n", err)
			os.Exit(1)
		}
		fmt.Printf("Pod created with id: %s\n", pod_id.PodId)

	case "get":
		if c.pod_id == "" {
			fmt.Println("Pod id is required for get command")
			usagePod()
			os.Exit(1)
		}
		pod, err := client.GetPod(ctx, c.pod_id)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to get pod: %v\n", err)
			os.Exit(1)
		}
		printPod(pod)

	case "delete":
		if c.pod_id == "" {
			fmt.Println("Pod id is required for delete command")
			usagePod()
			os.Exit(1)
		}
		resp, err := client.DeletePod(ctx, c.pod_id)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to delete pod: %v\n", err)
			os.Exit(1)
		}
		if resp.Success {
 			fmt.Printf("Pod:%v deleted successfully\n",c.pod_id)
		} else {
			fmt.Printf("Failed to delete pod:%v\n",c.pod_id)
		}

	case "list":
		resp, err := client.ListPods(ctx, c.ns)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to list pods: %v\n", err)
			os.Exit(1)
		}
		if len(resp.Pods) == 0 {
			fmt.Println("No pods found")
			return
		}
		fmt.Println("Pods: ",len(resp.Pods))
		for _, pod := range resp.Pods {
			printPod(pod)
		}
		fmt.Println()

	default:
		usagePod()
		os.Exit(1)
	}
}

func (c *CLI) handleNodeCommand(ctx context.Context, client *client.ClusterClient) {
	switch c.action {
	case "register":
		if c.node_addr == "" {
			fmt.Println("Node addr is required for register command")
			usageNode()
			os.Exit(1)
		}
		node_id, err := client.RegisterNode(ctx, c.node_addr, c.cpu_t, c.mem, c.labels)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to register node: %v\n", err)
			os.Exit(1)
		}
		fmt.Printf("Node registered with id: %s\n", node_id.NodeId)

	case "get":
		if c.node_id == "" {
			fmt.Println("Node id is required for get command")
			usageNode()
			os.Exit(1)
		}
		node, err := client.GetNode(ctx, c.node_id)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to get node: %v\n", err)
			os.Exit(1)
		}
		printNode(node)

	case "list":
		resp, err := client.ListNodes(ctx)
		if err != nil {
			fmt.Fprintf(os.Stderr, "Failed to list nodes: %v\n", err)
			os.Exit(1)
		}
		if len(resp.Nodes) == 0 {
			fmt.Println("No nodes found")
			return
		}
		fmt.Println("Nodes: ",len(resp.Nodes))
		for _, node := range resp.Nodes {
			printNode(node)
		}
		fmt.Println()

	default:
		usageNode()
		os.Exit(1)
	}
}
```

### `GoRPC/cmd/helper.go`

- 1,659 bytes; 99 lines; SHA-256 `710b6a772c35f98eaa4e84d36f2a96f71f9a0ae34dc7723408a17308f1bbe691`.

```go
package main

import (
	"flag"
	"os"
)

type Command int

const (
	Pod Command = iota
	Node
)

type CLI struct {
	cmd Command
	action string
	srvr_addr string
	ns string
	pod_name string
	pod_id string
	node_id string
	node_addr string
	cpu_t uint64
	mem uint64
	img string
	command []string
	args []string
	labels map[string]string
}


func (c *CLI) ParseArgs() {
	flags := flag.NewFlagSet("gorpc", flag.ExitOnError)	
	flags.StringVar(&c.srvr_addr, "server", "[::1]:50051", "gRPC server addr")
	flags.StringVar(&c.ns, "namespace", "default", "Namespace for the pod")
	flags.Uint64Var(&c.cpu_t, "cpu", 2*60*1000, "CPU time in ms")
	flags.Uint64Var(&c.mem, "memory", 512, "Memory in Mb")
	flags.StringVar(&c.img, "image", "", "Container image")
	
	if len(os.Args) < 2 {
		usage()
		os.Exit(1)
	}

	cmd := os.Args[1]
	flags.Parse(os.Args[2:])

	switch cmd {
	case "pod", "pods":
		c.cmd = Pod
		if len(flags.Args()) < 1 {
			usagePod()
			os.Exit(1)
		}
		c.action = flags.Args()[0]
		
		switch c.action {
		case "create":
			if len(flags.Args()) >= 2 {
				c.action = flags.Args()[1]
			}
		case "get", "delete":
			if len(flags.Args()) >= 2 {
				c.pod_id = flags.Args()[1]
			}
		}
		
	case "node", "nodes":
		c.cmd = Node
		if len(flags.Args()) < 1 {
			usageNode()
			os.Exit(1)
		}
		c.action = flags.Args()[0]
		
		switch c.action {
		case "register":
			if len(flags.Args()) >= 2 {
				c.node_addr = flags.Args()[1]
			}
		case "get":
			if len(flags.Args()) >= 2 {
				c.node_id = flags.Args()[1]
			}
		}
	default:
		usage()
		os.Exit(1)
	}
}

func If[T any](cond bool,if_true T,is_false T) T{
	if cond{
		return if_true
	}else{
		return is_false
	}
}
```

### `GoRPC/cmd/main.go`

- 590 bytes; 35 lines; SHA-256 `a8263c500c1d13ca94c676dbbcba3b2a0d501f093f0cb146111440b69315c25f`.

```go
package main

import (
	"fmt"
	"os"
	"time"

	"github.com/IhitplayzYT/GoRPC/internal/client"
)


func main() {
	cli := &CLI{}
	cli.ParseArgs()

	conn, err := client.New(cli.srvr_addr)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Failed to connect to server@%v: %v\n",cli.srvr_addr, err)
		os.Exit(1)
	}

	defer conn.Close()
	ctx, ctx_cancel := conn.WithTimeout(10 * time.Second) // Add a Timeout of 10 seconds on each call
	defer ctx_cancel()

	switch cli.cmd {
	case Pod:
		cli.handlePodCommand(ctx, conn)
	case Node:
		cli.handleNodeCommand(ctx, conn)
	default:
		usage()
		os.Exit(1)
	}
}
```

### `GoRPC/cmd/prints.go`

- 3,147 bytes; 100 lines; SHA-256 `f94804a85a8ccd3ae30bb538f88f13742ac32d6f3547809b40aff9cadb9c3b2b`.

```go
package main

import (
	"fmt"

	"github.com/IhitplayzYT/GoRPC/gen"
)


func printPod(pod *gen.Pod) {
	fmt.Printf("ID: %s\n", pod.Id)
	fmt.Printf("Name: %s\n", pod.Name)
	fmt.Printf("Namespace: %s\n", pod.Namespace)
	fmt.Printf("Phase: %s\n", pod.Phase)
	fmt.Printf("NodeID: %s\n", pod.NodeId)
	if pod.Status != nil {
		fmt.Printf("Status Phase: %s\n", pod.Status.Phase)
		fmt.Printf("Status Message: %s\n", pod.Status.Mssg)
		ecodes,ready := make([]string,0),make([]string,0)
		for _,cs := range pod.Status.Statuses{
			ecodes = append(ecodes, If(cs.Ecode == 0,"o","x"))
			ready = append(ready, If(cs.Ready,"*","."))	
		}
		fmt.Println("Container Status for the Pod:")
		fmt.Printf("Containers ecode: %v  (o=success,x=fail)\n",ecodes)
		fmt.Printf("Containers ready: %v  (*=ready,.=working)\n",ecodes)
	}
	fmt.Println("---")
}


func printNode(node *gen.Node) {
	fmt.Printf("ID: %s\n", node.Id)
	fmt.Printf("Addr: %s\n", node.Addr)
	fmt.Printf("Status: %s\n", node.Status)
	fmt.Printf("Last Ping: %d\n", node.LastPing)
	if node.Cap != nil {
		fmt.Printf("Capacity CPU: %d ms\n", node.Cap.CpuT)
		fmt.Printf("Capacity Mem: %d MB\n", node.Cap.Mem)
	}
	if node.Availib != nil {
		fmt.Printf("Availib CPU: %d ms\n", node.Availib.CpuT)
		fmt.Printf("Availib Mem: %d MB\n", node.Availib.Mem)
	}
	fmt.Printf("Labels: %v",node.Labels)
	fmt.Println("---")
}



// The usage functions formats are built by AI

func usage() {
	fmt.Println("GoRPC - CLI for KubeR")
	fmt.Println("\nUsage:")
	fmt.Println("  gorpc [global flags] <resource> <action> [flags]")
	fmt.Println("\nResources:")
	fmt.Println("  pod, pods    - Manage pods")
	fmt.Println("  node, nodes  - Manage nodes")
	fmt.Println("\nGlobal Flags:")
	fmt.Println("  -server string")
	fmt.Println("        gRPC server address (default \"[::1]:50051\")")
	fmt.Println("\nExamples:")
	fmt.Println("  gorpc pod create my-pod --image nginx")
	fmt.Println("  gorpc pod list")
	fmt.Println("  gorpc pod get <pod-id>")
	fmt.Println("  gorpc pod delete <pod-id>")
	fmt.Println("  gorpc node list")
	fmt.Println("  gorpc node register <addr>")
}

func usagePod() {
	fmt.Println("Pod Commands:")
	fmt.Println("  create <name>    Create a new pod")
	fmt.Println("  get <id>         Get pod details")
	fmt.Println("  delete <id>      Delete a pod")
	fmt.Println("  list             List all pods")
	fmt.Println("\nPod Flags:")
	fmt.Println("  -namespace string")
	fmt.Println("        Namespace for the pod (default \"default\")")
	fmt.Println("  -image string")
	fmt.Println("        Container image (required for create)")
	fmt.Println("  -cpu uint")
	fmt.Println("        CPU units in millisecs (default 1000)")
	fmt.Println("  -memory uint")
	fmt.Println("        Memory in MB (default 512)")
}

func usageNode() {
	fmt.Println("Node Commands:")
	fmt.Println("  register <addr>  Register a new node")
	fmt.Println("  get <id>         Get node details")
	fmt.Println("  list             List all nodes")
	fmt.Println("\nNode Flags:")
	fmt.Println("  -cpu uint")
	fmt.Println("        CPU units in millisecs (default 1000)")
	fmt.Println("  -memory uint")
	fmt.Println("        Memory in MB (default 512)")
}

```

### `GoRPC/compile_command`

- 153 bytes; 8 lines; SHA-256 `6b2912d21af1d696714f6bf2206723c378ed5077031ffe4a181d817005a4183d`.

```text
#!/bin/bash

protoc \
  --go_out=. \
  --go_opt=paths=source_relative \
  --go-grpc_out=. \
  --go-grpc_opt=paths=source_relative \
  proto/cluster.proto
```

### `GoRPC/docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `GoRPC/gen/cluster.pb.go`

- 37,544 bytes; 1,287 lines; SHA-256 `6e9bf4a912210ada9e10e2b37ef27f4d7e2f2f0aff39267c6cf309d3df08fbe8`.

```go
// Code generated by protoc-gen-go. DO NOT EDIT.
// versions:
// 	protoc-gen-go v1.36.12
// 	protoc        v7.36.1
// source: proto/cluster.proto

package gen

import (
	protoreflect "google.golang.org/protobuf/reflect/protoreflect"
	protoimpl "google.golang.org/protobuf/runtime/protoimpl"
	reflect "reflect"
	sync "sync"
	unsafe "unsafe"
)

const (
	// Verify that this generated code is sufficiently up-to-date.
	_ = protoimpl.EnforceVersion(20 - protoimpl.MinVersion)
	// Verify that runtime/protoimpl is sufficiently up-to-date.
	_ = protoimpl.EnforceVersion(protoimpl.MaxVersion - 20)
)

type CreatePodRequest struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Name          string                 `protobuf:"bytes,1,opt,name=name,proto3" json:"name,omitempty"`
	Namespace     string                 `protobuf:"bytes,2,opt,name=namespace,proto3" json:"namespace,omitempty"`
	Containers    []*ContainerSpec       `protobuf:"bytes,3,rep,name=containers,proto3" json:"containers,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *CreatePodRequest) Reset() {
	*x = CreatePodRequest{}
	mi := &file_proto_cluster_proto_msgTypes[0]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *CreatePodRequest) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*CreatePodRequest) ProtoMessage() {}

func (x *CreatePodRequest) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[0]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use CreatePodRequest.ProtoReflect.Descriptor instead.
func (*CreatePodRequest) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{0}
}

func (x *CreatePodRequest) GetName() string {
	if x != nil {
		return x.Name
	}
	return ""
}

func (x *CreatePodRequest) GetNamespace() string {
	if x != nil {
		return x.Namespace
	}
	return ""
}

func (x *CreatePodRequest) GetContainers() []*ContainerSpec {
	if x != nil {
		return x.Containers
	}
	return nil
}

type PodId struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	PodId         string                 `protobuf:"bytes,1,opt,name=pod_id,json=podId,proto3" json:"pod_id,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *PodId) Reset() {
	*x = PodId{}
	mi := &file_proto_cluster_proto_msgTypes[1]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *PodId) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*PodId) ProtoMessage() {}

func (x *PodId) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[1]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use PodId.ProtoReflect.Descriptor instead.
func (*PodId) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{1}
}

func (x *PodId) GetPodId() string {
	if x != nil {
		return x.PodId
	}
	return ""
}

type DeletePodResponse struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Success       bool                   `protobuf:"varint,1,opt,name=success,proto3" json:"success,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *DeletePodResponse) Reset() {
	*x = DeletePodResponse{}
	mi := &file_proto_cluster_proto_msgTypes[2]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *DeletePodResponse) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*DeletePodResponse) ProtoMessage() {}

func (x *DeletePodResponse) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[2]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use DeletePodResponse.ProtoReflect.Descriptor instead.
func (*DeletePodResponse) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{2}
}

func (x *DeletePodResponse) GetSuccess() bool {
	if x != nil {
		return x.Success
	}
	return false
}

type ListPodsRequest struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Namespace     string                 `protobuf:"bytes,1,opt,name=namespace,proto3" json:"namespace,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *ListPodsRequest) Reset() {
	*x = ListPodsRequest{}
	mi := &file_proto_cluster_proto_msgTypes[3]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *ListPodsRequest) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*ListPodsRequest) ProtoMessage() {}

func (x *ListPodsRequest) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[3]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use ListPodsRequest.ProtoReflect.Descriptor instead.
func (*ListPodsRequest) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{3}
}

func (x *ListPodsRequest) GetNamespace() string {
	if x != nil {
		return x.Namespace
	}
	return ""
}

type ListPodsResponse struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Pods          []*Pod                 `protobuf:"bytes,1,rep,name=pods,proto3" json:"pods,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *ListPodsResponse) Reset() {
	*x = ListPodsResponse{}
	mi := &file_proto_cluster_proto_msgTypes[4]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *ListPodsResponse) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*ListPodsResponse) ProtoMessage() {}

func (x *ListPodsResponse) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[4]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use ListPodsResponse.ProtoReflect.Descriptor instead.
func (*ListPodsResponse) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{4}
}

func (x *ListPodsResponse) GetPods() []*Pod {
	if x != nil {
		return x.Pods
	}
	return nil
}

type RegisterNodeRequest struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Addr          string                 `protobuf:"bytes,1,opt,name=addr,proto3" json:"addr,omitempty"`
	CpuT          uint64                 `protobuf:"varint,2,opt,name=cpu_t,json=cpuT,proto3" json:"cpu_t,omitempty"`
	Mem           uint64                 `protobuf:"varint,3,opt,name=mem,proto3" json:"mem,omitempty"`
	Labels        map[string]string      `protobuf:"bytes,4,rep,name=labels,proto3" json:"labels,omitempty" protobuf_key:"bytes,1,opt,name=key" protobuf_val:"bytes,2,opt,name=value"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *RegisterNodeRequest) Reset() {
	*x = RegisterNodeRequest{}
	mi := &file_proto_cluster_proto_msgTypes[5]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *RegisterNodeRequest) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*RegisterNodeRequest) ProtoMessage() {}

func (x *RegisterNodeRequest) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[5]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use RegisterNodeRequest.ProtoReflect.Descriptor instead.
func (*RegisterNodeRequest) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{5}
}

func (x *RegisterNodeRequest) GetAddr() string {
	if x != nil {
		return x.Addr
	}
	return ""
}

func (x *RegisterNodeRequest) GetCpuT() uint64 {
	if x != nil {
		return x.CpuT
	}
	return 0
}

func (x *RegisterNodeRequest) GetMem() uint64 {
	if x != nil {
		return x.Mem
	}
	return 0
}

func (x *RegisterNodeRequest) GetLabels() map[string]string {
	if x != nil {
		return x.Labels
	}
	return nil
}

type HeartbeatRequest struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	NodeId        string                 `protobuf:"bytes,1,opt,name=node_id,json=nodeId,proto3" json:"node_id,omitempty"`
	CpuT          uint64                 `protobuf:"varint,2,opt,name=cpu_t,json=cpuT,proto3" json:"cpu_t,omitempty"`
	Mem           uint64                 `protobuf:"varint,3,opt,name=mem,proto3" json:"mem,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *HeartbeatRequest) Reset() {
	*x = HeartbeatRequest{}
	mi := &file_proto_cluster_proto_msgTypes[6]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *HeartbeatRequest) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*HeartbeatRequest) ProtoMessage() {}

func (x *HeartbeatRequest) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[6]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use HeartbeatRequest.ProtoReflect.Descriptor instead.
func (*HeartbeatRequest) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{6}
}

func (x *HeartbeatRequest) GetNodeId() string {
	if x != nil {
		return x.NodeId
	}
	return ""
}

func (x *HeartbeatRequest) GetCpuT() uint64 {
	if x != nil {
		return x.CpuT
	}
	return 0
}

func (x *HeartbeatRequest) GetMem() uint64 {
	if x != nil {
		return x.Mem
	}
	return 0
}

type HeartbeatResponse struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Accepted      bool                   `protobuf:"varint,1,opt,name=accepted,proto3" json:"accepted,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *HeartbeatResponse) Reset() {
	*x = HeartbeatResponse{}
	mi := &file_proto_cluster_proto_msgTypes[7]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *HeartbeatResponse) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*HeartbeatResponse) ProtoMessage() {}

func (x *HeartbeatResponse) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[7]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use HeartbeatResponse.ProtoReflect.Descriptor instead.
func (*HeartbeatResponse) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{7}
}

func (x *HeartbeatResponse) GetAccepted() bool {
	if x != nil {
		return x.Accepted
	}
	return false
}

type NodeId struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	NodeId        string                 `protobuf:"bytes,1,opt,name=node_id,json=nodeId,proto3" json:"node_id,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *NodeId) Reset() {
	*x = NodeId{}
	mi := &file_proto_cluster_proto_msgTypes[8]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *NodeId) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*NodeId) ProtoMessage() {}

func (x *NodeId) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[8]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use NodeId.ProtoReflect.Descriptor instead.
func (*NodeId) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{8}
}

func (x *NodeId) GetNodeId() string {
	if x != nil {
		return x.NodeId
	}
	return ""
}

type ListNodesRequest struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *ListNodesRequest) Reset() {
	*x = ListNodesRequest{}
	mi := &file_proto_cluster_proto_msgTypes[9]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *ListNodesRequest) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*ListNodesRequest) ProtoMessage() {}

func (x *ListNodesRequest) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[9]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use ListNodesRequest.ProtoReflect.Descriptor instead.
func (*ListNodesRequest) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{9}
}

type ListNodesResponse struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Nodes         []*Node                `protobuf:"bytes,1,rep,name=nodes,proto3" json:"nodes,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *ListNodesResponse) Reset() {
	*x = ListNodesResponse{}
	mi := &file_proto_cluster_proto_msgTypes[10]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *ListNodesResponse) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*ListNodesResponse) ProtoMessage() {}

func (x *ListNodesResponse) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[10]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use ListNodesResponse.ProtoReflect.Descriptor instead.
func (*ListNodesResponse) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{10}
}

func (x *ListNodesResponse) GetNodes() []*Node {
	if x != nil {
		return x.Nodes
	}
	return nil
}

type Ack struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Success       bool                   `protobuf:"varint,1,opt,name=success,proto3" json:"success,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *Ack) Reset() {
	*x = Ack{}
	mi := &file_proto_cluster_proto_msgTypes[11]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *Ack) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*Ack) ProtoMessage() {}

func (x *Ack) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[11]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use Ack.ProtoReflect.Descriptor instead.
func (*Ack) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{11}
}

func (x *Ack) GetSuccess() bool {
	if x != nil {
		return x.Success
	}
	return false
}

type Pod struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Id            string                 `protobuf:"bytes,1,opt,name=id,proto3" json:"id,omitempty"`
	Name          string                 `protobuf:"bytes,2,opt,name=name,proto3" json:"name,omitempty"`
	Namespace     string                 `protobuf:"bytes,3,opt,name=namespace,proto3" json:"namespace,omitempty"`
	Spec          *PodSpec               `protobuf:"bytes,4,opt,name=spec,proto3" json:"spec,omitempty"`
	Status        *PodStatus             `protobuf:"bytes,5,opt,name=status,proto3" json:"status,omitempty"`
	Phase         string                 `protobuf:"bytes,6,opt,name=phase,proto3" json:"phase,omitempty"`
	NodeId        string                 `protobuf:"bytes,7,opt,name=node_id,json=nodeId,proto3" json:"node_id,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *Pod) Reset() {
	*x = Pod{}
	mi := &file_proto_cluster_proto_msgTypes[12]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *Pod) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*Pod) ProtoMessage() {}

func (x *Pod) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[12]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use Pod.ProtoReflect.Descriptor instead.
func (*Pod) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{12}
}

func (x *Pod) GetId() string {
	if x != nil {
		return x.Id
	}
	return ""
}

func (x *Pod) GetName() string {
	if x != nil {
		return x.Name
	}
	return ""
}

func (x *Pod) GetNamespace() string {
	if x != nil {
		return x.Namespace
	}
	return ""
}

func (x *Pod) GetSpec() *PodSpec {
	if x != nil {
		return x.Spec
	}
	return nil
}

func (x *Pod) GetStatus() *PodStatus {
	if x != nil {
		return x.Status
	}
	return nil
}

func (x *Pod) GetPhase() string {
	if x != nil {
		return x.Phase
	}
	return ""
}

func (x *Pod) GetNodeId() string {
	if x != nil {
		return x.NodeId
	}
	return ""
}

type PodSpec struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Containers    []*ContainerSpec       `protobuf:"bytes,1,rep,name=containers,proto3" json:"containers,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *PodSpec) Reset() {
	*x = PodSpec{}
	mi := &file_proto_cluster_proto_msgTypes[13]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *PodSpec) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*PodSpec) ProtoMessage() {}

func (x *PodSpec) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[13]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use PodSpec.ProtoReflect.Descriptor instead.
func (*PodSpec) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{13}
}

func (x *PodSpec) GetContainers() []*ContainerSpec {
	if x != nil {
		return x.Containers
	}
	return nil
}

type ContainerSpec struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Name          string                 `protobuf:"bytes,1,opt,name=name,proto3" json:"name,omitempty"`
	Image         string                 `protobuf:"bytes,2,opt,name=image,proto3" json:"image,omitempty"`
	Command       []string               `protobuf:"bytes,3,rep,name=command,proto3" json:"command,omitempty"`
	Args          []string               `protobuf:"bytes,4,rep,name=args,proto3" json:"args,omitempty"`
	CpuT          uint64                 `protobuf:"varint,5,opt,name=cpu_t,json=cpuT,proto3" json:"cpu_t,omitempty"`
	Mem           uint64                 `protobuf:"varint,6,opt,name=mem,proto3" json:"mem,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *ContainerSpec) Reset() {
	*x = ContainerSpec{}
	mi := &file_proto_cluster_proto_msgTypes[14]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *ContainerSpec) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*ContainerSpec) ProtoMessage() {}

func (x *ContainerSpec) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[14]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use ContainerSpec.ProtoReflect.Descriptor instead.
func (*ContainerSpec) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{14}
}

func (x *ContainerSpec) GetName() string {
	if x != nil {
		return x.Name
	}
	return ""
}

func (x *ContainerSpec) GetImage() string {
	if x != nil {
		return x.Image
	}
	return ""
}

func (x *ContainerSpec) GetCommand() []string {
	if x != nil {
		return x.Command
	}
	return nil
}

func (x *ContainerSpec) GetArgs() []string {
	if x != nil {
		return x.Args
	}
	return nil
}

func (x *ContainerSpec) GetCpuT() uint64 {
	if x != nil {
		return x.CpuT
	}
	return 0
}

func (x *ContainerSpec) GetMem() uint64 {
	if x != nil {
		return x.Mem
	}
	return 0
}

type PodStatus struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	PodId         string                 `protobuf:"bytes,1,opt,name=pod_id,json=podId,proto3" json:"pod_id,omitempty"`
	Phase         string                 `protobuf:"bytes,2,opt,name=phase,proto3" json:"phase,omitempty"`
	Mssg          string                 `protobuf:"bytes,3,opt,name=mssg,proto3" json:"mssg,omitempty"`
	Statuses      []*ContainerStatus     `protobuf:"bytes,4,rep,name=statuses,proto3" json:"statuses,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *PodStatus) Reset() {
	*x = PodStatus{}
	mi := &file_proto_cluster_proto_msgTypes[15]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *PodStatus) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*PodStatus) ProtoMessage() {}

func (x *PodStatus) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[15]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use PodStatus.ProtoReflect.Descriptor instead.
func (*PodStatus) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{15}
}

func (x *PodStatus) GetPodId() string {
	if x != nil {
		return x.PodId
	}
	return ""
}

func (x *PodStatus) GetPhase() string {
	if x != nil {
		return x.Phase
	}
	return ""
}

func (x *PodStatus) GetMssg() string {
	if x != nil {
		return x.Mssg
	}
	return ""
}

func (x *PodStatus) GetStatuses() []*ContainerStatus {
	if x != nil {
		return x.Statuses
	}
	return nil
}

type ContainerStatus struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Name          string                 `protobuf:"bytes,1,opt,name=name,proto3" json:"name,omitempty"`
	Ready         bool                   `protobuf:"varint,2,opt,name=ready,proto3" json:"ready,omitempty"`
	Ecode         int32                  `protobuf:"varint,3,opt,name=ecode,proto3" json:"ecode,omitempty"`
	Mssg          string                 `protobuf:"bytes,4,opt,name=mssg,proto3" json:"mssg,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *ContainerStatus) Reset() {
	*x = ContainerStatus{}
	mi := &file_proto_cluster_proto_msgTypes[16]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *ContainerStatus) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*ContainerStatus) ProtoMessage() {}

func (x *ContainerStatus) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[16]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use ContainerStatus.ProtoReflect.Descriptor instead.
func (*ContainerStatus) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{16}
}

func (x *ContainerStatus) GetName() string {
	if x != nil {
		return x.Name
	}
	return ""
}

func (x *ContainerStatus) GetReady() bool {
	if x != nil {
		return x.Ready
	}
	return false
}

func (x *ContainerStatus) GetEcode() int32 {
	if x != nil {
		return x.Ecode
	}
	return 0
}

func (x *ContainerStatus) GetMssg() string {
	if x != nil {
		return x.Mssg
	}
	return ""
}

type Node struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	Id            string                 `protobuf:"bytes,1,opt,name=id,proto3" json:"id,omitempty"`
	Addr          string                 `protobuf:"bytes,2,opt,name=addr,proto3" json:"addr,omitempty"`
	Cap           *Resources             `protobuf:"bytes,3,opt,name=cap,proto3" json:"cap,omitempty"`
	Availib       *Resources             `protobuf:"bytes,4,opt,name=availib,proto3" json:"availib,omitempty"`
	Status        string                 `protobuf:"bytes,5,opt,name=status,proto3" json:"status,omitempty"`
	Labels        map[string]string      `protobuf:"bytes,6,rep,name=labels,proto3" json:"labels,omitempty" protobuf_key:"bytes,1,opt,name=key" protobuf_val:"bytes,2,opt,name=value"`
	LastPing      int64                  `protobuf:"varint,7,opt,name=last_ping,json=lastPing,proto3" json:"last_ping,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *Node) Reset() {
	*x = Node{}
	mi := &file_proto_cluster_proto_msgTypes[17]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *Node) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*Node) ProtoMessage() {}

func (x *Node) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[17]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use Node.ProtoReflect.Descriptor instead.
func (*Node) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{17}
}

func (x *Node) GetId() string {
	if x != nil {
		return x.Id
	}
	return ""
}

func (x *Node) GetAddr() string {
	if x != nil {
		return x.Addr
	}
	return ""
}

func (x *Node) GetCap() *Resources {
	if x != nil {
		return x.Cap
	}
	return nil
}

func (x *Node) GetAvailib() *Resources {
	if x != nil {
		return x.Availib
	}
	return nil
}

func (x *Node) GetStatus() string {
	if x != nil {
		return x.Status
	}
	return ""
}

func (x *Node) GetLabels() map[string]string {
	if x != nil {
		return x.Labels
	}
	return nil
}

func (x *Node) GetLastPing() int64 {
	if x != nil {
		return x.LastPing
	}
	return 0
}

type Resources struct {
	state         protoimpl.MessageState `protogen:"open.v1"`
	CpuT          uint64                 `protobuf:"varint,1,opt,name=cpu_t,json=cpuT,proto3" json:"cpu_t,omitempty"`
	Mem           uint64                 `protobuf:"varint,2,opt,name=mem,proto3" json:"mem,omitempty"`
	unknownFields protoimpl.UnknownFields
	sizeCache     protoimpl.SizeCache
}

func (x *Resources) Reset() {
	*x = Resources{}
	mi := &file_proto_cluster_proto_msgTypes[18]
	ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
	ms.StoreMessageInfo(mi)
}

func (x *Resources) String() string {
	return protoimpl.X.MessageStringOf(x)
}

func (*Resources) ProtoMessage() {}

func (x *Resources) ProtoReflect() protoreflect.Message {
	mi := &file_proto_cluster_proto_msgTypes[18]
	if x != nil {
		ms := protoimpl.X.MessageStateOf(protoimpl.Pointer(x))
		if ms.LoadMessageInfo() == nil {
			ms.StoreMessageInfo(mi)
		}
		return ms
	}
	return mi.MessageOf(x)
}

// Deprecated: Use Resources.ProtoReflect.Descriptor instead.
func (*Resources) Descriptor() ([]byte, []int) {
	return file_proto_cluster_proto_rawDescGZIP(), []int{18}
}

func (x *Resources) GetCpuT() uint64 {
	if x != nil {
		return x.CpuT
	}
	return 0
}

func (x *Resources) GetMem() uint64 {
	if x != nil {
		return x.Mem
	}
	return 0
}

var File_proto_cluster_proto protoreflect.FileDescriptor

const file_proto_cluster_proto_rawDesc = "" +
	"\n" +
	"\x13proto/cluster.proto\x12\acluster\"|\n" +
	"\x10CreatePodRequest\x12\x12\n" +
	"\x04name\x18\x01 \x01(\tR\x04name\x12\x1c\n" +
	"\tnamespace\x18\x02 \x01(\tR\tnamespace\x126\n" +
	"\n" +
	"containers\x18\x03 \x03(\v2\x16.cluster.ContainerSpecR\n" +
	"containers\"\x1e\n" +
	"\x05PodId\x12\x15\n" +
	"\x06pod_id\x18\x01 \x01(\tR\x05podId\"-\n" +
	"\x11DeletePodResponse\x12\x18\n" +
	"\asuccess\x18\x01 \x01(\bR\asuccess\"/\n" +
	"\x0fListPodsRequest\x12\x1c\n" +
	"\tnamespace\x18\x01 \x01(\tR\tnamespace\"4\n" +
	"\x10ListPodsResponse\x12 \n" +
	"\x04pods\x18\x01 \x03(\v2\f.cluster.PodR\x04pods\"\xcd\x01\n" +
	"\x13RegisterNodeRequest\x12\x12\n" +
	"\x04addr\x18\x01 \x01(\tR\x04addr\x12\x13\n" +
	"\x05cpu_t\x18\x02 \x01(\x04R\x04cpuT\x12\x10\n" +
	"\x03mem\x18\x03 \x01(\x04R\x03mem\x12@\n" +
	"\x06labels\x18\x04 \x03(\v2(.cluster.RegisterNodeRequest.LabelsEntryR\x06labels\x1a9\n" +
	"\vLabelsEntry\x12\x10\n" +
	"\x03key\x18\x01 \x01(\tR\x03key\x12\x14\n" +
	"\x05value\x18\x02 \x01(\tR\x05value:\x028\x01\"R\n" +
	"\x10HeartbeatRequest\x12\x17\n" +
	"\anode_id\x18\x01 \x01(\tR\x06nodeId\x12\x13\n" +
	"\x05cpu_t\x18\x02 \x01(\x04R\x04cpuT\x12\x10\n" +
	"\x03mem\x18\x03 \x01(\x04R\x03mem\"/\n" +
	"\x11HeartbeatResponse\x12\x1a\n" +
	"\baccepted\x18\x01 \x01(\bR\baccepted\"!\n" +
	"\x06NodeId\x12\x17\n" +
	"\anode_id\x18\x01 \x01(\tR\x06nodeId\"\x12\n" +
	"\x10ListNodesRequest\"8\n" +
	"\x11ListNodesResponse\x12#\n" +
	"\x05nodes\x18\x01 \x03(\v2\r.cluster.NodeR\x05nodes\"\x1f\n" +
	"\x03Ack\x12\x18\n" +
	"\asuccess\x18\x01 \x01(\bR\asuccess\"\xc8\x01\n" +
	"\x03Pod\x12\x0e\n" +
	"\x02id\x18\x01 \x01(\tR\x02id\x12\x12\n" +
	"\x04name\x18\x02 \x01(\tR\x04name\x12\x1c\n" +
	"\tnamespace\x18\x03 \x01(\tR\tnamespace\x12$\n" +
	"\x04spec\x18\x04 \x01(\v2\x10.cluster.PodSpecR\x04spec\x12*\n" +
	"\x06status\x18\x05 \x01(\v2\x12.cluster.PodStatusR\x06status\x12\x14\n" +
	"\x05phase\x18\x06 \x01(\tR\x05phase\x12\x17\n" +
	"\anode_id\x18\a \x01(\tR\x06nodeId\"A\n" +
	"\aPodSpec\x126\n" +
	"\n" +
	"containers\x18\x01 \x03(\v2\x16.cluster.ContainerSpecR\n" +
	"containers\"\x8e\x01\n" +
	"\rContainerSpec\x12\x12\n" +
	"\x04name\x18\x01 \x01(\tR\x04name\x12\x14\n" +
	"\x05image\x18\x02 \x01(\tR\x05image\x12\x18\n" +
	"\acommand\x18\x03 \x03(\tR\acommand\x12\x12\n" +
	"\x04args\x18\x04 \x03(\tR\x04args\x12\x13\n" +
	"\x05cpu_t\x18\x05 \x01(\x04R\x04cpuT\x12\x10\n" +
	"\x03mem\x18\x06 \x01(\x04R\x03mem\"\x82\x01\n" +
	"\tPodStatus\x12\x15\n" +
	"\x06pod_id\x18\x01 \x01(\tR\x05podId\x12\x14\n" +
	"\x05phase\x18\x02 \x01(\tR\x05phase\x12\x12\n" +
	"\x04mssg\x18\x03 \x01(\tR\x04mssg\x124\n" +
	"\bstatuses\x18\x04 \x03(\v2\x18.cluster.ContainerStatusR\bstatuses\"e\n" +
	"\x0fContainerStatus\x12\x12\n" +
	"\x04name\x18\x01 \x01(\tR\x04name\x12\x14\n" +
	"\x05ready\x18\x02 \x01(\bR\x05ready\x12\x14\n" +
	"\x05ecode\x18\x03 \x01(\x05R\x05ecode\x12\x12\n" +
	"\x04mssg\x18\x04 \x01(\tR\x04mssg\"\xa1\x02\n" +
	"\x04Node\x12\x0e\n" +
	"\x02id\x18\x01 \x01(\tR\x02id\x12\x12\n" +
	"\x04addr\x18\x02 \x01(\tR\x04addr\x12$\n" +
	"\x03cap\x18\x03 \x01(\v2\x12.cluster.ResourcesR\x03cap\x12,\n" +
	"\aavailib\x18\x04 \x01(\v2\x12.cluster.ResourcesR\aavailib\x12\x16\n" +
	"\x06status\x18\x05 \x01(\tR\x06status\x121\n" +
	"\x06labels\x18\x06 \x03(\v2\x19.cluster.Node.LabelsEntryR\x06labels\x12\x1b\n" +
	"\tlast_ping\x18\a \x01(\x03R\blastPing\x1a9\n" +
	"\vLabelsEntry\x12\x10\n" +
	"\x03key\x18\x01 \x01(\tR\x03key\x12\x14\n" +
	"\x05value\x18\x02 \x01(\tR\x05value:\x028\x01\"2\n" +
	"\tResources\x12\x13\n" +
	"\x05cpu_t\x18\x01 \x01(\x04R\x04cpuT\x12\x10\n" +
	"\x03mem\x18\x02 \x01(\x04R\x03mem2\xc9\x03\n" +
	"\n" +
	"ClusterApi\x126\n" +
	"\tCreatePod\x12\x19.cluster.CreatePodRequest\x1a\x0e.cluster.PodId\x12&\n" +
	"\x06GetPod\x12\x0e.cluster.PodId\x1a\f.cluster.Pod\x127\n" +
	"\tDeletePod\x12\x0e.cluster.PodId\x1a\x1a.cluster.DeletePodResponse\x12?\n" +
	"\bListPods\x12\x18.cluster.ListPodsRequest\x1a\x19.cluster.ListPodsResponse\x12=\n" +
	"\fRegisterNode\x12\x1c.cluster.RegisterNodeRequest\x1a\x0f.cluster.NodeId\x12)\n" +
	"\aGetNode\x12\x0f.cluster.NodeId\x1a\r.cluster.Node\x12B\n" +
	"\tListNodes\x12\x19.cluster.ListNodesRequest\x1a\x1a.cluster.ListNodesResponse\x123\n" +
	"\x0fReportPodStatus\x12\x12.cluster.PodStatus\x1a\f.cluster.AckB\"Z github.com/IhitplayzYT/GoRPC/genb\x06proto3"

var (
	file_proto_cluster_proto_rawDescOnce sync.Once
	file_proto_cluster_proto_rawDescData []byte
)

func file_proto_cluster_proto_rawDescGZIP() []byte {
	file_proto_cluster_proto_rawDescOnce.Do(func() {
		file_proto_cluster_proto_rawDescData = protoimpl.X.CompressGZIP(unsafe.Slice(unsafe.StringData(file_proto_cluster_proto_rawDesc), len(file_proto_cluster_proto_rawDesc)))
	})
	return file_proto_cluster_proto_rawDescData
}

var file_proto_cluster_proto_msgTypes = make([]protoimpl.MessageInfo, 21)
var file_proto_cluster_proto_goTypes = []any{
	(*CreatePodRequest)(nil),    // 0: cluster.CreatePodRequest
	(*PodId)(nil),               // 1: cluster.PodId
	(*DeletePodResponse)(nil),   // 2: cluster.DeletePodResponse
	(*ListPodsRequest)(nil),     // 3: cluster.ListPodsRequest
	(*ListPodsResponse)(nil),    // 4: cluster.ListPodsResponse
	(*RegisterNodeRequest)(nil), // 5: cluster.RegisterNodeRequest
	(*HeartbeatRequest)(nil),    // 6: cluster.HeartbeatRequest
	(*HeartbeatResponse)(nil),   // 7: cluster.HeartbeatResponse
	(*NodeId)(nil),              // 8: cluster.NodeId
	(*ListNodesRequest)(nil),    // 9: cluster.ListNodesRequest
	(*ListNodesResponse)(nil),   // 10: cluster.ListNodesResponse
	(*Ack)(nil),                 // 11: cluster.Ack
	(*Pod)(nil),                 // 12: cluster.Pod
	(*PodSpec)(nil),             // 13: cluster.PodSpec
	(*ContainerSpec)(nil),       // 14: cluster.ContainerSpec
	(*PodStatus)(nil),           // 15: cluster.PodStatus
	(*ContainerStatus)(nil),     // 16: cluster.ContainerStatus
	(*Node)(nil),                // 17: cluster.Node
	(*Resources)(nil),           // 18: cluster.Resources
	nil,                         // 19: cluster.RegisterNodeRequest.LabelsEntry
	nil,                         // 20: cluster.Node.LabelsEntry
}
var file_proto_cluster_proto_depIdxs = []int32{
	14, // 0: cluster.CreatePodRequest.containers:type_name -> cluster.ContainerSpec
	12, // 1: cluster.ListPodsResponse.pods:type_name -> cluster.Pod
	19, // 2: cluster.RegisterNodeRequest.labels:type_name -> cluster.RegisterNodeRequest.LabelsEntry
	17, // 3: cluster.ListNodesResponse.nodes:type_name -> cluster.Node
	13, // 4: cluster.Pod.spec:type_name -> cluster.PodSpec
	15, // 5: cluster.Pod.status:type_name -> cluster.PodStatus
	14, // 6: cluster.PodSpec.containers:type_name -> cluster.ContainerSpec
	16, // 7: cluster.PodStatus.statuses:type_name -> cluster.ContainerStatus
	18, // 8: cluster.Node.cap:type_name -> cluster.Resources
	18, // 9: cluster.Node.availib:type_name -> cluster.Resources
	20, // 10: cluster.Node.labels:type_name -> cluster.Node.LabelsEntry
	0,  // 11: cluster.ClusterApi.CreatePod:input_type -> cluster.CreatePodRequest
	1,  // 12: cluster.ClusterApi.GetPod:input_type -> cluster.PodId
	1,  // 13: cluster.ClusterApi.DeletePod:input_type -> cluster.PodId
	3,  // 14: cluster.ClusterApi.ListPods:input_type -> cluster.ListPodsRequest
	5,  // 15: cluster.ClusterApi.RegisterNode:input_type -> cluster.RegisterNodeRequest
	8,  // 16: cluster.ClusterApi.GetNode:input_type -> cluster.NodeId
	9,  // 17: cluster.ClusterApi.ListNodes:input_type -> cluster.ListNodesRequest
	15, // 18: cluster.ClusterApi.ReportPodStatus:input_type -> cluster.PodStatus
	1,  // 19: cluster.ClusterApi.CreatePod:output_type -> cluster.PodId
	12, // 20: cluster.ClusterApi.GetPod:output_type -> cluster.Pod
	2,  // 21: cluster.ClusterApi.DeletePod:output_type -> cluster.DeletePodResponse
	4,  // 22: cluster.ClusterApi.ListPods:output_type -> cluster.ListPodsResponse
	8,  // 23: cluster.ClusterApi.RegisterNode:output_type -> cluster.NodeId
	17, // 24: cluster.ClusterApi.GetNode:output_type -> cluster.Node
	10, // 25: cluster.ClusterApi.ListNodes:output_type -> cluster.ListNodesResponse
	11, // 26: cluster.ClusterApi.ReportPodStatus:output_type -> cluster.Ack
	19, // [19:27] is the sub-list for method output_type
	11, // [11:19] is the sub-list for method input_type
	11, // [11:11] is the sub-list for extension type_name
	11, // [11:11] is the sub-list for extension extendee
	0,  // [0:11] is the sub-list for field type_name
}

func init() { file_proto_cluster_proto_init() }
func file_proto_cluster_proto_init() {
	if File_proto_cluster_proto != nil {
		return
	}
	type x struct{}
	out := protoimpl.TypeBuilder{
		File: protoimpl.DescBuilder{
			GoPackagePath: reflect.TypeOf(x{}).PkgPath(),
			RawDescriptor: unsafe.Slice(unsafe.StringData(file_proto_cluster_proto_rawDesc), len(file_proto_cluster_proto_rawDesc)),
			NumEnums:      0,
			NumMessages:   21,
			NumExtensions: 0,
			NumServices:   1,
		},
		GoTypes:           file_proto_cluster_proto_goTypes,
		DependencyIndexes: file_proto_cluster_proto_depIdxs,
		MessageInfos:      file_proto_cluster_proto_msgTypes,
	}.Build()
	File_proto_cluster_proto = out.File
	file_proto_cluster_proto_goTypes = nil
	file_proto_cluster_proto_depIdxs = nil
}
```

### `GoRPC/gen/cluster_grpc.pb.go`

- 14,716 bytes; 388 lines; SHA-256 `6e8a135a2d338517e39325cdada04647b9abdcc2844f37f48f57046e08152c0d`.

```go
// Code generated by protoc-gen-go-grpc. DO NOT EDIT.
// versions:
// - protoc-gen-go-grpc v1.6.2
// - protoc             v7.36.1
// source: proto/cluster.proto

package gen

import (
	context "context"

	grpc "google.golang.org/grpc"
	codes "google.golang.org/grpc/codes"
	status "google.golang.org/grpc/status"
)

// This is a compile-time assertion to ensure that this generated file
// is compatible with the grpc package it is being compiled against.
// Requires gRPC-Go v1.64.0 or later.
const _ = grpc.SupportPackageIsVersion9

const (
	ClusterApi_CreatePod_FullMethodName       = "/cluster.ClusterApi/CreatePod"
	ClusterApi_GetPod_FullMethodName          = "/cluster.ClusterApi/GetPod"
	ClusterApi_DeletePod_FullMethodName       = "/cluster.ClusterApi/DeletePod"
	ClusterApi_ListPods_FullMethodName        = "/cluster.ClusterApi/ListPods"
	ClusterApi_RegisterNode_FullMethodName    = "/cluster.ClusterApi/RegisterNode"
	ClusterApi_GetNode_FullMethodName         = "/cluster.ClusterApi/GetNode"
	ClusterApi_ListNodes_FullMethodName       = "/cluster.ClusterApi/ListNodes"
	ClusterApi_ReportPodStatus_FullMethodName = "/cluster.ClusterApi/ReportPodStatus"
)

// ClusterApiClient is the client API for ClusterApi service.
//
// For semantics around ctx use and closing/ending streaming RPCs, please refer to https://pkg.go.dev/google.golang.org/grpc/?tab=doc#ClientConn.NewStream.
type ClusterApiClient interface {
	CreatePod(ctx context.Context, in *CreatePodRequest, opts ...grpc.CallOption) (*PodId, error)
	GetPod(ctx context.Context, in *PodId, opts ...grpc.CallOption) (*Pod, error)
	DeletePod(ctx context.Context, in *PodId, opts ...grpc.CallOption) (*DeletePodResponse, error)
	ListPods(ctx context.Context, in *ListPodsRequest, opts ...grpc.CallOption) (*ListPodsResponse, error)
	RegisterNode(ctx context.Context, in *RegisterNodeRequest, opts ...grpc.CallOption) (*NodeId, error)
	GetNode(ctx context.Context, in *NodeId, opts ...grpc.CallOption) (*Node, error)
	ListNodes(ctx context.Context, in *ListNodesRequest, opts ...grpc.CallOption) (*ListNodesResponse, error)
	ReportPodStatus(ctx context.Context, in *PodStatus, opts ...grpc.CallOption) (*Ack, error)
}

type clusterApiClient struct {
	cc grpc.ClientConnInterface
}

func NewClusterApiClient(cc grpc.ClientConnInterface) ClusterApiClient {
	return &clusterApiClient{cc}
}

func (c *clusterApiClient) CreatePod(ctx context.Context, in *CreatePodRequest, opts ...grpc.CallOption) (*PodId, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(PodId)
	err := c.cc.Invoke(ctx, ClusterApi_CreatePod_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) GetPod(ctx context.Context, in *PodId, opts ...grpc.CallOption) (*Pod, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(Pod)
	err := c.cc.Invoke(ctx, ClusterApi_GetPod_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) DeletePod(ctx context.Context, in *PodId, opts ...grpc.CallOption) (*DeletePodResponse, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(DeletePodResponse)
	err := c.cc.Invoke(ctx, ClusterApi_DeletePod_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) ListPods(ctx context.Context, in *ListPodsRequest, opts ...grpc.CallOption) (*ListPodsResponse, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(ListPodsResponse)
	err := c.cc.Invoke(ctx, ClusterApi_ListPods_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) RegisterNode(ctx context.Context, in *RegisterNodeRequest, opts ...grpc.CallOption) (*NodeId, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(NodeId)
	err := c.cc.Invoke(ctx, ClusterApi_RegisterNode_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) GetNode(ctx context.Context, in *NodeId, opts ...grpc.CallOption) (*Node, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(Node)
	err := c.cc.Invoke(ctx, ClusterApi_GetNode_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) ListNodes(ctx context.Context, in *ListNodesRequest, opts ...grpc.CallOption) (*ListNodesResponse, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(ListNodesResponse)
	err := c.cc.Invoke(ctx, ClusterApi_ListNodes_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

func (c *clusterApiClient) ReportPodStatus(ctx context.Context, in *PodStatus, opts ...grpc.CallOption) (*Ack, error) {
	cOpts := append([]grpc.CallOption{grpc.StaticMethod()}, opts...)
	out := new(Ack)
	err := c.cc.Invoke(ctx, ClusterApi_ReportPodStatus_FullMethodName, in, out, cOpts...)
	if err != nil {
		return nil, err
	}
	return out, nil
}

// ClusterApiServer is the server API for ClusterApi service.
// All implementations must embed UnimplementedClusterApiServer
// for forward compatibility.
type ClusterApiServer interface {
	CreatePod(context.Context, *CreatePodRequest) (*PodId, error)
	GetPod(context.Context, *PodId) (*Pod, error)
	DeletePod(context.Context, *PodId) (*DeletePodResponse, error)
	ListPods(context.Context, *ListPodsRequest) (*ListPodsResponse, error)
	RegisterNode(context.Context, *RegisterNodeRequest) (*NodeId, error)
	GetNode(context.Context, *NodeId) (*Node, error)
	ListNodes(context.Context, *ListNodesRequest) (*ListNodesResponse, error)
	ReportPodStatus(context.Context, *PodStatus) (*Ack, error)
	mustEmbedUnimplementedClusterApiServer()
}

// UnimplementedClusterApiServer must be embedded to have
// forward compatible implementations.
//
// NOTE: this should be embedded by value instead of pointer to avoid a nil
// pointer dereference when methods are called.
type UnimplementedClusterApiServer struct{}

func (UnimplementedClusterApiServer) CreatePod(context.Context, *CreatePodRequest) (*PodId, error) {
	return nil, status.Error(codes.Unimplemented, "method CreatePod not implemented")
}
func (UnimplementedClusterApiServer) GetPod(context.Context, *PodId) (*Pod, error) {
	return nil, status.Error(codes.Unimplemented, "method GetPod not implemented")
}
func (UnimplementedClusterApiServer) DeletePod(context.Context, *PodId) (*DeletePodResponse, error) {
	return nil, status.Error(codes.Unimplemented, "method DeletePod not implemented")
}
func (UnimplementedClusterApiServer) ListPods(context.Context, *ListPodsRequest) (*ListPodsResponse, error) {
	return nil, status.Error(codes.Unimplemented, "method ListPods not implemented")
}
func (UnimplementedClusterApiServer) RegisterNode(context.Context, *RegisterNodeRequest) (*NodeId, error) {
	return nil, status.Error(codes.Unimplemented, "method RegisterNode not implemented")
}
func (UnimplementedClusterApiServer) GetNode(context.Context, *NodeId) (*Node, error) {
	return nil, status.Error(codes.Unimplemented, "method GetNode not implemented")
}
func (UnimplementedClusterApiServer) ListNodes(context.Context, *ListNodesRequest) (*ListNodesResponse, error) {
	return nil, status.Error(codes.Unimplemented, "method ListNodes not implemented")
}
func (UnimplementedClusterApiServer) ReportPodStatus(context.Context, *PodStatus) (*Ack, error) {
	return nil, status.Error(codes.Unimplemented, "method ReportPodStatus not implemented")
}
func (UnimplementedClusterApiServer) mustEmbedUnimplementedClusterApiServer() {}
func (UnimplementedClusterApiServer) testEmbeddedByValue()                    {}

// UnsafeClusterApiServer may be embedded to opt out of forward compatibility for this service.
// Use of this interface is not recommended, as added methods to ClusterApiServer will
// result in compilation errors.
type UnsafeClusterApiServer interface {
	mustEmbedUnimplementedClusterApiServer()
}

func RegisterClusterApiServer(s grpc.ServiceRegistrar, srv ClusterApiServer) {
	// If the following call panics, it indicates UnimplementedClusterApiServer was
	// embedded by pointer and is nil.  This will cause panics if an
	// unimplemented method is ever invoked, so we test this at initialization
	// time to prevent it from happening at runtime later due to I/O.
	if t, ok := srv.(interface{ testEmbeddedByValue() }); ok {
		t.testEmbeddedByValue()
	}
	s.RegisterService(&ClusterApi_ServiceDesc, srv)
}

func _ClusterApi_CreatePod_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(CreatePodRequest)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).CreatePod(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_CreatePod_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).CreatePod(ctx, req.(*CreatePodRequest))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_GetPod_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(PodId)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).GetPod(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_GetPod_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).GetPod(ctx, req.(*PodId))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_DeletePod_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(PodId)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).DeletePod(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_DeletePod_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).DeletePod(ctx, req.(*PodId))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_ListPods_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(ListPodsRequest)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).ListPods(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_ListPods_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).ListPods(ctx, req.(*ListPodsRequest))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_RegisterNode_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(RegisterNodeRequest)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).RegisterNode(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_RegisterNode_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).RegisterNode(ctx, req.(*RegisterNodeRequest))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_GetNode_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(NodeId)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).GetNode(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_GetNode_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).GetNode(ctx, req.(*NodeId))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_ListNodes_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(ListNodesRequest)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).ListNodes(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_ListNodes_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).ListNodes(ctx, req.(*ListNodesRequest))
	}
	return interceptor(ctx, in, info, handler)
}

func _ClusterApi_ReportPodStatus_Handler(srv interface{}, ctx context.Context, dec func(interface{}) error, interceptor grpc.UnaryServerInterceptor) (interface{}, error) {
	in := new(PodStatus)
	if err := dec(in); err != nil {
		return nil, err
	}
	if interceptor == nil {
		return srv.(ClusterApiServer).ReportPodStatus(ctx, in)
	}
	info := &grpc.UnaryServerInfo{
		Server:     srv,
		FullMethod: ClusterApi_ReportPodStatus_FullMethodName,
	}
	handler := func(ctx context.Context, req interface{}) (interface{}, error) {
		return srv.(ClusterApiServer).ReportPodStatus(ctx, req.(*PodStatus))
	}
	return interceptor(ctx, in, info, handler)
}

// ClusterApi_ServiceDesc is the grpc.ServiceDesc for ClusterApi service.
// It's only intended for direct use with grpc.RegisterService,
// and not to be introspected or modified (even as a copy)
var ClusterApi_ServiceDesc = grpc.ServiceDesc{
	ServiceName: "cluster.ClusterApi",
	HandlerType: (*ClusterApiServer)(nil),
	Methods: []grpc.MethodDesc{
		{
			MethodName: "CreatePod",
			Handler:    _ClusterApi_CreatePod_Handler,
		},
		{
			MethodName: "GetPod",
			Handler:    _ClusterApi_GetPod_Handler,
		},
		{
			MethodName: "DeletePod",
			Handler:    _ClusterApi_DeletePod_Handler,
		},
		{
			MethodName: "ListPods",
			Handler:    _ClusterApi_ListPods_Handler,
		},
		{
			MethodName: "RegisterNode",
			Handler:    _ClusterApi_RegisterNode_Handler,
		},
		{
			MethodName: "GetNode",
			Handler:    _ClusterApi_GetNode_Handler,
		},
		{
			MethodName: "ListNodes",
			Handler:    _ClusterApi_ListNodes_Handler,
		},
		{
			MethodName: "ReportPodStatus",
			Handler:    _ClusterApi_ReportPodStatus_Handler,
		},
	},
	Streams:  []grpc.StreamDesc{},
	Metadata: "proto/cluster.proto",
}
```

### `GoRPC/go.mod`

- 358 bytes; 12 lines; SHA-256 `01cc7e7cc24296fbd18a536d902209656f40d83572f3110bfda08cc22951b511`.

```mod
module github.com/IhitplayzYT/GoRPC

go 1.26.5

require (
	golang.org/x/net v0.57.0 // indirect
	golang.org/x/sys v0.47.0 // indirect
	golang.org/x/text v0.40.0 // indirect
	google.golang.org/genproto/googleapis/rpc v0.0.0-20260706201446-f0a921348800 // indirect
	google.golang.org/grpc v1.84.0 // indirect
	google.golang.org/protobuf v1.36.12 // indirect
)
```

### `GoRPC/internal/client/client.go`

- 2,211 bytes; 64 lines; SHA-256 `2b99bdbbd0e005ac08ac600263a4adc2edeab78768983f57d8692d7e4f3040b5`.

```go
package client

import (
	"context"
	"fmt"
	"time"

	"github.com/IhitplayzYT/GoRPC/gen"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)

type ClusterClient struct {
	conn   *grpc.ClientConn
	client gen.ClusterApiClient
}

func New(addr string) (*ClusterClient, error) {
	conn, err := grpc.NewClient(addr, grpc.WithTransportCredentials(insecure.NewCredentials())) // No TLS
	if err != nil {
		return nil, fmt.Errorf("Failed to connect to server: %w", err)
	}
	return &ClusterClient{conn:conn,client:gen.NewClusterApiClient(conn)}, nil
}

func (c *ClusterClient) Close() error {
	return c.conn.Close()
}

func (c *ClusterClient) CreatePod(ctx context.Context, name, namespace string, containers []*gen.ContainerSpec) (*gen.PodId, error) {
	return c.client.CreatePod(ctx,&gen.CreatePodRequest{Name:name,Namespace:namespace,Containers:containers})
}

func (c *ClusterClient) GetPod(ctx context.Context, podID string) (*gen.Pod, error) {
	return c.client.GetPod(ctx,&gen.PodId{PodId:podID})
}

func (c *ClusterClient) DeletePod(ctx context.Context, podID string) (*gen.DeletePodResponse, error) {
	return c.client.DeletePod(ctx,&gen.PodId{PodId:podID})
}

func (c *ClusterClient) ListPods(ctx context.Context, namespace string) (*gen.ListPodsResponse, error) {
	return c.client.ListPods(ctx,&gen.ListPodsRequest{Namespace:namespace})
}

func (c *ClusterClient) RegisterNode(ctx context.Context, addr string, cpu, mem uint64, labels map[string]string) (*gen.NodeId, error) {
	return c.client.RegisterNode(ctx,&gen.RegisterNodeRequest{Addr:addr,CpuT:cpu,Mem:mem,Labels:labels})
}

func (c *ClusterClient) GetNode(ctx context.Context, nodeID string) (*gen.Node, error) {
	return c.client.GetNode(ctx,&gen.NodeId{NodeId:nodeID})
}

func (c *ClusterClient) ListNodes(ctx context.Context) (*gen.ListNodesResponse, error) {
	return c.client.ListNodes(ctx,&gen.ListNodesRequest{})
}

func (c *ClusterClient) ReportPodStatus(ctx context.Context, status *gen.PodStatus) (*gen.Ack, error) {
	return c.client.ReportPodStatus(ctx, status)
}

func (c *ClusterClient) WithTimeout(timeout time.Duration) (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), timeout)
}
```

### `GoRPC/LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `b85a8c19ec49f85551aac9c6cf171b609636d734f7cb1fe79fc30bc8e185f1fb`.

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

GoRPC :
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

    GoRPC Copyright (C) 2026 Ihit R Acharya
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

### `GoRPC/Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `GoRPC/proto/cluster.proto`

- 2,085 bytes; 111 lines; SHA-256 `66983e71022c4bb12a552896f79e1ae335de55f47a6956bbeca5a1be6cd89d14`.

```proto
syntax = "proto3";

package cluster;

option go_package = "github.com/IhitplayzYT/GoRPC/gen";

service ClusterApi {
    rpc CreatePod(CreatePodRequest) returns (PodId);
    rpc GetPod(PodId) returns (Pod);
    rpc DeletePod(PodId) returns (DeletePodResponse);
    rpc ListPods(ListPodsRequest) returns (ListPodsResponse);
    rpc RegisterNode(RegisterNodeRequest) returns (NodeId);
    rpc GetNode(NodeId) returns (Node);
    rpc ListNodes(ListNodesRequest) returns (ListNodesResponse);
    rpc ReportPodStatus(PodStatus) returns (Ack);
}

message CreatePodRequest {
    string name = 1;
    string namespace = 2;
    repeated ContainerSpec containers = 3;
}

message PodId{
    string pod_id = 1;
}

message DeletePodResponse {
    bool success = 1;
}

message ListPodsRequest {
    string namespace = 1;
}

message ListPodsResponse {
    repeated Pod pods = 1;
}

message RegisterNodeRequest {
    string addr = 1;
    uint64 cpu_t = 2;
    uint64 mem = 3;
    map<string, string> labels = 4;
}

message NodeId{
    string node_id = 1;
}

message ListNodesRequest {}

message ListNodesResponse {
    repeated Node nodes = 1;
}

message Ack {
    bool success = 1;
}

message Pod {
    string id = 1;
    string name = 2;
    string namespace = 3;
    PodSpec spec = 4;
    PodStatus status = 5;
    string phase = 6;
    string node_id = 7;
}

message PodSpec {
    repeated ContainerSpec containers = 1;
}

message ContainerSpec {
    string name = 1;
    string image = 2;
    repeated string command = 3;
    repeated string args = 4;
    uint64 cpu_t = 5;
    uint64 mem = 6;
}

message PodStatus {
    string pod_id = 1;
    string phase = 2;
    string mssg = 3;
    repeated ContainerStatus statuses = 4;
}

message ContainerStatus {
    string name = 1;
    bool ready = 2;
    int32 ecode = 3;
    string mssg = 4;
}

message Node {
    string id = 1;
    string addr = 2;
    Resources cap = 3;
    Resources availib = 4;
    string status = 5;
    map<string, string> labels = 6;
    int64 last_ping = 7;
}

message Resources {
    uint64 cpu_t = 1;
    uint64 mem = 2;
}
```

### `GoRPC/README.md`

- 2,122 bytes; 114 lines; SHA-256 `d5af7b7da37f12c3c29f19836942d6d323fe1d5590ee4aeed17d0c74e8c1276c`.

````md
# GoRPC - KubeR CLI Tool

GoRPC is a command-line interface for interacting with KubeR, a tiny Kubernetes implementation. It uses gRPC to communicate with the KubeR control plane.

## Building

```bash
go build -o kuberctl cmd/*
```

## Usage

```bash
./kuberctl [global flags] <resource> <action> [flags]
```

### Global Flags

- `-server string`: gRPC server address (default "[::1]:50051")

### Resources

#### Pod Commands

**Create a pod:**
```bash
./kuberctl pod create <name> --image <image> [flags]
```

Flags:
- `-namespace string`: Namespace for the pod (default "default")
- `-image string`: Container image (required)
- `-cpu uint`: CPU units in millicores (default 1000)
- `-memory uint`: Memory in MB (default 512)

Example:
```bash
./kuberctl pod create my-pod --image nginx --cpu 2000 --memory 1024
```

**List pods:**
```bash
./kuberctl pod list [--namespace <namespace>]
```

**Get pod details:**
```bash
./kuberctl pod get <pod-id>
```

**Delete a pod:**
```bash
./kuberctl pod delete <pod-id>
```

#### Node Commands

**Register a node:**
```bash
./kuberctl node register <addr> [flags]
```

Flags:
- `-cpu uint`: CPU units in millicores (default 1000)
- `-memory uint`: Memory in MB (default 512)

Example:
```bash
./kuberctl node register 192.168.1.100:50052 --cpu 4000 --memory 8192
```

**List nodes:**
```bash
./kuberctl node list
```

**Get node details:**
```bash
./kuberctl node get <node-id>
```

## Protocol Buffer Compilation

To regenerate the protobuf code:

```bash
protoc \
  --go_out=. \
  --go_opt=paths=source_relative \
  --go-grpc_out=. \
  --go-grpc_opt=paths=source_relative \
  proto/cluster.proto
```

Or use the provided compile command:
```bash
./compile_command
```

## Requirements
- Go 1.26.5 or later
- gRPC server (KubeR) running on the specified address

## Connection

The CLI connects to the KubeR gRPC server using insecure credentials by default. Ensure the KubeR server is running before using the CLI.

Default server address: `[::1]:50051`

You can specify a different server using the `-server` flag:

```bash
./kuberctl -server 192.168.1.100:50051 pod list
```
````

### `KubeR/build.rs`

- 182 bytes; 4 lines; SHA-256 `27a465a344aaff8ef2ee12ca1c24d92221cfe01275c09a9edb69ba5f15718701`.

```rust
// Tonici auto compile of protobuff 
fn main() {
    tonic_build::configure().build_server(true).compile(&["proto/cluster.proto"], &["proto/"]).expect("Failed to compile protos");
}
```

### `KubeR/Cargo.toml`

- 433 bytes; 18 lines; SHA-256 `4f33b3bac4dc26ffb6890f1fafab080de12b6bd19ff72cc5950279ec52bcf27c`.

```toml
[package]
name = "kuber"
version = "0.1.0"
edition = "2021"

[dependencies]
tonic = "0.11"
prost = "0.12"
tokio = { version = "1.35", features = ["full"] }
sqlx = { version = "0.7", features = ["runtime-tokio", "mysql", "chrono"] }
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
chrono = "0.4"
thiserror = "1.0"
uuid = { version = "1.6", features = ["v4", "serde"] }

[build-dependencies]
tonic-build = "0.11"
```

### `KubeR/docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `KubeR/LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `68817f9a43cbf72b8bde070cbc1495bd7961f97830f92bdaf3d196bbf0e5c7df`.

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

KubeR :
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

    KubeR Copyright (C) 2026 Ihit R Acharya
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

### `KubeR/Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `KubeR/PLAN.md`

- 16,125 bytes; 638 lines; SHA-256 `840b2d46b97dd7f9044f5426871beabee6d1af43228812533adc44fec00e1e27`.

````md
# KubeR Implementation Plan
### Architecture

```
                 ┌───────────────────────────┐
                 │       API Server          │
                 │                           │
                 │  Resource API             │
                 │  Auth                     │
                 │  Validation               │
                 │  Watch/Event system       │
                 └─────────────┬─────────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
                ▼              ▼              ▼
          ┌──────────┐   ┌───────────┐  ┌────────────┐
          │Scheduler │   │Controller │  │State Store │
          └────┬─────┘   │ Manager   │  │            │
               │         └─────┬─────┘  │ Mysql      │
               │               │        └────────────┘
               |               |             |
               └───────────────┼──────────────
                               │
                              gRPC
                 ┌─────────────┼─────────────┐
                 ▼             ▼             ▼
           ┌──────────┐  ┌──────────┐  ┌──────────┐
           │  Node A  │  │  Node B  │  │  Node C  │
           │  Agent   │  │  Agent   │  │  Agent   │
           └────┬─────┘  └────┬─────┘  └────┬─────┘
                │              │              │
             runtime        runtime        runtime
                │              │              │
              Pod A          Pod B          Pod C
```

### Scope (V1)

**Included:**
- Nodes
- Workloads (Pods)
- Scheduling
- Containers/processes
- Desired state reconciliation
- Health checking
- Node failure detection
- gRPC communication
- Logs
- Resource accounting
- Basic networking (host network)

## Phase 0: Architecture and Workspace Setup

### Objectives
- Define cluster architecture
- Define resource model
- Define Pod model
- Define Node model
- Define lifecycle states
- Define desired/actual state semantics
- Define gRPC boundaries
- Define protobuf messages
- Create Cargo workspace

### Tasks

#### 0.1 Define Core Data Models

**Node Model:**
```rust
struct Node {
    id: NodeId,
    address: SocketAddr,
    capacity: Resources,
    allocatable: Resources,
    status: NodeStatus,
    conditions: Vec<NodeCondition>,
    labels: HashMap<String, String>,
    last_heartbeat: Instant,
}

struct Resources {
    cpu_millis: u64,
    memory_bytes: u64,
}

enum NodeStatus {
    Unknown,
    Ready,
    NotReady,
}
```

**Pod Model:**
```rust
struct Pod {
    id: PodId,
    name: String,
    namespace: String,
    spec: PodSpec,
    status: PodStatus,
    phase: PodPhase,
    node_id: Option<NodeId>,
}

struct PodSpec {
    containers: Vec<ContainerSpec>,
}

struct ContainerSpec {
    name: String,
    image: String,
    command: Vec<String>,
    args: Vec<String>,
    resources: Resources,
}

enum PodPhase {
    Pending,
    Scheduled,
    Starting,
    Running,
    Succeeded,
    Failed,
    Terminating,
    Terminated,
}
```


#### 0.2 Define Trait Interfaces
**Scheduler:**
```rust
trait Scheduler {
    async fn schedule(&self, pod: &Pod, nodes: &[Node]) -> Result<Option<NodeId>>;
}
```

**Runtime:**
```rust
trait Runtime {
    async fn start(&self, workload: &Workload) -> Result<WorkloadId>;
    async fn stop(&self, id: WorkloadId) -> Result<()>;
    async fn status(&self, id: WorkloadId) -> Result<WorkloadStatus>;
    async fn logs(&self, id: WorkloadId) -> Result<Vec<String>>;
}
```

**StateStore:**
```rust
trait StateStore {
    async fn get_node(&self, id: &NodeId) -> Result<Option<Node>>;
    async fn put_node(&self, node: &Node) -> Result<()>;
    async fn delete_node(&self, id: &NodeId) -> Result<()>;
    async fn list_nodes(&self) -> Result<Vec<Node>>;

    async fn get_pod(&self, id: &PodId) -> Result<Option<Pod>>;
    async fn put_pod(&self, pod: &Pod) -> Result<()>;
    async fn delete_pod(&self, id: &PodId) -> Result<()>;
    async fn list_pods(&self) -> Result<Vec<Pod>>;
}
```

## Phase 1: gRPC Foundation

### Objectives
- Configure tonic/prost
- Create proto files
- Generate Rust bindings
- Implement API server skeleton
- Add request/error handling
- Add deadlines
- Add health service
- Add reflection

### Tasks

#### 1.1 Setup Protobuf Tooling
- Install protoc compiler
- Add tonic, prost, tonic-build dependencies
- Configure build.rs for proto compilation

#### 1.2 Define Protobuf Services

**cluster.proto:**
```protobuf
service ClusterApi {
    rpc CreatePod(CreatePodRequest) returns (CreatePodResponse);
    rpc GetPod(GetPodRequest) returns (Pod);
    rpc DeletePod(DeletePodRequest) returns (DeletePodResponse);
    rpc ListPods(ListPodsRequest) returns (ListPodsResponse);
    rpc WatchPods(WatchPodsRequest) returns (stream PodEvent);
    rpc RegisterNode(RegisterNodeRequest) returns (RegisterNodeResponse);
    rpc Heartbeat(HeartbeatRequest) returns (HeartbeatResponse);
    rpc GetNode(GetNodeRequest) returns (Node);
    rpc ListNodes(ListNodesRequest) returns (ListNodesResponse);
    rpc ReportPodStatus(PodStatus) returns (Ack);
}
```

**node.proto:**
```protobuf
service NodeAgent {
    rpc StartPod(StartPodRequest) returns (StartPodResponse);
    rpc StopPod(StopPodRequest) returns (StopPodResponse);
    rpc GetPodStatus(GetPodStatusRequest) returns (PodStatus);
    rpc StreamLogs(StreamLogsRequest) returns (stream LogLine);
    rpc StreamMetrics(StreamMetricsRequest) returns (stream Metric);
}
```

#### 1.3 Implement API Server
- Create tonic-based API server
- Implement unary RPC handlers
- Add error handling with thiserror
- Add request validation

#### 1.4 Implement Health Service
- Use tonic-health for health checks
- Implement serving status checks
- Add health check endpoint

## Phase 2: State Store

### Objectives
- Implement State trait
- Implement Node storage
- Implement Pod storage
- Implement Assignment storage
- Implement Event storage
- Add CRUD operations
- Add atomic state updates
- Add state recovery after restart

#### 2.2 Implement Node Storage
- Add indexing for status queries
- Add heartbeat timestamp tracking

#### 2.3 Implement Pod Storage
- Add indexing for phase queries
- Add node assignment indexing

#### 2.4 Implement Assignment Storage
- Track pod → node and node → pods mappings

#### 2.5 Implement Event Storage
- Add event retention policy


## Phase 3: Node Agent

### Objectives
- Implement node registration
- Implement node ID generation
- Implement node metadata
- Implement heartbeat mechanism
- Implement node status tracking
- Implement resource discovery
- Implement gRPC NodeAgent service
- Implement process spawning
- Implement process termination
- Implement process monitoring
- Implement exit code reporting
- Implement stdout/stderr capture

### Tasks

#### 3.1 Node Registration
- Collect node metadata (hostname, IP, resources)
- Implement RegisterNode RPC
- Store node in state store
- Initialize node as Ready

#### 3.2 Heartbeat Mechanism
- Implement periodic heartbeat (2s interval)
- Send Heartbeat RPC to API server
- Update last_heartbeat timestamp
- Handle heartbeat failures with retry

#### 3.3 Resource Discovery
- Detect CPU capacity (cores)
- Detect memory capacity
- Calculate allocatable resources
- Report resources in heartbeat

#### 3.4 Implement NodeAgent Service
- Implement StartPod RPC
- Implement StopPod RPC
- Implement GetPodStatus RPC
- Implement StreamLogs RPC (streaming)
- Implement StreamMetrics RPC (streaming)

#### 3.5 Process Runtime (V1)
- Use tokio::process::Command for process spawning
- Implement process lifecycle management
- Track running processes in memory
- Handle process termination

## Phase 4: Scheduler

### Objectives
- Watch for Pending Pods
- Obtain Ready Nodes
- Implement resource filtering
- Implement CPU constraints
- Implement memory constraints
- Implement node selection
- Persist assignment
- Report scheduling event

### Tasks

#### 4.1 Pod Watcher
- Watch for Pods with phase=Pending
- Subscribe to pod state changes
- Queue pods for scheduling

#### 4.2 Node Filtering
- Filter nodes by status (Ready only)
- Filter by resource availability (CPU, memory)
- Implement taint/toleration support (skeleton)

#### 4.3 Resource Filtering
- Check CPU capacity vs pod request
- Check memory capacity vs pod request
- Calculate remaining resources
- Filter out nodes that can't fit pod

#### 4.4 Node Selection (V1: First-Fit)

#### 4.5 Assignment Persistence

#### 4.6 Scheduling Event
- Emit event on successful scheduling
- Include pod ID, node ID, timestamp
- Store in event store

## Phase 5: Reconciliation Controllers

### Objectives
- Implement controller loop
- Implement Pod controller
- Implement desired state tracking
- Implement actual state tracking
- Implement state diff
- Implement retry mechanism
- Implement idempotent operations
- Implement backoff

### Tasks

#### 5.1 Controller Framework
- Create generic controller trait
- Implement controller loop with interval
- Add shutdown signal handling
- Add error handling and retry

#### 5.2 Pod Controller
- Watch pod state changes
- Compare desired vs actual state
- Trigger actions on state mismatch

#### 5.3 Desired vs Actual State
- Desired: Pod spec from user
- Actual: Pod status from node agent
- Detect: Scheduled but not Running
- Detect: Failed pods

#### 5.4 State Diff
- Calculate difference between desired and actual
- Identify missing pods
- Identify failed pods
- Identify orphaned pods

#### 5.5 Retry Mechanism
- Implement exponential backoff
- Add max retry limit
- Add retry counter

#### 5.6 Idempotency
- Ensure operations are idempotent
- Use version numbers/optimistic locking
- Handle duplicate operations gracefully

## Phase 6: Replica Controller

### Objectives
- Implement desired replica count
- Implement create missing replicas
- Implement remove excess replicas
- Implement failed pod replacement
- Implement rolling replacement

### Tasks

#### 6.1 Define Workload/Deployment Model
```rust
struct Deployment {
    id: DeploymentId,
    name: String,
    replicas: u32,
    pod_spec: PodSpec,
    status: DeploymentStatus,
}
```

#### 6.2 Replica Counting
- Count running pods for deployment
- Count desired replicas
- Calculate difference

#### 6.3 Create Missing Replicas
- When actual < desired
- Create new pods from pod_spec
- Assign unique names/IDs
- Submit to scheduler

#### 6.4 Remove Excess Replicas
- When actual > desired
- Select pods for deletion (youngest first)
- Delete pods gracefully
- Wait for termination

#### 6.5 Failed Pod Replacement
- Detect failed pods
- Create replacement pod
- Update deployment status

#### 6.6 Rolling Update (Skeleton)
- Define update strategy
- Implement gradual rollout
- Implement rollback capability

## Phase 7: Failure Detection

### Objectives
- Implement heartbeat timeout
- Implement Node Ready/NotReady transitions
- Implement node failure event
- Implement pod orphan detection
- Implement pod rescheduling
- Implement controller retry
- Handle network failures
- Handle API server restart recovery
- Handle node-agent restart recovery

## Phase 8: Watch API and Event Streaming

### Objectives
- Implement WatchPods streaming RPC
- Implement event bus
- Implement gRPC streaming

### Tasks

#### 8.1 Event Bus
- Create in-memory event bus
- Implement pub/sub pattern
- Support multiple subscribers
- Use channels for communication

#### 8.2 Event Streaming
- Emit events on state changes
- Buffer events for subscribers
- Handle slow consumers

#### 8.3 WatchPods Implementation
- Implement streaming RPC
- Send pod events to client
- Filter events by type
- Handle client disconnection

## Phase 9: Services and Networking

### Objectives
- Implement Pod IP assignment
- Implement pod network (host network initially)
- Implement Service object
- Implement service discovery
- Implement endpoint tracking
- Implement load balancing
- Implement round robin
- Implement health-aware routing

### Tasks

#### 9.1 Pod Networking (V1: Host Network)
#### 9.2 Service Model
```rust
struct Service {
    id: ServiceId,
    name: String,
    selector: HashMap<String, String>,
    ports: Vec<ServicePort>,
    endpoints: Vec<Endpoint>,
}
```

#### 9.3 Endpoint Tracking

#### 9.4 Service Discovery
- Implement service lookup
- Resolve service name to endpoints
- Cache endpoint mappings

#### 9.5 Load Balancing
- Implement round-robin selection
- Implement health-aware routing
- Skip unhealthy endpoints

#### 9.6 Service Proxy
- Implement simple TCP proxy
- Forward traffic to endpoints
- Handle connection failures

## Phase 10: Logs and Exec

### Objectives
- Implement stdout streaming
- Implement stderr streaming
- Implement log retrieval
- Implement log following
- Implement process stdin
- Implement process stdout/stderr
- Implement interactive exec

## Phase 11: Container Runtime

### Objectives
- Implement OCI image pull
- Implement image cache
- Implement container runtime abstraction
- Implement namespaces
- Implement cgroups
- Implement filesystem isolation
- Implement network namespace
- Implement process isolation

### Tasks

#### 11.1 Runtime Abstraction
- Define Runtime trait (already defined in Phase 0)
- Implement ProcessRuntime (existing)
- Implement ContainerRuntime (new)

#### 11.2 OCI Image Handling
- Pull images from registry
- Cache images locally
- Verify image integrity
- Manage image layers

#### 11.3 Namespace Isolation
- Use Linux namespaces (clone with CLONE_NEW*)
- Implement PID namespace
- Implement network namespace
- Implement mount namespace
- Implement UTS namespace

#### 11.4 Cgroups
- Create cgroup for container
- Set resource limits (CPU, memory)
- Enforce limits
- Cleanup on exit

#### 11.5 Filesystem Isolation
- Use pivot_root
- Mount procfs
- Mount tmpfs
- Setup root filesystem

#### 11.6 Process Isolation
- Drop capabilities
- Set seccomp filters
- Handle signals

**Acceptance Criteria:**
- Containers isolated with namespaces
- Resource limits enforced with cgroups
- Filesystem properly isolated
- Process isolation works

## Phase 14: Production Reliability

### Objectives
- Implement exponential backoff
- Implement request deadlines
- Implement retry policies
- Implement idempotency
- Implement graceful shutdown
- Implement connection recovery
- Implement leader election
- Implement controller restart recovery
- Implement state corruption handling
- Implement crash recovery

### Tasks

#### 14.1 Retry Policies
- Define retry strategies
- Implement exponential backoff
- Add jitter
- Set max retry limits

#### 14.2 Request Deadlines
- Add timeouts to all RPCs
- Implement deadline propagation
- Handle deadline exceeded errors

#### 14.3 Graceful Shutdown
- Handle SIGTERM/SIGINT
- Drain in-flight requests
- Persist state before exit
- Close connections cleanly

#### 14.4 Connection Recovery
- Detect connection failures
- Implement automatic reconnection
- Queue operations during outage
- Replay queued operations on reconnect

#### 14.5 Leader Election
- Implement leader election for controllers
- Use lease mechanism
- Only active leader runs controllers
- Handle leader transition

#### 14.6 State Corruption Handling
- Detect corrupted state
- Implement state validation
- Repair or restore from backup
- Alert on corruption

#### 14.7 Crash Recovery
- Log crash information
- Analyze crash dumps
- Implement automatic restart
- Restore state after crash
````

### `KubeR/proto/cluster.proto`

- 2,245 bytes; 122 lines; SHA-256 `836b4bc3d8584c92f845d5656a7c0955890a6722fac9e9416abd95b9a104c51d`.

```proto
syntax = "proto3";

package cluster;

service ClusterApi {
    rpc CreatePod(CreatePodRequest) returns (PodId);
    rpc GetPod(PodId) returns (Pod);
    rpc DeletePod(PodId) returns (DeletePodResponse);
    rpc ListPods(ListPodsRequest) returns (ListPodsResponse);
    rpc RegisterNode(RegisterNodeRequest) returns (NodeId);
    rpc Heartbeat(HeartbeatRequest) returns (HeartbeatResponse);
    rpc GetNode(NodeId) returns (Node);
    rpc ListNodes(ListNodesRequest) returns (ListNodesResponse);
    rpc ReportPodStatus(PodStatus) returns (Ack);
}

message CreatePodRequest {
    string name = 1;
    string namespace = 2;
    repeated ContainerSpec containers = 3;
}

message PodId{
    string pod_id = 1;
}

message DeletePodResponse {
    bool success = 1;
}

message ListPodsRequest {
    string namespace = 1;
}

message ListPodsResponse {
    repeated Pod pods = 1;
}

message RegisterNodeRequest {
    string addr = 1;
    uint64 cpu_t = 2;
    uint64 mem = 3;
    map<string, string> labels = 4;
}



message HeartbeatRequest {
    string node_id = 1;
    uint64 cpu_t = 2;
    uint64 mem = 3;
}

message HeartbeatResponse {
    bool accepted = 1;
}

message NodeId{
    string node_id = 1;
}

message ListNodesRequest {}

message ListNodesResponse {
    repeated Node nodes = 1;
}

message Ack {
    bool success = 1;
}

message Pod {
    string id = 1;
    string name = 2;
    string namespace = 3;
    PodSpec spec = 4;
    PodStatus status = 5;
    string phase = 6;
    string node_id = 7;
}

message PodSpec {
    repeated ContainerSpec containers = 1;
}

message ContainerSpec {
    string name = 1;
    string image = 2;
    repeated string command = 3;
    repeated string args = 4;
    uint64 cpu_t = 5;
    uint64 mem = 6;
}

message PodStatus {
    string pod_id = 1;
    string phase = 2;
    string mssg = 3;
    repeated ContainerStatus statuses = 4;
}

message ContainerStatus {
    string name = 1;
    bool ready = 2;
    int32 ecode = 3;
    string mssg = 4;
}

message Node {
    string id = 1;
    string addr = 2;
    Resources cap = 3;
    Resources availib = 4;
    string status = 5;
    map<string, string> labels = 6;
    int64 last_ping = 7;
}

message Resources {
    uint64 cpu_t = 1;
    uint64 mem = 2;
}
```

### `KubeR/README.md`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```md

```

### `KubeR/src/api.rs`

- 7,896 bytes; 118 lines; SHA-256 `da9cd4380e45f4fdf955de694e1b7f0eb49db4df926276786eba68652eeb2398`.

```rust
use crate::db::StateStore;
use crate::models::{ContainerSpec, ContainerStatus, Node, NodeStatus, Pod, PodPhase, PodSpec, PodStatus, Resources};
use crate::scheduler::Scheduler;
use super::cluster::cluster_api_server::{ClusterApi, ClusterApiServer};
use super::cluster::{Pod as ClusterPod, Node as ClusterNode, Resources as ClusterResources, ContainerSpec as ClusterContainerSpec, ContainerStatus as ClusterContainerStatus, PodStatus as ClusterPodStatus, PodSpec as ClusterPodSpec, CreatePodRequest, DeletePodResponse, ListPodsRequest, ListPodsResponse, RegisterNodeRequest, HeartbeatRequest, HeartbeatResponse, NodeId,PodId, ListNodesRequest, ListNodesResponse, Ack};
use std::sync::Arc;
use tonic::{Request, Response, Status};
use uuid::Uuid;

pub struct ClusterService {
    db: Arc<StateStore>,
    scheduler: Arc<Scheduler>,
}

impl ClusterService {
    pub fn new(db: Arc<StateStore>) -> Self {
        ClusterService {db,scheduler: Arc::new(Scheduler::new())}
    }
    fn convert_pod_to_proto(pod: &Pod) -> ClusterPod {ClusterPod {id: pod.id.clone(),name: pod.name.clone(),namespace: pod.namespace.clone(),spec: Some(ClusterPodSpec {containers: pod.spec.containers.iter().map(|c| ClusterContainerSpec {name: c.name.clone(),image: c.image.clone(),command: c.command.clone(),args: c.args.clone(),cpu_t: c.resources.cpu_t,mem: c.resources.mem}).collect()}),status: Some(ClusterPodStatus {pod_id: pod.status.pod_id.clone(),phase: pod.phase.as_str().to_string(),mssg: pod.status.mssg.clone(),statuses: pod.status.container_statuses.iter().map(|c| ClusterContainerStatus {name: c.name.clone(),ready: c.ready,ecode: c.ecode,mssg: c.mssg.clone()}).collect()}),phase: pod.phase.as_str().to_string(),node_id: pod.node_id.clone().unwrap_or_default()}}
    fn convert_node_to_proto(node: &Node) -> ClusterNode {ClusterNode {id: node.id.clone(),addr: node.addr.clone(),cap: Some(ClusterResources {cpu_t: node.cap.cpu_t,mem: node.cap.mem}),availib: Some(ClusterResources {cpu_t: node.availib.cpu_t,mem: node.availib.mem}),status: node.status.as_str().to_string(),labels: node.labels.clone(),last_ping: node.last_ping}}
    fn convert_proto_to_pod_spec(req: &CreatePodRequest) -> PodSpec { PodSpec {containers: req.containers.iter().map(|c| ContainerSpec {name: c.name.clone(),image: c.image.clone(),command: c.command.clone(),args: c.args.clone(),resources: Resources {cpu_t: c.cpu_t,mem: c.mem}}).collect()}}
}

#[tonic::async_trait]
impl ClusterApi for ClusterService {
    async fn create_pod(&self, request: Request<CreatePodRequest>) -> Result<Response<PodId>, Status> {
        let req = request.into_inner();
        let pod_id = Uuid::new_v4().to_string();
        let spec = Self::convert_proto_to_pod_spec(&req);
        let pod = Pod {id: pod_id.clone(),name: req.name,namespace: req.namespace,spec,status: PodStatus {pod_id: pod_id.clone(),mssg: "Pod created".to_string(),container_statuses: vec![]},phase: PodPhase::Pending,node_id: None};
        self.db.put_pod(&pod).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;

        let nodes = self.db.list_nodes().await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;

        if let Ok(Some(node_id)) = self.scheduler.schedule(&pod, &nodes).await {
            let mut updated_pod = pod.clone();
            updated_pod.node_id = Some(node_id.clone());
            updated_pod.phase = PodPhase::Scheduled;
            self.db.put_pod(&updated_pod).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;
        }

        Ok(Response::new(PodId { pod_id }))
    }

    async fn get_pod(&self, request: Request<PodId>) -> Result<Response<ClusterPod>, Status> {
        let req = request.into_inner();
        let pod = self.db.get_pod(&req.pod_id).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?.ok_or_else(|| Status::not_found("Pod not found"))?;
        Ok(Response::new(Self::convert_pod_to_proto(&pod)))
    }

    async fn delete_pod(&self, request: Request<PodId>) -> Result<Response<DeletePodResponse>, Status> {
        let req = request.into_inner();
        self.db.delete_pod(&req.pod_id).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;
        Ok(Response::new(DeletePodResponse { success: true }))
    }

    async fn list_pods(&self, request: Request<ListPodsRequest>) -> Result<Response<ListPodsResponse>, Status> {
        let req = request.into_inner();
        let pods = if req.namespace.is_empty() {
            self.db.list_pods().await
        } else {
            self.db.list_pods_by_namespace(&req.namespace).await
        }.map_err(|e| Status::internal(format!("Database error: {}", e)))?;

        Ok(Response::new(ListPodsResponse { pods:pods.iter().map(Self::convert_pod_to_proto).collect() }))
    }

    async fn register_node(&self, request: Request<RegisterNodeRequest>) -> Result<Response<NodeId>, Status> {
        let req = request.into_inner();
        let node_id = Uuid::new_v4().to_string();
        let node = Node {id: node_id.clone(),addr: req.addr,cap: Resources {cpu_t: req.cpu_t,mem : req.mem},availib: Resources {cpu_t: req.cpu_t,mem: req.mem},status: NodeStatus::Ready,labels: req.labels,last_ping: chrono::Utc::now().timestamp()};
        self.db.put_node(&node).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;
        Ok(Response::new(NodeId { node_id }))
    }

    async fn heartbeat(&self, request: Request<HeartbeatRequest>) -> Result<Response<HeartbeatResponse>, Status> {
        let req = request.into_inner();
        if let Some(mut node) = self.db.get_node(&req.node_id).await.map_err(|e| Status::internal(format!("Database error: {}", e)))? {
            node.availib = Resources {
                cpu_t: req.cpu_t,
                mem: req.mem,
            };
            node.last_ping = chrono::Utc::now().timestamp();
            node.status = NodeStatus::Ready;

            self.db.put_node(&node).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;
            Ok(Response::new(HeartbeatResponse { accepted: true }))
        } else {
            Ok(Response::new(HeartbeatResponse { accepted: false }))
        }
    }

    async fn get_node(&self, request: Request<NodeId>) -> Result<Response<ClusterNode>, Status> {
        Ok(Response::new(Self::convert_node_to_proto(& self.db.get_node(& request.into_inner().node_id).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?.ok_or_else(|| Status::not_found("Node not found"))?)))
    }

    async fn list_nodes(&self, _request: Request<ListNodesRequest>) -> Result<Response<ListNodesResponse>, Status> {
        let nodes = self.db.list_nodes().await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;
        let proto_nodes: Vec<ClusterNode> = nodes.iter().map(Self::convert_node_to_proto).collect();
        Ok(Response::new(ListNodesResponse { nodes: proto_nodes }))
    }

    async fn report_pod_status(&self, request: tonic::Request<ClusterPodStatus>) -> Result<Response<Ack>, Status> {
        let req = request.into_inner();
        if let Some(mut pod) = self.db.get_pod(&req.pod_id).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?{
            pod.status = PodStatus {pod_id: req.pod_id.clone(),mssg: req.mssg.clone(),container_statuses: req.statuses.iter().map(|c| ContainerStatus {name: c.name.clone(),ready: c.ready,ecode: c.ecode,mssg: c.mssg.clone()}).collect(),};
            pod.phase = PodPhase::from_str(&req.phase);
            self.db.put_pod(&pod).await.map_err(|e| Status::internal(format!("Database error: {}", e)))?;
            Ok(Response::new(Ack { success: true }))
        } else {
            Ok(Response::new(Ack { success: false }))
        }
    }
}

pub fn create_service(db: Arc<StateStore>) -> ClusterApiServer<ClusterService> {
    ClusterApiServer::new(ClusterService::new(db))
}
```

### `KubeR/src/db.rs`

- 8,224 bytes; 147 lines; SHA-256 `27caad5088030ff0eaf4802bcc172a29477170a11664ddd80c198813a734df67`.

```rust
use crate::models::{Node, NodeId, NodeStatus, Pod, PodId, PodPhase, PodSpec, PodStatus, Resources};
use sqlx::{MySql, Pool, mysql::MySqlPoolOptions};
use thiserror::Error;

#[derive(Error, Debug)]
pub enum DbError {
    #[error("Database error: {0}")]
    Sqlx(#[from] sqlx::Error),
    #[error("Node not found: {0}")]
    NodeNotFound(NodeId),
    #[error("Pod not found: {0}")]
    PodNotFound(PodId),
}

pub type Result<T> = std::result::Result<T, DbError>;

pub struct StateStore {
    pool: Pool<MySql>,
}

impl StateStore {
    pub async fn new(db_url: &str) -> Result<Self> {
        let pool = MySqlPoolOptions::new().connect(db_url).await?;
        Self::init_schema(&pool).await?;
        Ok(StateStore { pool })
    }

    async fn init_schema(pool: &Pool<MySql>) -> Result<()> {
        sqlx::query(r#"
            CREATE TABLE IF NOT EXISTS nodes (
                id VARCHAR(255) PRIMARY KEY,
                addr VARCHAR(255) NOT NULL,
                cpu_cap BIGINT NOT NULL,
                mem_cap BIGINT NOT NULL,
                cpu_availib BIGINT NOT NULL,
                mem_availib BIGINT NOT NULL,
                status VARCHAR(50) NOT NULL,
                labels JSON,
                last_ping BIGINT NOT NULL
            )"#).execute(pool).await?;

        sqlx::query(r#"
            CREATE TABLE IF NOT EXISTS pods (
                id VARCHAR(255) PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                namespace VARCHAR(255) NOT NULL,
                spec JSON NOT NULL,
                status JSON NOT NULL,
                phase VARCHAR(50) NOT NULL,
                node_id VARCHAR(255),
                FOREIGN KEY (node_id) REFERENCES nodes(id) ON DELETE SET NULL
            )"#).execute(pool).await?;
        Ok(())
    }

    pub async fn get_node(&self, id: &NodeId) -> Result<Option<Node>> {
        let row = sqlx::query_as::<_, (String, String, i64, i64, i64, i64, String, Option<String>, i64)>("SELECT id, addr, cpu_cap, mem_cap, cpu_availib, mem_availib, status, labels, last_ping FROM nodes WHERE id = ?").bind(id).fetch_optional(&self.pool).await?;

        if let Some((id, addr, cpu_cap, mem_cap, cpu_alloc, mem_alloc, status, labels, last_ping)) = row {
            let labels: serde_json::Value = labels.and_then(|l| serde_json::from_str(&l).ok()).unwrap_or(serde_json::json!({}));
            let labels_map = labels.as_object().map(|obj| obj.iter().map(|(k, v)| (k.clone(), v.as_str().unwrap_or("").to_string())).collect()).unwrap_or_default();
            Ok(Some(Node {id,addr,cap: Resources {cpu_t: cpu_cap as u64,mem: mem_cap as u64},availib: Resources {cpu_t: cpu_alloc as u64,mem: mem_alloc as u64},status: NodeStatus::from_str(&status),labels: labels_map,last_ping}))
        } else {
            Ok(None)
        }
    }

    pub async fn put_node(&self, node: &Node) -> Result<()> {
        let labels_json = serde_json::to_string(&node.labels).unwrap_or_default();
        sqlx::query(r#"
            INSERT INTO nodes (id, addr, cpu_cap, mem_cap, cpu_availib, mem_availib, status, labels, last_ping) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE
                addr = VALUES(addr),
                cpu_cap = VALUES(cpu_cap),
                mem_cap = VALUES(mem_cap),
                cpu_availib = VALUES(cpu_availib),
                mem_availib = VALUES(mem_availib),
                status = VALUES(status),
                labels = VALUES(labels),
                last_ping = VALUES(last_ping)
            "#).bind(&node.id).bind(&node.addr).bind(node.cap.cpu_t as i64).bind(node.cap.mem as i64).bind(node.availib.cpu_t as i64).bind(node.availib.mem as i64).bind(node.status.as_str()).bind(&labels_json).bind(node.last_ping).execute(&self.pool).await?;
        Ok(())
    }

    pub async fn delete_node(&self, id: &NodeId) -> Result<()> {
        sqlx::query("DELETE FROM nodes WHERE id = ?").bind(id).execute(&self.pool).await?;
        Ok(())
    }

    pub async fn list_nodes(&self) -> Result<Vec<Node>> {
        let rows = sqlx::query_as::<_, (String, String, i64, i64, i64, i64, String, Option<String>, i64)>("SELECT id, addr, cpu_cap, mem_cap, cpu_availib, mem_availib, status, labels, last_ping FROM nodes").fetch_all(&self.pool).await?;
        let nodes = rows.into_iter().map(|(id, addr, cpu_cap, mem_cap, cpu_alloc, mem_alloc, status, labels, last_ping)| {
            let labels: serde_json::Value = labels.and_then(|l| serde_json::from_str(&l).ok()).unwrap_or(serde_json::json!({}));
            let labels_map = labels.as_object().map(|obj| obj.iter().map(|(k, v)| (k.clone(), v.as_str().unwrap_or("").to_string())).collect()).unwrap_or_default();
            Node {id,addr,cap: Resources {cpu_t: cpu_cap as u64,mem: mem_cap as u64},availib:Resources {cpu_t: cpu_alloc as u64,mem: mem_alloc as u64},status: NodeStatus::from_str(&status),labels: labels_map,last_ping}}).collect();
        Ok(nodes)
    }

    pub async fn get_pod(&self, id: &PodId) -> Result<Option<Pod>> {
        let row = sqlx::query_as::<_, (String, String, String, String, String, String, Option<String>)>("SELECT id, name, namespace, spec, status, phase, node_id FROM pods WHERE id = ?").bind(id).fetch_optional(&self.pool).await?;
        if let Some((id, name, namespace, spec_json, status_json, phase, node_id)) = row {
            let spec:PodSpec = serde_json::from_str(&spec_json).map_err(|e| DbError::Sqlx(sqlx::Error::Decode(Box::new(e))))?;
            let status: PodStatus = serde_json::from_str(&status_json).map_err(|e| DbError::Sqlx(sqlx::Error::Decode(Box::new(e))))?;
            Ok(Some(Pod {id,name,namespace,spec,status,phase: PodPhase::from_str(&phase),node_id}))
        } else {
            Ok(None)
        }
    }

    pub async fn put_pod(&self, pod: &Pod) -> Result<()> {
        let spec_json = serde_json::to_string(&pod.spec).map_err(|e| DbError::Sqlx(sqlx::Error::Decode(Box::new(e))))?;
        let status_json = serde_json::to_string(&pod.status).map_err(|e| DbError::Sqlx(sqlx::Error::Decode(Box::new(e))))?;
        sqlx::query(r#"
            INSERT INTO pods (id, name, namespace, spec, status, phase, node_id) VALUES (?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE
                name = VALUES(name),
                namespace = VALUES(namespace),
                spec = VALUES(spec),
                status = VALUES(status),
                phase = VALUES(phase),
                node_id = VALUES(node_id)
            "#).bind(&pod.id).bind(&pod.name).bind(&pod.namespace).bind(&spec_json).bind(&status_json).bind(pod.phase.as_str()).bind(&pod.node_id).execute(&self.pool).await?;
        Ok(())
    }

    pub async fn delete_pod(&self, id: &PodId) -> Result<()> {
        sqlx::query("DELETE FROM pods WHERE id = ?").bind(id).execute(&self.pool).await?;
        Ok(())
    }

    pub async fn list_pods(&self) -> Result<Vec<Pod>> {
        let rows = sqlx::query_as::<_, (String, String, String, String, String, String, Option<String>)>("SELECT id, name, namespace, spec, status, phase, node_id FROM pods").fetch_all(&self.pool).await?;
        let pods = rows.into_iter().map(|(id, name, namespace, spec_json, status_json, phase, node_id)| {
                let spec: PodSpec = serde_json::from_str(&spec_json).unwrap();
                let status: PodStatus = serde_json::from_str(&status_json).unwrap();
                Pod {id,name,namespace,spec,status,phase: PodPhase::from_str(&phase),node_id}
            }).collect();
        Ok(pods)
    }
    pub async fn list_pods_by_namespace(&self, namespace: &str) -> Result<Vec<Pod>> {
        let rows = sqlx::query_as::<_, (String, String, String, String, String, String, Option<String>)>("SELECT id, name, namespace, spec, status, phase, node_id FROM pods WHERE namespace = ?").bind(namespace).fetch_all(&self.pool).await?;
        let pods = rows.into_iter().map(|(id, name, namespace, spec_json, status_json, phase, node_id)| {
                let spec: PodSpec = serde_json::from_str(&spec_json).unwrap();
                let status: PodStatus = serde_json::from_str(&status_json).unwrap();
                Pod {id,name,namespace,spec,status,phase: PodPhase::from_str(&phase),node_id}
            }).collect();
        Ok(pods)
    }
}
```

### `KubeR/src/helper.rs`

- 845 bytes; 49 lines; SHA-256 `4c5361cefe416bc178d51301b022de8f0deacf9730aa337c8f8236c9fe401aca`.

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

### `KubeR/src/main.rs`

- 753 bytes; 24 lines; SHA-256 `f4ecb3906f594c9a693abe0a91de4a01c905bf45dad53b7d9b424c7a7dbdd266`.

```rust
mod api;
mod db;
mod models;
mod runtime;
mod scheduler;
mod helper;
pub mod cluster {
    tonic::include_proto!("cluster");
}
use api::create_service;
use db::StateStore;
use std::sync::Arc;
use tonic::transport::Server;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let db_url = std::env::var("DATABASE_URL").unwrap_or_else(|_| "mysql://root:password@localhost:3306/kuber".to_string());
    let db = Arc::new(StateStore::new(&db_url).await?);
    let addr = "[::1]:50051".parse()?; // Ipv6 loopback at port 50051 for gRPC
    println!("KubeR gRPC server listening on {}", addr);
    let cluster_service = create_service(db.clone());
    Server::builder().add_service(cluster_service).serve(addr).await?;
    Ok(())
}
```

### `KubeR/src/models.rs`

- 3,186 bytes; 128 lines; SHA-256 `51d7c8cfd01940926360b12c62c1c01f3e0573e3b7d07c688fffd6df20f2eb32`.

```rust
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

pub type NodeId = String;
pub type PodId = String;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Node {
    pub id: NodeId,
    pub addr: String,
    pub cap: Resources,
    pub availib: Resources,
    pub status: NodeStatus,
    pub labels: HashMap<String, String>,
    pub last_ping: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Resources {
    pub cpu_t: u64, // The cpu millisecs the pod will need
    pub mem: u64, // Memory the pod will need
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum NodeStatus {
    Unknown,
    Ready,
    NotReady,
}

impl NodeStatus {
    pub fn as_str(&self) -> &'static str {
        match self {
            NodeStatus::Unknown => "Unknown",
            NodeStatus::Ready => "Ready",
            NodeStatus::NotReady => "NotReady",
        }
    }

    pub fn from_str(s: &str) -> Self {
        match &s.to_lowercase()[..]{
            "ready" => NodeStatus::Ready,
            "notready" => NodeStatus::NotReady,
            _ => NodeStatus::Unknown,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Pod {
    pub id: PodId,
    pub name: String,
    pub namespace: String,
    pub spec: PodSpec,
    pub status: PodStatus,
    pub phase: PodPhase,
    pub node_id: Option<NodeId>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PodSpec {
    pub containers: Vec<ContainerSpec>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ContainerSpec {
    pub name: String,
    pub image: String,
    pub command: Vec<String>,
    pub args: Vec<String>,
    pub resources: Resources,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PodStatus {
    pub pod_id: PodId,
    pub mssg: String,
    pub container_statuses: Vec<ContainerStatus>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ContainerStatus {
    pub name: String,
    pub ready: bool,
    pub ecode: i32,
    pub mssg: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum PodPhase {
    Pending,
    Scheduled,
    Starting,
    Running,
    Succeeded,
    Failed,
    Terminating,
    Terminated,
}

impl PodPhase {
    pub fn as_str(&self) -> &'static str {
        match self {
            PodPhase::Pending => "Pending",
            PodPhase::Scheduled => "Scheduled",
            PodPhase::Starting => "Starting",
            PodPhase::Running => "Running",
            PodPhase::Succeeded => "Succeeded",
            PodPhase::Failed => "Failed",
            PodPhase::Terminating => "Terminating",
            PodPhase::Terminated => "Terminated",
        }
    }

    pub fn from_str(s: &str) -> Self {
        match &s.to_lowercase()[..]{
            "pending" => PodPhase::Pending,
            "scheduled" => PodPhase::Scheduled,
            "starting" => PodPhase::Starting,
            "running" => PodPhase::Running,
            "succeeded" => PodPhase::Succeeded,
            "failed" => PodPhase::Failed,
            "terminating" => PodPhase::Terminating,
            "terminated" => PodPhase::Terminated,
            _ => PodPhase::Pending,
        }
    }
}
```

### `KubeR/src/runtime.rs`

- 3,359 bytes; 92 lines; SHA-256 `78eb1fa3c8612d0f4f3cd58c66f44fc259283fec0be4e04e212e476a61a8fa87`.

```rust
use crate::models::{ContainerSpec, ContainerStatus, PodStatus, PodId};
use std::collections::HashMap;
use std::process::Child;
use std::sync::Arc;
use tokio::sync::Mutex;
use thiserror::Error;

#[derive(Error, Debug)]
pub enum RuntimeError {
    #[error("Process spawn error: {0}")]
    SpawnError(#[from] std::io::Error),
    #[error("Pod {0} not found")]
    PodNotFound(PodId),
    #[error("Container {0} not found")]
    ContainerNotFound(String),
}

pub type Result<T> = std::result::Result<T, RuntimeError>;

pub struct ProcessRuntime {
    processes: Arc<Mutex<HashMap<String, HashMap<String, ProcessInfo>>>>,
}

#[derive(Clone)]
struct ProcessInfo {
    child: Arc<Mutex<Option<Child>>>, // The pod
    exit_code: Arc<Mutex<Option<i32>>>,
}

impl ProcessRuntime {
    pub fn new() -> Self {
        ProcessRuntime { processes: Arc::new(Mutex::new(HashMap::new()))}
    }

    pub async fn start_pod(&self, pod_id: &str, containers: &[ContainerSpec]) -> Result<()> {
        let mut cont_map = HashMap::new();
        let mut ret = self.processes.lock().await;

        for cont in containers {
            let mut cmd = std::process::Command::new(&cont.image);
            
            if !cont.command.is_empty() {
                cmd.args(&cont.command);
            }

            if !cont.args.is_empty() {
                cmd.args(&cont.args);
            }

            cont_map.insert(cont.name.clone(),  ProcessInfo {child: Arc::new(Mutex::new(Some(cmd.spawn()?))),exit_code: Arc::new(Mutex::new(None))});
        }
        ret.insert(pod_id.to_string(), cont_map);
        Ok(())
    }

    pub async fn stop_pod(&self, pod_id: &str) -> Result<()> {
        let mut processes = self.processes.lock().await;
        if let Some(container_map) = processes.remove(pod_id) {
            for (_, proc) in container_map {
                if let Some(mut child) = proc.child.lock().await.take() {
                    child.kill()?;
                    child.wait()?;
                }
            }
        }
        Ok(())
    }

    pub async fn get_pod_status(&self, pod_id: &str) -> Result<PodStatus> {
        let processes = self.processes.lock().await;        
        let container_map = processes.get(pod_id).ok_or_else(|| RuntimeError::PodNotFound(pod_id.to_string()))?;
        let mut status = Vec::new();
        
        for (name, info) in container_map {
            let ready =  info.child.lock().await.is_some();
            let exit_code = * info.exit_code.lock().await;
            status.push(ContainerStatus {name: name.clone(),ready,ecode: exit_code.unwrap_or(0),mssg: if ready {"Running".to_string()} else if let Some(code) = exit_code {format!("Exited {}", code)} else {"Stopped".to_string()}});
        }

        Ok(PodStatus {pod_id: pod_id.to_string(),mssg: "Pod status".to_string(),container_statuses:status})
    }

    pub async fn get_pod_logs(&self, pod_id: &str, container_name: &str) -> Result<Vec<String>> {
        let processes = self.processes.lock().await;
        let container_map = processes.get(pod_id).ok_or_else(|| RuntimeError::PodNotFound(pod_id.to_string()))?;

        let _info = container_map.get(container_name).ok_or_else(|| RuntimeError::ContainerNotFound(container_name.to_string()))?;
        let mut ret = vec![];
        // TODO: Read stderr and stdout and return 
       Ok(ret) 
    }
}
```

### `KubeR/src/scheduler.rs`

- 1,241 bytes; 40 lines; SHA-256 `64e5d6574272d9d0a30fd7d78e28aff4430cb01d96428c70a9b87e567836b68e`.

```rust
use crate::models::{Node, NodeId, Pod, NodeStatus};
use thiserror::Error;

#[derive(Error, Debug)]
pub enum SchedulerError {
    #[error("No available nodes")]
    NoAvailableNodes,
    #[error("Insufficient resources on node {0}")]
    InsufficientResources(NodeId),
}
pub type Result<T> = std::result::Result<T, SchedulerError>;

pub struct Scheduler;

impl Scheduler {
    pub fn new() -> Self {
        Scheduler
    }

    pub async fn schedule(&self, pod: &Pod, nodes: &[Node]) -> Result<Option<NodeId>> {
        let availib_nd: Vec<&Node> = nodes.iter().filter(|n| matches!(n.status, NodeStatus::Ready)).collect();

        if availib_nd.is_empty() {
            return Err(SchedulerError::NoAvailableNodes);
        }

        let (mut req_cpu,mut req_mem) = (0u64,0u64);
        for cont in &pod.spec.containers {
            req_cpu += cont.resources.cpu_t;
            req_mem += cont.resources.mem;
        }

        for node in &availib_nd {
            if node.availib.cpu_t >= req_cpu && node.availib.mem >= req_mem {
                return Ok(Some(node.id.clone()));
            }
        }
        Err(SchedulerError::InsufficientResources(format!("No node has required resources for allocating pod: {}",pod.id)))
    }
}
```

### `LICENSE`

- 35,026 bytes; 674 lines; SHA-256 `03fec30acbe66a8cfe78ab2a8e17be3d643421e316daca0e77eebafa4378b4e2`.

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

KubeRPC :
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

    KubeRPC Copyright (C) 2026 Ihit R Acharya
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

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `GoRPC/go.sum`

- 1,233 bytes; 14 lines; SHA-256 `01c49290c99c66b34bd71bdf512076684a0af5f6cd8ddb01d89e3fd715199d3f`.

```text
golang.org/x/net v0.57.0 h1:K5+3DljvIuDG9/Jv9rvyMywYNFCQ9RSUY6OOTTkT+tE=
golang.org/x/net v0.57.0/go.mod h1:KpXc8iv+r3XplLAG/f7Jsf9RPszJzdR0f58q9vGOuEU=
golang.org/x/sys v0.47.0 h1:o7XGOvZQCADBQQ4Y7VNq2dRWQR7JmOUW8Kxx4ZsNgWs=
golang.org/x/sys v0.47.0/go.mod h1:4GL1E5IUh+htKOUEOaiffhrAeqysfVGipDYzABqnCmw=
golang.org/x/text v0.40.0 h1:Ub2Z6/xjgF1WrYQz2nuITOEegKFtiIy+rieRJ5lHZKs=
golang.org/x/text v0.40.0/go.mod h1:hpnzDAfGV753zIKo+wk3u1bVKCGPbrnF7+7LBF/UHVY=
google.golang.org/genproto/googleapis/rpc v0.0.0-20260706201446-f0a921348800 h1:qEHAMpSaUhtD0p3NbEEI83HwNGFxEwaSJ1G9PLnCBZE=
google.golang.org/genproto/googleapis/rpc v0.0.0-20260706201446-f0a921348800/go.mod h1:4Hqkh8ycfw05ld/3BWL7rJOSfebL2Q+DVDeRgYgxUU8=
google.golang.org/grpc v1.84.0 h1:soMyaPJ8pAak5PIQ0DGBUir0XRo2fRoMqhNWMLlLxO0=
google.golang.org/grpc v1.84.0/go.mod h1:ljCht0DrxQrXBDRTZp52Qxh3Ffk8CdYm2sj4O2QN2C0=
google.golang.org/protobuf v1.36.11 h1:fV6ZwhNocDyBLK0dj+fg8ektcVegBBuEolpbTQyBNVE=
google.golang.org/protobuf v1.36.11/go.mod h1:HTf+CrKn2C3g5S8VImy6tdcUvCska2kB7j23XfzDpco=
google.golang.org/protobuf v1.36.12 h1:pJOKDDOyeXErUroCihFAd5LQuwXBSpVnKGrj5o/fwxc=
google.golang.org/protobuf v1.36.12/go.mod h1:HTf+CrKn2C3g5S8VImy6tdcUvCska2kB7j23XfzDpco=
```

#### `KubeR/Cargo.lock`

- 63,687 bytes; 2,561 lines; SHA-256 `de575a2671f92347642a49aa5575368a286b43b32565b9228fe1c4c237440450`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "ahash"
version = "0.8.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a15f179cd60c4584b8a8c596927aadc462e27f2ca70c04e0071964a73ba7a75"
dependencies = [
 "cfg-if",
 "getrandom 0.3.4",
 "once_cell",
 "version_check",
 "zerocopy",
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
name = "async-stream"
version = "0.3.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b5a71a6f37880a80d1d7f19efd781e4b5de42c88f0722cc13bcb6cc2cfe8476"
dependencies = [
 "async-stream-impl",
 "futures-core",
 "pin-project-lite",
]

[[package]]
name = "async-stream-impl"
version = "0.3.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c7c24de15d275a1ecfd47a380fb4d5ec9bfe0933f309ed5e705b775596a3574d"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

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
name = "atoi"
version = "2.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f28d99ec8bfea296261ca1af174f24225171fea9664ba9003cbebee704810528"
dependencies = [
 "num-traits",
]

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "axum"
version = "0.6.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b829e4e32b91e643de6eafe82b1d90675f5874230191a4ffbc1b336dec4d6bf"
dependencies = [
 "async-trait",
 "axum-core",
 "bitflags 1.3.2",
 "bytes",
 "futures-util",
 "http",
 "http-body",
 "hyper",
 "itoa",
 "matchit",
 "memchr",
 "mime",
 "percent-encoding",
 "pin-project-lite",
 "rustversion",
 "serde",
 "sync_wrapper",
 "tower",
 "tower-layer",
 "tower-service",
]

[[package]]
name = "axum-core"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "759fa577a247914fd3f7f76d62972792636412fbfd634cd452f6a385a74d2d2c"
dependencies = [
 "async-trait",
 "bytes",
 "futures-util",
 "http",
 "http-body",
 "mime",
 "rustversion",
 "tower-layer",
 "tower-service",
]

[[package]]
name = "base64"
version = "0.21.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9d297deb1925b89f2ccc13d7635fa0714f12c87adce1c75356b39ca9b7178567"

[[package]]
name = "base64ct"
version = "1.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2af50177e190e07a26ab74f8b1efbfe2ef87da2116221318cb1c2e82baf7de06"

[[package]]
name = "bitflags"
version = "1.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bef38d45163c2f1dde094a7dfd33ccf595c92905c8f8f4fdc18d06fb1037718a"

[[package]]
name = "bitflags"
version = "2.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3ded4057c258ba199e2d26386d3af3780957ecaee6c4ef4041c6b4b8b97c0b06"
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
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4e7648175b45a9a48536d676f68d918270699102aa8dab5496df06904c914600"

[[package]]
name = "chrono"
version = "0.4.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aa79e62e7697b8e29b513a68abacf485adcd1fe8284a4316c5ae868e6633327"
dependencies = [
 "iana-time-zone",
 "js-sys",
 "num-traits",
 "wasm-bindgen",
 "windows-link",
]

[[package]]
name = "const-oid"
version = "0.9.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c2459377285ad874054d797f3ccebf984978aa39129f6eafde5cdc8315b612f8"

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
name = "crc"
version = "3.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5eb8a2a1cd12ab0d987a5d5e825195d372001a4094a0376319d5a0ad71c1ba0d"
dependencies = [
 "crc-catalog",
]

[[package]]
name = "crc-catalog"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "217698eaf96b4a3f0bc4f3662aaa55bdf913cd54d7204591faa790070c6d0853"

[[package]]
name = "crossbeam-queue"
version = "0.3.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "03e8bd762f7479489c70ed6c768ddca99d7296857de437a68dcb2a94365b3fae"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a31eee39dddec8330830986fcd7625edb5a24ec90ea038215273bbc3adb08ac6"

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
name = "der"
version = "0.7.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7c1832837b905bbfb5101e07cc24c8deddf52f93225eee6ead5f4d63d53ddcb"
dependencies = [
 "const-oid",
 "pem-rfc7468",
 "zeroize",
]

[[package]]
name = "digest"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ed9a281f7bc9b7576e61468ba615a66a5c8cfdff42420a70aa82701a3b1e292"
dependencies = [
 "block-buffer",
 "const-oid",
 "crypto-common",
 "subtle",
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
name = "dotenvy"
version = "0.15.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aaf95b3e5c8f23aa320147307562d361db0ae0d51242340f558153b4eb2439b"

[[package]]
name = "either"
version = "1.18.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "252afb9ae5eaa683babdc6a068b3f5726eb19e05070c731f9b2a23a7c3e8ed34"
dependencies = [
 "serde",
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
name = "etcetera"
version = "0.8.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "136d1b5283a1ab77bd9257427ffd09d8667ced0570b6f938942bc7568ed5b943"
dependencies = [
 "cfg-if",
 "home",
 "windows-sys 0.48.0",
]

[[package]]
name = "event-listener"
version = "2.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0206175f82b8d6bf6652ff7d71a1e27fd2e4efde587fd368662814d6ec1d9ce0"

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
name = "fixedbitset"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ce7134b9999ecaf8bcd65542e436736ef32ddca1b3e06094cb6ec5755203b80"

[[package]]
name = "flume"
version = "0.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da0e4dd2a88388a1f4ccc7c9ce104604dab68d9f408dc34cd45823d5a9069095"
dependencies = [
 "futures-core",
 "futures-sink",
 "spin",
]

[[package]]
name = "fnv"
version = "1.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f9eec918d3f24069decb9af1554cad7c880e2da24a9afd88aca000531ab82c1"

[[package]]
name = "form_urlencoded"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb4cb245038516f5f85277875cdaa4f7d2c9a0fa0468de06ed190163b1581fcf"
dependencies = [
 "percent-encoding",
]

[[package]]
name = "futures-channel"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1f9e3d69d39e4862ffed03ed071a76f9a13ba1d9109d355b0f0aa6b15e393c4"
dependencies = [
 "futures-core",
 "futures-sink",
]

[[package]]
name = "futures-core"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"

[[package]]
name = "futures-executor"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "031b47cf1a3c6cc8bc2fc76cd437f521619387907d469316e7c0bc278f1f5432"
dependencies = [
 "futures-core",
 "futures-task",
 "futures-util",
]

[[package]]
name = "futures-intrusive"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d930c203dd0b6ff06e0201a4a2fe9149b43c684fd4420555b26d21b1a02956f"
dependencies = [
 "futures-core",
 "lock_api",
 "parking_lot",
]

[[package]]
name = "futures-io"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53c0fa8157de1303bfffdaa1cc2a673bfffb60102f76b0ef4441659124373fed"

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
 "futures-io",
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
name = "h2"
version = "0.3.27"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0beca50380b1fc32983fc1cb4587bfa4bb9e78fc259aad4a0032d2080309222d"
dependencies = [
 "bytes",
 "fnv",
 "futures-core",
 "futures-sink",
 "futures-util",
 "http",
 "indexmap 2.14.2",
 "slab",
 "tokio",
 "tokio-util",
 "tracing",
]

[[package]]
name = "hashbrown"
version = "0.12.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a9ee70c43aaf417c914396645a0fa852624801b24ebb7ae78fe8272889ac888"

[[package]]
name = "hashbrown"
version = "0.14.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e5274423e17b7c9fc20b6e7e208532f9b19825d82dfd615708b70edd83df41f1"
dependencies = [
 "ahash",
 "allocator-api2",
]

[[package]]
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

[[package]]
name = "hashlink"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e8094feaf31ff591f651a2664fb9cfd92bba7a60ce3197265e9482ebe753c8f7"
dependencies = [
 "hashbrown 0.14.5",
]

[[package]]
name = "heck"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "95505c38b4572b2d910cecb0281560f54b440a19336cbbcb27bf6ce6adc6f5a8"
dependencies = [
 "unicode-segmentation",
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
name = "hkdf"
version = "0.12.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7b5f8eb2ad728638ea2c7d47a21db23b7b58a72ed6a38256b8a1849f15fbbdf7"
dependencies = [
 "hmac",
]

[[package]]
name = "hmac"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6c49c37c09c17a53d937dfbb742eb3a961d65a994e6bcdcf37e7399d0cc8ab5e"
dependencies = [
 "digest",
]

[[package]]
name = "home"
version = "0.5.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc627f471c528ff0c4a49e1d5e60450c8f6461dd6d10ba9dcd3a61d3dff7728d"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "http"
version = "0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "601cbb57e577e2f5ef5be8e7b83f0f63994f25aa94d673e54a92d5c516d101f1"
dependencies = [
 "bytes",
 "fnv",
 "itoa",
]

[[package]]
name = "http-body"
version = "0.4.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ceab25649e9960c0311ea418d17bee82c0dcec1bd053b5f9a66e265a693bed2"
dependencies = [
 "bytes",
 "http",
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
version = "0.14.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41dfc780fdec9373c01bae43289ea34c972e40ee3c9f6b3c8801a35f35586ce7"
dependencies = [
 "bytes",
 "futures-channel",
 "futures-core",
 "futures-util",
 "h2",
 "http",
 "http-body",
 "httparse",
 "httpdate",
 "itoa",
 "pin-project-lite",
 "socket2 0.5.10",
 "tokio",
 "tower-service",
 "tracing",
 "want",
]

[[package]]
name = "hyper-timeout"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbb958482e8c7be4bc3cf272a766a2b0bf1a6755e7a6ae777f017a31d11b13b1"
dependencies = [
 "hyper",
 "pin-project-lite",
 "tokio",
 "tokio-io-timeout",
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
version = "1.9.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bd070e393353796e801d209ad339e89596eb4c8d430d18ede6a1cced8fafbd99"
dependencies = [
 "autocfg",
 "hashbrown 0.12.3",
]

[[package]]
name = "indexmap"
version = "2.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc4e190f5d26ca7051642629da2c52fc03bde85a03197c99408dcd291734c855"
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
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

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
name = "kuber"
version = "0.1.0"
dependencies = [
 "chrono",
 "prost",
 "serde",
 "serde_json",
 "sqlx",
 "thiserror",
 "tokio",
 "tonic",
 "tonic-build",
 "uuid",
]

[[package]]
name = "lazy_static"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "20870f649af7073d53e38067b2a84312175d56ea15217e1b15bc83506ec50afb"
dependencies = [
 "spin",
]

[[package]]
name = "libc"
version = "0.2.190"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce5d3ddc6d3fa000eb1536d85e147bfe31aacaba692ed6a876f95cb7c855be78"

[[package]]
name = "libm"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"

[[package]]
name = "libredox"
version = "0.1.25"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "61ff90caf6077a803a240f62fdbe88645a890bbca49ef8174c3cb0404362171d"
dependencies = [
 "bitflags 2.13.2",
 "libc",
 "plain",
 "redox_syscall 0.9.4",
]

[[package]]
name = "libsqlite3-sys"
version = "0.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf4e226dcd58b4be396f7bd3c20da8fdee2911400705297ba7d2d7cc2c30f716"
dependencies = [
 "cc",
 "pkg-config",
 "vcpkg",
]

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
name = "matchit"
version = "0.7.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e7465ac9959cc2b1404e8e2367b43684a6d13790fe23056cc8c6c5a6b7bcb94"

[[package]]
name = "md-5"
version = "0.10.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d89e7ee0cfbedfc4da3340218492196241d89eefb6dab27de5df917a6d2e78cf"
dependencies = [
 "cfg-if",
 "digest",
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
name = "mio"
version = "1.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b18443e9c262bfe8fa82f51666e2642c53393f7e5c27b3e1aeab922cff5b9d8"
dependencies = [
 "libc",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "multimap"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d87ecb2933e8aeadb3e3a02b828fed80a7528047e68b4f424523a0981a3a084"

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
name = "num-bigint-dig"
version = "0.8.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e661dda6640fad38e827a6d4a310ff4763082116fe217f279885c97f511bb0b7"
dependencies = [
 "lazy_static",
 "libm",
 "num-integer",
 "num-iter",
 "num-traits",
 "rand",
 "smallvec",
 "zeroize",
]

[[package]]
name = "num-integer"
version = "0.1.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ce2d95d4b3734dc35aa2f45e1aa22cd416814592a4f9d9205e11affd5b8e10b"
dependencies = [
 "num-traits",
]

[[package]]
name = "num-iter"
version = "0.1.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c92800bd69a1eac91786bcfe9da64a897eb72911b8dc3095decbd07429e8048b"
dependencies = [
 "num-integer",
 "num-traits",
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
 "redox_syscall 0.5.18",
 "smallvec",
 "windows-link",
]

[[package]]
name = "paste"
version = "1.0.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "57c0d7b74b563b49d38dae00a0c37d4d6de9b432382b2892f0574ddcae73fd0a"

[[package]]
name = "pem-rfc7468"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88b39c9bfcfc231068454382784bb460aae594343fb030d46e9f50a645418412"
dependencies = [
 "base64ct",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

[[package]]
name = "petgraph"
version = "0.6.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4c5cc86750666a3ed20bdaf5ca2a0344f9c67674cae0515bec2da16fbaa47db"
dependencies = [
 "fixedbitset",
 "indexmap 2.14.2",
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
name = "pkcs1"
version = "0.7.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c8ffb9f10fa047879315e6625af03c164b16962a5368d724ed16323b68ace47f"
dependencies = [
 "der",
 "pkcs8",
 "spki",
]

[[package]]
name = "pkcs8"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f950b2377845cebe5cf8b5165cb3cc1a5e0fa5cfa3e1f7f55707d8fd82e0a7b7"
dependencies = [
 "der",
 "spki",
]

[[package]]
name = "pkg-config"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

[[package]]
name = "plain"
version = "0.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4596b6d070b27117e987119b4dac604f3c58cfb0b191112e24771b2faeac1a6"

[[package]]
name = "potential_utf"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d83eb9bc6d8e5cf568e7a1101d60ee05e81ed50ea106026f3d18deeb046d7661"
dependencies = [
 "zerovec",
]

[[package]]
name = "ppv-lite86"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
dependencies = [
 "zerocopy",
]

[[package]]
name = "prettyplease"
version = "0.2.37"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "479ca8adacdd7ce8f1fb39ce9ecccbfe93a3f1344b3d0d97f20bc0196208f62b"
dependencies = [
 "proc-macro2",
 "syn 2.0.119",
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
version = "0.12.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "deb1435c188b76130da55f17a466d252ff7b1418b2ad3e037d127b94e3411f29"
dependencies = [
 "bytes",
 "prost-derive",
]

[[package]]
name = "prost-build"
version = "0.12.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22505a5c94da8e3b7c2996394d1c933236c4d743e81a410bcca4e6989fc066a4"
dependencies = [
 "bytes",
 "heck 0.5.0",
 "itertools",
 "log",
 "multimap",
 "once_cell",
 "petgraph",
 "prettyplease",
 "prost",
 "prost-types",
 "regex",
 "syn 2.0.119",
 "tempfile",
]

[[package]]
name = "prost-derive"
version = "0.12.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "81bddcdb20abf9501610992b6759a4c888aef7d1a7247ef75e2404275ac24af1"
dependencies = [
 "anyhow",
 "itertools",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "prost-types"
version = "0.12.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9091c90b0a32608e984ff2fa4091273cbdd755d54935c51d520887f4a1dbd5b0"
dependencies = [
 "prost",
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
name = "redox_syscall"
version = "0.5.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed2bf2547551a7053d6fdfafda3f938979645c44812fbfcda098faae3f1a362d"
dependencies = [
 "bitflags 2.13.2",
]

[[package]]
name = "redox_syscall"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "737970939a87c6fa31e7acad13307bccbb017a073b695b6089a2c484f929e20e"
dependencies = [
 "bitflags 2.13.2",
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
name = "rsa"
version = "0.9.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8573f03f5883dcaebdfcf4725caa1ecb9c15b2ef50c43a07b816e06799bb12d"
dependencies = [
 "const-oid",
 "digest",
 "num-bigint-dig",
 "num-integer",
 "num-traits",
 "pkcs1",
 "pkcs8",
 "rand_core",
 "signature",
 "spki",
 "subtle",
 "zeroize",
]

[[package]]
name = "rustix"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "891efababe418670775f199f0d233d84843c227a0949a883ce15b37c78d6629d"
dependencies = [
 "bitflags 2.13.2",
 "errno",
 "libc",
 "linux-raw-sys",
 "windows-sys 0.61.2",
]

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

[[package]]
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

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
name = "signal-hook-registry"
version = "1.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c4db69cba1110affc0e9f7bcd48bbf87b3f4fc7c61fc9155afd4c469eb3d6c1b"
dependencies = [
 "errno",
 "libc",
]

[[package]]
name = "signature"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77549399552de45a898a580c1b41d445bf730df867cc44e6c0233bbc4b8329de"
dependencies = [
 "digest",
 "rand_core",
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
name = "spin"
version = "0.9.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3763264f6b73151db08c50ff20d7d8a0b8796e021cdea7ceedad07b80155fa0e"
dependencies = [
 "lock_api",
]

[[package]]
name = "spki"
version = "0.7.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d91ed6c858b01f942cd56b37a94b3e0a1798290327d1236e4d9cf4eaca44d29d"
dependencies = [
 "base64ct",
 "der",
]

[[package]]
name = "sqlformat"
version = "0.2.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7bba3a93db0cc4f7bdece8bb09e77e2e785c20bfebf79eb8340ed80708048790"
dependencies = [
 "nom",
 "unicode_categories",
]

[[package]]
name = "sqlx"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c9a2ccff1a000a5a59cd33da541d9f2fdcd9e6e8229cc200565942bff36d0aaa"
dependencies = [
 "sqlx-core",
 "sqlx-macros",
 "sqlx-mysql",
 "sqlx-postgres",
 "sqlx-sqlite",
]

[[package]]
name = "sqlx-core"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "24ba59a9342a3d9bab6c56c118be528b27c9b60e490080e9711a04dccac83ef6"
dependencies = [
 "ahash",
 "atoi",
 "byteorder",
 "bytes",
 "chrono",
 "crc",
 "crossbeam-queue",
 "either",
 "event-listener",
 "futures-channel",
 "futures-core",
 "futures-intrusive",
 "futures-io",
 "futures-util",
 "hashlink",
 "hex",
 "indexmap 2.14.2",
 "log",
 "memchr",
 "once_cell",
 "paste",
 "percent-encoding",
 "serde",
 "serde_json",
 "sha2",
 "smallvec",
 "sqlformat",
 "thiserror",
 "tokio",
 "tokio-stream",
 "tracing",
 "url",
]

[[package]]
name = "sqlx-macros"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4ea40e2345eb2faa9e1e5e326db8c34711317d2b5e08d0d5741619048a803127"
dependencies = [
 "proc-macro2",
 "quote",
 "sqlx-core",
 "sqlx-macros-core",
 "syn 1.0.109",
]

[[package]]
name = "sqlx-macros-core"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5833ef53aaa16d860e92123292f1f6a3d53c34ba8b1969f152ef1a7bb803f3c8"
dependencies = [
 "dotenvy",
 "either",
 "heck 0.4.1",
 "hex",
 "once_cell",
 "proc-macro2",
 "quote",
 "serde",
 "serde_json",
 "sha2",
 "sqlx-core",
 "sqlx-mysql",
 "sqlx-postgres",
 "sqlx-sqlite",
 "syn 1.0.109",
 "tempfile",
 "tokio",
 "url",
]

[[package]]
name = "sqlx-mysql"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ed31390216d20e538e447a7a9b959e06ed9fc51c37b514b46eb758016ecd418"
dependencies = [
 "atoi",
 "base64",
 "bitflags 2.13.2",
 "byteorder",
 "bytes",
 "chrono",
 "crc",
 "digest",
 "dotenvy",
 "either",
 "futures-channel",
 "futures-core",
 "futures-io",
 "futures-util",
 "generic-array",
 "hex",
 "hkdf",
 "hmac",
 "itoa",
 "log",
 "md-5",
 "memchr",
 "once_cell",
 "percent-encoding",
 "rand",
 "rsa",
 "serde",
 "sha1",
 "sha2",
 "smallvec",
 "sqlx-core",
 "stringprep",
 "thiserror",
 "tracing",
 "whoami",
]

[[package]]
name = "sqlx-postgres"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7c824eb80b894f926f89a0b9da0c7f435d27cdd35b8c655b114e58223918577e"
dependencies = [
 "atoi",
 "base64",
 "bitflags 2.13.2",
 "byteorder",
 "chrono",
 "crc",
 "dotenvy",
 "etcetera",
 "futures-channel",
 "futures-core",
 "futures-io",
 "futures-util",
 "hex",
 "hkdf",
 "hmac",
 "home",
 "itoa",
 "log",
 "md-5",
 "memchr",
 "once_cell",
 "rand",
 "serde",
 "serde_json",
 "sha2",
 "smallvec",
 "sqlx-core",
 "stringprep",
 "thiserror",
 "tracing",
 "whoami",
]

[[package]]
name = "sqlx-sqlite"
version = "0.7.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b244ef0a8414da0bed4bb1910426e890b19e5e9bccc27ada6b797d05c55ae0aa"
dependencies = [
 "atoi",
 "chrono",
 "flume",
 "futures-channel",
 "futures-core",
 "futures-executor",
 "futures-intrusive",
 "futures-util",
 "libsqlite3-sys",
 "log",
 "percent-encoding",
 "serde",
 "sqlx-core",
 "tracing",
 "url",
 "urlencoding",
]

[[package]]
name = "stable_deref_trait"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2be8dc25455e1f91df71bfa12ad37d7af1092ae736f3a6cd0e37bc7810596"

[[package]]
name = "stringprep"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7b4df3d392d81bd458a8a621b8bffbd2302a12ffe288a9d931670948749463b1"
dependencies = [
 "unicode-bidi",
 "unicode-normalization",
 "unicode-properties",
]

[[package]]
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

[[package]]
name = "syn"
version = "1.0.109"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b64191b275b66ffe2469e8af2c1cfe3bafa67b529ead792a6d0160888b4237"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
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
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2047c6ded9c721764247e62cd3b03c09ffc529b2ba5b10ec482ae507a4a70160"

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
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
dependencies = [
 "thiserror-impl",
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
 "socket2 0.6.5",
 "tokio-macros",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-io-timeout"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0bd86198d9ee903fedd2f9a2e72014287c0d9167e4ae43b5853007205dda1b76"
dependencies = [
 "pin-project-lite",
 "tokio",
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
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "76c4eb7a4e9ef9d4763600161f12f5070b92a578e1b634db88a6887844c91a13"
dependencies = [
 "async-stream",
 "async-trait",
 "axum",
 "base64",
 "bytes",
 "h2",
 "http",
 "http-body",
 "hyper",
 "hyper-timeout",
 "percent-encoding",
 "pin-project",
 "prost",
 "tokio",
 "tokio-stream",
 "tower",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "tonic-build"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "be4ef6dd70a610078cb4e338a0f79d06bc759ff1b22d2120c2ff02ae264ba9c2"
dependencies = [
 "prettyplease",
 "proc-macro2",
 "prost-build",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "tower"
version = "0.4.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8fa9be0de6cf49e536ce1851f987bd21a43b771b09473c3549a6c853db37c1c"
dependencies = [
 "futures-core",
 "futures-util",
 "indexmap 1.9.3",
 "pin-project",
 "pin-project-lite",
 "rand",
 "slab",
 "tokio",
 "tokio-util",
 "tower-layer",
 "tower-service",
 "tracing",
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
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

[[package]]
name = "unicode-bidi"
version = "0.3.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c1cb5db39152898a79168971543b1cb5020dff7fe43c8dc468b0885f5e29df5"

[[package]]
name = "unicode-ident"
version = "1.0.26"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d245f478577f809a851594d02313b640fb437e0bb33866753cff937863096954"

[[package]]
name = "unicode-normalization"
version = "0.1.25"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5fd4f6878c9cb28d874b009da9e8d183b5abc80117c40bbd187a1fde336be6e8"
dependencies = [
 "tinyvec",
]

[[package]]
name = "unicode-properties"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7df058c713841ad818f1dc5d3fd88063241cc61f49f5fbea4b951e8cf5a8d71d"

[[package]]
name = "unicode-segmentation"
version = "1.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6f5d3c3b1bf09027a88a6bc961fc00497d651009560b5463668dc81b0fa87a8"

[[package]]
name = "unicode_categories"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "39ec24b3121d976906ece63c9daad25b85969647682eee313cb5779fdd69e14e"

[[package]]
name = "url"
version = "2.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff67a8a4397373c3ef660812acab3268222035010ab8680ec4215f38ba3d0eed"
dependencies = [
 "form_urlencoded",
 "idna",
 "percent-encoding",
]

[[package]]
name = "urlencoding"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "daf8dba3b7eb870caf1ddeed7bc9d2a049f3cfdfae7cb521b087cc33ae4c49da"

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
name = "want"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bfa7760aed19e106de2c7c0b581b509f2f25d3dacaf737cb82ac61bc6d760b0e"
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
name = "wasite"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8dad83b4f25e74f184f64c43b150b91efe7647395b42289f38e50566d82855b"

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
name = "whoami"
version = "1.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d4a4db5077702ca3015d3d02d74974948aba2ad9e12ab7df718ee64ccd7e97d"
dependencies = [
 "libredox",
 "wasite",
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
version = "0.48.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "677d2418bec65e3338edb076e806bc1ec15693c5d0104683f2efe857f61056a9"
dependencies = [
 "windows-targets 0.48.5",
]

[[package]]
name = "windows-sys"
version = "0.52.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "282be5f36a8ce781fad8c8ae18fa3f9beff57ec1b52cb3de0789201425d9a33d"
dependencies = [
 "windows-targets 0.52.6",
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
 "windows_aarch64_gnullvm 0.48.5",
 "windows_aarch64_msvc 0.48.5",
 "windows_i686_gnu 0.48.5",
 "windows_i686_msvc 0.48.5",
 "windows_x86_64_gnu 0.48.5",
 "windows_x86_64_gnullvm 0.48.5",
 "windows_x86_64_msvc 0.48.5",
]

[[package]]
name = "windows-targets"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b724f72796e036ab90c1021d4780d4d3d648aca59e491e6b98e725b84e99973"
dependencies = [
 "windows_aarch64_gnullvm 0.52.6",
 "windows_aarch64_msvc 0.52.6",
 "windows_i686_gnu 0.52.6",
 "windows_i686_gnullvm",
 "windows_i686_msvc 0.52.6",
 "windows_x86_64_gnu 0.52.6",
 "windows_x86_64_gnullvm 0.52.6",
 "windows_x86_64_msvc 0.52.6",
]

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2b38e32f0abccf9987a4e3079dfb67dcd799fb61361e53e2882c3cbaf0d905d8"

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a4622180e7a0ec044bb555404c800bc9fd9ec262ec147edd5989ccd0c02cd3"

[[package]]
name = "windows_aarch64_msvc"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc35310971f3b2dbbf3f0690a219f40e2d9afcf64f9ab7cc1be722937c26b4bc"

[[package]]
name = "windows_aarch64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09ec2a7bb152e2252b53fa7803150007879548bc709c039df7627cabbd05d469"

[[package]]
name = "windows_i686_gnu"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a75915e7def60c94dcef72200b9a8e58e5091744960da64ec734a6c6e9b3743e"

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
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f55c233f70c4b27f66c523580f78f1004e8b5a8b659e05a4eb49d4166cca406"

[[package]]
name = "windows_i686_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "240948bc05c5e7c6dabba28bf89d89ffce3e303022809e73deaefe4f6ec56c66"

[[package]]
name = "windows_x86_64_gnu"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53d40abd2583d23e4718fddf1ebec84dbff8381c07cae67ff7768bbf19c6718e"

[[package]]
name = "windows_x86_64_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "147a5c80aabfbf0c7d901cb5895d1de30ef2907eb21fbbab29ca94c5b08b1a78"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b7b52767868a23d5bab768e390dc5f5c55825b6d30b86c844ff2dc7414044cc"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "24d5b23dc417412679681396f2b49f3de8c1473deb516bd34410872eff51ed0d"

[[package]]
name = "windows_x86_64_msvc"
version = "0.48.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed94fce61571a4006852b7389a063ab983c02eb1bb37b47f8272ce92d06d9538"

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
version = "0.8.59"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6df92bf3d9227be3d53173901ddbffac2babc27ae50f397776ffd6dc33f800cb"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.59"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac4f328cf2f05d084e496c3e9c3f33ed0a183656a16e1fcec4d464d8373aec82"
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
version = "1.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e13c156562582aa81c60cb29407084cdb54c4164760106ab78e6c5b0858cf64e"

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
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
