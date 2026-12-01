# Basic networking

## History of internet

Late 1960: ARPANET, US military developed. 1980s public expansions through universities and private companies. 1989-1991 WWW, Tim Berners Lee. 1990s+ standardizations and growth.

## Network types

PAN(Personal area network): Data transmission within close personal devices.
LAN(Local area network): Network that connects devices usually in the same building or local area.
MAN(Metropolitan area network): Multiple LANs.
WAN(Wide area network): Multiple MANs.
WLAN(Wireless local area network): LAN but without the wires, uses WAP.
VPN(Virtual private network): Type of network that makes use of existing private or public network infrastructure to provide a secured network connection.

## Network topology

Types of topology: Physical: actual physical stuff, locations. Logical: higher-level idea of the network, nodes, connections, variables.

Point-to-point (PPP) topology: two endpoints connected by middle link.

Bus topology: Single backbone (cable) as a communication medium. Uses T connectors. Communication through broadcasts. Pros: very easy to setup, simple to maintain, easy to connect new devices, requires less cable. Cons: limited cable length, limited number of nodes, dependency on central cable, troubleshooting is difficult, the performance is low with many devices(broadcasts), low security.

Star topology: End devices are connected to the central hub. Pros: easy to install and manage, easy to troubleshoot, data transfer faster than bus, data is more safe, any problem in one node doesn't hamper other nodes. Cons: dependency on central hub, size, performance depends on the hub, requires more cables.

Ring topology: End devices are connected in circular motion. Pros: very orderly network, data is quickly transferred, the transmission of data is relative, additional nodes has very little impact on bandwidth. Cons: dependency on each end device, changing devices affects network, slower than ethernet, difficult to troubleshoot, all end devices must be on. Most cons can be diminished by using dual-ring topology.

Mesh topology: Each end device is connected to the other end devices. Pros: really fast. Cons: really high cost of implementation.

Hybrid topology: Mix and match of different topologies, common example is tree topology which is hybrid of bus and star.

## Network devices

Hierarchial internetworking model: 