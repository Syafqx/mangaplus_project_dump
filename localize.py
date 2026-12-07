#!/data/data/com.termux/files/usr/bin/python3.12

# TODO
#  replace $(pwd) as argument to os.getcwd()

import sys
import re
from pathlib import Path
import os

F = 2

def rename_segments(filename, base_path):
    if not ('seg-' in filename and f'-f{F}-v1-a1' in filename):
        print("filepath is not a segment")
        return None

    keyp = f'-f{F}-v1-a1'
    segment_name = filename[:filename.find(keyp) + len(keyp)]
    original_path = os.path.join(base_path, filename)
    new_filename = segment_name + '.ts'
    new_path = os.path.join(base_path, new_filename)

    # Uncomment to actually rename the file
    # os.rename(original_path, new_path)

    return new_path

def main():
    print("running...")
    if len(sys.argv) != 2:
        print(f"Usage: {os.path.basename(sys.argv[0])} <base_path>")
        print(f"Example: {os.path.basename(sys.argv[0])} /home/user/segments")
        sys.exit(1)

    base_path = Path(sys.argv[1]).resolve()
    print(f"Path : {base_path}")

    # Read original m3u8
    original = sys.stdin.read()
    
    if 'https://' in original:
        print('This is from HD1')
        HD1(original, base_path)
    else:
        print('This is from HD2')
        HD2(original, base_path)

def HD2(original, base_path):
    original = original.split()
    tmp = ''
    for i in original:
        if 'seg-' in i:
            tmp = tmp.__add__(str(base_path)+'/'+i+'\n')
        else:
            tmp = tmp.__add__(i+'\n')
        
    with open('./localized.m3u8','w') as f:
        f.write(tmp)

def HD1(original, base_path):
    # Regex to match URLs (lines not starting with '#')
    url_pattern = re.compile(r'^(https?://[^\s]+)$', re.MULTILINE)

    def replace_with_local(match):
        remote_url = match.group(1)
        filename = remote_url.split('/')[-1]
        
        # Change extension to .ts
        local_filename = filename.rsplit('.', 1)[0] + '.ts'
        
        local_path = base_path / local_filename
        return f'file://{local_path}'

    # Replace all matching lines
    modified = url_pattern.sub(replace_with_local, original)

    # Output to stdout
    with open('./localized.m3u8','w') as f:
        f.write(modified)
    
    def _old_rename_segments(file,path):
        if not (file.__contains__('seg-') and file.__contains__('-f2-v1-a1')):
            print("filepath is not a segment")
            exit()
        
        file = str(path)+file
        keyp = '-f2-v1-a1'
        finaln = file[:file.find(keyp)+len(keyp)]
        #os.rename(filepath)
        print(finaln)

    for fname in os.listdir(base_path):
        if not (fname.__contains__('seg-') and fname.__contains__(f'-f{F}-v1-a1')):
            print(fname+" is not a segment")
            continue
        
        result = rename_segments(fname, base_path)
        print(fname)
        print(result)
        os.rename(os.path.join(base_path,fname), result)

if __name__ == "__main__":
    main()
