// Regenerate the weighted SVG from README.md. Requires Node.js 18+.
import { readFileSync, writeFileSync } from 'node:fs';

function renderGraph(markdown) {
  const aliases = new Map(Object.entries({
    go:"Go",golang:"Go",postgres:"PostgreSQL",postgresql:"PostgreSQL",
    "node.js":"Node.js",nodejs:"Node.js",javascript:"JavaScript",typescript:"TypeScript",
    clickhouse:"ClickHouse",elasticsearch:"Elasticsearch",elsticsearch:"Elasticsearch",
    mysql:"MySQL",mongodb:"MongoDB",redis:"Redis",react:"React",reactjs:"React","react.js":"React",
    "ruby on rails":"Ruby on Rails",rubyonrails:"Ruby on Rails",ror:"Ruby on Rails",
    dotnet:".NET",".net":".NET",dotnetcore:".NET Core",
    scylladb:"ScyllaDB",cockroachdb:"CockroachDB",tidb:"TiDB",mariadb:"MariaDB",
    snowflake:"Snowflake",slowflake:"Snowflake",redshift:"Redshift",bigquery:"BigQuery",
    kubernetes:"Kubernetes",zookeeper:"ZooKeeper",clickhousekeeper:"ClickHouse Keeper",
    aws:"AWS",cloudflare:"Cloudflare",dynamodb:"DynamoDB",mssqlserver:"SQL Server",
    rust:"Rust",python:"Python",ruby:"Ruby",zig:"Zig",php:"PHP",java:"Java",
    svelte:"Svelte",vue:"Vue",kafka:"Kafka",hadoop:"Hadoop",cassandra:"Cassandra",
    valkey:"Valkey",singleStore:"SingleStore",singlestore:"SingleStore",nats:"NATS",
    apacheDruid:"Druid",apachedruid:"Druid",druid:"Druid",unknown:"Unknown","?":"Unknown",
    prometheus:"Prometheus",victoriametrics:"VictoriaMetrics",timescaledb:"TimescaleDB",
    datadog:"Datadog",hive:"Hive", "spark sql":"Spark SQL"
  }));
  const seen = new Map();
  const normalize = raw => {
    const value=raw.trim().replace(/\s+/g," ");
    const key=value.toLowerCase();
    if (aliases.has(key)) return aliases.get(key);
    if (!seen.has(key)) seen.set(key,value);
    return seen.get(key);
  };
  const entries=markdown.split(/\r?\n/).filter(line=>/^\*\s+\[/.test(line));
  const groups=new Map();
  for (const entry of entries) {
    const match=entry.match(/\)\s+from\s+(.+?)\s+to\s+(.+?)\s*$/i);
    if(!match) throw Error("Unparsed migration: "+entry);
    const source=normalize(match[1]), target=normalize(match[2]);
    if(!groups.has(source)) groups.set(source,new Map());
    const targets=groups.get(source);
    targets.set(target,(targets.get(target)||0)+1);
  }
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
  // Use conservative character-based wrapping to avoid overlapping labels.
  const wrap=(s,max)=>{
    const parts=[];let rest=s;
    while(rest.length>max){
      let cut=0;
      for(let i=max;i>=Math.floor(max*.6);i--)if(/[ +/,-]/.test(rest[i-1])){cut=i;break}
      if(!cut)cut=max;
      parts.push(rest.slice(0,cut).trimEnd());
      rest=rest.slice(cut).trimStart();
    }
    parts.push(rest);
    return parts;
  };
  const groupList=[...groups].map(([source,targets])=>{
    const rows=[...targets].map(([target,count])=>({target,count,lines:wrap(target,32)})).sort((a,b)=>b.count-a.count||a.target.localeCompare(b.target,"en"));
    const total=rows.reduce((s,r)=>s+r.count,0);
    const titleLines=wrap(source,38);
    const height=16+titleLines.length*21+9+rows.reduce((s,r)=>s+Math.max(26,r.lines.length*18+8),0)+10;
    return {source,total,titleLines,rows,height};
  }).sort((a,b)=>b.total-a.total||a.source.localeCompare(b.source,"en"));
  const edgeCount=groupList.reduce((s,g)=>s+g.rows.length,0);
  const counted=groupList.reduce((s,g)=>s+g.total,0);
  if(counted!==entries.length)throw Error("Count mismatch");
  const gap=18,margin=28,cardWidth=446,columnCount=4,header=164;
  const columns=Array.from({length:columnCount},()=>({height:0,groups:[]}));
  for (const g of groupList){
    const col=columns.reduce((a,b)=>a.height<=b.height?a:b);
    col.groups.push(g);col.height+=g.height+gap;
  }
  const W=margin*2+cardWidth*columnCount+gap*(columnCount-1),H=header+Math.max(...columns.map(c=>c.height))+margin;
  const svg=[];
  svg.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">`,
    `<title id="title">List of Tech Migrations — weighted directed graph</title>`,
    `<desc id="desc">${entries.length} listed migration records, ${edgeCount} distinct directed pairs. Each source group lists destination nodes. Arrow thickness increases linearly with count; exact counts appear at the right. Compound stacks are kept intact.</desc>`,
    `<rect width="${W}" height="${H}" fill="#f1f5f9"/>`,
    `<g font-family="Arial, Helvetica, sans-serif" fill="#172d40">`,
    `<text x="${margin}" y="48" font-size="33" font-weight="700">List of Tech Migrations</text>`,
    `<text x="${margin}" y="80" font-size="19" fill="#425a70">${entries.length} listed migrations · ${edgeCount} distinct directed pairs · ${groups.size} source technologies / stacks</text>`,
    `<text x="${margin}" y="116" font-size="16" fill="#425a70">One arrow per source → destination pair. Thicker = more listed records. Exact count shown at right.</text>`,
    `<text x="${margin}" y="140" font-size="14" fill="#425a70">Curated reports, not market share. Compound stacks are not split into inferred migrations.</text>`);
  const stroke=count=>1.1+0.65*count;
  const arrow=(x,y,len,count)=>{
    const w=stroke(count),tip=Math.max(5,Math.min(11,w*0.6+3));
    return `<path d="M ${x} ${y} H ${x+len-10}" stroke="#157f83" stroke-width="${w.toFixed(2)}" stroke-linecap="round" fill="none"/><path d="M ${x+len-11} ${y-tip} L ${x+len} ${y} L ${x+len-11} ${y+tip} Z" fill="#157f83"/>`;
  };
  for(const [i,n] of [1,5,15].entries()){
    const x=W-360+i*106;
    svg.push(arrow(x,107,62,n),`<text x="${x+31}" y="137" text-anchor="middle" font-size="14" fill="#425a70">${n}</text>`);
  }
  for(const [ci,col] of columns.entries()){
    let y=header;const x=margin+ci*(cardWidth+gap);
    for(const g of col.groups){
      svg.push(`<g><rect x="${x}" y="${y}" width="${cardWidth}" height="${g.height}" rx="9" fill="#fff" stroke="#cbd5e1"/>`,
        `<title>${esc(g.source)} — ${g.total} listed records</title>`);
      for(const [li,line] of g.titleLines.entries())svg.push(`<text x="${x+14}" y="${y+23+li*21}" font-size="16" font-weight="700">${esc(line)}</text>`);
      svg.push(`<text x="${x+cardWidth-15}" y="${y+23}" text-anchor="end" font-size="13" font-weight="700" fill="#526579">${g.total} out</text>`);
      let yy=y+16+g.titleLines.length*21+9;
      svg.push(`<path d="M ${x+12} ${yy-7} H ${x+cardWidth-12}" stroke="#e2e8f0"/>`);
      for(const r of g.rows){
        const rh=Math.max(26,r.lines.length*18+8);
        const cy=yy+rh/2;
        svg.push(`<g><title>${esc(g.source)} → ${esc(r.target)}: ${r.count}</title>`,arrow(x+17,cy,82,r.count));
        for(const [li,line] of r.lines.entries())svg.push(`<text x="${x+108}" y="${cy-(r.lines.length-1)*9+5+li*18}" font-size="14">${esc(line)}</text>`);
        svg.push(`<text x="${x+cardWidth-17}" y="${cy+5}" text-anchor="end" font-size="15" font-weight="700" fill="#155e63">${r.count}</text></g>`);
        yy+=rh;
      }
      svg.push("</g>");
      y+=g.height+gap;
    }
  }
  svg.push("</g></svg>");
  return {svg:svg.join("\n")+"\n",records:entries.length,pairs:edgeCount,sources:groups.size,width:W,height:H,top:groupList.flatMap(g=>g.rows.map(r=>({source:g.source,target:r.target,count:r.count}))).sort((a,b)=>b.count-a.count).slice(0,8)};
}

const readme = readFileSync(new URL('./README.md', import.meta.url), 'utf8');
const graph = renderGraph(readme);
writeFileSync(new URL('./list-of-tech-migrations.svg', import.meta.url), graph.svg);
console.log(`Generated ${graph.records} records across ${graph.pairs} directed pairs.`);
