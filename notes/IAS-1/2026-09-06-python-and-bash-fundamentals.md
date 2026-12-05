---
subject: Information Assurance and Security 1
date: 2026-09-06
type: activity
tags: [ias1, python, bash, code-snippets]
---

# Python and Bash Fundamentals

Code snippets from the activity.

# Python

## Part 1: Beginner – core concepts

### `print()`
Displays output (text or variable values) on screen. Text (a string) must be in quotes.
```python
print("System status: OK")
```

### Variables
A name used to store a piece of data so you can refer to it later.
```python
user_age = 25
print(user_age)
```

## Part 2: Intermediate – data structures and control flow

### Lists
An ordered collection in square brackets `[]`. Items are accessed by index, starting from 0.
```python
file_names = ["report.docx", "data.csv", "image.jpg"]
print(file_names[1])  # data.csv
```

### `for` loops
Repeats a block of code for each item in a sequence. The indented code runs once per item.
```python
tasks = ["backup", "scan", "report"]
for task in tasks:
    print(f"Running task: {task}")
```

### `if` / `else`
Lets code make decisions based on a condition.
```python
temperature = -5
if temperature > 0:
    print("Status: Normal")
else:
    print("Status: CRITICAL")
```

## Part 3: Advanced – functions and file I/O

### Functions
A named, reusable block of code made with `def`. It runs when "called".
```python
def calculate_price(cost, tax_rate):
    total = cost + (cost * tax_rate)
    return total

final_price = calculate_price(100, 0.10)
print(final_price)  # 110.0
```

### Writing to files
Open in write mode (`'w'`). It creates the file if missing, but **overwrites it completely** if it exists.
```python
with open('config.txt', 'w') as f:
    f.write("mode=active")
```

### Reading from files
Open in read mode (`'r'`). `.read()` returns the whole content as one string.
```python
with open('config.txt', 'r') as f:
    settings = f.read()
print(settings)
```

---

# Bash

## Part 1: Basic file and directory commands
```bash
mkdir my_folder                  # create a directory
cd my_folder                     # go into it
touch my_file.txt                # create an empty file
echo "Hello, World!" > my_file.txt   # write text to a file
cat my_file.txt                  # display contents
ls -l                            # list files (long format)
rm my_file.txt                   # remove the file
cd ..                            # go back
```

## Part 2: User and permission management
```bash
whoami                           # current user
who                              # users currently logged in
chmod 700 my_script.sh           # owner: read, write, execute
chown john my_script.sh          # change owner (assuming user "john" exists)
```

## Part 3: Process and system monitoring
```bash
ps aux                           # running processes
free -h                          # memory usage
df -h                            # disk usage
kill 1234                        # kill process by PID (use a real PID)
```

## Part 4: Networking
```bash
ifconfig                         # network interface details
ping -c 4 google.com             # check connectivity
netstat -tulnp                   # active network connections
hostname -I                      # system IP address
```

## Part 5: Archiving and compression
```bash
gzip my_file.txt                 # compress
gunzip my_file.txt.gz            # extract
tar -cvf my_folder.tar my_folder # create tar archive
tar -xvf my_folder.tar           # extract tar archive
```

## Part 6: Searching and filtering
```bash
find /home -name "*.txt"         # find all .txt files
grep "error" /var/log/syslog     # search for a word in a file
head -n 10 my_file.txt           # first 10 lines
tail -n 10 my_file.txt           # last 10 lines
```