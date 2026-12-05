// Дані для портфоліо. Щоб додати новий сертифікат чи машину — просто додай рядок сюди.

const CERT_DATE = '21 лист. 2026';

// [файл у assets/img/certs, назва курсу, ID сертифіката, ID бейджа на Credly]
// Бейдж на Credly — офіційне підтвердження від Cisco. Якщо бейджа немає, пишемо null.
const CREDLY_BADGE_URL = 'https://www.credly.com/badges/';

const CERTS = [
  ['introduction-to-cybersecurity', 'Introduction to Cybersecurity', '429f1d9d-475d-4f12-adeb-f660463a16e2', '9e7aaee1-501f-414d-ba8b-13c48aab97f2'],
  ['ethical-hacker', 'Ethical Hacker', 'c17da55e-e36b-409a-a549-f048dd215b36', 'c5ec247d-c72d-409f-b7ba-60c8fec25933'],
  ['network-defense', 'Network Defense', '50727b3d-cbee-4c77-9ec9-054b7592ddb7', '0a1cc40d-da03-4819-825a-19ebc6f3a0be'],
  ['endpoint-security', 'Endpoint Security', '07f7f2f1-6f77-457d-9552-c4b43aa27f0a', '6c7c8fe4-2a29-4709-a843-88c776496fea'],
  ['cyber-threat-management', 'Cyber Threat Management', 'c67a34f2-ddbd-41b5-9f4d-6f73549b2d4f', '761f4551-f48f-40e6-83d3-55dc0ed38085'],
  ['network-support-and-security', 'Network Support and Security', 'e3666c9f-2966-4261-98a9-a663bf7ea151', 'a79e7aec-14fc-4e45-9996-35e47222a239'],
  ['networking-basics', 'Networking Basics', 'd79ecaa4-688a-4ee7-aa7e-2e709adf43aa', 'd88b1582-bfba-40f4-989a-d282b623f2f8'],
  ['networking-devices-and-initial-configuration', 'Networking Devices and Initial Configuration', '995321e3-5b24-4fe2-b0d8-3c732018d4b3', 'a447a8c5-2468-4cd4-97af-2129c516433e'],
  ['network-addressing-and-basic-troubleshooting', 'Network Addressing and Basic Troubleshooting', '90c552e7-8012-4223-9028-76a4be68f119', '91d02b8b-9aaf-4d08-990f-9b5d5f0240c8'],
  ['operating-systems-basics', 'Operating Systems Basics', 'b8142377-3b23-43ba-9bce-2568ff52f882', '15627906-90a3-4458-a866-418777453187'],
  ['computer-hardware-basics', 'Computer Hardware Basics', '50e1de57-e17a-4f8e-b1d7-15c21960879e', '6bdabcab-635c-4cc0-91ea-786fe8bcaecf'],
  ['introduction-to-iot', 'Introduction to IoT', '651bcffa-599a-44a1-9dfd-7c2e4f4d34d8', 'c16fa3bf-b4b2-49fe-9de4-c1c9276de9b3'],
  ['exploring-iot-with-cisco-packet-tracer', 'Exploring IoT with Cisco Packet Tracer', 'e4d7d225-98a9-49b9-a2fb-2666ad3bf3d0', null],
  ['exploring-networking-with-cisco-packet-tracer', 'Exploring Networking with Cisco Packet Tracer', '490fa03e-c0ce-46d9-a68c-9b54be36c93c', null],
  ['getting-started-with-cisco-packet-tracer', 'Getting Started with Cisco Packet Tracer', 'a0772faa-5ab9-4af3-a1b9-067773aab2fa', null],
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
