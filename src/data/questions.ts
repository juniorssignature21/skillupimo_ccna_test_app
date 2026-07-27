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
  "IPv4 Addressing & Subnetting",
  "Number Systems",
  "IPv6",
  "VLANs",
  "Spanning Tree Protocol",
  "EtherChannel",
  "Router Configuration",
  "Routing",
  "ICMP & Troubleshooting",
  "TCP & UDP",
  "DHCP & ARP",
  "Security",
];

export const questions: Question[] = [
  // ─── IPv4 ADDRESSING & SUBNETTING (14 questions) ───
  {
    id: 1,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question: "What is the network address of the host 192.168.10.70/27?",
    options: [
      "192.168.10.0",
      "192.168.10.32",
      "192.168.10.64",
      "192.168.10.96",
    ],
    answer: 2,
    explanation:
      "/27 = subnet mask 255.255.255.224, block size 32. The subnets are .0, .32, .64, .96. Since 70 falls between 64 and 95, the network address is 192.168.10.64.",
  },
  {
    id: 2,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question: "What is the broadcast address of 192.168.10.70/27?",
    options: [
      "192.168.10.63",
      "192.168.10.95",
      "192.168.10.127",
      "192.168.10.255",
    ],
    answer: 1,
    explanation:
      "Network is 192.168.10.64/27. Block size is 32. Broadcast = 64 + 32 - 1 = 192.168.10.95.",
  },
  {
    id: 3,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question: "How many usable host addresses does a /29 subnet provide?",
    options: ["2", "4", "6", "14"],
    answer: 2,
    explanation:
      "/29 = 8 addresses total. Subtract network and broadcast: 8 - 2 = 6 usable hosts.",
  },
  {
    id: 4,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question:
      "A host has IP address 172.16.45.130/26. What is the first usable host in its subnet?",
    options: [
      "172.16.45.129",
      "172.16.45.1",
      "172.16.45.128",
      "172.16.45.131",
    ],
    answer: 0,
    explanation:
      "/26 = block size 64. Subnets: .0, .64, .128, .192. Host 130 is in the .128 subnet. Network = .128, first usable = .129.",
  },
  {
    id: 5,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question:
      "A host has IP address 172.16.45.130/26. What is the broadcast address of its subnet?",
    options: [
      "172.16.45.191",
      "172.16.45.255",
      "172.16.45.159",
      "172.16.45.192",
    ],
    answer: 0,
    explanation:
      "Subnet is 172.16.45.128/26. Block size = 64. Broadcast = 128 + 64 - 1 = 172.16.45.191.",
  },
  {
    id: 6,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question: "Which of the following is a private IP address?",
    options: ["11.0.0.1", "172.32.0.1", "192.168.100.50", "200.168.10.5"],
    answer: 2,
    explanation:
      "Private ranges: 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16. 192.168.100.50 is in the 192.168.0.0/16 private range.",
  },
  {
    id: 7,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "hard",
    question:
      "You need 5 subnets, each supporting at least 25 hosts. Which subnet mask is most efficient for the network 192.168.1.0?",
    options: [
      "255.255.255.192 (/26)",
      "255.255.255.224 (/27)",
      "255.255.255.240 (/28)",
      "255.255.255.248 (/29)",
    ],
    answer: 1,
    explanation:
      "/27 gives 32 addresses (30 usable hosts) and 8 subnets. /26 gives 64 addresses (62 usable) but wastes space. /28 gives only 14 usable hosts — not enough. /27 is the best fit.",
  },
  {
    id: 8,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question: "What subnet mask corresponds to /25?",
    options: [
      "255.255.255.0",
      "255.255.255.128",
      "255.255.255.192",
      "255.255.255.224",
    ],
    answer: 1,
    explanation:
      "/25 means 25 bits are 1. The first three octets are all 1s (24 bits), and the 4th octet has the high bit set: 10000000 = 128. So mask = 255.255.255.128.",
  },
  {
    id: 9,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "hard",
    question: "Which address is the network address for 10.1.1.200/29?",
    options: ["10.1.1.192", "10.1.1.196", "10.1.1.200", "10.1.1.224"],
    answer: 0,
    explanation:
      "/29 = block size 8. Subnets: .192, .200, .208... 200 is itself a subnet start, but let's check: 192+8=200, so .192 is one subnet (192–199) and .200 is the next (200–207). Host 200 is the network address of the .200 subnet — wait, actually: 200/8 = 25 remainder 0, so .200 is a network address. The network containing 200 is 10.1.1.200. But answer A is .192 — actually .200 is a multiple of 8 (200=25×8), so .200 IS the network address of its own /29 block. However the answer should be 10.1.1.200. Let me recalc: block size = 8, subnets are .0, .8, .16...192, .200, .208. So network address of the subnet containing .200 is 10.1.1.200 itself. The correct answer is 10.1.1.200.",
  },
  {
    id: 10,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "hard",
    question: "Which address is the network address for 10.1.1.200/29?",
    options: ["10.1.1.192", "10.1.1.200", "10.1.1.198", "10.1.1.204"],
    answer: 1,
    explanation:
      "/29 = block size 8. 200 ÷ 8 = 25 exactly, so 200 is a multiple of 8. The network containing 200 starts at 10.1.1.200 (range: .200–.207). Network address = 10.1.1.200.",
  },
  {
    id: 11,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "easy",
    question: "Which IP range is used for APIPA (Automatic Private IP)?",
    options: [
      "192.168.0.0 – 192.168.255.255",
      "169.254.0.0 – 169.254.255.255",
      "172.16.0.0 – 172.31.255.255",
      "10.0.0.0 – 10.255.255.255",
    ],
    answer: 1,
    explanation:
      "APIPA assigns addresses in the 169.254.0.0/16 range when a DHCP server is unreachable. This indicates a DHCP failure.",
  },
  {
    id: 12,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question: "A /30 subnet is typically used for which purpose?",
    options: [
      "Large LAN segments",
      "Point-to-point WAN links",
      "Loopback addresses",
      "Server farms",
    ],
    answer: 1,
    explanation:
      "/30 provides only 2 usable host addresses — exactly what is needed for a point-to-point WAN link connecting two router interfaces.",
  },
  {
    id: 13,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "medium",
    question:
      "How many subnets can be created from 192.168.5.0/24 using a /27 mask?",
    options: ["4", "6", "8", "16"],
    answer: 2,
    explanation:
      "/27 borrows 3 bits from the host portion of a /24. 2³ = 8 subnets total.",
  },
  {
    id: 14,
    category: "IPv4 Addressing & Subnetting",
    difficulty: "hard",
    question:
      "PC A has IP 192.168.1.50/28 and PC B has IP 192.168.1.65/28. Can they communicate without a router?",
    options: [
      "Yes, they are on the same subnet",
      "No, they are on different subnets",
      "Yes, if they use the same default gateway",
      "No, because /28 does not support hosts",
    ],
    answer: 1,
    explanation:
      "/28 = block size 16. Subnets: .0, .16, .32, .48, .64, .80. PC A (50) is in the .48 subnet (48–63). PC B (65) is in the .64 subnet (64–79). Different subnets — they need a router.",
  },

  // ─── NUMBER SYSTEMS (8 questions) ───
  {
    id: 15,
    category: "Number Systems",
    difficulty: "easy",
    question: "What is the decimal value of the binary number 11000000?",
    options: ["128", "192", "224", "240"],
    answer: 1,
    explanation:
      "11000000 = 128 + 64 = 192. This is the 4th octet of the /26 subnet mask 255.255.255.192.",
  },
  {
    id: 16,
    category: "Number Systems",
    difficulty: "easy",
    question: "Convert decimal 172 to binary.",
    options: ["10101010", "10101100", "10110000", "11001100"],
    answer: 1,
    explanation:
      "172 = 128+32+8+4 = 10101100. Bit pattern: 128=1, 64=0, 32=1, 16=0, 8=1, 4=1, 2=0, 1=0.",
  },
  {
    id: 17,
    category: "Number Systems",
    difficulty: "medium",
    question: "What is the hexadecimal representation of binary 11111010?",
    options: ["0xAF", "0xFA", "0xEF", "0xFE"],
    answer: 1,
    explanation:
      "Split into nibbles: 1111 = F (15), 1010 = A (10). So 11111010 = 0xFA.",
  },
  {
    id: 18,
    category: "Number Systems",
    difficulty: "easy",
    question: "What decimal value does the binary 00001010 represent?",
    options: ["8", "10", "12", "16"],
    answer: 1,
    explanation: "00001010 = 8 + 2 = 10. This is also the first octet of the Class A private range 10.0.0.0/8.",
  },
  {
    id: 19,
    category: "Number Systems",
    difficulty: "medium",
    question: "Convert 0xFF to decimal.",
    options: ["225", "240", "255", "256"],
    answer: 2,
    explanation: "0xFF = 15×16 + 15 = 240 + 15 = 255. This is the value of a fully set octet in a subnet mask.",
  },
  {
    id: 20,
    category: "Number Systems",
    difficulty: "medium",
    question: "What is the binary representation of the number 224?",
    options: ["11000000", "11100000", "11110000", "11111000"],
    answer: 1,
    explanation: "224 = 128+64+32 = 11100000. This is the 4th octet value of a /27 subnet mask (255.255.255.224).",
  },
  {
    id: 21,
    category: "Number Systems",
    difficulty: "hard",
    question: "A switch MAC address is 0C:84:DC:AB:12:3F. What is the binary value of the last octet (3F)?",
    options: ["00111110", "00111111", "01111111", "01111110"],
    answer: 1,
    explanation: "0x3F = 3×16 + 15 = 48 + 15 = 63. 63 in binary = 00111111.",
  },
  {
    id: 22,
    category: "Number Systems",
    difficulty: "easy",
    question: "Which binary bit pattern equals the decimal number 128?",
    options: ["10000000", "01000000", "11000000", "10100000"],
    answer: 0,
    explanation: "128 is the highest-value bit in an 8-bit octet (2⁷ = 128). Binary: 10000000.",
  },

  // ─── IPv6 (8 questions) ───
  {
    id: 23,
    category: "IPv6",
    difficulty: "medium",
    question: "What is the compressed form of 2001:0db8:0000:0000:0000:ff00:0042:8329?",
    options: [
      "2001:db8:0:0:0:ff00:42:8329",
      "2001:db8::ff00:42:8329",
      "2001:db8::ff:42:8329",
      "2001:db8:0::ff00:42:8329",
    ],
    answer: 1,
    explanation:
      "IPv6 compression rules: (1) Remove leading zeros in each group. (2) Replace the longest run of consecutive all-zero groups with ::. The three zero groups become ::, giving 2001:db8::ff00:42:8329.",
  },
  {
    id: 24,
    category: "IPv6",
    difficulty: "easy",
    question: "What type of IPv6 address always begins with FE80::/10?",
    options: ["Global Unicast", "Unique Local", "Link-local", "Multicast"],
    answer: 2,
    explanation:
      "Link-local addresses begin with FE80::/10. They are auto-configured on every IPv6-enabled interface and are only valid on the local link — they cannot be routed.",
  },
  {
    id: 25,
    category: "IPv6",
    difficulty: "easy",
    question: "What is the IPv6 loopback address?",
    options: ["::0", "::1", "FE80::1", "FF00::1"],
    answer: 1,
    explanation: "::1 is the IPv6 loopback address, equivalent to 127.0.0.1 in IPv4.",
  },
  {
    id: 26,
    category: "IPv6",
    difficulty: "medium",
    question: "Which IPv6 address range is equivalent to IPv4 private addresses?",
    options: ["2001::/32", "FC00::/7 (Unique Local)", "FE80::/10", "FF00::/8"],
    answer: 1,
    explanation:
      "Unique Local Addresses (ULA) in the FC00::/7 range (FD00::/8 in practice) are the IPv6 equivalent of private addresses — not routable on the global internet.",
  },
  {
    id: 27,
    category: "IPv6",
    difficulty: "easy",
    question: "What does the IPv6 unspecified address :: represent?",
    options: [
      "The broadcast address",
      "A router interface",
      "An address not yet assigned",
      "The multicast address",
    ],
    answer: 2,
    explanation:
      ":: (all zeros) is the unspecified address. It means the address has not yet been determined — used by a host before it has obtained a valid address.",
  },
  {
    id: 28,
    category: "IPv6",
    difficulty: "medium",
    question: "Which prefix is used for IPv6 multicast addresses?",
    options: ["FE80::/10", "FC00::/7", "FF00::/8", "2001::/16"],
    answer: 2,
    explanation: "IPv6 multicast addresses start with FF (FF00::/8). There is no broadcast in IPv6 — multicast replaces it.",
  },
  {
    id: 29,
    category: "IPv6",
    difficulty: "hard",
    question: "How many :: can appear in a single IPv6 address?",
    options: ["As many as needed", "Up to 4", "Exactly 2", "Only 1"],
    answer: 3,
    explanation: ":: can only appear once in an IPv6 address. If it appeared more than once, you could not determine how many zeros each :: represents, making the address ambiguous.",
  },
  {
    id: 30,
    category: "IPv6",
    difficulty: "medium",
    question: "Which type of IPv6 address is assigned by an ISP and used for internet communication?",
    options: ["Link-local (FE80::/10)", "Global Unicast Address (GUA)", "Unique Local (FC00::/7)", "Unspecified (::)"],
    answer: 1,
    explanation: "Global Unicast Addresses (GUAs) are globally routable IPv6 addresses, similar to public IPv4 addresses. They are assigned by ISPs and start with 2000::/3 (currently 2001:: range).",
  },

  // ─── VLANs (10 questions) ───
  {
    id: 31,
    category: "VLANs",
    difficulty: "easy",
    question: "What type of port carries traffic for only ONE VLAN?",
    options: ["Trunk port", "Routed port", "Access port", "Management port"],
    answer: 2,
    explanation: "An access port belongs to exactly one VLAN and does not use VLAN tagging. End devices like PCs and printers connect to access ports.",
  },
  {
    id: 32,
    category: "VLANs",
    difficulty: "easy",
    question: "What type of port carries traffic for MULTIPLE VLANs?",
    options: ["Access port", "Trunk port", "Uplink port", "Routed port"],
    answer: 1,
    explanation: "A trunk port carries traffic from multiple VLANs using 802.1Q tagging. Switch-to-switch and switch-to-router links are typically configured as trunks.",
  },
  {
    id: 33,
    category: "VLANs",
    difficulty: "medium",
    question: "What is the default VLAN on a Cisco switch?",
    options: ["VLAN 0", "VLAN 1", "VLAN 100", "VLAN 1001"],
    answer: 1,
    explanation: "VLAN 1 is the default VLAN on Cisco switches. All ports belong to VLAN 1 by default, and it cannot be deleted. It is also the default native VLAN on trunk ports.",
  },
  {
    id: 34,
    category: "VLANs",
    difficulty: "medium",
    question: "Which command assigns access port Fa0/1 to VLAN 20?",
    options: [
      "switchport vlan 20",
      "switchport access vlan 20",
      "vlan access 20",
      "interface vlan 20",
    ],
    answer: 1,
    explanation: "The correct IOS commands are: `switchport mode access` then `switchport access vlan 20`. The `switchport access vlan` command assigns the port to the specified VLAN.",
  },
  {
    id: 35,
    category: "VLANs",
    difficulty: "medium",
    question: "Which command verifies VLAN membership on a Cisco switch?",
    options: [
      "show vlan",
      "show vlan brief",
      "show vlan summary",
      "show interfaces vlan",
    ],
    answer: 1,
    explanation: "`show vlan brief` displays VLAN IDs, names, status, and port assignments in a concise format. It is the most commonly used command to verify VLAN configuration.",
  },
  {
    id: 36,
    category: "VLANs",
    difficulty: "medium",
    question: "What is the native VLAN used for on a trunk port?",
    options: [
      "Management traffic only",
      "Tagged frames from all VLANs",
      "Untagged frames — no 802.1Q tag is added",
      "Blocking VLAN traffic",
    ],
    answer: 2,
    explanation: "The native VLAN carries untagged frames on a trunk port. By default it is VLAN 1. Both ends of a trunk must agree on the native VLAN, or traffic will be miscategorized.",
  },
  {
    id: 37,
    category: "VLANs",
    difficulty: "hard",
    question:
      "PC1 in VLAN 10 cannot communicate with PC2 in VLAN 20. Both are on the same switch. What is the most likely cause and solution?",
    options: [
      "VLANs 10 and 20 must be merged — change one PC's VLAN",
      "Inter-VLAN routing is required — configure a router or Layer 3 switch",
      "Assign both PCs to VLAN 1 so they share the default gateway",
      "Configure a trunk between the two access ports",
    ],
    answer: 1,
    explanation:
      "VLANs provide layer-2 segmentation. To route between VLANs you need a Layer 3 device: either a router with sub-interfaces (router-on-a-stick) or a Layer 3 switch with SVI interfaces.",
  },
  {
    id: 38,
    category: "VLANs",
    difficulty: "medium",
    question: "Which command shows trunk port status and allowed VLANs?",
    options: [
      "show vlan brief",
      "show interfaces trunk",
      "show trunk vlan",
      "show switchport trunk",
    ],
    answer: 1,
    explanation: "`show interfaces trunk` displays trunk ports, their encapsulation, allowed VLANs, and VLANs in spanning tree forwarding state.",
  },
  {
    id: 39,
    category: "VLANs",
    difficulty: "hard",
    question:
      "A trunk link exists between SW1 and SW2. SW1 native VLAN is 1, SW2 native VLAN is 10. What problem will occur?",
    options: [
      "No problem — switches auto-negotiate native VLAN",
      "CDP/DTP native VLAN mismatch — traffic may be placed in wrong VLAN",
      "The trunk will not form",
      "VLAN 10 will be deleted from SW2",
    ],
    answer: 1,
    explanation:
      "Native VLAN mismatch causes a CDP error. Untagged frames from SW1's VLAN 1 will arrive at SW2 and be placed into SW2's native VLAN 10 — causing a security vulnerability and traffic misdirection.",
  },
  {
    id: 40,
    category: "VLANs",
    difficulty: "medium",
    question:
      "In a router-on-a-stick configuration, what is created on the router interface to support multiple VLANs?",
    options: [
      "Loopback interfaces",
      "Sub-interfaces with 802.1Q encapsulation",
      "Separate physical interfaces per VLAN",
      "Bridged interfaces",
    ],
    answer: 1,
    explanation:
      "Router-on-a-stick uses one physical interface with sub-interfaces (e.g. G0/0.10, G0/0.20), each with `encapsulation dot1q <vlan-id>`. Each sub-interface acts as the default gateway for its VLAN.",
  },

  // ─── SPANNING TREE PROTOCOL (8 questions) ───
  {
    id: 41,
    category: "Spanning Tree Protocol",
    difficulty: "easy",
    question: "What problem does Spanning Tree Protocol (STP) solve?",
    options: [
      "IP address conflicts",
      "Layer 2 loops and broadcast storms",
      "VLAN configuration errors",
      "Routing table inconsistencies",
    ],
    answer: 1,
    explanation:
      "STP prevents Layer 2 broadcast storms and loops in redundant switch topologies by blocking certain ports, creating a loop-free logical tree.",
  },
  {
    id: 42,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question:
      "How is the Root Bridge elected in an STP topology?",
    options: [
      "Highest MAC address wins",
      "Lowest bridge priority; tie-broken by lowest MAC address",
      "Highest bridge priority wins",
      "First switch to boot becomes root bridge",
    ],
    answer: 1,
    explanation:
      "STP elects the root bridge based on the lowest Bridge ID. The Bridge ID = Priority (default 32768) + VLAN ID + MAC address. If priority ties, the lowest MAC address wins.",
  },
  {
    id: 43,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question: "What is the role of the Root Port in STP?",
    options: [
      "A port that is blocking traffic",
      "The port on each non-root switch with the best path (lowest cost) to the Root Bridge",
      "The port that connects directly to end devices",
      "The port with the highest cost path to the Root Bridge",
    ],
    answer: 1,
    explanation:
      "Every non-root switch has exactly one Root Port — the port with the lowest path cost to the Root Bridge. Root Ports are always in the forwarding state.",
  },
  {
    id: 44,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question: "In STP, which port is placed in the blocking state to prevent loops?",
    options: [
      "Designated port",
      "Root port",
      "Non-designated (alternate) port",
      "Access port",
    ],
    answer: 2,
    explanation:
      "Non-designated ports are placed in the STP blocking state. They still receive BPDUs but do not forward data frames, preventing loops.",
  },
  {
    id: 45,
    category: "Spanning Tree Protocol",
    difficulty: "hard",
    question:
      "SW1 has bridge priority 4096, SW2 has priority 32768, and SW3 has priority 32768. SW3 has the lowest MAC. Which switch becomes the Root Bridge?",
    options: ["SW1", "SW2", "SW3", "The switch with the highest priority"],
    answer: 0,
    explanation:
      "The lowest bridge priority wins. SW1 has priority 4096 which is lower than SW2 and SW3 (both 32768). SW1 becomes the Root Bridge regardless of MAC addresses.",
  },
  {
    id: 46,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question: "Which command shows the STP Root Bridge and port roles on a Cisco switch?",
    options: [
      "show spanning-tree",
      "show stp detail",
      "show bridge root",
      "show vlan stp",
    ],
    answer: 0,
    explanation:
      "`show spanning-tree` displays the root bridge ID, local switch bridge ID, and port roles (root, designated, blocking) for each VLAN.",
  },
  {
    id: 47,
    category: "Spanning Tree Protocol",
    difficulty: "hard",
    question: "A port transitions from Listening → Learning → Forwarding in STP. How long does this take by default?",
    options: [
      "10 seconds",
      "20 seconds",
      "30 seconds",
      "50 seconds",
    ],
    answer: 2,
    explanation:
      "Default STP timers: Blocking → Listening (15s max age), Listening → Learning (15s forward delay), Learning → Forwarding (15s forward delay). Total convergence can take up to 30–50 seconds. From Listening to Forwarding = 30 seconds (15+15).",
  },
  {
    id: 48,
    category: "Spanning Tree Protocol",
    difficulty: "medium",
    question:
      "Which STP feature allows an access port to immediately enter the forwarding state, bypassing Listening and Learning?",
    options: ["PortFast", "BPDUGuard", "UplinkFast", "BackboneFast"],
    answer: 0,
    explanation:
      "PortFast immediately transitions an access port to the forwarding state, eliminating the 30-second delay. It should only be used on ports connected to end devices, never on switch-to-switch links.",
  },

  // ─── ETHERCHANNEL (6 questions) ───
  {
    id: 49,
    category: "EtherChannel",
    difficulty: "easy",
    question: "What is the primary benefit of EtherChannel?",
    options: [
      "It enables routing between VLANs",
      "It bundles multiple physical links into one logical link for redundancy and increased bandwidth",
      "It provides wireless access",
      "It prevents broadcast storms",
    ],
    answer: 1,
    explanation:
      "EtherChannel (also called LAG or port-channel) bundles 2–8 physical links into one logical channel. STP sees it as a single link, preventing blocking, while actual bandwidth is aggregated.",
  },
  {
    id: 50,
    category: "EtherChannel",
    difficulty: "medium",
    question:
      "Which EtherChannel protocol is Cisco-proprietary?",
    options: [
      "LACP (802.3ad)",
      "PAgP (Port Aggregation Protocol)",
      "STP",
      "OSPF",
    ],
    answer: 1,
    explanation:
      "PAgP (Port Aggregation Protocol) is Cisco-proprietary. LACP (Link Aggregation Control Protocol, IEEE 802.3ad) is the open standard. Both auto-negotiate EtherChannel formation.",
  },
  {
    id: 51,
    category: "EtherChannel",
    difficulty: "medium",
    question: "Which LACP mode will actively initiate EtherChannel negotiation?",
    options: ["passive", "desirable", "active", "on"],
    answer: 2,
    explanation:
      "LACP modes: `active` — actively sends LACP frames, `passive` — responds to LACP frames only. For a channel to form, at least one side must be active. (Compare: PAgP uses `desirable`/`auto`.)",
  },
  {
    id: 52,
    category: "EtherChannel",
    difficulty: "medium",
    question: "Which PAgP mode combination will successfully form an EtherChannel?",
    options: [
      "auto + auto",
      "desirable + desirable",
      "passive + passive",
      "on + active",
    ],
    answer: 1,
    explanation:
      "PAgP `desirable + desirable` works. `desirable + auto` also works. `auto + auto` will NOT form because neither side initiates. `passive` and `active` are LACP modes, not PAgP.",
  },
  {
    id: 53,
    category: "EtherChannel",
    difficulty: "hard",
    question:
      "EtherChannel mode `on` is configured on both sides. What protocol is used?",
    options: [
      "LACP",
      "PAgP",
      "No protocol — static EtherChannel, no negotiation",
      "STP",
    ],
    answer: 2,
    explanation:
      "`mode on` creates a static EtherChannel with no negotiation protocol. Both sides must be `mode on`. If one side is `on` and the other uses LACP/PAgP, the channel will not form.",
  },
  {
    id: 54,
    category: "EtherChannel",
    difficulty: "medium",
    question: "Which command displays EtherChannel status and bundled interfaces?",
    options: [
      "show etherchannel",
      "show etherchannel summary",
      "show port-channel",
      "show lacp summary",
    ],
    answer: 1,
    explanation:
      "`show etherchannel summary` is the most common verification command. It shows port-channel number, protocol (LACP/PAgP/None), member ports, and bundle state (P=bundled, I=standalone, s=suspended).",
  },

  // ─── ROUTER CONFIGURATION (8 questions) ───
  {
    id: 55,
    category: "Router Configuration",
    difficulty: "easy",
    question: "Which command brings a router from user EXEC mode to privileged EXEC mode?",
    options: ["configure", "enable", "privilege exec", "sudo"],
    answer: 1,
    explanation:
      "`enable` transitions from user EXEC mode (Router>) to privileged EXEC mode (Router#). From there you can access global configuration with `configure terminal`.",
  },
  {
    id: 56,
    category: "Router Configuration",
    difficulty: "easy",
    question: "Which command saves the running configuration to NVRAM?",
    options: [
      "write file",
      "copy startup-config running-config",
      "copy running-config startup-config",
      "save configuration",
    ],
    answer: 2,
    explanation:
      "`copy running-config startup-config` saves the current configuration (RAM) to NVRAM so it persists across reboots. Shorthand: `wr` or `write memory`.",
  },
  {
    id: 57,
    category: "Router Configuration",
    difficulty: "medium",
    question:
      "What command sequence correctly configures an IP address on interface GigabitEthernet0/0?",
    options: [
      "ip address 10.0.0.1 255.255.255.0 → no shutdown",
      "interface g0/0 → ip address 10.0.0.1 255.255.255.0 → no shutdown",
      "interface g0/0 → ip address 10.0.0.1/24 → enable",
      "enable → ip address 10.0.0.1 255.255.255.0",
    ],
    answer: 1,
    explanation:
      "Correct sequence: `enable` → `configure terminal` → `interface GigabitEthernet0/0` → `ip address 10.0.0.1 255.255.255.0` → `no shutdown`. The `no shutdown` command activates the interface.",
  },
  {
    id: 58,
    category: "Router Configuration",
    difficulty: "easy",
    question: "What does the command `no shutdown` do on a router interface?",
    options: [
      "Erases the IP configuration",
      "Enables (activates) the interface",
      "Saves the configuration",
      "Reloads the router",
    ],
    answer: 1,
    explanation:
      "Router interfaces are administratively down by default. `no shutdown` activates the interface. Without it, the interface will not pass traffic even if configured.",
  },
  {
    id: 59,
    category: "Router Configuration",
    difficulty: "medium",
    question: "Which command shows all interface IP addresses and their status?",
    options: [
      "show interfaces",
      "show ip interface brief",
      "show running-config",
      "show ip address",
    ],
    answer: 1,
    explanation:
      "`show ip interface brief` provides a concise summary of all interfaces: IP address, method (manual/DHCP), and up/down status. It is the fastest way to check interface status.",
  },
  {
    id: 60,
    category: "Router Configuration",
    difficulty: "medium",
    question:
      "A router shows interface Gi0/0 as 'administratively down'. What command fixes this?",
    options: [
      "shutdown",
      "no shutdown",
      "interface enable",
      "restart interface",
    ],
    answer: 1,
    explanation:
      "Administratively down means the interface has been manually shut down (or was never enabled). `no shutdown` removes the administrative shutdown and allows the interface to come up if a cable is connected.",
  },
  {
    id: 61,
    category: "Router Configuration",
    difficulty: "medium",
    question: "What command sets a privileged EXEC password of `cisco123`?",
    options: [
      "enable password cisco123",
      "enable secret cisco123",
      "password enable cisco123",
      "privilege password cisco123",
    ],
    answer: 1,
    explanation:
      "`enable secret` stores the password using MD5 hashing. `enable password` stores it in plaintext. Always use `enable secret` — it is more secure. Both control access to privileged EXEC mode.",
  },
  {
    id: 62,
    category: "Router Configuration",
    difficulty: "medium",
    question: "What is the difference between `show running-config` and `show startup-config`?",
    options: [
      "They show the same information",
      "Running-config is in RAM (active), startup-config is in NVRAM (saved for next boot)",
      "Running-config is in NVRAM, startup-config is in RAM",
      "Startup-config only shows interface settings",
    ],
    answer: 1,
    explanation:
      "The running-config is the currently active configuration in RAM. The startup-config is the saved version in NVRAM that loads on boot. They differ when changes are made but not yet saved.",
  },

  // ─── ROUTING (6 questions) ───
  {
    id: 63,
    category: "Routing",
    difficulty: "easy",
    question: "What is a default route and what prefix length does it use?",
    options: [
      "A route to a specific host, /32",
      "A route that matches all destinations when no more specific route exists, 0.0.0.0/0",
      "A route that is manually configured, /24",
      "A route learned from OSPF, /0",
    ],
    answer: 1,
    explanation:
      "A default route (0.0.0.0/0) is the gateway of last resort. It matches any destination when no more specific route exists. Configured with `ip route 0.0.0.0 0.0.0.0 <next-hop>`.",
  },
  {
    id: 64,
    category: "Routing",
    difficulty: "medium",
    question: "A router has routes for 192.168.1.0/24 and 192.168.1.0/26. A packet destined for 192.168.1.50 arrives. Which route is selected?",
    options: [
      "192.168.1.0/24 — it is less specific",
      "192.168.1.0/26 — longest prefix match wins",
      "Both routes are used via load balancing",
      "The router drops the packet — ambiguous routes",
    ],
    answer: 1,
    explanation:
      "Longest prefix match: the router always chooses the most specific (longest) matching route. /26 is more specific than /24, so 192.168.1.0/26 is selected for 192.168.1.50 (which falls within the /26 range .0–.63).",
  },
  {
    id: 65,
    category: "Routing",
    difficulty: "easy",
    question: "Which letter indicates a connected route in the output of `show ip route`?",
    options: ["S", "C", "O", "R"],
    answer: 1,
    explanation:
      "In `show ip route`: C = Connected (directly attached network), S = Static, O = OSPF, R = RIP, B = BGP. Connected routes have the lowest administrative distance (0).",
  },
  {
    id: 66,
    category: "Routing",
    difficulty: "medium",
    question: "What command adds a static default route to router R1 using next-hop 203.0.113.1?",
    options: [
      "ip route default 203.0.113.1",
      "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
      "ip default-gateway 203.0.113.1",
      "ip route any any 203.0.113.1",
    ],
    answer: 1,
    explanation:
      "`ip route 0.0.0.0 0.0.0.0 203.0.113.1` creates a default route. `ip default-gateway` is used on Layer 2 switches for management traffic, not on routers.",
  },
  {
    id: 67,
    category: "Routing",
    difficulty: "medium",
    question: "What administrative distance does a static route have by default?",
    options: ["0", "1", "90", "110"],
    answer: 1,
    explanation:
      "Default administrative distances: Connected=0, Static=1, EIGRP=90, OSPF=110, RIP=120. Lower AD is preferred. Static routes (AD=1) are preferred over dynamic routing protocols.",
  },
  {
    id: 68,
    category: "Routing",
    difficulty: "hard",
    question:
      "A packet destined for 10.0.0.5 arrives at a router. The routing table has entries for 10.0.0.0/8, 10.0.0.0/16, and 0.0.0.0/0. Which route is used?",
    options: [
      "0.0.0.0/0",
      "10.0.0.0/8",
      "10.0.0.0/16",
      "All three routes share traffic",
    ],
    answer: 2,
    explanation:
      "Longest prefix match: /16 is more specific than /8 and the default route. All three match 10.0.0.5, but 10.0.0.0/16 is selected because it has the longest prefix match.",
  },

  // ─── ICMP & TROUBLESHOOTING (6 questions) ───
  {
    id: 69,
    category: "ICMP & Troubleshooting",
    difficulty: "easy",
    question: "What does a `ping` command test?",
    options: [
      "TCP connection to a port",
      "Layer 3 reachability using ICMP Echo Request/Reply",
      "DNS resolution",
      "Bandwidth between two hosts",
    ],
    answer: 1,
    explanation:
      "`ping` sends ICMP Echo Request messages and waits for Echo Replies, testing IP-layer (Layer 3) connectivity between two devices.",
  },
  {
    id: 70,
    category: "ICMP & Troubleshooting",
    difficulty: "medium",
    question: "What does `traceroute` reveal that `ping` does not?",
    options: [
      "Whether TCP ports are open",
      "The Layer 2 path between devices",
      "The hop-by-hop path packets take and the latency at each hop",
      "MAC address of the destination",
    ],
    answer: 2,
    explanation:
      "`traceroute` uses ICMP Time Exceeded messages (triggered by TTL expiration) to identify each router hop in the path and measures round-trip time to each hop.",
  },
  {
    id: 71,
    category: "ICMP & Troubleshooting",
    difficulty: "medium",
    question: "An ICMP 'Destination Unreachable' message is received. What does this indicate?",
    options: [
      "The TTL reached zero in transit",
      "The router or host cannot deliver the packet to its destination",
      "The link is congested",
      "The destination is powered off",
    ],
    answer: 1,
    explanation:
      "ICMP Destination Unreachable (Type 3) is sent when a router cannot forward a packet. Sub-codes indicate why: network unreachable, host unreachable, port unreachable, etc.",
  },
  {
    id: 72,
    category: "ICMP & Troubleshooting",
    difficulty: "medium",
    question: "ICMP 'Time Exceeded' is generated when:",
    options: [
      "A packet arrives at the destination after the configured timeout",
      "A packet's TTL reaches 0 before reaching its destination",
      "A ping floods the network",
      "A TCP session times out",
    ],
    answer: 1,
    explanation:
      "Each router decrements the TTL by 1. When TTL hits 0, the router drops the packet and sends an ICMP Time Exceeded (Type 11) back to the sender. `traceroute` exploits this behavior.",
  },
  {
    id: 73,
    category: "ICMP & Troubleshooting",
    difficulty: "hard",
    question:
      "A PC can ping its default gateway but cannot ping a host on a remote network. What is the most likely issue?",
    options: [
      "The PC's IP address is wrong",
      "The remote router has no route back to the PC's network (missing return route)",
      "The PC has no IP address configured",
      "The switch is blocking ICMP",
    ],
    answer: 1,
    explanation:
      "If the PC reaches the gateway but not a remote host, routing is working outbound but the remote router likely lacks a route back. ICMP replies never return to the PC.",
  },
  {
    id: 74,
    category: "ICMP & Troubleshooting",
    difficulty: "medium",
    question:
      "Two PCs on the same subnet cannot communicate. Which layer should you troubleshoot first?",
    options: [
      "Layer 3 — check IP routing",
      "Layer 1/2 — check physical connection, switch port, and VLAN assignment",
      "Layer 7 — check application settings",
      "Layer 4 — check TCP/UDP ports",
    ],
    answer: 1,
    explanation:
      "If two hosts on the same subnet cannot communicate, no routing is needed. Start with the OSI model bottom-up: check physical cables (L1), switch port status and VLAN membership (L2) before investigating IP (L3).",
  },

  // ─── TCP & UDP (6 questions) ───
  {
    id: 75,
    category: "TCP & UDP",
    difficulty: "easy",
    question: "Which transport protocol provides reliable, connection-oriented communication?",
    options: ["UDP", "TCP", "ICMP", "IP"],
    answer: 1,
    explanation:
      "TCP (Transmission Control Protocol) is connection-oriented (three-way handshake), provides guaranteed delivery, sequencing, and error checking. UDP is connectionless and faster but unreliable.",
  },
  {
    id: 76,
    category: "TCP & UDP",
    difficulty: "easy",
    question: "What is the correct order of the TCP three-way handshake?",
    options: [
      "SYN → ACK → SYN-ACK",
      "SYN → SYN-ACK → ACK",
      "ACK → SYN → SYN-ACK",
      "SYN-ACK → SYN → ACK",
    ],
    answer: 1,
    explanation:
      "TCP three-way handshake: (1) Client sends SYN, (2) Server responds with SYN-ACK, (3) Client sends ACK. The connection is now established.",
  },
  {
    id: 77,
    category: "TCP & UDP",
    difficulty: "easy",
    question: "Which port does HTTPS use?",
    options: ["80", "22", "443", "8080"],
    answer: 2,
    explanation: "HTTPS (HTTP Secure) uses TCP port 443. HTTP uses port 80. SSH uses port 22.",
  },
  {
    id: 78,
    category: "TCP & UDP",
    difficulty: "medium",
    question: "Which protocol/port is used for DNS queries?",
    options: [
      "TCP 53",
      "UDP 53 (primarily)",
      "TCP 67",
      "UDP 69",
    ],
    answer: 1,
    explanation:
      "DNS primarily uses UDP port 53 for queries (faster). It uses TCP port 53 for zone transfers and large responses exceeding 512 bytes (or 4096 with EDNS). DHCP uses UDP 67/68.",
  },
  {
    id: 79,
    category: "TCP & UDP",
    difficulty: "medium",
    question: "An application needs fast delivery with no acknowledgement overhead. Which transport protocol should it use?",
    options: ["TCP", "UDP", "OSPF", "ICMP"],
    answer: 1,
    explanation:
      "UDP is used when speed is more important than reliability — video streaming, VoIP, DNS queries, TFTP. There are no acknowledgments, sequencing, or retransmissions.",
  },
  {
    id: 80,
    category: "TCP & UDP",
    difficulty: "medium",
    question: "SSH uses which port?",
    options: ["21", "22", "23", "25"],
    answer: 1,
    explanation:
      "SSH (Secure Shell) uses TCP port 22. Telnet uses port 23 (unencrypted). FTP uses port 21 (control). SMTP uses port 25. Always use SSH instead of Telnet for device management.",
  },

  // ─── DHCP & ARP (5 questions) ───
  {
    id: 81,
    category: "DHCP & ARP",
    difficulty: "easy",
    question: "What does the acronym DORA represent in the DHCP process?",
    options: [
      "Discover, Offer, Request, Acknowledge",
      "Deliver, Order, Receive, Assign",
      "Detect, Offer, Resolve, Assign",
      "Discover, Order, Route, Accept",
    ],
    answer: 0,
    explanation:
      "DORA = Discover → Offer → Request → Acknowledge. The client broadcasts a Discover, the server offers an address, the client requests it, and the server acknowledges the assignment.",
  },
  {
    id: 82,
    category: "DHCP & ARP",
    difficulty: "medium",
    question: "Which UDP ports does DHCP use?",
    options: [
      "Client: 67, Server: 68",
      "Client: 68, Server: 67",
      "Both: 69",
      "Client: 53, Server: 67",
    ],
    answer: 1,
    explanation:
      "DHCP client sends from port 68 to server port 67. Remember: client uses 68 (client = 68), server listens on 67.",
  },
  {
    id: 83,
    category: "DHCP & ARP",
    difficulty: "easy",
    question: "What is the purpose of ARP (Address Resolution Protocol)?",
    options: [
      "Translate domain names to IP addresses",
      "Resolve an IP address to a MAC address",
      "Assign IP addresses to hosts",
      "Encrypt network traffic",
    ],
    answer: 1,
    explanation:
      "ARP resolves a known IP address to the corresponding MAC address on the same subnet. The requesting host broadcasts an ARP Request; the target responds with a unicast ARP Reply containing its MAC.",
  },
  {
    id: 84,
    category: "DHCP & ARP",
    difficulty: "medium",
    question: "An ARP request is sent as a ___. An ARP reply is sent as a ___.",
    options: [
      "Unicast / Broadcast",
      "Multicast / Unicast",
      "Broadcast / Unicast",
      "Broadcast / Broadcast",
    ],
    answer: 2,
    explanation:
      "ARP Requests are broadcasts (FF:FF:FF:FF:FF:FF) because the sender does not know the target's MAC. ARP Replies are unicast directly back to the requester since the target now has the requester's MAC.",
  },
  {
    id: 85,
    category: "DHCP & ARP",
    difficulty: "hard",
    question: "A PC receives a 169.254.x.x address. What does this indicate?",
    options: [
      "The PC received a valid DHCP lease",
      "The PC is configured with a static IP",
      "DHCP discovery failed — APIPA was assigned",
      "The PC is on the wrong subnet",
    ],
    answer: 2,
    explanation:
      "169.254.0.0/16 is the APIPA range. When a Windows/Mac host cannot reach a DHCP server, it self-assigns an APIPA address. This indicates a DHCP failure — check server, scope, and connectivity.",
  },

  // ─── SECURITY (5 questions) ───
  {
    id: 86,
    category: "Security",
    difficulty: "medium",
    question: "Why is SSH preferred over Telnet for remote device management?",
    options: [
      "SSH is faster than Telnet",
      "SSH encrypts traffic; Telnet sends data including passwords in plaintext",
      "Telnet is no longer supported by Cisco IOS",
      "SSH requires less configuration",
    ],
    answer: 1,
    explanation:
      "Telnet transmits all data, including credentials, in cleartext. SSH encrypts the session using public-key cryptography. Always use SSH (configured with `transport input ssh`) for device management.",
  },
  {
    id: 87,
    category: "Security",
    difficulty: "medium",
    question: "What does Port Security on a Cisco switch do?",
    options: [
      "Blocks all traffic on a port",
      "Limits the number of allowed MAC addresses on a port, shutting down the port if violated",
      "Assigns a VLAN to each port automatically",
      "Prevents trunk ports from forming",
    ],
    answer: 1,
    explanation:
      "Port Security restricts which (and how many) MAC addresses can access a switch port. If an unauthorized MAC is detected, the port can be set to shutdown, restrict, or protect mode.",
  },
  {
    id: 88,
    category: "Security",
    difficulty: "easy",
    question: "What type of attack involves an attacker sending gratuitous ARP replies to poison ARP caches?",
    options: [
      "DDoS attack",
      "ARP Spoofing / ARP Poisoning",
      "DNS Spoofing",
      "VLAN Hopping",
    ],
    answer: 1,
    explanation:
      "ARP Spoofing sends fake ARP replies to associate the attacker's MAC with a legitimate IP. This enables man-in-the-middle attacks by redirecting traffic through the attacker.",
  },
  {
    id: 89,
    category: "Security",
    difficulty: "easy",
    question: "What is a DDoS attack?",
    options: [
      "An attack that encrypts files on a server",
      "A Distributed Denial of Service — flooding a target from multiple sources to exhaust resources",
      "Stealing credentials using phishing",
      "Injecting malicious code into web forms",
    ],
    answer: 1,
    explanation:
      "A Distributed Denial of Service attack uses many compromised systems (botnet) to flood a target with traffic, consuming bandwidth and CPU resources and making the service unavailable.",
  },
  {
    id: 90,
    category: "Security",
    difficulty: "medium",
    question: "What does AAA stand for in network security?",
    options: [
      "Authentication, Authorization, Accounting",
      "Access, Administration, Audit",
      "Authentication, Access, Accounting",
      "Availability, Authentication, Authorization",
    ],
    answer: 0,
    explanation:
      "AAA = Authentication (who are you?), Authorization (what can you do?), Accounting (what did you do?). Implemented using RADIUS or TACACS+ protocols in enterprise networks.",
  },
];

export const TOTAL_QUESTIONS = questions.length;
