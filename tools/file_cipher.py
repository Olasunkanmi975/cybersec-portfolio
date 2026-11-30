#!/usr/bin/env python3
"""
Cryptographic File Integrity & Hash Verifier CLI
Author: Abubakar Olasunkanmi Kamarudeen
Description: Computes SHA-256 and MD5 cryptographic checksums for files to detect
             unauthorized modifications, data corruption, or malicious tampering.
"""

import hashlib
import sys
import os

def calculate_hashes(file_path):
    if not os.path.exists(file_path):
        print(f"[-] Error: File not found: {file_path}")
        return None

    sha256 = hashlib.sha256()
    md5 = hashlib.md5()
    file_size = os.path.getsize(file_path)

    with open(file_path, "rb") as f:
        while chunk := f.read(65536):
            sha256.update(chunk)
            md5.update(chunk)

    return {
        "file": file_path,
        "size_bytes": file_size,
        "sha256": sha256.hexdigest(),
        "md5": md5.hexdigest()
    }

def verify_file(file_path, expected_hash):
    result = calculate_hashes(file_path)
    if not result:
        return

    print("=" * 64)
    print(f" AOK Security - Cryptographic Integrity Verification")
    print(f" Target File  : {result['file']}")
    print(f" File Size    : {result['size_bytes']} bytes")
    print(f" Computed SHA : {result['sha256']}")
    print("=" * 64)

    expected = expected_hash.strip().lower()
    if expected == result['sha256'].lower() or expected == result['md5'].lower():
        print("[+] VERIFICATION PASSED: File integrity verified. No tampering detected.")
    else:
        print("[!] ALERT: Hash mismatch! File may have been altered or corrupted.")

def main():
    if len(sys.argv) < 2:
        print("Usage:")
        print("  python file_cipher.py <path_to_file>")
        print("  python file_cipher.py <path_to_file> <expected_sha256_or_md5>")
        return

    file_path = sys.argv[1]
    if len(sys.argv) >= 3:
        verify_file(file_path, sys.argv[2])
    else:
        res = calculate_hashes(file_path)
        if res:
            print(f"File   : {res['file']}")
            print(f"Size   : {res['size_bytes']} bytes")
            print(f"MD5    : {res['md5']}")
            print(f"SHA-256: {res['sha256']}")

if __name__ == "__main__":
    main()
