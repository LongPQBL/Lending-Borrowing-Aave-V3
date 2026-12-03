#!/usr/bin/env python3
"""Testnet smoke: borrow, approve, repay, withdraw and restore a small position."""
import json, os, subprocess, sys
from pathlib import Path
wallet = json.loads(Path(os.environ.get('DEMO_WALLET_FILE', str(Path.home() / '.codex/aave-base-sepolia/deployer.json'))).read_text())[0]
key = wallet.get('private_key') or wallet.get('privateKey')
rpc = 'https://sepolia.base.org'
user = wallet['address']
pool = '0xd338733D4caF463Bf3d6cCa66eF0E6380A65979a'
token = '0x7f694cEd11Ac412347f141AE91B715d01C5Dc4b8'
steps = [(pool,'borrow(address,uint256,uint256,uint16,address)',[token,'1000000','2','0',user]),(token,'approve(address,uint256)',[pool,'1000000']),(pool,'repay(address,uint256,uint256,address)',[token,'1000000','2',user]),(pool,'withdraw(address,uint256,address)',[token,'1000000',user]),(token,'approve(address,uint256)',[pool,'1000000']),(pool,'supply(address,uint256,address,uint16)',[token,'1000000',user,'0'])]
for target, signature, args in steps:
    r=subprocess.run(['cast','send','--rpc-url',rpc,'--private-key',key,'--json',target,signature,*args],capture_output=True,text=True)
    if r.returncode:
        print(signature, 'FAILED',r.stderr[-500:],file=sys.stderr);sys.exit(1)
    receipt=json.loads(r.stdout)
    print(signature,receipt['status'],receipt['transactionHash'],flush=True)
    if receipt['status']!='0x1':sys.exit(1)
