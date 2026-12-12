// 英语 6.5–7.0 学术词汇补充（形容词/名词/动词/连接词）
(function () {
  function addDeck(title, text) {
    var items = [];
    text.trim().split("\n").forEach(function (line) {
      if (!line) return;
      var i = line.indexOf("|");
      if (i < 0) return;
      var w = line.slice(0, i).trim();
      var m = line.slice(i + 1).trim();
      if (w && m) items.push({ w: w, p: "", m: m });
    });
    VOCAB_BANK.en.push({ title: title, items: items });
  }

  addDeck("学术形容词补充", `
abundant|丰富的；充裕的
acute|急性的；敏锐的
adverse|不利的；相反的
aggregate|总计的
alien|外来的；陌生的
ambivalent|矛盾的；摇摆的
analogous|类似的
anecdotal|轶事的；传闻的
anomalous|异常的
apprehensive|忧虑的
arbitrary|任意的
arduous|艰巨的
assertive|果断的；自信的
attentive|专注的
authentic|真实的
autonomous|自治的
burdensome|繁重的
coercive|强制的
cognitive|认知的
cohesive|有凝聚力的
collaborative|协作的
commendable|值得赞扬的
communal|公共的；社区的
comparative|比较的
compatible|兼容的
compelling|令人信服的；引人入胜的
complacent|自满的
complementary|互补的
compliant|服从的
conclusive|结论性的
conducive|有助于…的
consecutive|连续的
conspicuous|显眼的
contentious|有争议的
contingent|依情况而定的
contradictory|相互矛盾的
conventional|传统的
corroborative|佐证的
credible|可信的
cumbersome|笨重的；繁琐的
decisive|决定性的；果断的
defective|有缺陷的
deficient|不足的；缺乏的
deliberate|故意的；深思熟虑的
desirable|可取的；理想的
detrimental|有害的
devastating|毁灭性的
discreet|谨慎的
disproportionate|不成比例的
distinctive|独特的
dubious|可疑的；不可靠的
eccentric|古怪的
elaborate|精心制作的；详尽的
eligible|有资格的
eloquent|雄辩的
elusive|难以捉摸的
eminent|杰出的
empirical|实证的
enduring|持久的
enormous|巨大的
entrenched|根深蒂固的
equivalent|等同的
erroneous|错误的
exemplary|典范的
explicit|明确的
extensive|广泛的
external|外部的
feasible|可行的
flawed|有缺陷的
formidable|令人生畏的；艰巨的
fragile|脆弱的
futile|徒劳的
genuine|真正的；真诚的
gradual|渐进的
heterogeneous|异质的
homogeneous|同质的
hypothetical|假设的
imminent|迫在眉睫的
immune|免疫的；不受影响的
imperative|必要的；命令式的
implicit|含蓄的
inadvertent|无意的
incentive|激励的
inclusive|包容的
incompatible|不兼容的
inconclusive|无定论的
indispensable|不可或缺的
inevitable|不可避免的
inherent|固有的
innate|天生的
insufficient|不足的
intact|完好无损的
intangible|无形的
integral|不可或缺的
intensive|密集的；强化的
intricate|错综复杂的
intrinsic|内在的
invariably|总是；一成不变地
irreversible|不可逆的
justifiable|有理由的
latent|潜在的；潜伏的
lenient|宽大的
liable|易于…的；有责任的
mandatory|强制的
manifest|明显的
marginal|边缘的
negligible|可忽略的
notable|显著的
notorious|臭名昭著的
objective|客观的
obsolete|过时的
optimal|最优的
paramount|至高无上的
peripheral|外围的；次要的
perpetual|永久的
plausible|貌似合理的
pragmatic|务实的
precarious|不稳定的；危险的
preliminary|初步的
prevalent|普遍的
proactive|积极主动的
proficient|熟练的
prohibitive|令人望而却步的
prominent|突出的；杰出的
prone|易于…的
prospective|预期的；未来的
qualitative|定性的
quantitative|定量的
redundant|多余的；冗余的
resilient|有韧性的
rigorous|严格的
robust|强健的；稳健的
rudimentary|基本的；初步的
scarce|稀缺的
sceptical|怀疑的
simultaneous|同时的
sparse|稀少的
spontaneous|自发的
strenuous|费力的
stringent|严格的
subjective|主观的
substantive|实质性的
subtle|微妙的
superficial|肤浅的
supplementary|补充的
tangible|有形的
tenuous|脆弱的；站不住脚的
thorough|彻底的
threshold|阈值的
transient|短暂的
trivial|琐碎的
ubiquitous|无处不在的
unanimous|一致的
unprecedented|前所未有的
valid|有效的
viable|可行的
vigorous|有力的；精力充沛的
vulnerable|脆弱的；易受伤害的
`);

  addDeck("学术名词补充", `
abundance|丰富；充裕
adversity|逆境
advocacy|倡导
affiliation|隶属关系
agenda|议程
allocation|分配
allegation|指控
ambiguity|歧义
amendment|修正
analogy|类比
apparatus|装置；机构
appraisal|评估
arbitration|仲裁
aspiration|抱负
assertion|断言
autonomy|自主
benchmark|基准
bureaucracy|官僚体系
catalyst|催化剂
coercion|强迫
cognition|认知
coherence|连贯
cohesion|凝聚力
commodity|商品
competence|能力
compliance|遵从
concession|让步
consensus|共识
constraint|限制
controversy|争议
convergence|趋同
conviction|信念；定罪
criterion|标准
deficiency|缺乏；缺陷
deliberation|审议；深思
demographic|人口统计
denial|否认
deprivation|剥夺；匮乏
designation|指定；称号
deterioration|恶化
dilemma|两难困境
discrepancy|差异
discretion|酌情权；谨慎
disparity|差距
disposition|性情；处置
dissemination|传播
doctrine|学说；教义
duration|持续时间
effectiveness|有效性
efficacy|效力
eligibility|资格
endeavour|努力；尝试
enforcement|执行
enquiry|询问；调查
entity|实体
equilibrium|均衡
erosion|侵蚀
escalation|升级
ethos|精神；风气
exclusion|排除
exemption|豁免
expenditure|支出
expertise|专长
exploitation|开发；剥削
facilitation|促进
feasibility|可行性
fluctuation|波动
framework|框架
governance|治理
grievance|不满；申诉
hegemony|霸权
hierarchy|等级制度
hypothesis|假设
ideology|意识形态
implementation|实施
implication|影响；含义
incentive|激励
inclination|倾向
inclusion|包容
inequality|不平等
infrastructure|基础设施
initiative|倡议；主动性
innovation|创新
insight|洞见
institution|制度；机构
integrity|诚信；完整
intervention|干预
jurisdiction|管辖权
legislation|立法
legitimacy|合法性
liability|责任；负债
litigation|诉讼
longevity|长寿
maintenance|维护
mandate|授权
mechanism|机制
merit|优点；价值
migration|迁移
momentum|势头
monopoly|垄断
negotiation|谈判
norm|规范
notion|概念
obligation|义务
orientation|方向
paradigm|范式
participation|参与
perception|认知
persistence|坚持；持续
phenomenon|现象
portfolio|组合；投资组合
precedence|优先
precedent|先例
precision|精确
prevalence|流行
privilege|特权
proficiency|熟练
proportion|比例
proposition|主张；提议
protocol|协议
qualification|资格
reconciliation|和解
regime|政权
regulation|规章
rehabilitation|康复
reinforcement|加强
relevance|相关性
reliability|可靠性
replication|复制；重复
resilience|韧性
resolution|决心；决议
revenue|收入
rigour|严谨
scrutiny|审查
significance|重要性
sovereignty|主权
specification|规格
stability|稳定
stakeholder|利益相关方
statute|法规
stimulus|刺激
strategy|战略
subsidization|补贴
succession|继承；连续
sustainability|可持续性
synthesis|综合；合成
tenure|任期；终身教职
threshold|门槛；阈值
trajectory|轨迹
transparency|透明度
validity|有效性
viability|可行性
`);

  addDeck("学术动词与连接词", `
abolish|废除
acknowledge|承认
advocate|提倡
aggregate|汇总
alleviate|缓解
allocate|分配
amend|修正
articulate|清晰表达
ascertain|查明
assert|断言
attain|达到
attribute|归因
bolster|加强
catalyse|催化
circumvent|规避
cite|引用
coincide|巧合
commence|开始
compensate|补偿
complement|补充
comply|遵从
compound|使加重
concede|承认；让步
confer|授予
confront|面对
consolidate|巩固
constitute|构成
constrain|限制
contemplate|考虑
contradict|反驳
culminate|达到顶点
curtail|削减
deduce|推断
defer|推迟
delineate|描绘
deplete|耗尽
deploy|部署；调动
deprive|剥夺
deter|威慑
deviate|偏离
diminish|减少
discern|辨别
disclose|披露
disseminate|传播
distort|歪曲
elicit|引出
embody|体现
endorse|支持；背书
enforce|执行
entail|需要；牵涉
envisage|设想
exacerbate|加剧
exceed|超过
exemplify|例证
expedite|加快
facilitate|促进
fluctuate|波动
formulate|制定
foster|培养
garner|获得
hinder|阻碍
implement|实施
implicate|牵连
incentivize|激励
incorporate|纳入
incur|招致
inhibit|抑制
initiate|发起
insinuate|暗示
integrate|整合
jeopardize|危及
justify|证明合理
leverage|利用
mandate|授权
mediate|调解
mitigate|减轻
offset|抵消
oversee|监督
perpetuate|使延续
prescribe|规定；开处方
prioritize|优先
proliferate|激增
propagate|传播
rectify|纠正
reiterate|重申
reinforce|加强
remedy|补救
scrutinize|仔细审查
stipulate|规定
subsidize|补贴
supersede|取代
supplement|补充
surpass|超过
sustain|维持
terminate|终止
undermine|削弱
underscore|强调
utilize|利用
validate|验证
withstand|承受
yield|产生；让步
accordingly|因此
consequently|因此
hence|因此
thereby|由此
therein|其中
nevertheless|然而
nonetheless|尽管如此
whereas|然而
albeit|尽管
notwithstanding|尽管
moreover|此外
furthermore|此外
likewise|同样地
conversely|相反地
simultaneously|同时
`);

  addDeck("高频动宾搭配与短语", `
carry out an analysis|进行分析
draw a distinction|做出区分
establish a link|建立联系
cast doubt on|对…提出质疑
shed light on|阐明
place value on|重视
attach importance to|重视
lend support to|支持
make a case for|论证…合理
set the stage for|为…铺路
take precedence over|优先于
keep pace with|跟上
fall short of|未达到
come to terms with|接受；面对
run the risk of|冒…风险
bear the cost of|承担…成本
reap the benefits of|获得…收益
meet the needs of|满足…需求
cater to the needs|迎合需求
strike a balance|取得平衡
tip the balance|打破平衡
shift the focus to|把焦点转向
place a premium on|高度重视
put forward a proposal|提出建议
put into effect|实施
bring into force|生效
come into effect|生效
gain momentum|势头增强
gain ground|取得进展
lose ground|退步
pave the way for|为…铺路
lay the foundation for|奠定基础
bear fruit|取得成果
come to fruition|实现
come to light|被披露
come under fire|受到抨击
come under scrutiny|受到审查
draw attention to|引起注意
result in|导致
stem from|源于
account for|解释；占比
boil down to|归结为
hinge on|取决于
revolve around|围绕
zero in on|聚焦于
take into account|考虑到
take for granted|视为理所当然
make allowances for|体谅；顾及
lose sight of|忽略
keep in mind|记住
weigh up the pros and cons|权衡利弊
on the grounds that|以…为由
in the light of|鉴于
with a view to|为了
in accordance with|按照
in line with|与…一致
in the wake of|在…之后
at the expense of|以…为代价
at odds with|与…不一致
in favour of|支持
in response to|作为对…的回应
in terms of|就…而言
with respect to|关于
in conjunction with|与…结合
in the absence of|在缺乏…的情况下
on behalf of|代表
by virtue of|凭借
in the event of|如果发生
irrespective of|不论
regardless of|不管
for the sake of|为了…起见
in the long run|从长远看
in the short term|短期内
`);
})();
