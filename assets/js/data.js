// Дані для портфоліо. Щоб додати новий сертифікат чи машину — просто додай рядок сюди.

const CERT_DATE = '21 лист. 2026';

// [файл у assets/img/certs, назва курсу, ID сертифіката]
// За ID сертифікат перевіряється на сайті Cisco (на цю ж сторінку веде QR-код на сертифікаті)
const CISCO_VERIFY_URL = 'https://www.netacad.com/recognitions/verify/';

const CERTS = [
  ['introduction-to-cybersecurity', 'Introduction to Cybersecurity', '429f1d9d-475d-4f12-adeb-f660463a16e2'],
  ['ethical-hacker', 'Ethical Hacker', 'c17da55e-e36b-409a-a549-f048dd215b36'],
  ['network-defense', 'Network Defense', '50727b3d-cbee-4c77-9ec9-054b7592ddb7'],
  ['endpoint-security', 'Endpoint Security', '07f7f2f1-6f77-457d-9552-c4b43aa27f0a'],
  ['cyber-threat-management', 'Cyber Threat Management', 'c67a34f2-ddbd-41b5-9f4d-6f73549b2d4f'],
  ['network-support-and-security', 'Network Support and Security', 'e3666c9f-2966-4261-98a9-a663bf7ea151'],
  ['networking-basics', 'Networking Basics', 'd79ecaa4-688a-4ee7-aa7e-2e709adf43aa'],
  ['networking-devices-and-initial-configuration', 'Networking Devices and Initial Configuration', '995321e3-5b24-4fe2-b0d8-3c732018d4b3'],
  ['network-addressing-and-basic-troubleshooting', 'Network Addressing and Basic Troubleshooting', '90c552e7-8012-4223-9028-76a4be68f119'],
  ['operating-systems-basics', 'Operating Systems Basics', 'b8142377-3b23-43ba-9bce-2568ff52f882'],
  ['computer-hardware-basics', 'Computer Hardware Basics', '50e1de57-e17a-4f8e-b1d7-15c21960879e'],
  ['introduction-to-iot', 'Introduction to IoT', '651bcffa-599a-44a1-9dfd-7c2e4f4d34d8'],
  ['exploring-iot-with-cisco-packet-tracer', 'Exploring IoT with Cisco Packet Tracer', 'e4d7d225-98a9-49b9-a2fb-2666ad3bf3d0'],
  ['exploring-networking-with-cisco-packet-tracer', 'Exploring Networking with Cisco Packet Tracer', '490fa03e-c0ce-46d9-a68c-9b54be36c93c'],
  ['getting-started-with-cisco-packet-tracer', 'Getting Started with Cisco Packet Tracer', 'a0772faa-5ab9-4af3-a1b9-067773aab2fa'],
];

const HTB_MACHINE_URL = 'https://labs.hackthebox.com/achievement/machine/4244470/';
const HTB_CHALLENGE_URL = 'https://labs.hackthebox.com/achievement/challenge/4244470/';
const HTB_ACADEMY_URL = 'https://academy.hackthebox.com/achievement/3016385/';

// [назва, ID на HTB]
const MACHINES = [
  ['Stream', 990],
  ['Touch', 987],
  ['Layover', 984],
  ['Management', 981],
  ['DanglingTree', 936],
  ['Cohort', 933],
  ['Bedside', 927],
  ['Paperwork', 921],
  ['Enigma', 915],
  ['Connected', 906],
];

const CHALLENGES = [
  ['Baby Frame', 1305],
  ['Low Logic', 824],
  ['The Last Dance', 389],
  ['Simple Encryptor', 366],
  ['Baby Time Capsule', 365],
  ['Behind the Scenes', 228],
  ['BabyEncryption', 228],
  ['Embryonic Plant', 364],
  ['Quantum-Safe', 299],
  ['RSAisEasy', 235],
];

const ACADEMY = [
  ['Setting Up', 87],
  ['Linux Fundamentals', 18],
  ['Windows Fundamentals', 49],
  ['MacOS Fundamentals', 157],
  ['Introduction to Networking', 34],
  ['Intro to Network Traffic Analysis', 81],
];
