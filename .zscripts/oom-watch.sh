#!/bin/bash
# مانیتور OOM killer
dmesg 2>/dev/null | grep -iE "killed process|out of memory" | tail -5
grep -iE "killed process|out of memory" /var/log/kern.log 2>/dev/null | tail -3
