export type Question = {
  id: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  answer: number; // 0-based index
  explanation: string;
  cliOutput?: string; // optional CLI/show output shown in monospace
};

export const CATEGORIES = [
  "Switching Fundamentals",
  "IPv4 Addressing & Subnetting",
  "Number Systems",
  "IPv6",
  "VLANs",
  "Spanning Tree Protocol",
  "EtherChannel",
  "Routing",
  "Network Fundamentals",
  "Cisco IOS Configuration",
  "TCP & UDP",
  "DHCP & ARP",
  "Security",
  "ICMP & Troubleshooting",
];

export const questions: Question[] = [
  {
    id: 1,
    category: "Switching Fundamentals",
    difficulty: "easy",
    question:
      "A switch receives a frame with a destination MAC address that is not in its MAC address table. What does the switch do?",
    options: [
      "Drops the frame",
      "Forwards the frame out all ports except the receiving port",
      "Forwards the frame to the default gateway",
      "Sends the frame to the router",
    ],
    answer: 1,
    explanation:
      "When the destination MAC is unknown, the switch floods the frame out all ports except the one it was received on.",
  },
  {
    id: 2,
    category: "Security",
    difficulty: "medium",
    question:
      "A network administrator configures the following on a switch port. What happens when a third device connects to this port?",
    options: [
      "The switch allows the third device and logs a message",
      "The switch drops traffic from the third device but remains operational",
      "The switch shuts down the port",
      "The switch reboots",
    ],
    answer: 2,
    explanation:
      "With `violation shutdown`, the switch shuts down the port when the maximum MAC addresses is exceeded.",
    cliOutput: `SW1(config-if)# switchport port-security
SW1(config-if)# switchport port-security maximum 2
SW1(config-if)# switchport port-security violation shutdown`,
  },
  {
    id: 3,
    category: "IPv6",
    difficulty: "easy",
    question:
      "What is the correct IPv6 format for the IPv6 address 2001:0db8:0000:0000:0000:0000:0000:0001 after compression?",
    options: [
      "2001:db8::1",
      "2001:db8:0:0:0:0:0:1",
      "2001:db8:0:0::1",
      "2001:db8:0:0:0:0:0:1",
    ],
    answer: 0,
    explanation:
      "2001:0db8:0000:0000:0000:0000:0000:0001 compresses to 2001:db8::1.",
  },
  {
    id: 4,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question:
      "A technician is troubleshooting a network and sees the IP address 169.254.0.1 on a client. What does this indicate?",
    options: [
      "The client has a valid IP address from a DHCP server",
      "The client has failed to obtain an IP address from DHCP and assigned itself an APIPA address",
      "The client is using a public IP address",
      "The client has a duplicate IP address conflict",
    ],
    answer: 1,
    explanation: "169.254.x.x is the APIPA range assigned when DHCP fails.",
  },
  {
    id: 5,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question: "Which of the following is a public IPv4 address?",
    options: ["10.0.0.1", "172.16.0.1", "192.168.1.1", "203.0.113.1"],
    answer: 3,
    explanation:
      "203.0.113.1 is public. The others are private RFC 1918 addresses.",
  },
  {
    id: 6,
    category: "Routing",
    difficulty: "medium",
    question:
      "A router receives a packet with a destination IP of 192.168.1.100. Based on the routing table shown, what does the router do?",
    options: [
      "Forwards the packet out GigabitEthernet0/0",
      "Forwards the packet out GigabitEthernet0/1",
      "Forwards the packet to 192.168.1.1",
      "Drops the packet",
    ],
    answer: 0,
    explanation:
      "The packet matches the directly connected network 192.168.1.0/24 on Gig0/0.",
    cliOutput: `C   192.168.1.0/24 is directly connected, GigabitEthernet0/0
C   192.168.2.0/24 is directly connected, GigabitEthernet0/1
S*  0.0.0.0/0 [1/0] via 192.168.1.1`,
  },
  {
    id: 7,
    category: "Switching Fundamentals",
    difficulty: "medium",
    question:
      "Which three fields are found in an Ethernet frame header? (Choose three)",
    options: [
      "Destination MAC Address, Source MAC Address, and Type/Length",
      "Destination MAC Address, Source IP Address, and TTL",
      "Source IP Address, Destination IP Address, and Type/Length",
      "Source MAC Address, Destination IP Address, and FCS",
    ],
    answer: 0,
    explanation:
      "Ethernet frame header includes Destination MAC, Source MAC, and Type/Length.",
  },
  {
    id: 8,
    category: "TCP & UDP",
    difficulty: "medium",
    question: "What is the purpose of the TCP window size field?",
    options: [
      "To identify the type of application data",
      "To indicate the amount of data the receiver can accept before acknowledgment",
      "To check for errors in the TCP segment",
      "To establish the TCP connection",
    ],
    answer: 1,
    explanation:
      "The window size indicates the amount of data the receiver is willing to accept before sending an acknowledgment.",
  },
  {
    id: 9,
    category: "Switching Fundamentals",
    difficulty: "easy",
    question:
      "What is the function of the Frame Check Sequence (FCS) in an Ethernet frame?",
    options: [
      "To identify the source and destination MAC addresses",
      "To detect errors in the frame",
      "To carry the IP packet payload",
      "To indicate the frame's length",
    ],
    answer: 1,
    explanation:
      "The FCS is used for error detection (Cyclic Redundancy Check).",
  },
  {
    id: 10,
    category: "Security",
    difficulty: "easy",
    question:
      "A network administrator is implementing defense-in-depth. Which approach is correct?",
    options: [
      "Relying solely on a firewall for security",
      "Using multiple layers of security controls",
      "Disabling all security features for performance",
      "Using only antivirus software",
    ],
    answer: 1,
    explanation: "Defense-in-depth uses multiple layers of security.",
  },
  {
    id: 11,
    category: "Number Systems",
    difficulty: "easy",
    question: "Convert the binary number 11000011 to decimal.",
    options: ["195", "131", "195", "129"],
    answer: 0,
    explanation: "11000011 = 128 + 64 + 2 + 1 = 195.",
  },
  {
    id: 12,
    category: "Network Fundamentals",
    difficulty: "easy",
    question: "What is the primary function of DNS?",
    options: [
      "To assign IP addresses to devices",
      "To resolve domain names to IP addresses",
      "To route packets between networks",
      "To translate MAC addresses to IP addresses",
    ],
    answer: 1,
    explanation:
      "DNS resolves human-friendly domain names to IP addresses.",
  },
  {
    id: 13,
    category: "VLANs",
    difficulty: "easy",
    question: "What is the purpose of the native VLAN on a trunk link?",
    options: [
      "To carry traffic for multiple VLANs with tags",
      "To carry untagged traffic",
      "To prioritize voice traffic",
      "To carry routing updates",
    ],
    answer: 1,
    explanation:
      "The native VLAN carries untagged traffic on a trunk link.",
  },
  {
    id: 14,
    category: "Cisco IOS Configuration",
    difficulty: "easy",
    question:
      "A network administrator enters the following commands on a switch. What is the result of the hostname command?",
    options: [
      "The switch's IP address is changed",
      "The switch's prompt changes from \"Switch\" to \"SW1\"",
      "The switch's MAC address is modified",
      "The switch is configured with a default gateway",
    ],
    answer: 1,
    explanation: "The hostname command changes the device prompt.",
    cliOutput: `Switch> enable
Switch# configure terminal
Switch(config)# hostname SW1
SW1(config)#`,
  },
  {
    id: 15,
    category: "Network Fundamentals",
    difficulty: "easy",
    question: "Which statement correctly describes converged networks?",
    options: [
      "They separate voice, video, and data traffic onto different physical networks",
      "They combine voice, video, and data traffic over a single network infrastructure",
      "They only support data traffic",
      "They require separate cabling for each service type",
    ],
    answer: 1,
    explanation:
      "Converged networks combine voice, video, and data over a single infrastructure.",
  },
  {
    id: 16,
    category: "Number Systems",
    difficulty: "easy",
    question: "What is the decimal value of the hexadecimal number 0x2F?",
    options: ["47", "31", "42", "53"],
    answer: 0,
    explanation: "0x2F = (2×16) + (15×1) = 32 + 15 = 47.",
  },
  {
    id: 17,
    category: "ICMP & Troubleshooting",
    difficulty: "easy",
    question: "What does the command `ping 192.168.1.1` use to verify connectivity?",
    options: [
      "UDP segments",
      "TCP segments",
      "ICMP echo requests and replies",
      "ARP requests",
    ],
    answer: 2,
    explanation:
      "Ping uses ICMP Echo Request and Echo Reply messages.",
  },
  {
    id: 18,
    category: "Network Fundamentals",
    difficulty: "easy",
    question: "Which two protocols are used for email? (Choose two)",
    options: [
      "SMTP and POP3",
      "HTTP and SNMP",
      "SMTP and DNS",
      "POP3 and SNMP",
    ],
    answer: 0,
    explanation:
      "SMTP is used for sending email, and POP3 is used for receiving email.",
  },
  {
    id: 19,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question:
      "What is the network address for the IP address 172.16.50.5 with a subnet mask of 255.255.255.0?",
    options: [
      "172.16.50.0",
      "172.16.0.0",
      "172.16.50.5",
      "172.16.255.0",
    ],
    answer: 0,
    explanation:
      "172.16.50.5 with 255.255.255.0 gives network address 172.16.50.0.",
  },
  {
    id: 20,
    category: "VLANs",
    difficulty: "medium",
    question:
      "A switch has three VLANs configured: VLAN 10, VLAN 20, and VLAN 30. A frame with VLAN tag 10 arrives on a trunk port. How does the switch process this frame?",
    options: [
      "It drops the frame because it's tagged",
      "It forwards the frame only to ports in VLAN 10",
      "It forwards the frame to all ports regardless of VLAN",
      "It strips the tag and forwards to all ports",
    ],
    answer: 1,
    explanation:
      "The switch forwards tagged frames to ports belonging to the same VLAN.",
  },
  {
    id: 21,
    category: "Switching Fundamentals",
    difficulty: "medium",
    question:
      "Which two characteristics describe the difference between a switch and a hub? (Choose two)",
    options: [
      "A switch forwards frames based on MAC addresses and divides collision domains; a hub repeats signals out all ports and has a single collision domain",
      "A switch operates at Layer 3; a hub operates at Layer 2",
      "A switch requires IP addressing; a hub does not",
      "A switch is a repeater; a hub is a multiport bridge",
    ],
    answer: 0,
    explanation:
      "Switches forward based on MAC addresses and create separate collision domains.",
  },
  {
    id: 22,
    category: "Security",
    difficulty: "easy",
    question:
      "Which type of malware spreads by replicating itself without user interaction and can infect other systems over the network?",
    options: ["Virus", "Trojan", "Worm", "Ransomware"],
    answer: 2,
    explanation:
      "Worms self-replicate and spread over networks without user interaction.",
  },
  {
    id: 23,
    category: "TCP & UDP",
    difficulty: "easy",
    question: "What is the function of the TCP three-way handshake?",
    options: [
      "To establish a reliable connection between source and destination",
      "To send data without acknowledgment",
      "To assign IP addresses dynamically",
      "To resolve MAC addresses",
    ],
    answer: 0,
    explanation:
      "The three-way handshake (SYN, SYN-ACK, ACK) establishes a reliable TCP connection.",
  },
  {
    id: 24,
    category: "Switching Fundamentals",
    difficulty: "medium",
    question:
      "A switch receives a frame with the destination MAC address 01:00:5E:00:00:01. What type of address is this?",
    options: [
      "Unicast MAC address",
      "Broadcast MAC address",
      "Multicast MAC address",
      "Locally administered MAC address",
    ],
    answer: 2,
    explanation:
      "01:00:5E:00:00:01 is a multicast MAC address (the first byte ends in 1).",
  },
  {
    id: 25,
    category: "TCP & UDP",
    difficulty: "easy",
    question:
      "Which protocol is connectionless and does not provide reliability, flow control, or error recovery?",
    options: ["TCP", "UDP", "IP", "ICMP"],
    answer: 1,
    explanation:
      "UDP is connectionless and doesn't provide reliability, flow control, or error recovery.",
  },
  {
    id: 26,
    category: "DHCP & ARP",
    difficulty: "easy",
    question: "What is the purpose of ARP?",
    options: [
      "To resolve an IP address to a MAC address",
      "To resolve a MAC address to an IP address",
      "To resolve a hostname to an IP address",
      "To resolve a domain name to an IP address",
    ],
    answer: 0,
    explanation: "ARP resolves IP addresses to MAC addresses.",
  },
  {
    id: 27,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question:
      "A network administrator is subnetting the network 10.0.0.0/8 into /16 subnets. How many usable subnets are created?",
    options: ["64", "128", "256", "512"],
    answer: 2,
    explanation:
      "Moving from /8 to /16 adds 8 bits (16 - 8 = 8). 2^8 = 256 subnets.",
  },
  {
    id: 28,
    category: "Switching Fundamentals",
    difficulty: "medium",
    question:
      "What is the default aging time for MAC addresses in a Cisco switch's MAC address table?",
    options: [
      "60 seconds",
      "300 seconds (5 minutes)",
      "600 seconds (10 minutes)",
      "1800 seconds (30 minutes)",
    ],
    answer: 1,
    explanation:
      "The default MAC address aging time is 300 seconds (5 minutes).",
  },
  {
    id: 29,
    category: "Security",
    difficulty: "easy",
    question:
      "Which type of attack involves overwhelming a system with excessive traffic to make it unavailable?",
    options: [
      "DDoS (Distributed Denial of Service)",
      "Man-in-the-Middle",
      "Phishing",
      "ARP poisoning",
    ],
    answer: 0,
    explanation:
      "DDoS is a Denial of Service attack using multiple systems.",
  },
  {
    id: 30,
    category: "VLANs",
    difficulty: "easy",
    question: "What is the purpose of a VLAN trunk?",
    options: [
      "To carry traffic for multiple VLANs between switches",
      "To connect a single device to the network",
      "To provide internet access",
      "To assign IP addresses to devices",
    ],
    answer: 0,
    explanation:
      "VLAN trunks carry multiple VLAN traffic between switches.",
  },
  {
    id: 31,
    category: "VLANs",
    difficulty: "medium",
    question:
      "A network administrator configures the following. What is the result?",
    options: [
      "Port Fa0/1 is configured as a trunk port",
      "Port Fa0/1 is assigned to VLAN 10 as an access port",
      "VLAN 10 is deleted",
      "The switch is now a router",
    ],
    answer: 1,
    explanation: "Port Fa0/1 is configured as an access port in VLAN 10.",
    cliOutput: `SW1(config)# vlan 10
SW1(config-vlan)# name Sales
SW1(config-vlan)# exit
SW1(config)# interface fastEthernet 0/1
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10`,
  },
  {
    id: 32,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question: "What is the broadcast address for the network 192.168.5.64/26?",
    options: [
      "192.168.5.127",
      "192.168.5.128",
      "192.168.5.63",
      "192.168.5.255",
    ],
    answer: 0,
    explanation:
      "/26 subnet size = 64. Network .64, broadcast .64 + 63 = .127.",
  },
  {
    id: 33,
    category: "Security",
    difficulty: "easy",
    question:
      "Which security measure prevents unauthorized devices from connecting to a switch port?",
    options: [
      "Port security",
      "DHCP snooping",
      "Dynamic ARP Inspection",
      "IP source guard",
    ],
    answer: 0,
    explanation:
      "Port security limits MAC addresses on a port, preventing unauthorized devices.",
  },
  {
    id: 34,
    category: "Switching Fundamentals",
    difficulty: "medium",
    question:
      "Which switching forwarding method stores the entire frame before forwarding it?",
    options: [
      "Cut-through switching",
      "Store-and-forward switching",
      "Fragment-free switching",
      "Fast-forward switching",
    ],
    answer: 1,
    explanation:
      "Store-and-forward stores the entire frame and checks the FCS before forwarding.",
  },
  {
    id: 35,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question:
      "What is the prefix length notation for the subnet mask 255.255.255.248?",
    options: ["/27", "/28", "/29", "/30"],
    answer: 2,
    explanation:
      "255.255.255.248 = 11111111.11111111.11111111.11111000 = /29.",
  },
  {
    id: 36,
    category: "ICMP & Troubleshooting",
    difficulty: "easy",
    question:
      "Which Cisco IOS command tests connectivity to a remote host and displays the path taken?",
    options: ["ping", "traceroute", "ipconfig", "arp"],
    answer: 1,
    explanation: "`traceroute` shows the path taken and each hop.",
  },
  {
    id: 37,
    category: "DHCP & ARP",
    difficulty: "easy",
    question:
      "A host sends an ARP request for 192.168.1.1. What type of frame is sent?",
    options: [
      "Unicast frame to the router's MAC",
      "Broadcast frame (destination MAC FFFF.FFFF.FFFF)",
      "Multicast frame",
      "No frame is sent; ARP uses IP only",
    ],
    answer: 1,
    explanation:
      "ARP requests are sent as broadcast frames (destination MAC FFFF.FFFF.FFFF).",
  },
  {
    id: 38,
    category: "IPv6",
    difficulty: "easy",
    question:
      "What is the IPv6 equivalent of IPv4's loopback address 127.0.0.1?",
    options: ["::1", "::0", "FF::1", "0:0:0:0:0:0:0:0"],
    answer: 0,
    explanation: "::1 is the IPv6 loopback address.",
  },
  {
    id: 39,
    category: "DHCP & ARP",
    difficulty: "easy",
    question: "What is the purpose of the DHCP Discover message?",
    options: [
      "To acknowledge the DHCP offer",
      "To find available DHCP servers on the network",
      "To request a specific IP address",
      "To renew an existing IP address lease",
    ],
    answer: 1,
    explanation:
      "The DHCP Discover message is broadcast to find DHCP servers.",
  },
  {
    id: 40,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question:
      "Which of the following is a valid host IP address on the network 192.168.10.0/27?",
    options: [
      "192.168.10.31",
      "192.168.10.32",
      "192.168.10.30",
      "192.168.10.0",
    ],
    answer: 2,
    explanation:
      "/27 subnet size = 32. Valid addresses are .1-.30. .30 is valid.",
  },
  {
    id: 41,
    category: "Spanning Tree Protocol",
    difficulty: "easy",
    question: "What is the purpose of the Spanning Tree Protocol (STP)?",
    options: [
      "To route traffic between VLANs",
      "To prevent network loops in a switched network",
      "To assign IP addresses to switches",
      "To authenticate users accessing the network",
    ],
    answer: 1,
    explanation: "STP prevents loops by blocking redundant links.",
  },
  {
    id: 42,
    category: "Network Fundamentals",
    difficulty: "medium",
    question:
      "A cable technician is running UTP cabling near fluorescent lighting. Which type of UTP cable is most resistant to external interference from the lights?",
    options: [
      "UTP Cat5e",
      "UTP Cat6",
      "STP (Shielded Twisted Pair)",
      "UTP Cat3",
    ],
    answer: 2,
    explanation:
      "STP has a shield that provides better resistance to EMI.",
  },
  {
    id: 43,
    category: "Cisco IOS Configuration",
    difficulty: "medium",
    question:
      "A switch has the following configuration. What is the purpose of this configuration?",
    options: [
      "To secure the console port",
      "To require a password for Telnet/SSH remote access",
      "To configure the AUX port",
      "To enable DHCP on the switch",
    ],
    answer: 1,
    explanation:
      "VTY lines are virtual terminal lines used for remote access (Telnet/SSH).",
    cliOutput: `SW1(config)# line vty 0 4
SW1(config-line)# password cisco123
SW1(config-line)# login`,
  },
  {
    id: 44,
    category: "EtherChannel",
    difficulty: "easy",
    question: "What is the purpose of EtherChannel?",
    options: [
      "To connect a single device to the network",
      "To combine multiple physical links into a single logical link for increased bandwidth",
      "To divide a single link into multiple logical links",
      "To route traffic between VLANs",
    ],
    answer: 1,
    explanation:
      "EtherChannel bundles multiple physical links into one logical link for higher bandwidth and redundancy.",
  },
  {
    id: 45,
    category: "Security",
    difficulty: "medium",
    question:
      "A company implements a BYOD policy. Which security measure is MOST important to implement on the network?",
    options: [
      "Disable all wireless networks",
      "Implement 802.1X authentication and network access control",
      "Allow all devices unrestricted access",
      "Use only static IP addressing",
    ],
    answer: 1,
    explanation:
      "802.1X and NAC are critical for controlling device access in a BYOD environment.",
  },
  {
    id: 46,
    category: "Number Systems",
    difficulty: "easy",
    question:
      "What is the hexadecimal equivalent of the binary number 10101010?",
    options: ["AA", "55", "A5", "5A"],
    answer: 0,
    explanation: "1010 1010 = A A in hexadecimal.",
  },
  {
    id: 47,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question:
      "In STP, which port role is the port on a non-root bridge that receives the best BPDU from the root bridge?",
    options: [
      "Root port",
      "Designated port",
      "Alternate port",
      "Blocked port",
    ],
    answer: 0,
    explanation:
      "The root port is on the non-root bridge and receives the best BPDU toward the root.",
  },
  {
    id: 48,
    category: "IPv6",
    difficulty: "easy",
    question:
      "A host has the IPv6 address 2001:db8:acad:1::1/64. How many bits are used for the interface ID?",
    options: ["32 bits", "48 bits", "64 bits", "128 bits"],
    answer: 2,
    explanation:
      "IPv6 uses a 64-bit prefix and a 64-bit interface ID.",
  },
  {
    id: 49,
    category: "Cisco IOS Configuration",
    difficulty: "easy",
    question:
      "Which command displays the current configuration stored in RAM on a Cisco switch?",
    options: [
      "show running-config",
      "show startup-config",
      "show version",
      "show interfaces",
    ],
    answer: 0,
    explanation:
      "`show running-config` displays the current configuration in RAM.",
  },
  {
    id: 50,
    category: "VLANs",
    difficulty: "easy",
    question:
      "Which type of VLAN is used to carry management traffic like SSH and SNMP?",
    options: ["Data VLAN", "Management VLAN", "Voice VLAN", "Native VLAN"],
    answer: 1,
    explanation: "The Management VLAN carries management traffic.",
  },
  {
    id: 51,
    category: "Security",
    difficulty: "easy",
    question: "What is the purpose of SSH over Telnet?",
    options: [
      "SSH is faster than Telnet",
      "SSH provides encrypted communication; Telnet sends data in clear text",
      "SSH uses UDP while Telnet uses TCP",
      "SSH is only for local connections",
    ],
    answer: 1,
    explanation:
      "SSH encrypts all communication; Telnet sends data in clear text.",
  },
  {
    id: 52,
    category: "Routing",
    difficulty: "medium",
    question:
      "A network has two switches connected by a trunk link. Traffic from VLAN 20 needs to communicate with VLAN 30. What is required?",
    options: [
      "The trunk must allow VLANs 20 and 30",
      "A router or Layer 3 switch must perform inter-VLAN routing",
      "Both switches must be in the same spanning-tree root",
      "The VLANs must have the same IP subnet",
    ],
    answer: 1,
    explanation:
      "Inter-VLAN routing requires a router or Layer 3 switch.",
  },
  {
    id: 53,
    category: "IPv6",
    difficulty: "easy",
    question: "Which type of IPv6 address begins with FE80::/10?",
    options: [
      "Global Unicast Address",
      "Unique Local Address",
      "Link-Local Address",
      "Multicast Address",
    ],
    answer: 2,
    explanation: "FE80::/10 is the Link-Local Address prefix.",
  },
  {
    id: 54,
    category: "TCP & UDP",
    difficulty: "easy",
    question:
      "Which two protocols operate at the OSI Transport Layer? (Choose two)",
    options: [
      "TCP and UDP",
      "IP and ICMP",
      "TCP and ARP",
      "UDP and ICMP",
    ],
    answer: 0,
    explanation:
      "TCP and UDP operate at the Transport Layer (Layer 4).",
  },
  {
    id: 55,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question: "What is the subnet mask for a network with a /26 prefix?",
    options: [
      "255.255.255.192",
      "255.255.255.224",
      "255.255.255.240",
      "255.255.255.248",
    ],
    answer: 0,
    explanation:
      "/26 = 255.255.255.192 (binary: 11111111.11111111.11111111.11000000).",
  },
  {
    id: 56,
    category: "Security",
    difficulty: "medium",
    question:
      "Which attack involves sending forged ARP messages to associate a legitimate IP address with an attacker's MAC address?",
    options: [
      "ARP spoofing",
      "MAC flooding",
      "DHCP starvation",
      "VLAN hopping",
    ],
    answer: 0,
    explanation: "ARP spoofing sends forged ARP messages.",
  },
  {
    id: 57,
    category: "Network Fundamentals",
    difficulty: "medium",
    question:
      "A cable uses the T568B standard. What is the correct pinout for a straight-through cable?",
    options: [
      "Pin 1 to Pin 1, Pin 2 to Pin 2, Pin 3 to Pin 3, Pin 6 to Pin 6",
      "Pin 1 to Pin 3, Pin 2 to Pin 6, Pin 3 to Pin 1, Pin 6 to Pin 2",
      "Pin 1 to Pin 1, Pin 2 to Pin 2, Pin 3 to Pin 6, Pin 6 to Pin 3",
      "Pin 1 to Pin 8, Pin 2 to Pin 7, Pin 3 to Pin 6, Pin 6 to Pin 3",
    ],
    answer: 0,
    explanation:
      "Straight-through cable has matching pins on both ends (1-1, 2-2, 3-3, 6-6).",
  },
  {
    id: 58,
    category: "ICMP & Troubleshooting",
    difficulty: "easy",
    question:
      "A network administrator is troubleshooting a connectivity issue and decides to use a systematic layered approach. Which troubleshooting methodology follows a bottom-up approach?",
    options: [
      "Start at the physical layer and work up",
      "Start at the application layer and work down",
      "Start at the network layer and work both directions",
      "Randomly check all layers",
    ],
    answer: 0,
    explanation:
      "Bottom-up troubleshooting starts at the physical layer (Layer 1) and moves up.",
  },
  {
    id: 59,
    category: "TCP & UDP",
    difficulty: "medium",
    question:
      "Which field in the TCP header is used to ensure data is received in the correct order?",
    options: [
      "Acknowledgment Number",
      "Sequence Number",
      "Window Size",
      "Checksum",
    ],
    answer: 1,
    explanation:
      "The Sequence Number field is used to reassemble data in the correct order.",
  },
  {
    id: 60,
    category: "IPv6",
    difficulty: "medium",
    question: "Which two addresses are IPv6 multicast addresses? (Choose two)",
    options: [
      "FF02::1 and FF02::2",
      "2001:db8::1 and FE80::1",
      "FF02::1 and ::1",
      "FE80::1 and ::1",
    ],
    answer: 0,
    explanation:
      "FF02::1 and FF02::2 are well-known IPv6 multicast addresses.",
  },
  {
    id: 61,
    category: "Routing",
    difficulty: "easy",
    question: "What is the purpose of the default gateway on a host?",
    options: [
      "To provide DNS resolution",
      "To forward traffic destined to different networks",
      "To assign the host's MAC address",
      "To encrypt all outgoing traffic",
    ],
    answer: 1,
    explanation:
      "The default gateway is used to forward packets to networks other than the host's own network.",
  },
  {
    id: 62,
    category: "Network Fundamentals",
    difficulty: "easy",
    question:
      "Which statement correctly describes the purpose of the Data Link Layer?",
    options: [
      "It provides logical addressing to identify hosts",
      "It prepares data for transmission on the physical medium",
      "It establishes sessions between applications",
      "It routes packets between different networks",
    ],
    answer: 1,
    explanation:
      "The Data Link Layer (Layer 2) prepares data for transmission on the physical medium.",
  },
  {
    id: 63,
    category: "EtherChannel",
    difficulty: "medium",
    question:
      "A network administrator configures EtherChannel on two switches. Which protocol is used for dynamic negotiation?",
    options: [
      "STP",
      "VTP",
      "LACP (IEEE 802.3ad) or PAgP",
      "CDP",
    ],
    answer: 2,
    explanation:
      "LACP and PAgP are used for dynamic EtherChannel negotiation.",
  },
  {
    id: 64,
    category: "Network Fundamentals",
    difficulty: "medium",
    question:
      "Which two benefits describe a hierarchical network design? (Choose two)",
    options: [
      "Simplified management/troubleshooting and scalability/modularity",
      "Increased physical cable length requirements and reduced need for routing protocols",
      "Reduced need for routing protocols and elimination of all network security concerns",
      "Increased physical cable length requirements and elimination of all network security concerns",
    ],
    answer: 0,
    explanation:
      "Hierarchical design provides simplified management and scalability.",
  },
  {
    id: 65,
    category: "Security",
    difficulty: "easy",
    question: "What is the function of a firewall in a network?",
    options: [
      "To forward all traffic between networks",
      "To monitor and control incoming/outgoing traffic based on security rules",
      "To assign IP addresses to devices",
      "To resolve domain names to IP addresses",
    ],
    answer: 1,
    explanation:
      "Firewalls monitor and control traffic based on rules.",
  },
  {
    id: 66,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question:
      "A switch has been configured for STP. What is the default bridge priority for a Cisco switch?",
    options: ["0", "32768", "4096", "8192"],
    answer: 1,
    explanation:
      "The default STP bridge priority is 32768 for a Cisco switch.",
  },
  {
    id: 67,
    category: "Cisco IOS Configuration",
    difficulty: "medium",
    question:
      "A technician configures a switch with the following. Which statement is true about this configuration?",
    options: [
      "The switch is now routing between VLANs",
      "The switch has a management IP address on VLAN 1",
      "The switch is configured as a DHCP server",
      "The switch has no connectivity to any network",
    ],
    answer: 1,
    explanation: "The SVI on VLAN 1 is used for management access.",
    cliOutput: `SW1(config)# interface vlan 1
SW1(config-if)# ip address 192.168.1.10 255.255.255.0
SW1(config-if)# no shutdown`,
  },
  {
    id: 68,
    category: "Cisco IOS Configuration",
    difficulty: "medium",
    question:
      "What is the purpose of the `no ip http-server` command on a Cisco device?",
    options: [
      "To enable HTTP access for web browsing",
      "To disable the HTTP server used for web-based management",
      "To enable HTTPS for secure management",
      "To disable all web traffic through the device",
    ],
    answer: 1,
    explanation:
      "The command disables the HTTP server for web-based management.",
  },
  {
    id: 69,
    category: "EtherChannel",
    difficulty: "medium",
    question: "Which of the following is a valid EtherChannel load-balancing method?",
    options: [
      "Destination IP address",
      "Source MAC address",
      "Source/Destination IP address",
      "All of the above",
    ],
    answer: 3,
    explanation:
      "All of these are valid EtherChannel load-balancing methods.",
  },
  {
    id: 70,
    category: "Security",
    difficulty: "easy",
    question: "What is the function of AAA in network security?",
    options: [
      "Authentication, Authorization, and Accounting",
      "Address, Access, and Administration",
      "Application, Authorization, and Auditing",
      "Access, Audit, and Authentication",
    ],
    answer: 0,
    explanation: "AAA = Authentication, Authorization, and Accounting.",
  },
];

export const TOTAL_QUESTIONS = questions.length;
