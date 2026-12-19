// Each execution lives in a fresh worker inside an opaque-origin frame.
const worker = String.raw`
self.onmessage=async({data:{id,code,solution,cases}})=>{
try{
 const results=[]
 if(id.startsWith("sql")){
 const root="https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/"
 importScripts(root+"sql-wasm.js")
 const SQL=await initSqlJs({locateFile:x=>root+x})
 for(const rows of ["('Ada',5000,'QA'),('Lin',8000,'Dev'),('Bo',4100,'QA')","('Mei',9000,'Ops'),('Jin',5600,'Ops'),('Ian',4800,'Dev'),('Sam',5000,'QA')"]){
 const query=sql=>{
 const db=new SQL.Database()
 try{
 db.run("CREATE TABLE employees(name TEXT,salary INTEGER,department TEXT); INSERT INTO employees VALUES "+rows)
 db.run("PRAGMA query_only=ON")
 const sets=db.exec(sql)
 if(sets.length!==1)throw Error("请返回一张查询结果表")
 const values=sets[0].values.map(row=>JSON.stringify(row))
 return (id==='sql-3'?values:values.sort()).join("\n")
 }finally{db.close()}
 }
 results.push({input:rows,actual:query(code),expected:query(solution)})
 }
 }else{
 const root="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
 importScripts(root+"pyodide.js")
 const py=await loadPyodide({indexURL:root})
 const fn=solution.match(/^def (\w+)/)?.[1]
 py.globals.set("submission",code)
 py.runPython("import io,contextlib\nnamespace={}\ncaptured=io.StringIO()\nwith contextlib.redirect_stdout(captured): exec(submission, namespace)")
 const stdout=py.runPython("captured.getvalue()").trimEnd()
 for(const t of cases){
 const actual=fn?py.runPython("str(namespace['"+fn+"']("+t.input+"))"):stdout
 results.push({input:t.input,expected:t.output,actual})
 }
 }
 postMessage({results})
}catch(e){postMessage({error:String(e).slice(-1500)})}
}
`;
export function execute(payload: object) {
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.sandbox.add("allow-scripts");
  frame.srcdoc = `<script>
 onmessage=e=>{
 const w=new Worker(URL.createObjectURL(new Blob([e.data.source],{type:"text/javascript"})))
 w.onmessage=r=>parent.postMessage(r.data,'*')
 w.onerror=()=>parent.postMessage({error:'运行环境加载失败，请检查 CDN 连接。'},'*')
 w.postMessage(e.data.payload)
 }
 </script>`;
  type Result = { actual: string; expected: string; input: string };
  let cancel = () => {};
  const promise = new Promise<Result[]>((resolve, reject) => {
    function finish(error?: string, rows?: Result[]) {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
      frame.remove();
      if (error || !rows?.length) reject(Error(error || "无测试结果"));
      else resolve(rows);
    }
    function receive(e: MessageEvent) {
      if (e.source === frame.contentWindow)
        finish(e.data.error, e.data.results);
    }
    const timer = setTimeout(
      () => finish("超时，已停止运行。请检查循环或网络。"),
      45000,
    );
    cancel = () => finish("已停止");
    window.addEventListener("message", receive);
    frame.onload = () =>
      frame.contentWindow?.postMessage({ source: worker, payload }, "*");
    document.body.append(frame);
  });
  return { promise, cancel };
}
