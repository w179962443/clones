# container Project Overview

> Source: https://github.com/apple/container
> Cloned: 2026-06-18

---

## What is this project?

**container** -- ### Requirements

### README Summary

```
<h1>
  <img alt="Containerization logo" src="./assets/Containerization-Logo.png" width="70" valign="middle">
  &nbsp;container
</h1>

`container` is a tool that you can use to create and run Linux containers as lightweight virtual machines on your Mac. It's written in Swift, and optimized for Apple silicon.

The tool consumes and produces [OCI-compatible container images](https://github.com/opencontainers/image-spec), so you can pull and run images from any standard container registry. You can push images that you build to those registries as well, and run the images in any other OCI-compatible application.

`container` uses the [Containerization](https://github.com/apple/containerization) Swift package for low-level container, image, and process management.

![introductory movie showing some basic commands](./docs/assets/landing-movie.gif)

## Get started

### Requirements

You need a Mac with Apple silicon to run `container`. To build it, see the [BUILDING](./BUILDING.md) document.

`container` is supported on macOS 26, since it takes advantage of new features and enhancements to virtualization and networking in this release. We do not support older versions of macOS and the `container` maintainers typically will not address issues that cannot be reproduced on macOS 26.

### Initial install

Download the latest signed installer package for `container` from the [GitHub release page](https://github.com/apple/container/releases).

To install the tool, double-click the package file and follow the instructions. Enter your administrator password when prompted, to give the installer permission to place the installed files under `/usr/local`.

Start the system service with:

```bash
container system start
```

### Upgrade or downgrade

For both upgrading and downgrading, you can manually download and install the signed installer package by following the steps from [initial install](#initial-install) or use the `update-container.sh` script (installed to `/usr/local/bin`).

If you're upgrading or downgrading, you must stop your existing `container`:

```bash
... (see full README.md)
```

### Tech Stack

- **Project type**: C/C++/Make
- **Files**: 460 | **Directories**: 110

## Directory Tree

```
container/
|-- .github/
|   |-- ISSUE_TEMPLATE/
|   |   |-- 01-bug.yml
|   |   |-- 02-feature.yml
|   |   +-- config.yml
|   |-- workflows/
|   |   |-- common.yml
|   |   |-- docs-release.yml
|   |   |-- merge-build.yml
|   |   |-- pr-build.yml
|   |   |-- pr-coverage-comment.yml
|   |   |-- pr-label-analysis.yml
|   |   |-- pr-label-apply.yml
|   |   |-- release-build.yml
|   |   +-- release.yml
|   |-- dependabot.yml
|   |-- labeler.yml
|   +-- pull_request_template.md
|-- assets/
|   +-- Containerization-Logo.png
|-- docs/
|   |-- assets/
|   |   |-- functional-model-light.svg
|   |   +-- landing-movie.gif
|   |-- tutorials/
|   |   |-- container-system-config-tutorial.md
|   |   +-- start-here.md
|   |-- bug-report-how-to.md
|   |-- command-reference.md
|   |-- container-machine.md
|   |-- container-system-config.md
|   |-- how-to.md
|   +-- technical-overview.md
|-- examples/
|   +-- container-machine-vscode/
|       |-- Dockerfile
|       +-- README.md
|-- scripts/
|   |-- container-header-style.toml
|   |-- ensure-container-stopped.sh
|   |-- ensure-hawkeye-exists.sh
|   |-- install-hawkeye.sh
|   |-- install-init.sh
|   |-- license-header.txt
|   |-- make-docs.sh
|   |-- pre-commit.fmt
|   |-- uninstall-container.sh
|   +-- update-container.sh
|-- signing/
|   |-- container-network-vmnet.entitlements
|   +-- container-runtime-linux.entitlements
|-- Sources/
|   |-- APIServer/
|   |   |-- APIServer.swift
|   |   |-- APIServer+Start.swift
|   |   |-- ContainerDNSHandler.swift
|   |   +-- LocalhostDNSHandler.swift
|   |-- CAuditToken/
|   |   |-- include/
|   |   |   +-- AuditToken.h
|   |   +-- AuditToken.c
|   |-- CLI/
|   |   +-- ContainerCLI.swift
|   |-- ContainerBuild/
|   |   |-- BuildAPI+Extensions.swift
|   |   |-- Builder.grpc.swift
|   |   |-- Builder.pb.swift
|   |   |-- Builder.swift
|   |   |-- BuildFile.swift
|   |   |-- BuildFSSync.swift
|   |   |-- BuildImageResolver.swift
|   |   |-- BuildPipelineHandler.swift
|   |   |-- BuildRemoteContentProxy.swift
|   |   |-- BuildStdio.swift
|   |   |-- Globber.swift
|   |   |-- TerminalCommand.swift
|   |   +-- URL+Extensions.swift
|   |-- ContainerCommands/
|   |   |-- Builder/
|   |   |   |-- Builder.swift
|   |   |   |-- BuilderDelete.swift
|   |   |   |-- BuilderStart.swift
|   |   |   |-- BuilderStatus.swift
|   |   |   +-- BuilderStop.swift
|   |   |-- Container/
|   |   |   |-- ContainerCopy.swift
|   |   |   |-- ContainerCreate.swift
|   |   |   |-- ContainerDelete.swift
|   |   |   |-- ContainerExec.swift
|   |   |   |-- ContainerExport.swift
|   |   |   |-- ContainerInspect.swift
|   |   |   |-- ContainerKill.swift
|   |   |   |-- ContainerList.swift
|   |   |   |-- ContainerLogs.swift
|   |   |   |-- ContainerPrune.swift
|   |   |   |-- ContainerRun.swift
|   |   |   |-- ContainerStart.swift
|   |   |   |-- ContainerStats.swift
|   |   |   |-- ContainerStop.swift
|   |   |   |-- ManagedContainer+ListDisplayable.swift
|   |   |   +-- ProcessUtils.swift
|   |   |-- Image/
|   |   |   |-- ImageCommand.swift
|   |   |   |-- ImageDelete.swift
|   |   |   |-- ImageInspect.swift
|   |   |   |-- ImageList.swift
|   |   |   |-- ImageLoad.swift
|   |   |   |-- ImagePrune.swift
|   |   |   |-- ImagePull.swift
|   |   |   |-- ImagePush.swift
|   |   |   |-- ImageResource+ListDisplayable.swift
|   |   |   |-- ImageSave.swift
|   |   |   +-- ImageTag.swift
|   |   |-- Machine/
|   |   |   |-- MachineCommand.swift
|   |   |   |-- MachineCreate.swift
|   |   |   |-- MachineDelete.swift
|   |   |   |-- MachineHelpers.swift
|   |   |   |-- MachineInspect.swift
|   |   |   |-- MachineList.swift
|   |   |   |-- MachineLogs.swift
|   |   |   |-- MachineRun.swift
|   |   |   |-- MachineSet.swift
|   |   |   |-- MachineSetDefault.swift
|   |   |   +-- MachineStop.swift
|   |   |-- Network/
|   |   |   |-- NetworkCommand.swift
|   |   |   |-- NetworkCreate.swift
|   |   |   |-- NetworkDelete.swift
|   |   |   |-- NetworkInspect.swift
|   |   |   |-- NetworkList.swift
|   |   |   |-- NetworkPrune.swift
|   |   |   +-- NetworkResource+ListDisplayable.swift
|   |   |-- Registry/
|   |   |   |-- RegistryCommand.swift
|   |   |   |-- RegistryList.swift
|   |   |   |-- RegistryLogin.swift
|   |   |   +-- RegistryLogout.swift
|   |   |-- System/
|   |   |   |-- DNS/
|   |   |   |   ...
|   |   |   |-- Kernel/
|   |   |   |   ...
|   |   |   |-- Property/
|   |   |   |   ...
|   |   |   |-- SystemCommand.swift
|   |   |   |-- SystemDF.swift
|   |   |   |-- SystemDNS.swift
|   |   |   |-- SystemKernel.swift
|   |   |   |-- SystemLogs.swift
|   |   |   |-- SystemProperty.swift
|   |   |   |-- SystemStart.swift
|   |   |   |-- SystemStatus.swift
|   |   |   |-- SystemStop.swift
|   |   |   +-- SystemVersion.swift
|   |   |-- Volume/
|   |   |   |-- VolumeCommand.swift
|   |   |   |-- VolumeCreate.swift
|   |   |   |-- VolumeDelete.swift
|   |   |   |-- VolumeInspect.swift
|   |   |   |-- VolumeList.swift
|   |   |   |-- VolumePrune.swift
|   |   |   +-- VolumeResource+ListDisplayable.swift
|   |   |-- AggregateError.swift
|   |   |-- Application.swift
|   |   |-- AsyncLoggableCommand.swift
|   |   |-- BuildCommand.swift
|   |   |-- DefaultCommand.swift
|   |   |-- Flags+ProgressConfig.swift
|   |   |-- HelpCommand.swift
|   |   |-- ListDisplayable.swift
|   |   |-- ListFormat.swift
|   |   |-- OutputRendering.swift
|   |   +-- TableOutput.swift
|   |-- ContainerLog/
|   |   |-- FileLogHandler.swift
|   |   |-- OSLogHandler.swift
|   |   |-- ServiceLogger.swift
|   |   +-- StderrLogHandler.swift
|   |-- ContainerOS/
|   |   |-- DirectoryWatcher.swift
|   |   +-- LocalNetworkPrivacy.swift
|   |-- ContainerPersistence/
|   |   |-- ConfigCodingStrategy.swift
|   |   |-- ConfigSnapshotDecoder.swift
|   |   |-- ConfigSnapshotDecoderContainers.swift
|   |   |-- ConfigurationLoader.swift
|   |   |-- ContainerSystemConfig.swift
|   |   |-- EntityStore.swift
|   |   |-- FilePath+Symlinks.swift
|   |   |-- MachineConfig.swift
|   |   |-- Measurement+Parse.swift
|   |   |-- MemorySize.swift
|   |   +-- PathUtils.swift
|   |-- ContainerPlugin/
|   |   |-- ApplicationRoot.swift
|   |   |-- FilePath+Resolve.swift
|   |   |-- InstallRoot.swift
|   |   |-- LaunchPlist.swift
|   |   |-- LogRoot.swift
|   |   |-- Plugin.swift
|   |   |-- PluginConfig.swift
|   |   |-- PluginFactory.swift
|   |   |-- PluginLoader.swift
|   |   |-- PluginStateRoot.swift
|   |   +-- ServiceManager.swift
|   |-- ContainerResource/
|   |   |-- Common/
|   |   |   |-- ApplicationError.swift
|   |   |   |-- FileManager+AllocatedSize.swift
|   |   |   |-- ManagedResource.swift
|   |   |   +-- ResourceLabels.swift
|   |   |-- Container/
|   |   |   |-- Bundle.swift
|   |   |   |-- ContainerConfiguration.swift
|   |   |   |-- ContainerCreateOptions.swift
|   |   |   |-- ContainerListFilters.swift
|   |   |   |-- ContainerSnapshot.swift
|   |   |   |-- ContainerStats.swift
|   |   |   |-- ContainerStatus.swift
|   |   |   |-- ContainerStopOptions.swift
|   |   |   |-- Filesystem.swift
|   |   |   |-- ManagedContainer.swift
|   |   |   |-- ProcessConfiguration.swift
|   |   |   |-- PublishPort.swift
|   |   |   |-- PublishSocket.swift
|   |   |   +-- RuntimeStatus.swift
|   |   |-- Image/
|   |   |   |-- ImageDescription.swift
|   |   |   +-- ImageResource.swift
|   |   |-- Network/
|   |   |   |-- Attachment.swift
|   |   |   |-- AttachmentConfiguration.swift
|   |   |   |-- NetworkConfiguration.swift
|   |   |   |-- NetworkMode.swift
|   |   |   |-- NetworkResource.swift
|   |   |   +-- NetworkStatus.swift
|   |   |-- Registry/
|   |   |   +-- RegistryResource.swift
|   |   +-- Volume/
|   |       |-- VolumeConfiguration.swift
|   |       +-- VolumeResource.swift
|   |-- ContainerTestSupport/
|   |   +-- TemporaryStorage.swift
|   |-- ContainerVersion/
|   |   |-- Bundle+AppBundle.swift
|   |   |-- CommandLine+Executable.swift
|   |   +-- ReleaseVersion.swift
|   |-- ContainerXPC/
|   |   |-- XPCClient.swift
|   |   |-- XPCClientSession.swift
|   |   |-- XPCMessage.swift
|   |   |-- XPCServer.swift
|   |   +-- XPCServerSession.swift
|   |-- CVersion/
|   |   |-- include/
|   |   |   +-- Version.h
|   |   +-- Version.c
|   |-- DNSServer/
|   |   |-- Handlers/
|   |   |   |-- CompositeResolver.swift
|   |   |   |-- HostTableResolver.swift
|   |   |   |-- NxDomainResolver.swift
|   |   |   +-- StandardQueryValidator.swift
|   |   |-- Records/
|   |   |   |-- DNSBindError.swift
|   |   |   |-- DNSEnums.swift
|   |   |   |-- DNSName.swift
|   |   |   |-- IPAddressProtocol.swift
|   |   |   |-- Message.swift
|   |   |   |-- Question.swift
|   |   |   |-- ResourceRecord.swift
|   |   |   +-- UInt8+Binding.swift
|   |   |-- DNSHandler.swift
|   |   |-- DNSServer.swift
|   |   |-- DNSServer+Handle.swift
|   |   +-- Types.swift
|   |-- Plugins/
|   |   |-- CoreImages/
|   |   |   |-- config.toml
|   |   |   +-- ImagesHelper.swift
|   |   |-- MachineAPIServer/
|   |   |   |-- Resources/
|   |   |   |   ...
|   |   |   |-- config.toml
|   |   |   |-- MachineAPIServer.swift
|   |   |   +-- MachineAPIServer+Start.swift
|   |   |-- NetworkVmnet/
|   |   |   |-- config.toml
|   |   |   |-- NetworkVmnetHelper.swift
|   |   |   +-- NetworkVmnetHelper+Start.swift
|   |   +-- RuntimeLinux/
|   |       |-- config.toml
|   |       |-- RuntimeLinuxHelper.swift
|   |       +-- RuntimeLinuxHelper+Start.swift
|   |-- Services/
|   |   |-- ContainerAPIService/
|   |   |   |-- Client/
|   |   |   |   ...
|   |   |   +-- Server/
|   |   |       ...
|   |   |-- ContainerImagesService/
|   |   |   |-- Client/
|   |   |   |   ...
|   |   |   +-- Server/
|   |   |       ...
|   |   |-- MachineAPIService/
|   |   |   |-- Client/
|   |   |   |   ...
|   |   |   +-- Server/
|   |   |       ...
|   |   |-- Network/
|   |   |   |-- Client/
|   |   |   |   ...
|   |   |   +-- Server/
|   |   |       ...
|   |   |-- NetworkVmnet/
|   |   |   +-- Server/
|   |   |       ...
|   |   |-- Runtime/
|   |   |   +-- RuntimeClient/
|   |   |       ...
|   |   +-- RuntimeLinux/
|   |       |-- Client/
|   |       |   ...
|   |       +-- Server/
|   |           ...
|   |-- SocketForwarder/
|   |   |-- ConnectHandler.swift
|   |   |-- GlueHandler.swift
|   |   |-- LRUCache.swift
|   |   |-- SocketForwarder.swift
|   |   |-- SocketForwarderResult.swift
|   |   |-- TCPForwarder.swift
|   |   +-- UDPForwarder.swift
|   +-- TerminalProgress/
|       |-- Int+Formatted.swift
|       |-- Int64+Formatted.swift
|       |-- ProgressBar.swift
|       |-- ProgressBar+Add.swift
|       |-- ProgressBar+State.swift
|       |-- ProgressBar+Terminal.swift
|       |-- ProgressConfig.swift
|       |-- ProgressTaskCoordinator.swift
|       |-- ProgressTheme.swift
|       |-- ProgressUpdate.swift
|       +-- StandardError.swift
|-- Tests/
|   |-- CLITests/
|   |   |-- Subcommands/
|   |   |   |-- Build/
|   |   |   |   ...
|   |   |   |-- Containers/
|   |   |   |   ...
|   |   |   |-- Images/
|   |   |   |   ...
|   |   |   |-- Machine/
|   |   |   |   ...
|   |   |   |-- Networks/
|   |   |   |   ...
|   |   |   |-- Plugins/
|   |   |   |   ...
|   |   |   |-- Registry/
|   |   |   |   ...
|   |   |   |-- Run/
|   |   |   |   ...
|   |   |   |-- System/
|   |   |   |   ...
|   |   |   +-- Volumes/
|   |   |       ...
|   |   |-- Utilities/
|   |   |   |-- CLITest.swift
|   |   |   |-- SerialSuiteTrait.swift
|   |   |   +-- SerialSuiteTraitTests.swift
|   |   |-- TestCLIHelp.swift
|   |   +-- TestCLINoParallelCases.swift
|   |-- ContainerAPIClientTests/
|   |   |-- ArchTests.swift
|   |   |-- DefaultPlatformTests.swift
|   |   |-- DiskUsageTests.swift
|   |   |-- HostDNSResolverTest.swift
|   |   |-- Measurement+ParseTests.swift
|   |   |-- MemorySizeTests.swift
|   |   |-- PacketFilterTest.swift
|   |   |-- ParserTest.swift
|   |   |-- RequestSchemeTests.swift
|   |   +-- UtilityTests.swift
|   |-- ContainerAPIServiceTests/
|   |   +-- RuntimeConfigurationTests.swift
|   |-- ContainerBuildTests/
|   |   |-- BuilderExtensionsTests.swift
|   |   |-- BuildFile.swift
|   |   +-- GlobberTests.swift
|   |-- ContainerCommandsTests/
|   |   |-- HelpCommandTests.swift
|   |   +-- ListFormattingTests.swift
|   |-- ContainerNetworkServerTests/
|   |   +-- AttachmentAllocatorTest.swift
|   |-- ContainerOSTests/
|   |   +-- DirectoryWatcherTest.swift
|   |-- ContainerPersistenceTests/
|   |   |-- ConfigSnapshotDecoderTests.swift
|   |   |-- ConfigurationLoaderTests.swift
|   |   |-- FilePathSymlinksTests.swift
|   |   |-- FilesystemEntityStoreTests.swift
|   |   +-- PathUtilsTests.swift
|   |-- ContainerPluginTests/
|   |   |-- FilePath+ResolveTests.swift
|   |   |-- MockPluginFactory.swift
|   |   |-- PluginConfigTest.swift
|   |   |-- PluginFactoryTest.swift
|   |   |-- PluginLoaderTest.swift
|   |   |-- PluginTest.swift
|   |   +-- RootPathTests.swift
|   |-- ContainerResourceTests/
|   |   |-- ContainerConfigurationTests.swift
|   |   |-- ManagedContainerTests.swift
|   |   |-- ManagedResourceTests.swift
|   |   |-- NetworkConfigurationTest.swift
|   |   |-- PublishPortTests.swift
|   |   |-- PublishSocketTests.swift
|   |   |-- RegistryResourceTests.swift
|   |   |-- ResourceLabelsTest.swift
|   |   |-- VolumeConfigurationTests.swift
|   |   |-- VolumeJournalConfigTests.swift
|   |   +-- VolumeValidationTests.swift
|   |-- ContainerVersionTests/
|   |   |-- Bundle+AppBundleTests.swift
|   |   +-- CommandLine+ExecutableTests.swift
|   |-- DNSServerTests/
|   |   |-- CompositeResolverTest.swift
|   |   |-- HostTableResolverTest.swift
|   |   |-- MockHandlers.swift
|   |   |-- NxDomainResolverTest.swift
|   |   |-- RecordsTests.swift
|   |   +-- StandardQueryValidatorTest.swift
|   |-- SocketForwarderTests/
|   |   |-- ConnectHandlerRaceTest.swift
|   |   |-- LRUCacheTest.swift
|   |   |-- TCPEchoHandler.swift
|   |   |-- TCPEchoServer.swift
|   |   |-- TCPForwarderTest.swift
|   |   |-- UDPEchoHandler.swift
|   |   |-- UDPEchoServer.swift
|   |   +-- UDPForwarderTest.swift
|   +-- TerminalProgressTests/
|       +-- ProgressBarTests.swift
|-- .gitignore
|-- .spi.yml
|-- .swift-format
|-- .swift-format-nolint
|-- BUILDING.md
|-- CONTRIBUTING.md
|-- LICENSE
|-- licenserc.toml
|-- MAINTAINERS.txt
|-- Makefile
|-- NOTICE.md
|-- Package.resolved
|-- Package.swift
|-- Protobuf.Makefile
|-- README.md
+-- SECURITY.md
```

## Root Files

| File | Description |
|------|-------------|
| `.gitignore` | Git ignore rules |
| `BUILDING.md` |  |
| `CONTRIBUTING.md` | Contributing guide |
| `LICENSE` | Open source license |
| `MAINTAINERS.txt` |  |
| `Makefile` | Build automation |
| `NOTICE.md` |  |
| `Package.resolved` |  |
| `Package.swift` |  |
| `Protobuf.Makefile` |  |
| `README.md` | Project documentation |
| `SECURITY.md` | Security policy |
| `licenserc.toml` |  |

## Directory Descriptions

| Directory | Description |
|-----------|-------------|
| `.github/` | GitHub Actions / templates |
| `Sources/` |  |
| `Tests/` |  |
| `assets/` | Assets (images, fonts) |
| `docs/` | Documentation |
| `examples/` | Examples |
| `scripts/` | Scripts / tooling |
| `signing/` |  |

---

*Auto-generated by scripts/analyze-repo.mjs*