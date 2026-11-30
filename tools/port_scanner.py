#!/usr/bin/env python3
"""
Multi-Threaded Port Scanner & Service Banner Grabber
Author: Abubakar Olasunkanmi Kamarudeen
Description: Lightweight concurrent TCP socket scanner that discovers open ports,
             performs service banner grabbing, and outputs audit results.
"""

import socket
import sys
import threading
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime

COMMON_PORTS = {
    21: "FTP",
    22: "SSH",
    23: "Telnet",
    25: "SMTP",
    53: "DNS",
    80: "HTTP",
    110: "POP3",
    143: "IMAP",
    443: "HTTPS",
    445: "SMB",
    3306: "MySQL",
    3389: "RDP",
    5432: "PostgreSQL",
    8080: "HTTP-Proxy"
}

def scan_port(target_ip, port, timeout=1.0):
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.settimeout(timeout)
            result = s.connect_ex((target_ip, port))
            if result == 0:
                service = COMMON_PORTS.get(port, "Unknown")
                banner = ""
                try:
                    s.sendall(b"HEAD / HTTP/1.0\r\n\r\n")
                    response = s.recv(128).decode('utf-8', errors='ignore').strip()
                    if response:
                        banner = f" | Banner: {response.splitlines()[0][:50]}"
                except Exception:
                    banner = ""
                
                print(f"[+] Port {port:5d}/tcp OPEN  - Service: {service:12s}{banner}")
                return port, service
    except Exception:
        pass
    return None

def main():
    target = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
    try:
        target_ip = socket.gethostbyname(target)
    except socket.gaierror:
        print(f"[-] Could not resolve hostname: {target}")
        sys.exit(1)

    print("=" * 60)
    print(f" AOK Security - Multi-Threaded Port Scanner")
    print(f" Target      : {target} ({target_ip})")
    print(f" Scan Started: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 60)

    ports = list(COMMON_PORTS.keys()) + [8000, 8443, 9000]
    ports = sorted(list(set(ports)))

    open_ports = []
    with ThreadPoolExecutor(max_workers=20) as executor:
        futures = [executor.submit(scan_port, target_ip, p) for p in ports]
        for future in futures:
            res = future.result()
            if res:
                open_ports.append(res)

    print("-" * 60)
    print(f"[*] Scan finished. Found {len(open_ports)} open port(s).")

if __name__ == "__main__":
    main()
