// Regenerate the two ranked SVG charts from README.md. Requires Node.js 18+.
import { readFileSync, writeFileSync } from 'node:fs';

function renderCharts(markdown){
  const aliases=new Map(Object.entries({
    golang:"Go",go:"Go",postgres:"PostgreSQL",postgresql:"PostgreSQL","postgresql-rds":"PostgreSQL","aurorapostgres":"PostgreSQL","aurora postgres":"PostgreSQL","aurora postgresql":"PostgreSQL","postgresql rds":"PostgreSQL",
    nodejs:"Node.js","node.js":"Node.js",javascript:"JavaScript","vanilla javascript":"JavaScript",typescript:"TypeScript",
    clickhouse:"ClickHouse",elasticsearch:"Elasticsearch",elsticsearch:"Elasticsearch",
    mysql:"MySQL",mongodb:"MongoDB",redis:"Redis",react:"React",reactjs:"React","react.js":"React",
    rubyonrails:"Ruby on Rails",ror:"Ruby on Rails", "ruby on rails":"Ruby on Rails",
    dotnet:".NET",".net":".NET",dotnetcore:".NET Core", ".net framework":".NET Framework",
    scylladb:"ScyllaDB",cockroachdb:"CockroachDB",tidb:"TiDB",mariadb:"MariaDB",
    snowflake:"Snowflake",slowflake:"Snowflake",redshift:"Redshift",bigquery:"BigQuery",
    kubernetes:"Kubernetes",zookeeper:"ZooKeeper",clickhousekeeper:"ClickHouse Keeper",
    aws:"AWS",cloudflare:"Cloudflare",dynamodb:"DynamoDB",mssqlserver:"SQL Server",
    rust:"Rust",python:"Python",ruby:"Ruby",zig:"Zig",php:"PHP",java:"Java", "c++":"C++","c":"C","c#":"C#",
    svelte:"Svelte",vue:"Vue",kafka:"Kafka","apache kafka":"Kafka",hadoop:"Hadoop",cassandra:"Cassandra",
    valkey:"Valkey",singlestore:"SingleStore",nats:"NATS",
    apachedruid:"Druid",druid:"Druid",prometheus:"Prometheus",victoriametrics:"VictoriaMetrics",
    timescaledb:"TimescaleDB",datadog:"Datadog",hive:"Hive","spark sql":"Spark SQL",
    "elasticache redis":"Redis","s3 metadata":"Amazon S3","clickstack":"ClickStack",
    "reactnative":"React Native", "sveltekit":"SvelteKit","logstash":"Logstash","kibana":"Kibana",
    "webpack":"Webpack","rollup":"Rollup","snowpack":"Snowpack","preact":"Preact",
    "couchbase":"Couchbase","yugabytedb":"YugabyteDB","commonlisp":"Common Lisp",
    "mrsk":"Kamal","wasm":"WebAssembly","objC":"Objective-C","objc":"Objective-C",
    "apache doris":"Apache Doris","apachedoris":"Apache Doris"
  }));
  const labels=new Map();
  function normalize(raw){
    let value=raw.trim().replace(/\s+/g," ");
    if(!value||value.includes("?")||/^(unknown|native)$/i.test(value))return null;
    const k=value.toLowerCase();
    if(aliases.has(k))return aliases.get(k);
    if(!labels.has(k))labels.set(k,value);
    return labels.get(k);
  }
  function split(value){
    return [...new Set(value.split(/\/|(?<!\+)\+(?!\+)/g).map(normalize).filter(Boolean))];
  }
  const from=new Map(),to=new Map();
  let records=0,excluded=0;
  for(const line of markdown.split(/\r?\n/)){
    if(!/^\*\s+\[/.test(line))continue;
    records++;
    const match=line.match(/\)\s+from\s+(.+?)\s*$/i);
    if(!match)throw Error("Cannot parse migration: "+line);
    if(/migration direction unverified|migration claim unverified|company attribution unverified|announced\/in progress/i.test(line)){excluded++;continue}
    const source=new Set(),target=new Set();
    for(const clause of match[1].split(/,\s+/)){
      const pair=clause.match(/^(.+?)\s+to\s+(.+)$/i);
      if(!pair)throw Error("Cannot parse migration pair: "+clause+" in "+line);
      for(const tech of split(pair[1]))source.add(tech);
      for(const tech of split(pair[2]))target.add(tech);
    }
    for(const [techs,counts] of [[source,from],[target,to]]){
      for(const tech of techs)counts.set(tech,(counts.get(tech)||0)+1);
    }
  }
  const top=m=>[...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"en")).slice(0,10);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
  function chart(data,title,color){
    const W=1000,H=800,L=250,R=85,topY=148,row=54,span=W-L-R,max=Math.max(...data.map(d=>d[1]));
    const out=[`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">`,
      `<title id="title">${esc(title)}</title>`,`<desc id="desc">${esc(data.map(([name,n])=>`${name}: ${n}`).join("; "))}</desc>`,
      `<rect x="0" y="0" width="${W}" height="${H}" rx="18" fill="#ffffff"/>`,
      `<g font-family="system-ui, Arial, sans-serif" fill="#142c41">`,
      `<text x="40" y="60" font-size="36" font-weight="700">${esc(title)}</text>`,
      `<text x="40" y="99" font-size="18" fill="#526579">Number of listed migration records mentioning each technology</text>`,
      `<line x1="${L}" x2="${L}" y1="${topY-15}" y2="${topY+row*10-10}" stroke="#d6dee5"/>`];
    data.forEach(([name,n],i)=>{
      const y=topY+i*row,w=span*n/max;
      out.push(`<g><title>${esc(name)}: ${n}</title><text x="${L-14}" y="${y+22}" font-size="21" text-anchor="end">${esc(name)}</text>`,
        `<rect x="${L}" y="${y}" width="${w.toFixed(2)}" height="32" rx="5" fill="${color}"/>`,
        `<text x="${L+w+12}" y="${y+23}" font-size="21" font-weight="700">${n}</text></g>`);
    });
    out.push(`<text x="40" y="731" font-size="16" fill="#526579">${records} listed records · ${excluded} excluded for explicit evidence/attribution uncertainty</text>`,
      `<text x="40" y="758" font-size="16" fill="#526579">Multi-technology stacks count once per technology. Curated reports, not market share.</text>`,
      "</g></svg>");
    return out.join("\n")+"\n";
  }
  const fromTop=top(from),toTop=top(to);
  return {from:fromTop,to:toTop,records,excluded,fromSvg:chart(fromTop,"Top 10 technologies migrated from","#bd5a3b"),toSvg:chart(toTop,"Top 10 technologies migrated to","#167f83")};
}

const charts = renderCharts(readFileSync(new URL('./README.md', import.meta.url), 'utf8'));
for (const [name, svg] of [['top-10-from.svg', charts.fromSvg], ['top-10-to.svg', charts.toSvg]]) {
  writeFileSync(new URL(name, import.meta.url), svg);
}
console.log(`Generated rankings from ${charts.records} records (${charts.excluded} excluded for explicit uncertainty).`);
