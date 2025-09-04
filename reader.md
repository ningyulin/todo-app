
npm create-next-app@latest todo-app
npm install @connectrpc/connect@1.6.1 @connectrpc/connect-web@1.6.1
npm install -D @bufbuild/protoc-gen-es @connectrpc/protoc-gen-connect-es@1.6.1

buf config init

buf.yaml
version: v1
modules:
  - path: proto
lint:
  use:
    - DEFAULT
breaking:
  use:
    - FILE

创建buf.gen.yaml
version: v1
plugins:
  - plugin: es
    out: src/app/gen
  - plugin: connect-es
    out: src/app/gen


npm generate  在package配置generate命令

