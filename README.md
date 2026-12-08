# List of Tech Migrations
list of public tech migrations (create a PR to if you have correction or addition), originally from [this blog](http://kokizzu.blogspot.com/2016/12/list-of-tech-migrations.html) which sometimes copied to this [medium](https://medium.com/@kokizzu) account.

**note**: 
* migration can be partial (not whole stack, since most companies out there not using single programming language/database anyway). Parentheses identify the migrated component or workload where supported; `scope not verified` means the older entry does not establish a specific component with sufficient confidence. Legacy links and claims are retained unless a correction is supported.
* year = year of the article/presentation, or the year of migration if stated on the article/presentation.
* discuss here: [reddit thread](https://www.reddit.com/r/programming/comments/otqxp8/list_of_tech_migrations/) / [ycombinator discussion](https://news.ycombinator.com/item?id=27993194)

## Migration statistics

![Top 10 source technologies](./top-10-from.svg)

![Top 10 destination technologies](./top-10-to.svg)

Each technology is counted at most once per listed migration on each side. Independent migrations within a record are written as comma-separated `A to B, C to D` pairs. A `+` indicates a genuinely combined stack or an unresolved stack-level migration; it does not assert separate one-to-one replacements. The charts count each named technology once per side per record, including the components of combined stacks; incidental additions or retained tools described in the component annotation are not counted as migrations. Common aliases and spelling variants are normalized; explicit PostgreSQL-compatible managed PostgreSQL variants are grouped with PostgreSQL, while distinct products such as ClickStack, ClickHouse, and Aurora (unspecified engine) remain separate. Unknown or explicitly uncertain technology names are omitted. Entries explicitly marked as disputed, duplicate attribution, or unconfirmed completion are excluded until clarified; records with an unknown component scope are otherwise counted as reported. These are counts of curated reports, not industry-wide adoption or unique companies.

Regenerate both charts: `node generate-charts.mjs`.

## 2005
*   [Reddit (website application)](https://redditblog.com/2005/12/05/on-lisp/) (2005) from CommonLISP to Python
*   [Bloomberg (Bloomberg Terminal server-side applications)](https://www.bloomberg.com/company/stories/10-insights-adopting-typescript-at-scale/) (2005) from Fortran to JavaScript, C to JavaScript, C++ to JavaScript

## 2010
*   [Bing (XAP workflow engine)](https://devblogs.microsoft.com/dotnet/migration-of-bings-workflow-engine-to-net-5/) (2010) from C++ to .NET Framework

## 2011
*   [Twitter (scope not verified)](http://readwrite.com/2011/07/06/twitter-java-scala/) (2011) from Ruby to Scala
*   [UrbanAirship (scope not verified)](http://wiki.postgresql.org/images/7/7f/Adam-lowry-postgresopen2011.pdf) (2011) from MongoDB to PostgreSQL
*   [Mixpanel (scope not verified)](https://code.mixpanel.com/2011/08/05/how-and-why-we-switched-from-erlang-to-python/) (2011) from Erlang to Python

## 2012
*   [LinkedIn (mobile application backend)](http://highscalability.com/blog/2012/10/4/linkedin-moved-from-rails-to-node-27-servers-cut-and-up-to-2.html) (2012) from Ruby to NodeJS
*   [MoovWeb (scope not verified)](https://groups.google.com/forum/#!topic/golang-nuts/MeiTNnGhLg8/discussion) (2012) from ? to Golang
*   [NTPPool (DNS server)](https://news.ntppool.org/2012/10/new-dns-server/) (2012) from Perl to Golang
*   [DLGoogle (scope not verified)](https://talks.golang.org/2013/oscon-dl.slide#10) (2012) from C++ to Golang
*   [Bitly (scope not verified)](http://word.bitly.com/post/29550171827/go-go-gadget) (2012) from Python to Golang, C to Golang
*   [SoundCloud (scope not verified)](https://developers.soundcloud.com/blog/go-at-soundcloud) (2012) from Ruby to Golang
*   [SmartyStreets (street-address autocomplete)](https://blog.gopheracademy.com/birthday-bash-2014/building-street-address-autocomplete/) (2012) from .NET to Golang
*   [Toggl (scope not verified)](https://blog.toggl.com/2012/09/moving-to-go/) (2012) from Ruby to Golang
*   [Shareaholic (scope not verified)](http://www.slideshare.net/Shareaholic/migrating-to-riak-at-shareaholic) (2012) from MongoDB to Riak
*   [DigiDoc (scope not verified)](http://svs.io/post/31724990463/why-i-migrated-away-from-mongodb) (2012) from MongoDB to PostgreSQL
*   [Etsy (scope not verified)](http://mcfunley.com/why-mongodb-never-worked-out-at-etsy) (2012) from MongoDB to MySQL
*   [TekPub (migration direction unverified)](http://rob.conery.io/2012/02/22/alt-tekpub-moving-to-mongodb/) (2012) from MongoDB to PostgreSQL
*   [TargeterApp (web application framework)](http://blog.targeterapp.com/post/22984987832/why-we-moved-from-nodejs-to-ror) (2012) from NodeJS to Ruby
*   [Dropbox (application JavaScript code)](https://dropbox.tech/application/dropbox-dives-into-coffeescript) (2012) from JavaScript to CoffeeScript

## 2013
*   [PayPal (web application layer)](https://www.paypal-engineering.com/2013/11/22/node-js-at-paypal/) (2013) from Java to NodeJS
*   [Koding (scope not verified)](https://www.quora.com/Why-did-Koding-switch-from-Node-js-to-Go) (2013) from NodeJS to Golang
*   [Iron.io (server-side services)](https://www.iron.io/how-we-went-from-30-servers-to-2-go/) (2013) from Ruby to Golang
*   [Zalora (scope not verified)](http://www.slideshare.net/wuvist1/zalora-php-togoen) (2013) from PHP to Golang
*   [TimeHop (Rails application)](https://medium.com/building-timehop/why-timehop-chose-go-to-replace-our-rails-app-2855ea1912d#.h9cc85kym) (2013) from Ruby to Golang
*   [CanonicalJuju (Juju orchestration tool)](https://groups.google.com/forum/#!topic/golang-nuts/jLnMsUbYwrQ) (2013) from Python to Golang
*   [Facebook (server-side application code)](https://en.wikipedia.org/wiki/HHVM) (2013) from PHP to Hack
*   [Blippex (hosting infrastructure)](https://blippex.github.io/updates/2013/09/23/why-we-moved-away-from-aws.html) (2013) from AWS to OVH

## 2014
*   [Instill (frontend framework)](https://www.youtube.com/watch?v=Hg3cEBgq9Ds) (2014) from AngularDart to Polymer
*   [Workia (scope not verified)](https://www.youtube.com/watch?v=4O4jr0tr_ow) (2014) from ActionScript to Dart
*   [TrustWave (scope not verified)](https://www.youtube.com/watch?v=5-32KP0JHaE) (2014) from ActionScript+Flex to Dart
*   [Facebook (chat backend; migration claim unverified)](https://www.quora.com/When-did-Facebook-switch-away-from-using-Erlang-for-Facebook-Chat) [Chat](https://www.facebook.com/notes/facebook-engineering/chat-stability-and-scalability/51412338919/) (2014) from Erlang to C++
*   [Grab (scope not verified)](https://www.youtube.com/watch?v=L688sHqXL2A) (2014) from Ruby to Golang, NodeJS to Golang
*   [CloudFlare (analytics database)](https://blog.cloudflare.com/scaling-out-postgresql-for-cloudflare-analytics-using-citusdb/) (2014) from PostgreSQL to CitusDB
*   [Instagram (production infrastructure)](https://www.usenix.org/blog/how-instagram-scaling-its-infrastructure-across-ocean) (2014) from AWS to own-datacenter

## 2015
*   [Auth0 (log aggregation)](https://tomasz.janczuk.org/2015/09/from-kafka-to-zeromq-for-log-aggregation.html) (2015) from Apache Kafka to ZeroMQ
*   [Pinterest (scope not verified)](https://venturebeat.com/2015/12/18/pinterest-elixir/) (2015) from Java to Elixir
*   [PresidentUniversity (scope not verified)](https://www.socketloop.com/blogs/interview-with-kiswono-prayogo-head-of-software-development-at-president-university-indonesia) (2015) from PHP to Golang, MySQL to PostgreSQL
*   [UserLike (scope not verified)](https://www.userlike.com/en/blog/bye-by-mysql-and-mongodb-guten-tag-postgresql) (2015) from MySQL to PostgreSQL, MongoDB to PostgreSQL
*   [Olery (scope not verified)](http://developer.olery.com/blog/goodbye-mongodb-hello-postgresql/) [later copy](https://developer.olery.com/blog/goodbye-mongodb-hello-postgresql/) (2015) from MongoDB to PostgreSQL
*   [CrowdStrike (engineering team)](https://web.archive.org/web/20160612120018/http://jimplush.com/talk/2015/12/19/moving-a-team-from-scala-to-golang/) [later report](http://126kr.com/article/8sx2b2nrcc7) (2015) from Scala to Golang
*   [DockYard (scope not verified)](https://dockyard.com/blog/2015/11/18/phoenix-is-not-rails) (2015) from Ruby to Elixir
*   [Parse (API backend)](https://web.archive.org/web/20150611021959/http://blog.parse.com/learn/how-we-moved-our-api-from-ruby-to-go-and-saved-our-sanity/) (2015) from Ruby to Golang
*   [Marriot (legacy data systems)](https://diginomica.com/why-marriott-is-transforming-their-legacy-systems-with-nosql) (2015) from Unknown to Couchbase

## 2016
*   [Tokopedia (scope not verified)](http://tech.tokopedia.com/blog/perl-to-go/) (2016) from Perl to Golang
*   [Uber (database infrastructure)](https://eng.uber.com/mysql-migration/) (2016) from PostgreSQL to MySQL
*   [Uber (scope not verified)](https://www.infoq.com/articles/podcast-matt-ranney) (2016) from NodeJS to Golang, NodeJS to Java
*   [Uber (Schemaless storage service)](https://eng.uber.com/schemaless-rewrite/) (2016) from Python to Golang
*   [Digg (scope not verified)](http://blog.digg.com/post/141552444676/making-the-switch-from-nodejs-to-golang) (2016) from NodeJS to Golang
*   [Google AdWords (AdWords web UI)](https://news.dartlang.org/2016/03/the-new-adwords-ui-uses-dart-we-asked.html) (2016) from GWT to Angular+Dart
*   [Slack (server-side application code)](https://jaxenter.com/php-hack-slack-168741.html) (2016) from PHP to Hack
*   [Sky (scope not verified)](https://blog.couchbase.com/moving-from-oracle-to-couchbase/) (2016) from Oracle to Couchbase
*   [Amadeus (scope not verified)](https://www.computerweekly.com/news/450404428/Amadeus-turns-to-NoSQL-to-answer-complex-travel-questions) (2016) from Oracle to Couchbase
*   [AppsFlyer (real-time analytics)](https://www.singlestore.com/blog/appsflyer-shares-journey-to-real-time-analytics-using-memsql/) (2016) from Druid to SingleStore, MongoDB to SingleStore, Redis to SingleStore, Cassandra to SingleStore, Redshift to SingleStore
*   [Dropbox (file storage infrastructure (Magic Pocket))](https://www.datacenterknowledge.com/archives/2016/03/16/moving-away-from-aws-cloud-dropbox-isnt-an-anomaly-and-heres-why) (2016) from AWS to own-datacenter

## 2017
*   [BleacherReport (web application)](https://www.techworld.com/apps-wearables/how-elixir-helped-bleacher-report-handle-8x-more-traffic-3653957/) (2017) from Ruby to Elixir
*   [UpGuard (scope not verified)](https://www.upguard.com/blog/our-experience-with-golang) (2017) from JRuby to Golang
*   [Movio (scope not verified)](https://movio.co/blog/migrate-Scala-to-Go/) (2017) from Scala to Golang
*   [Discord (message storage)](https://blog.discordapp.com/how-discord-stores-billions-of-messages-7fa6ec7ee4c7#.bv31n293t) (2017) from MongoDB to Cassandra
*   [Uber (distributed tracing backend)](https://eng.uber.com/distributed-tracing/) (2017) from Riak to Cassandra, Solr to Cassandra
*   [Swat.io (scope not verified)](https://web.archive.org/web/20181122212934/https://garage.socialisten.at/2017/04/how-swat-io-migrated-from-mysql-to-postgresql-in-2-years/) (2017) from MySQL to PostgreSQL
*   [Poki (scope not verified)](https://blog.poki.com/going-for-go-and-sticking-with-sql-a30faa42d643) (2017) from PHP to Golang
*   [Stream (scope not verified)](https://getstream.io/blog/switched-python-go/) (2017) from Python to Golang
*   [Baidu (scope not verified)](https://www.cockroachlabs.com/case-studies/baidu/) (2017) from MySQL to CockroachDB
*   [Boxzilla (web application)](https://dannyvankooten.com/laravel-to-golang/) (2017) from PHP to Golang
*   [GAEA (high-volume data storage)](https://pingcap.medium.com/migration-from-mysql-to-tidb-to-handle-tens-of-millions-of-rows-of-data-per-day-f5b6e0e27d48) ([2017](https://pingcap.com/case-studies/2017-05-22-Comparison-between-MySQL-and-TiDB-with-tens-of-millions-of-data-per-day), 2019) from MongoDB to TiDB, MySQL to TiDB
*   [Shippable (backend and database)](https://medium.com/thecobbles/why-we-moved-from-golang-to-nodejs-cecf66a47740) [more](https://dzone.com/articles/why-we-moved-from-nosql-mongodb-to-postgresql) (2017) from Golang to NodeJS, MongoDB to PostgreSQL
*   [GeekyAnts (mobile application framework)](https://hackernoon.com/what-are-we-doing-with-googles-flutter-74ff29dd256a) (2017) from ReactNative to Flutter
*   [Yuanfudao (scope not verified)](https://pingcap.com/case-studies/tidb-in-yuanfudao) (2017) from MySQL to TiDB
*   [Dropbox (frontend codebase)](https://dropbox.tech/frontend/the-great-coffeescript-to-typescript-migration-of-2017) (2017) from CoffeeScript to TypeScript
*   [Manage (data platform)](https://www.singlestore.com/blog/how-manage-accelerated-data-freshness-by-10x/) (2017) from MySQL to SingleStore, Hadoop to SingleStore, Hive to SingleStore, Kafka to SingleStore
*   [BlueShift (real-time analytics)](https://www.singlestore.com/blog/blueshift-succeeding-with-real-time-analytics/) (2017) from MSSQLServer to SingleStore
*   [Myntra (real-time data ingestion)](https://www.singlestore.com/blog/guest-post-real-time-big-data-ingestion-with-meterial/) (2017) from RedShift to SingleStore
*   [TreeScale (scope not verified)](https://medium.com/hackernoon/5-reasons-why-we-switched-from-python-to-go-4414d5f42690) (2017) from Python to Golang
*   [Mozilla Firefox (CSS style engine; Stylo)](https://hacks.mozilla.org/2017/08/inside-a-super-fast-css-engine-quantum-css-aka-stylo/) [Firefox 57 release](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/57) (2017) from C++ to Rust

## 2018
*   [AppTree (mobile application codebase)](https://www.youtube.com/watch?v=GpLb2XvKv20&list=PLOU2XLYxmsIIJr3vjxggY7yGcGO7i9BK5&index=4) (2018) from Java to Dart, Kotlin to Dart, ObjC to Dart, Swift to Dart
*   [SendGrid (email delivery infrastructure)](https://stackshare.io/sendgrid/how-sendgrid-scaled-to-40-billion-emails-per-month) (2018) from Perl to Golang, Python to Golang
*   [Bukalapak (product review microservice; added Elasticsearch for search)](https://medium.com/inside-bukalapak/how-we-made-a-20-times-better-performance-microservice-part-1-e304df5b347b) (2018) from Ruby to Golang, MySQL to MongoDB
*   [Centrifugo (Centrifugo v2 real-time messaging server)](https://medium.com/@fzambia/centrifugo-v2-0-released-built-on-top-of-new-real-time-messaging-library-for-go-language-b6ac034a6937) (2018) from Python to Golang
*   [TheGuardian (scope not verified)](https://www.theguardian.com/info/2018/nov/30/bye-bye-mongo-hello-postgres) (2018) from MongoDB to PostgreSQL
*   [CloudFlare (HTTP analytics)](https://blog.cloudflare.com/http-analytics-for-6m-requests-per-second-using-clickhouse/) (2018) from CitusDB to Clickhouse
*   [Github (web frontend)](https://github.blog/2018-09-06-removing-jquery-from-github-frontend/) (2018) from jQuery to vanilla javascript
*   [Meituan (database supporting customer-facing applications)](https://pingcap.com/case-studies/migrating-from-mysql-to-a-scale-out-database-to-serve-our-290-million-monthly-users) (2018) from MySQL to TiDB
*   [iQiyi (scope not verified)](https://pingcap.com/case-studies/tidb-in-iqiyi) (2018) from MySQL to TiDB
*   [Yiguo (hybrid data platform)](https://pingcap.com/case-studies/hybrid-database-capturing-perishable-insights-at-yiguo) (2018) from Hadoop to TiDB, MSSQLServer to TiDB
*   [Mobike (scope not verified)](https://pingcap.com/case-studies/tidb-in-mobike) (2018) from MySQL to TiDB
*   [CashApp (Cash App database sharding)](https://developer.squareup.com/blog/sharding-cash/) (2018) from MySQL to Vitess
*   [Bing (Bing web frontend)](https://visualstudiomagazine.com/articles/2018/08/22/bing-net-core.aspx?m=1) (2018) from DotNET to DotNetCore
*   [PixelJets (analytics and logging stack)](https://pixeljets.com/blog/clickhouse-as-a-replacement-for-elk-big-query-and-timescaledb/) (2018) from ElsticSearch+LogStash+Kibana to Clickhouse, BigQuery to Clickhouse
*   [Insite360 (IoT analytics)](https://www.singlestore.com/blog/case-study-insite360-memsql-iot-cloud/) (2018) from RedShift to SingleStore
*   [Areeba (scope not verified)](https://www.singlestore.com/blog/areeba-case-study/) (2018) from Hadoop to SingleStore, MariaDB to SingleStore
*   [Wag (scope not verified)](https://www.singlestore.com/blog/wag-labs-case-study/) (2018) from MySQL to SingleStore
*   [Fanatics (scope not verified)](https://www.singlestore.com/blog/how-fanatics-powered-their-way-to-a-better-future/) (2018) from ElasticSearch to SingleStore
*   [Pandora (scope not verified)](https://www.singlestore.com/blog/pandora/) (2018) from Hadoop to SingleStore
*   [Twitch (backend monolith decomposition)](https://blog.twitch.tv/en/2022/04/12/breaking-the-monolith-at-twitch-part-2/) (2018) from Ruby to Golang
*   [Kairos (API backend)](https://www.kairos.com/blog/php-to-go-how-we-boosted-api-performance-by-8x) (2018) from PHP to Golang
*   [Spotify (production data centers)](https://engineering.atspotify.com/2019/12/views-from-the-cloud-a-history-of-spotifys-journey-to-the-cloud-part-1-2) (2018) from own-datacenter to Google Cloud
*   [Figma (performance-sensitive multiplayer server code)](https://www.figma.com/blog/rust-in-production-at-figma/) (2018) from TypeScript to Rust
*   [Facebook Messenger (message storage)](https://engineering.fb.com/2018/06/26/core-infra/migrating-messenger-storage-to-optimize-performance/) (2018) from HBase to MyRocks

## 2019
*   [AppsFlyer (API gateway)](https://www.infoq.com/articles/api-gateway-clojure-golang) (2019) from Clojure to Golang
*   [Deliveroo (Dispatcher assignment computation; partial rewrite)](https://deliveroo.engineering/2019/02/14/moving-from-ruby-to-rust.html) (2019) from Ruby to Rust
*   [Amazon (fulfillment databases)](https://www.theregister.co.uk/2019/04/02/amazon_fulfilment_oracle_database) (2019) from Oracle to AuroraPostgres, Oracle to DynamoDB
*   [2FintechGiants (database workloads; organizations not named)](https://www.youtube.com/watch?v=IG1E7O1rl-s) (2019) from Oracle to CockroachDB
*   [Codism (scope not verified)](https://codism.io/why-we-migrated-from-python-to-golang) (2019) from Python to Golang
*   [Comcast (scope not verified)](https://www.scylladb.com/tech-talk/sprinting-from-cassandra-to-scylladb/) (2019) from Cassandra to ScyllaDB
*   [Zhihu (large-scale analytical queries)](https://pingcap.com/case-studies/lesson-learned-from-queries-over-1.3-trillion-rows-of-data-within-milliseconds-of-response-time-at-zhihu) (2019) from MySQL to TiDB
*   [JDCloud (high-QPS database cluster)](https://pingcap.com/case-studies/lesson-learned-from-40-k-qps-and-20-billion-rows-of-data-in-a-single-scale-out-cluster) (2019) from MySQL to TiDB
*   [NetEaseGames (scope not verified)](https://pingcap.com/case-studies/why-we-chose-tidb-over-other-mysql-based-and-newsql-storage-solutions) (2019) from MySQL to TiDB
*   [Xiaomi (scope not verified)](https://pingcap.com/case-studies/tidb-in-xiaomi) (2019) from MySQL to TiDB
*   [BookMyShow (scope not verified)](https://pingcap.com/case-studies/tidb-in-bookmyshow) (2019) from MSSQLServer to TiDB
*   [Trivago (workload orchestration)](https://searchitoperations.techtarget.com/news/252480628/HashiCorp-Nomad-vs-Kubernetes-matchup-intensifies-with-011) (2019) from Kubernetes to Nomad
*   [Narvar (scope not verified)](https://www.yugabyte.com/success-stories/narvar/) (2019) from DynamoDB to YugabyteDB, PostgreSQL-RDS to YugabyteDB
*   [PlumeDesignsInc (scope not verified)](https://www.yugabyte.com/success-stories/plume/) (2019) from MongoDB to YugabyteDB
*   [SkyElectric (smart-energy platform; new Elixir backend, MongoDB and NodeJS prototype abandoned before production)](https://scylladb.medium.com/how-skyelectric-uses-scylla-to-power-its-smart-energy-platform-751f5b976d19) (2019) from MySQL to PostgreSQL+ScyllaDB+Elasticsearch
*   [Paytm (logging and monitoring)](https://grafana.com/blog/2019/11/19/how-loki-helped-paytm-insider-save-75-of-logging-and-monitoring-costs/) (2019) from ElasticSearch to Loki
*   [ContentSquare (scope not verified)](https://www.youtube.com/watch?v=lwYSYMwpJOU) (2019) from ElsticSearch+LogStash+Kibana to Clickhouse
*   [Sentry (Snuba event-search infrastructure)](https://blog.sentry.io/2019/05/16/introducing-snuba-sentrys-new-search-infrastructure) (2019) from PostgreSQL+Redis to Clickhouse
*   [HashNode (web server)](https://engineering.hashnode.com/after-4-years-with-nginx-we-switched-to-caddy-here-is-why-cjxbv8eb2001ke8s1yl7ndroz) (2019) from Nginx to Caddy
*   [CitizensBank (container orchestration)](https://www.youtube.com/watch?v=YGujnkAV3pc) (2019) from Kubernetes to DockerSwarm
*   [Medaxion (healthcare analytics)](https://www.singlestore.com/blog/case-study-medaxion-analytics-medtech/) (2019) from MySQL to SingleStore
*   [GoGuardian (analytics workload)](https://www.singlestore.com/blog/case-study-goguardian-fast-analytics/) (2019) from Druid to SingleStore
*   [AFortune50Company (data platform)](https://www.singlestore.com/blog/case-study-hadoop-memsql-fortune-50/) (2019) from Hadoop to SingleStore
*   [diwo (AI data platform)](https://www.singlestore.com/blog/case-study-memsql-powering-ai-breakthroughs-at-diwo/) (2019) from Redis to SingleStore, Cassandra to SingleStore
*   [KurtoSys (scope not verified)](https://www.singlestore.com/blog/case-study-kurtosys-why-would-i-store-my-data-in-more-than-one-database/) (2019) from CouchBase to SingleStore
*   [monday.com (business intelligence)](https://www.singlestore.com/blog/case-study-mondaydotcom-bi/) (2019) from ElasticSearch to SingleStore
*   [GumGum (digital-advertising NoSQL workload)](https://medium.com/gumgum-tech/moving-to-amazon-dynamodb-from-hosted-cassandra-a-leap-towards-60-cost-saving-per-year-7eac8ac3bd55) (2019) from Cassandra to DynamoDB
*   [Insider (scope not verified)](https://dev.to/ebaykann/how-we-moved-from-ruby-to-go-and-decrease-our-cost-by-1400-and-increased-response-time-by-500-2onj) (2019) from Ruby to Golang
*   [Twitch (web frontend monolith decomposition)](https://blog.twitch.tv/en/2022/03/30/breaking-the-monolith-at-twitch/) (2019) from EmberJS to ReactJS
*   [Facebook (monorepo source-control backend)](https://engineering.fb.com/2021/04/29/developer-tools/rust/) (2019) from Mercurial to Mononoke

## 2020
*   [Discord (Read States service)](https://blog.discordapp.com/why-discord-is-switching-from-go-to-rust) (2020) from Golang to Rust
*   [HSBC (global database consolidation)](https://diginomica.com/hsbc-moves-65-relational-databases-one-global-mongodb-database) (2020) from DB2 to MongoDB
*   [UnnamedUSWirelessCarrier (100 TB database)](https://www.enterprisedb.com/resources/case-studies/us-wireless-carrier-migrates-100tb-oracle-database-edb-postgres-first-open) (2020) from Oracle to PostgreSQL
*   [ListenBrainz (listening-history database)](https://blog.metabrainz.org/2020/07/22/listenbrainz-moves-to-timescaledb/)  (2020) from InfluxDB to TimescaleDB
*   [Dropbox (edge proxy infrastructure)](https://dropbox.tech/infrastructure/how-we-migrated-dropbox-from-nginx-to-envoy) (2020) from Nginx to Envoy
*   [Dropbox (desktop sync engine (Nucleus))](https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine) (2020) from Python to Rust
*   [Repustate (API backend)](https://www.repustate.com/blog/migrating-entire-api-go-python/) (2020) from Python to Golang
*   [SimilarWeb (scope not verified)](https://similarweb.engineering/moving-from-nodejs-to-go-doing-more-faster-for-less/) [later report](https://medium.com/similarweb-engineering/moving-from-nodejs-to-go-doing-more-faster-for-less-1dfe45fd6b6b) (2020) from NodeJS to Golang
*   [PayPal (scope not verified)](https://go.dev/solutions/paypal/) (2020) from C++ to Golang
*   [Discord (non-message databases)](https://www.scylladb.com/press-release/discord-chooses-scylla-core-storage-layer/) (2020) from Cassandra to ScyllaDB
*   [Weblove (frontend; company attribution unverified)](https://betterprogramming.pub/why-we-moved-from-react-to-svelte-f20afb1dc5d5) (2020) from React to Svelte
*   [PalFish (scope not verified)](https://pingcap.com/case-studies/embracing-newsql-why-we-chose-tidb-over-mongodb-and-mysql) (2020) from MongoDB to TiDB
*   [Shopee (scope not verified)](https://pingcap.com/case-studies/choosing-right-database-for-your-applications) (2020) from MySQL to TiDB
*   [WeBank (batch processing)](https://pingcap.com/case-studies/how-we-reduced-batch-processing-time-by-58-percent-with-a-scale-out-mysql-alternative) (2020) from MySQL to TiDB
*   [ChinaTelecomBestpay (data processing)](https://pingcap.com/case-studies/how-we-process-data-five-times-more-efficiently-using-a-scale-out-mysql-alternative) (2020) from Oracle to TiDB
*   [U-Next (ARM-based database deployment)](https://pingcap.com/case-studies/running-a-scale-out-database-on-arm-as-mysql-alternative) (2020) from MySQL to TiDB
*   [ZTOExpress (near-real-time analytics)](https://pingcap.com/case-studies/3x-it-efficiency-boost-use-a-scale-out-htap-database-for-near-real-time-analytics) (2020) from OracleExadata to TiDB
*   [Xiaohongshu (real-time analytics and complex queries)](https://pingcap.com/case-studies/how-we-use-a-scale-out-htap-database-for-real-time-analytics-and-complex-queries) (2020) from MySQL to TiDB
*   [BankOfBeijing (scope not verified)](https://pingcap.com/case-studies/how-we-use-a-distributed-database-to-achieve-horizontal-scaling-without-downtime) (2020) from ? to TiDB
*   [BankOfChina (Zabbix monitoring database)](https://pingcap.com/case-studies/how-bank-of-china-uses-a-scale-out-database-to-support-zabbix-monitoring-at-scale) (2020) from MySQL to TiDB
*   [ZhuanZhuan (marketplace database)](https://pingcap.com/case-studies/scale-out-database-powers-china-letgo-with-reduced-maintenance-costs) (2020) from MySQL to TiDB
*   [BIGO (complex database queries)](https://pingcap.com/case-studies/why-we-chose-an-htap-database-over-mysql-for-horizontal-scaling-and-complex-queries) (2020) from MySQL to TiDB
*   [VNG/ZaloPay (ZaloPay database)](https://pingcap.com/case-studies/zalopay-using-a-scale-out-mysql-alternative-to-serve-millions-of-users) (2020) from MySQL to TiDB
*   [VIPKid (database expansion alongside MySQL)](https://pingcap.com/case-studies/why-we-chose-a-distributed-sql-database-to-complement-mysql) (2020) from MySQL to TiDB
*   [Kroger (scope not verified)](https://vimeo.com/showcase/7581911/video/459492536) (2020) from PostgreSQL to YugabyteDB
*   [Censys (scope not verified)](https://vimeo.com/showcase/7581911/video/459492564) (2020) from PostgreSQL to YugabyteDB
*   [Justuno (scope not verified)](https://vimeo.com/showcase/7581911/video/459492578) (2020) from MSSQLServer to YugabyteDB, Cassandra to YugabyteDB
*   [Xignite (cloud-native market-data platform)](https://www.yugabyte.com/success-stories/xignite/) [blog](https://www.xignite.com/news/xignite-powers-cloud-native-market-data-solutions-with-yugabytedb/) (2020) from MSSQLServer to YugabyteDB
*   [Voiceland (scope not verified)](https://www.yugabyte.com/success-stories/voiceland/) (2020) from PostgreSQL to YugabyteDB, MSSQLServer to YugabyteDB
*   [Jutsuno (scope not verified)](https://www.yugabyte.com/success-stories/justuno/) (2020) from Cassandra to YugabyteDB, Neo4j to YugabyteDB, MSSQLServer to YugabyteDB, CockroachDB to YugabyteDB
*   [Manetu (scope not verified)](https://www.yugabyte.com/success-stories/manetu/) (2020) from Cassandra? to YugabyteDB
*   [BRIKL (scope not verified)](https://medium.com/yugabyte/distributed-sql-summit-recap-a-migration-journey-from-amazon-dynamodb-to-yugabytedb-and-hasura-507189cd9074) (2020) from DynamoDB to YugabyteDB+Hasura
*   [StadiaMaps (scope not verified)](https://scylladb.medium.com/stadia-maps-using-scylla-to-serve-maps-in-milliseconds-640c0e4923b) (2020) from CockroachDB to ScyllaDB
*   [Roblox (server infrastructure and orchestration; adopted Nomad)](https://www.youtube.com/watch?v=6xOUbJ7wnP8) (2020) from Windows to Linux
*   [Rekki (scope not verified)](https://dev.to/rekki/why-we-killed-elixir-3np) (2020) from Elixir to Golang
*   [Tubber (scope not verified)](https://roelofjanelsinga.com/articles/the-impact-of-migrating-from-php-to-golang/) (2020) from PHP to Golang
*   [EBay (online analytical processing)](https://tech.ebayinc.com/engineering/ou-online-analytical-processing/) (2020) from ApacheDruid to Clickhouse
*   [Shippo (database hosting)](https://goshippo.com/blog/the-road-to-aurora-postgresql-with-near-zero-downtime/) (2020) from PostgreSQL to Aurora
*   [Nucleus (scope not verified)](https://www.singlestore.com/customers/nucleus/) (2020) from MariaDB to SingleStore
*   [AMajorOilAndGasCompany (financial operations)](https://www.singlestore.com/blog/memsql-improves-financial-operations-for-a-major-oil-and-gas-company/) (2020) from ElasticSearch to SingleStore
*   [TapJoy (scope not verified)](https://www.singlestore.com/blog/tapjoy-moving-to-memsql/) (2020) from MySQL to SingleStore
*   [ARNES (metrics storage)](https://github.com/VictoriaMetrics/VictoriaMetrics/commit/8064775c02d5b24fcff65eb3336f6b67027ecb24#diff-ff50e6019204ee4ddf2a9d295a28f1ab679d9bb56d17cc30057ce42566034a9f) (2020) from InfluxDB to VictoriaMetrics
*   [DevOpsProdigy (time-series data)](https://devopsprodigy.com/blog/chose-the-right-time-series-database/) (2020) from MySQL to Clickhouse
*   [MyWorld (scope not verified)](https://www.cockroachlabs.com/blog/cassandra-to-cockroachdb/) (2020) from Cassandra to CockroachDB
*   [PlotProjects (scope not verified)](https://www.plotprojects.com/blog/why-we-use-postgresql-and-slick/) (2020) from MongoDB to PostgreSQL
*   [SpaceCloud (API protocol)](https://blog.space-cloud.io/posts/why-we-moved-from-grpc-to-graphql/) (2020) from gRPC to GraphQL
*   [Sudo (frontend; company attribution unverified)](https://betterprogramming.pub/why-we-moved-from-react-to-svelte-f20afb1dc5d5) (2020) from React to Svelte
*   [LoginRadius (scope not verified)](https://www.loginradius.com/blog/engineering/a-journey-from-node-to-golang/) (2020) from NodeJS to Golang
*   [Slack (database sharding; 99% of query load at publication)](https://slack.engineering/scaling-datastores-at-slack-with-vitess/) (2020) from MySQL to Vitess

## 2021
*   [KhanAcademy (scope not verified)](https://youtu.be/je9bC3DZ6tg) (2021) from Python to Golang
*   [Bing (XAP workflow engine)](https://devblogs.microsoft.com/dotnet/migration-of-bings-workflow-engine-to-net-5/) (2021) from .NET Framework to .NET 5
*   [ownCloud (Infinite Scale file platform)](https://www.heise.de//news/ownCloud-Infinite-Scale-Go-statt-PHP-Microservices-statt-LAMP-5029244.html) (2021) from PHP to Golang
*   [Percona (Percona Monitoring and Management metrics storage)](https://www.percona.com/blog/2020/12/23/observations-on-better-resource-usage-with-percona-monitoring-and-management-v2-12-0/) [additional reference](https://github.com/VictoriaMetrics/VictoriaMetrics/commit/ede9dd43e84034c1a8fc1080fabfe374b0f9155e) (2021) from Prometheus to VictoriaMetrics
*   [Aluma (backend development)](https://aluma.io/resources/blog/switching-from-c-to-go-for-backend-development) (2021) from C# to Golang
*   [NitroKey (NextBox operating system)](https://www.nitrokey.com/news/2021/nextbox-why-we-decided-and-against-ubuntu-core) (2021) from Ubuntu Core to Debian
*   [Slack (WebSocket proxy)](https://slack.engineering/migrating-millions-of-concurrent-websockets-to-envoy/) (2021) from HAProxy to Envoy
*   [GitHub (repository microservice; announced/in progress)](https://github.blog/developer-skills/github/improving-large-monorepo-performance-on-github/) (2021) from Ruby to Golang
*   [GumGum (Tally contextual-ad engine)](https://www.scylladb.com/2021/06/15/contextual-ads-scylla-at-gumgum/) (2021) from Cassandra to ScyllaDB
*   [SvelteKit (development and build tooling)](https://svelte.dev/blog/sveltekit-beta) (2021) from RollUp to Vite, SnowPack to Vite
*   [ReplIt (frontend build tooling)](https://blog.replit.com/vite) (2021) from WebPack to Vite
*   [GitPod (website frontend)](https://www.gitpod.io/blog/from-gatsby-to-svelte) (2021) from React+Gatsby to SvelteKit
*   [NinjaVan (database infrastructure on Kubernetes)](https://pingcap.com/case-studies/choose-a-mysql-alternative-over-vitess-and-crdb-to-scale-out-our-databases-on-k8s) (2021) from MySQL to TiDB
*   [Meituan (database sharding)](https://pingcap.com/case-studies/how-we-use-a-mysql-alternative-to-avoid-sharding-and-provide-strong-consistency) (2021) from MySQL to TiDB
*   [AutoHome (real-time analytics)](https://pingcap.com/case-studies/reduce-real-time-query-latency-from-0.5s-to-0.01s-with-scale-out-htap-database) (2021) from MSSQLServer to TiDB
*   [58.com (large-scale database)](https://pingcap.com/case-studies/no-sharding-no-etl-use-scale-out-mysql-alternative-to-store-160-tb-of-data) (2021) from MySQL to TiDB
*   [Chehaoduo (car-trading platform database)](https://pingcap.com/case-studies/top-car-trading-platform-chooses-scale-out-database-as-mysql-alternative) (2021) from MySQL to TiDB
*   [KunLun (gaming application database)](https://pingcap.com/case-studies/empowering-your-gaming-application-with-a-scale-out-newsql-database) (2021) from MySQL to TiDB
*   [GiG (scope not verified)](https://www.youtube.com/watch?v=vkYvuIs1KcU&list=PLWhC0zeznqkkNYzcvHEfZ8hly3Cu9ojKk&index=8) (2021) from RedShift to Clickhouse
*   [Brex (backend services)](https://medium.com/brexeng/building-backend-services-with-kotlin-7c8410795e4b) (2021) from Elixir to Kotlin
*   [Storj (cloud storage service)](https://thenewstack.io/why-the-storj-cloud-storage-service-switched-to-golang/) (2021) from Python to Golang
*   [CoinBase (mobile applications)](https://blog.coinbase.com/announcing-coinbases-successful-transition-to-react-native-af4c591df971) (2021) from Native to ReactNative
*   [Archive.org (workload orchestration)](https://www.youtube.com/watch?v=1n1gPMxg8bg) (2021) from Kubernetes to Nomad+Consul
*   [Koyeb (serverless engine)](https://www.koyeb.com/blog/the-koyeb-serverless-engine-from-kubernetes-to-nomad-firecracker-and-kuma) (2021) from Kubernetes to Nomad+Firecracker+Kuma
*   [AccelByte (workload orchestration)](https://www.youtube.com/watch?v=-Zwr0CuPoCQ) (2021) from Kubernetes to Nomad+Consul
*   [Expedia (scope not verified)](https://scylladb.medium.com/expedia-group-our-migration-journey-to-scylla-12cdfa820442) (2021) from Cassandra to ScyllaDB
*   [Grab (scope not verified)](https://scylladb.medium.com/at-scylla-summit-2021-we-were-joined-by-two-members-of-the-engineering-team-at-grab-chao-wang-and-7a688d36a1f0) (2021) from Cassandra to ScyllaDB
*   [ReadyForSky (IoT backend data storage)](https://medium.com/@tarantool/can-tarantool-beat-redis-in-iot-703bbc781d6e) (2021) from Redis to Tarantool
*   [Conductor (workload orchestration)](https://thenewstack.io/conductor-why-we-migrated-from-kubernetes-to-nomad/) (2021) from Kubernetes to Nomad
*   [Uber (log analytics)](https://eng.uber.com/logging/) (2021) from ElsticSearch+LogStash+Kibana to Clickhouse
*   [ClickHouse (distributed coordination; ClickHouse Keeper uses NuRaft)](https://www.youtube.com/watch?v=abhcCRW09Ac) (2021) from ZooKeeper to ClickhouseKeeper
*   [Wallaroo (stream-processing engine)](https://www.wallaroo.ai/blog/wallaroo-move-to-rust) (2021) from Pony to Rust
*   [ContentServ (scope not verified)](https://www.youtube.com/watch?v=P-HBEDzNuWg) (2021) from Cassandra to ScyllaDB
*   [Etsy (frontend JavaScript codebase)](https://codeascraft.com/2021/11/08/etsys-journey-to-typescript/) (2021) from Javascript to Typescript
*   [JD.com (scope not verified)](https://pingcap.com/case-studies/8x-system-performance-boost-why-we-migrated-from-mysql-to-newsql-database) (2021) from MySQL to TiDB
*   [HuyaLive (database queries)](https://pingcap.com/case-studies/how-we-scale-out-databases-and-get-big-data-queries-6x-faster-with-a-mysql-alternative) (2021) from MySQL to TiDB
*   [LevelUpTutorials (website frontend)](https://www.youtube.com/watch?v=ezk6qAIXe68) (2021) from React to Svelte
*   [Voucherify (database migration)](https://www.voucherify.io/tech/how-we-moved-from-mongodb-to-postgres-without-downtime-and-cut-our-costs-by-30) (2021) from MongoDB to PostgreSQL
*   [Fathom (scope not verified)](https://www.singlestore.com/customers/fathom/) (2021) from MySQL to SingleStore, Redis to SingleStore, DynamoDB to SingleStore
*   [GrooveX (metrics storage)](https://github.com/VictoriaMetrics/VictoriaMetrics/commit/906fca9e88c74861c5486f4cdcd1b9caaba3e790#diff-ff50e6019204ee4ddf2a9d295a28f1ab679d9bb56d17cc30057ce42566034a9f) (2021) from Thanos to VictoriaMetrics
*   [DoorDash (backend services)](https://doordash.engineering/2021/05/04/migrating-from-python-to-kotlin-for-our-backend-services) (2021) from Python to Kotlin
*   [WeWatch (scope not verified)](https://jerseyfonseca.com/blogs/mongodb-to-postgresql-migration) (2021) from MongoDB to PostgreSQL
*   [CodeSignal (Meteor reactive observers)](https://codesignal.com/blog/engineering/why-we-moved-from-mongodb-meteor-observers-to-redis/) (2021) from MongoDB+Meteor to Redis
*   [Sequoia (search and analytics)](https://rockset.com/blog/sequoia-capital-elasticsearch-to-rockset/) (2021) from ElasticSearch to Rockset
*   [TimeFlow (scope not verified)](https://news.knowledia.com/US/en/articles/why-we-moved-from-druid-to-clickhouse-74c743bf41a9a7fc2bc7c9c2ab37b4e1d5c966b7) (2021) from Druid to Clickhouse
*   [ToolJet (server backend)](https://blog.tooljet.com/how-we-migrated-tooljet-server-from-ruby-to-node-js/) (2021) from Ruby to NodeJS
*   [Dream11 (scope not verified)](https://aerospike.com/resources/videos/dream11-architecting-scale-with-aerospike/) (2021) from Elasticache Redis to Aerospike
*   [AirTel (scope not verified)](https://aerospike.com/customers/airtel/) (2021) from Oracle TimesTen to Aerospike
*   [PostHog (product analytics)](https://www.youtube.com/watch?v=6IwLWEx_mg4) (2021) from PostgreSQL to Clickhouse
*   [JetBrains (Gradle plugin for IntelliJ Platform)](https://blog.jetbrains.com/platform/2024/07/intellij-platform-gradle-plugin-2-0/) (2021) from Groovy to Kotlin
*   [Spotify (event-delivery batch processing)](https://engineering.atspotify.com/2021/10/changing-the-wheels-on-a-moving-bus-spotify-event-delivery-migration) (2021) from Hadoop to Scio, Dataproc to Dataflow
*   [Next.js (default JavaScript and TypeScript transpiler)](https://nextjs.org/blog/next-12) (2021) from Babel to SWC
*   [ShipBit (company website)](https://www.shipbit.de/blog/migrating-from-sapper-to-svelte-kit) (2021) from Sapper to SvelteKit

## 2022
*   [Factors.ai (scope not verified)](https://www.singlestore.com/resources/webinar-turbocharge-your-open-source-db-to-drive-100x-faster-performance-2022-01/) (2022) from PostgreSQL to SingleStore
*   [Discord (message database)](https://discord.com/blog/how-discord-stores-trillions-of-messages) (2022) from Cassandra to ScyllaDB
*   [Prismatic.io (application hosting)](https://faun.pub/why-we-moved-from-lambda-to-ecs-b84674f31869) (2022) from AWS Lambda to Amazon ECS
*   [Fleet (file distribution / network egress)](https://blog.fleetdm.com/saving-over-100x-on-egress-switching-from-aws-to-hetzner-169888bd6650) (2022) from AWS to Hetzner
*   [Ntop (ntopng historical traffic analysis)](https://www.ntop.org/ntop/historical-traffic-analysis-at-scale-using-clickhouse-with-ntopng/?utm_campaign=Social%20media&utm_content=194902279&utm_medium=social&utm_source=twitter&hss_channel=tw-3894792263) (2022) from nindex to Clickhouse
*   [Etsy (web frontend)](https://www.infoq.com/news/2022/01/etst-migration-from-react-preact/) (2022) from React to Preact
*   [ReviewBunny (web application frontend)](https://reviewbunny.app/blog/dont-make-me-think-or-why-i-switched-to-rails-from-javascript-spas) (2022) from React to RubyOnRails
*   [AntMoney (scope not verified)](https://www.singlestore.com/resources/webinar-migrating-from-postgresql-to-drive-20-100x-faster-performance-2022-02/) (2022) from PostgreSQL to SingleStore
*   [CaptainMetrics (scope not verified)](https://www.singlestore.com/resources/webinar-captain-metrics-why-we-ditched-mongodb-2022-03/) (2022) from MongoDB to SingleStore
*   [SeventhSense (scope not verified)](https://www.youtube.com/watch?v=8JFiDx6vLKQ) (2022) from AmazonKinesis to RedPanda, Kafka to RedPanda
*   [Nhost (Hasura Storage service (Nhost))](https://nhost.io/blog/hasura-storage-in-go-5x-performance-increase-and-40-percent-less-ram) (2022) from NodeJS to Golang
*   [Kiwi (scope not verified)](https://www.youtube.com/watch?v=YFm62QHIW1E) (2022) from PostgreSQL to ScyllaDB, Cassandra to ScyllaDB
*   [Rakuten (scope not verified)](https://www.youtube.com/watch?v=BS13KnN29AU) (2022) from Cassandra to ScyllaDB
*   [Wipro (scope not verified)](https://www.youtube.com/watch?v=rHJUf6qGCCM) (2022) from HBase to Aerospike
*   [nhost (per-project PostgreSQL hosting)](https://nhost.io/blog/individual-postgres-instances) (2022) from PostgreSQL-RDS to PostgreSQL+Kubernetes
*   [Prerender.io (server infrastructure)](https://levelup.gitconnected.com/how-we-reduced-our-annual-server-costs-by-80-from-1m-to-200k-by-moving-away-from-aws-2b98cbd21b46) (2022) from AWS to InHouse
*   [Umes (application stack; added Prisma ORM)](https://itnext.io/why-our-company-replaced-golang-graphql-with-typescript-prisma-trpc-ef56aaaa1c8c) (2022) from Golang to TypeScript, GraphQL to tRPC
*   [K-Optional (scope not verified)](https://koptional.com/article/why-we%E2%80%99re-moving-away-from-firebase) (2022) from Firebase to Supabase
*   [Contexte (web frontend)](https://www.youtube.com/watch?v=3GObi93tjZI) (2022) from React to htmx
*   [Rakuten (Linux server distribution)](https://www.telecomtv.com/content/digital-platforms-services/rakuten-dumps-red-hat-turns-to-true-open-source-linux-os-45803/) (2022) from RedHat to RockyLinux
*   [NucleusData (security data platform)](https://www.singlestore.com/resources/webinar-how-nucleus-security-drove-4X-throughput-with-distributed-sql-2022-12/) (2022) from MariaDB to SingleStore
*   [Rolebase (scope not verified)](https://github.com/nhost/nhost/discussions/1121) (2022) from Firebase to Nhost
*   [Jamf (global DNS gateway)](https://medium.com/jamf-engineering/making-our-lives-easier-by-rewriting-a-global-dns-gateway-in-go-3e39cdcdae83) (2022) from Java to Golang
*   [TheirStack.com (text search)](https://www.tinybird.co/blog-posts/text-search-at-scale-with-clickhouse) (2022) from PostgreSQL to Clickhouse
*   [Matrix (Dendrite Matrix homeserver messaging)](https://www.synadia.com/blog/dendrite-project-moves-from-kafka-to-nats) (2022) from Kafka to NATS
*   [CloudFlare (log analytics)](https://blog.cloudflare.com/log-analytics-using-clickhouse/) (2022) from ElasticSearch to Clickhouse
*   [Next.js (default JavaScript minifier)](https://nextjs.org/blog/next-13) (2022) from Terser to SWC
*   [Cloudflare (origin-facing HTTP proxy; Pingora written in Rust)](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/) (2022) from NGINX to Pingora
*   [Escape (security platform frontend; Vue 2)](https://escape.tech/blog/from-vue2-to-svelte/) (2022) from Vue to Svelte
*   [Appwrite (Console 2.0)](https://medium.com/appwrite-io/announcing-console-2-0-2e0e96891cb0) [repository](https://github.com/appwrite/console) (2022) from in-house frontend library to SvelteKit

## 2023
*   [HiFi (analytics workload)](https://clickhouse.com/blog/hifis-migration-from-bigquery-to-clickhouse) (2023) from BigQuery to Clickhouse
*   [RisingWaveLabs (streaming database engine)](https://www.risingwave-labs.com/blog/building-a-cloud-database-from-scratch-why-we-moved-from-cpp-to-rust/) (2023) from C++ to Rust
*   [Roc (standard library)](https://zackoverflow.dev/writing/unsafe-rust-vs-zig/) (2023) from Rust to Zig
*   [37Signals (application deployment tooling)](https://dev.37signals.com/bringing-our-apps-back-home/) (2023) from Kubernetes to mrsk
*   [CultureAmp (frontend codebase)](https://kevinyank.com/posts/on-endings-why-how-we-retired-elm-at-culture-amp/) (2023) from Elm to React
*   [ApiGear (scope not verified)](https://www.reddit.com/r/golang/comments/12fvi7e/comment/jfjg4as/?utm_source=reddit&utm_medium=web2x&context=3) (2023) from NodeJS to Golang
*   [Prequel (job queue)](https://www.prequel.co/blog/sql-maxis-why-we-ditched-rabbitmq-and-replaced-it-with-a-postgres-queue) (2023) from RabbitMQ to PostgreSQL
*   [Trendyol (Kafka consumers)](https://medium.com/trendyol-tech/new-winner-of-kafka-consumers-scala-to-go-journey-604c6bdd7041) (2023) from Scala to Golang
*   [AmazonPrimeVideo (audio/video monitoring service)](https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90) (2023) from AWS Lambda to AWS EC2+ECS
*   [Svelte (framework implementation source code)](https://thenewstack.io/rich-harris-talks-sveltekit-and-whats-next-for-svelte/) (2023) from TypeScript to Javascript+JSDoc
*   [ValTown (database hosting and application backend)](https://blog.val.town/blog/migrating-from-supabase) (2023) from Supabase to PostgreSQL+Render
*   [ChessCraft (application data storage)](https://blog.stuartspence.ca/2023-05-goodbye-mongo.html) (2023) from MongoDB to PostgreSQL+Redis
*   [Fly.io (scheduler)](https://fly.io/blog/carving-the-scheduler-out-of-our-orchestrator/) (2023) from Nomad to flyd
*   [CodeDamn (application data layer)](https://codedamn.com/news/product/dont-use-prisma) (2023) from Prisma+MongoDB to PostgreSQL
*   [LinkedIn (REST.li API serialization)](https://www.infoq.com/news/2023/07/linkedin-protocol-buffers-restli/) (2023) from JSON to ProtoBuf
*   [Bookshop.org (scope not verified)](https://encore.dev/customers/bookshop) (2023) from RubyOnRails to Golang+Encore
*   [Lizza (scope not verified)](https://encore.dev/customers/lizza) (2023) from Firebase to Encore
*   [InfluxData (InfluxDB 3 database engine)](https://www.influxdata.com/blog/the-plan-for-influxdb-3-0-open-source/) (2023) from Golang to Rust
*   [FileWave (messaging infrastructure)](https://www.synadia.com/blog/filewave-why-we-moved-from-zeromq-to-nats) (2023) from ZeroMQ to NATS
*   [StackOverflow (web frontend)](https://stackoverflow.blog/2023/10/31/why-stack-overflow-is-embracing-svelte/) (2023) from jQuery to Svelte
*   [NicelandVPN (desktop VPN client)](https://discord.com/channels/1042734330029547630/1149257802611699743/1149257802611699743) (2023) from Electron to Wails.io
*   [DoorDash (scope not verified)](https://thenewstack.io/how-doordash-migrated-from-aurora-postgres-to-cockroachdb/) (2023) from Aurora Postgres to CockroachDB
*   [Levenue (web application stack)](https://www.youtube.com/watch?v=zB9tEQYLPL4) (2023) from SvelteKit to Golang+HTMX
*   [Lyft (analytical data platform; Kafka ingestion)](https://eng.lyft.com/druid-deprecation-and-clickhouse-adoption-at-lyft-120af37651fd?gi=187126e686a7) (2023) from Druid to Clickhouse
*   [Tencent (scope not verified)](https://www.reddit.com/r/datascience/comments/11mgmf1/tencent_data_engineer_why_we_go_from_clickhouse/) (2023) from Clickhouse to ApacheDoris
*   [Ongage (real-time email marketing analytics)](https://clickhouse.com/blog/ongages-strategic-shift-to-clickhouse-for-real-time-email-marketing) (2023) from MySQL to Clickhouse
*   [Digger (product implementation)](https://medium.com/@DiggerHQ/we-rewrote-our-product-in-go-from-scratch-a0e9cbba193e) (2023) from Python to Golang
*   [Cloudflare (HTML response rewriting module; ROFL)](https://blog.cloudflare.com/rust-nginx-module/) (2023) from C to Rust
*   [Pydantic (v2 validation core)](https://pydantic.dev/articles/pydantic-v2) [v2 release](https://pydantic.dev/articles/pydantic-v2-final) (2023) from Python to Rust
*   [37signals (application compute; separate from storage exit)](https://world.hey.com/dhh/we-have-left-the-cloud-251760fb) (2023) from AWS to own-datacenter
*   [Datawrapper (web application; completed multi-year migration)](https://www.datawrapper.de/blog/migrating-our-web-app-to-sveltekit) (2023) from PHP to NodeJS, jQuery to SvelteKit

## 2024
*   [eFishery (CDN)](https://www.linkedin.com/feed/update/urn:li:activity:7148876278417215488?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A7148876278417215488%29) (2024) from AWS CloudFront to CloudFlare
*   [Vercel (Turborepo build system)](https://vercel.com/blog/finishing-turborepos-migration-from-go-to-rust) [2023 announcement](https://vercel.com/blog/turborepo-migration-go-rust) [legacy talk](https://www.youtube.com/watch?v=_SzvJJ3_6M0) (2024) from Go to Rust
*   [Ramp (scope not verified)](https://www.youtube.com/watch?v=7BtUgUb4gCs) (2024) from PostgreSQL to Clickhouse
*   [Infisical (secrets-management database)](https://infisical.com/blog/postgresql-migration-technical) (2024) from MongoDB to PostgreSQL
*   [Reddit (object metadata database)](https://www.infoq.com/news/2024/03/reddit-metadata-s3-postgres/) (2024) from S3 metadata to Aurora PostgreSQL
*   [Coralogix (scope not verified)](https://thenewstack.io/from-postgres-to-scylladb-nosql-with-a-349x-speed-boost/) (2024) from PostgreSQL to ScyllaDB
*   [Fablehenge (web application frontend)](https://dusty.phillips.codes/2024/03/20/we-rewrote-our-react-app-in-svelte-in-three-weeks/) (2024) from React to Svelte
*   [Corsearch (scope not verified)](https://www.youtube.com/watch?v=BuS8jFL9cvw) (2024) from MySQL to Clickhouse
*   [Uber (ledger storage)](https://www.infoq.com/news/2024/05/uber-dynamodb-ledgerstore/) (2024) from DynamoDB to LedgerStore
*   [37signals (developer workstation OS)](https://world.hey.com/dhh/linux-as-the-new-developer-default-at-37signals-ef0823b7) (2024) from Mac to Linux
*   [Beehiiv (scope not verified)](https://www.youtube.com/watch?v=q44bQQoYOtY) (2024) from PostgreSQL to Clickhouse
*   [Bonree (distributed coordination)](https://clickhouse.com/blog/bonree-replaces-zookeeper-with-clickhouse-keeper-for-drastically-improved-performance-and-reduced-costs) (2024) from ZooKeeper to ClickhouseKeeper
*   [CommonRoom (customer-portal real-time analytics)](https://clickhouse.com/blog/clickhouse-replaces-postgres-to-power-real-time-analytics-in-common-room-customer-portal) (2024) from PostgreSQL to Clickhouse
*   [Shopee (distributed tracing)](https://clickhouse.com/blog/seeing-the-big-picture-shopees-journey-to-distributed-tracing-with-clickhouse) (2024) from Druid+Hive+Presto to Clickhouse
*   [OpenMeter (real-time usage-based billing; retained Kafka)](https://clickhouse.com/blog/openmeter-real-time-usage-based-billing-powered-by-clickhouse-cloud) (2024) from PostgreSQL to Clickhouse, kSqlDB to Clickhouse
*   [trip.com (log storage)](https://clickhouse.com/blog/how-trip.com-migrated-from-elasticsearch-and-built-a-50pb-logging-solution-with-clickhouse) (2024) from ElasticSearch to Clickhouse
*   [Didi (log storage)](https://clickhouse.com/blog/didi-migrates-from-elasticsearch-to-clickHouse-for-a-new-generation-log-storage-system) (2024) from ElasticSearch to Clickhouse
*   [Figma (frontend codebase)](https://www.figma.com/blog/figmas-journey-to-typescript-compiling-away-our-custom-programming-language/) (2024) from Skew to Typescript
*   [Shopify (Shop app database sharding; KateSQL)](https://shopify.engineering/horizontally-scaling-the-rails-backend-of-shop-app-with-vitess) (2024) from MySQL to Vitess
*   [Uber (shared stateless container orchestration)](https://www.uber.com/us/en/blog/migrating-ubers-compute-platform-to-kubernetes-a-technical-journey/) (2024) from Apache Mesos to Kubernetes
*   [Zig Software Foundation (website and release downloads)](https://ziglang.org/news/migrate-to-self-hosting/) (2024) from Amazon S3+AWS CloudFront to Hetzner
*   [Edna (developer note-taking application; Svelte 5)](https://blog.kowalczyk.info/article/c767/porting-a-medium-sized-vue-application-to-svelte-5.html) (2024) from Vue to Svelte

## 2025
*   [FlockSafety (scope not verified)](https://www.youtube.com/watch?v=dN4yrzn8Td4) (2025) from RedShift to Clickhouse
*   [EpicGames (scope not verified)](https://thenewstack.io/why-teams-are-ditching-dynamodb/) (2025) from DynamoDB to ScyllaDB
*   [DigitalTurbine (scope not verified)](https://thenewstack.io/why-teams-are-ditching-dynamodb/) (2025) from DynamoDB to ScyllaDB
*   [DaggerIO (Dagger Cloud v3 web dashboard)](https://dagger.io/blog/replaced-react-with-go) (2025) from ReactJS to Golang+WASM
*   [Microsoft (TypeScript compiler and language service; native port announced)](https://devblogs.microsoft.com/typescript/typescript-native-port/) [2025 native previews](https://devblogs.microsoft.com/typescript/announcing-typescript-native-previews/) (2025) from Typescript to Golang
*   [Chartmetric (scope not verified)](https://www.youtube.com/watch?v=gd1yWbnaalk) (2025) from PostgreSQL/AWS RDS/Snowflake to Clickhouse
*   [Geizhals (scope not verified)](https://www.youtube.com/watch?v=aJVdfPk9WmI) (2025) from Preact to Svelte
*   [Ada (scope not verified)](https://www.youtube.com/watch?v=T5Vw-bpWuNI) (2025) from RedShift to Clickhouse, ElasticSearch to Clickhouse, DynamoDB to Clickhouse
*   [Chartmetric (scope not verified)](https://www.youtube.com/watch?v=DdTCFrMhbTE) (2025) from AuroraRDS+Slowflake+ElasticSearch+Airflow to Clickhouse
*   [FinBox (scope not verified)](https://www.youtube.com/watch?v=PghysB5KYXU) (2025) from Airflow+DataBricks+SnowFlake+RedShift to Debezium+Kafka+VectorDev+ClickHouse
*   [GitLab (analytical workloads)](https://clickhouse.com/blog/how-gitlab-uses-clickhouse-to-scale-analytical-workloads?rdt_cid=5217830554598346520&utm_campaign=reddit-awareness&utm_medium=paid-social&utm_source=reddit) (2025) from PostgreSQL to Clickhouse
*   [Airbnb (React component tests)](https://airbnb.tech/infrastructure/accelerating-large-scale-test-migration-with-llms/) (2025) from Enzyme to React Testing Library
*   [Prisma ORM (native query engine)](https://www.prisma.io/blog/from-rust-to-typescript-a-new-chapter-for-prisma-orm) (2025) from Rust to TypeScript+WASM
*   [Muse (cache)](https://valkey.io/blog/upgrade-stories-vol1/) (2025) from Redis to Valkey
*   [Uber (ETL and interactive queries)](https://www.uber.com/us/en/blog/how-uber-migrated-from-hive-to-spark-sql-for-etl-workloads/) (2025) from Hive to Spark SQL
*   [Grab (Counter Service)](https://engineering.grab.com/counter-service-how-we-rewrote-it-in-rust) (2025) from Go to Rust
*   [Geocodio (request logging; added Kafka and Vector)](https://www.geocod.io/code-and-coordinates/2025-10-07-from-millions-to-billions) (2025) from MariaDB to ClickHouse
*   [Mozilla Firefox (canonical source repository)](https://discourse.mozilla.org/t/engineering-effectiveness-newsletter-q2-2025-edition/144506) (2025) from Mercurial to Git
*   [Mozilla Firefox (build configuration; old-configure removal)](https://discourse.mozilla.org/t/engineering-effectiveness-newsletter-q2-2025-edition/144506) (2025) from Shell script to Python
*   [Plaid (relational database platform; 100 services)](https://deno.com/blog/how-plaid-migrated-critical-services-with-deno) (2025) from Aurora MySQL to TiDB
*   [Next.js (default development and production bundler)](https://nextjs.org/blog/next-16) (2025) from Webpack to Turbopack

## 2026
*   [WhatsApp (wamedia library)](https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/) (2026) from C++ to Rust
*   [Roc (compiler rewrite; feature parity achieved)](https://rtfeldman.com/rust-to-zig) (2026) from Rust to Zig
*   [NearlyFreeSpeech.NET (nfsncore)](https://blog.nearlyfreespeech.net/2026/04/17/how-and-why-we-rewrote-our-production-c-frontend-infrastructure-in-rust/) (2026) from C++ to Rust
*   [Snap (cache clusters)](https://valkey.io/blog/managing-connection-storms-in-valkey-at-scale/) (2026) from Redis fork to Valkey
*   [Clever (log analytics)](https://clickhouse.com/blog/clever-observability-at-scale) (2026) from Datadog to ClickHouse
*   [Bun (Zig codebase; released in v1.4)](https://bun.com/blog/bun-in-rust) (2026) from Zig to Rust
*   [Harbor (internal cache)](https://valkey.io/blog/harbor-chose-valkey/) (2026) from Redis to Valkey
*   [GitHub Copilot (agent runtime)](https://github.blog/ai-and-ml/generative-ai/migrating-the-github-copilot-runtime-to-rust-using-copilot/) (2026) from TypeScript to Rust
*   [Trunk (test analytics)](https://clickhouse.com/blog/trunk-clickstack-observability) (2026) from TimescaleDB to ClickHouse
*   [Trunk (observability)](https://clickhouse.com/blog/trunk-clickstack-observability) (2026) from Datadog to ClickStack
*   [Front (customer-facing analytics)](https://clickhouse.com/blog/front-elasticsearch-clickhouse) (2026) from Elasticsearch to ClickHouse
*   [Strawberry Browser (renderer UI)](https://strawberrybrowser.com/updates/beta-0-0-79-updates) [rewrite details](https://strawberrybrowser.com/blog/react-to-svelte) (2026) from React to SvelteKit
*   [Appwrite (Console IV)](https://appwrite.io/blog/post/announcing-console-iv) (2026) from SvelteKit to TanStack Start+React
