import html,re,subprocess,tempfile,pathlib,sys
source=pathlib.Path("practicals.html").read_text()
programs=re.findall(r'<small>[^<]* · ([^<]+)</small>.*?<pre><code>(.*?)</code></pre>',source,re.S)
assert len(programs)==12, len(programs)
expected={"array.c":"10 20 25 30","binary.c":"2","stack.c":"Popped: 20 Top: 10","queue.c":"10 20 30","sort.c":"1 2 3 4 5","list.c":"1 2 3","rectangle.cpp":"12","file.cpp":"2","dda.c":"0 0 1 1 2 1 3 2 4 2","bfs.py":"A B C D","gates.c":"A B AND OR XOR NOT_A 0 0 0 0 0 1 0 1 0 1 1 1 1 0 0 1 1 0 1 1 1 1 0 0","adder.c":"A B Cin Sum Cout 0 0 0 0 0 0 0 1 1 0 0 1 0 1 0 0 1 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 0 0 1 1 1 1 1 1"}
with tempfile.TemporaryDirectory() as folder:
    for name,code in programs:
        path=pathlib.Path(folder)/name
        path.write_text(html.unescape(code))
        if name.endswith(".py"): cmd=[sys.executable,str(path)]
        else:
            exe=str(path)+".out"
            compiler=["g++","-std=c++17"] if name.endswith(".cpp") else ["gcc","-std=c11"]
            subprocess.run(compiler+["-Wall","-Wextra",str(path),"-o",exe,"-lm"],check=True,timeout=30)
            cmd=[exe]
        result=subprocess.run(cmd,cwd=folder,check=True,capture_output=True,text=True,timeout=5)
        assert " ".join(result.stdout.split())==expected[name],(name,result.stdout)
        print("PASS",name)
