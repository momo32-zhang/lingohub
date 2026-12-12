// 英语 6.5–7.0：高频搭配、同义替换、主题词与抽象名词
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

  addDeck("高频搭配：动词 + 名词", `
conduct research|进行研究
carry out a study|开展研究
draw a conclusion|得出结论
reach a consensus|达成共识
address an issue|解决问题
tackle a problem|应对问题
pose a threat|构成威胁
face a challenge|面临挑战
meet a demand|满足需求
meet a requirement|满足要求
take measures|采取措施
take action|采取行动
make an effort|做出努力
make a decision|做决定
make progress|取得进展
play a role|发挥作用
play a part|起作用
have an impact on|对…有影响
exert an influence|施加影响
raise awareness|提高意识
raise a question|提出问题
give rise to|引起；导致
give priority to|优先考虑
place emphasis on|强调
put pressure on|施加压力
allocate resources|分配资源
provide evidence|提供证据
gather data|收集数据
collect information|收集信息
establish a framework|建立框架
set a precedent|开创先例
achieve a goal|实现目标
achieve a balance|达到平衡
reach a compromise|达成妥协
resolve a conflict|解决冲突
overcome an obstacle|克服障碍
bridge the gap|弥合差距
enhance productivity|提高生产力
boost efficiency|提高效率
drive innovation|推动创新
promote development|促进发展
foster cooperation|促进合作
undermine confidence|削弱信心
undermine stability|破坏稳定
restore confidence|恢复信心
ensure compliance|确保合规
enforce a law|执行法律
impose a restriction|施加限制
lift a ban|解除禁令
introduce a policy|出台政策
implement a strategy|实施策略
adopt an approach|采用方法
take a stance|采取立场
hold a view|持有观点
express concern|表达关切
voice opposition|表示反对
acknowledge the fact|承认事实
justify a decision|证明决定合理
evaluate the outcome|评估结果
monitor progress|监测进展
assess the impact|评估影响
mitigate the risk|降低风险
exacerbate the problem|加剧问题
alleviate the pressure|缓解压力
generate revenue|创造收入
attract investment|吸引投资
stimulate growth|刺激增长
reduce inequality|减少不平等
ensure access|确保获取
expand coverage|扩大覆盖
streamline the process|简化流程
facilitate communication|促进沟通
coordinate efforts|协调努力
dedicate resources|投入资源
commit funds|投入资金
negotiate an agreement|协商协议
ratify a treaty|批准条约
abide by the rules|遵守规则
comply with regulations|遵守规定
deviate from the norm|偏离常规
restrict access|限制访问
grant permission|授予许可
obtain approval|获得批准
renew a contract|续签合同
terminate an agreement|终止协议
suspend operations|暂停运营
launch an initiative|发起倡议
conduct a survey|开展调查
compile a report|汇编报告
cite a source|引用来源
verify the accuracy|核实准确性
identify the cause|确定原因
determine the outcome|决定结果
estimate the cost|估算成本
predict the trend|预测趋势
detect a change|察觉变化
measure the impact|衡量影响
quantify the effect|量化影响
interpret the data|解读数据
analyse the result|分析结果
`);

  addDeck("高频搭配：形容词 + 名词", `
significant impact|显著影响
profound effect|深远影响
adverse effect|不利影响
beneficial effect|有益影响
key factor|关键因素
underlying cause|根本原因
root cause|根本原因
primary concern|主要关切
major issue|重大问题
pressing problem|紧迫问题
potential risk|潜在风险
serious threat|严重威胁
immediate response|即时回应
long-term solution|长期解决方案
sustainable approach|可持续方法
viable option|可行选项
feasible plan|可行计划
effective measure|有效措施
preventive measure|预防措施
appropriate action|适当行动
decisive action|果断行动
concerted effort|共同努力
collective effort|集体努力
considerable progress|显著进展
substantial evidence|大量证据
compelling evidence|有力证据
reliable source|可靠来源
credible source|可信来源
accurate data|准确数据
comprehensive review|全面回顾
thorough analysis|深入分析
in-depth study|深入研究
critical evaluation|批判性评估
rigorous standard|严格标准
strict regulation|严格规定
flexible approach|灵活方法
innovative solution|创新方案
radical change|根本性变革
gradual transition|渐进过渡
rapid growth|快速增长
steady increase|稳步增长
sharp decline|急剧下降
marginal difference|微小差异
considerable margin|相当大的幅度
overall trend|总体趋势
general consensus|普遍共识
public awareness|公众意识
social responsibility|社会责任
ethical concern|伦理关切
environmental impact|环境影响
economic growth|经济增长
technological advancement|技术进步
scientific evidence|科学证据
academic achievement|学业成就
professional development|职业发展
personal growth|个人成长
cultural diversity|文化多样性
gender equality|性别平等
social mobility|社会流动
equal opportunity|平等机会
limited access|有限的获取
universal access|普遍获取
affordable housing|可负担住房
renewable source|可再生来源
finite resource|有限资源
human capital|人力资本
intellectual property|知识产权
critical infrastructure|关键基础设施
public expenditure|公共支出
fiscal deficit|财政赤字
national security|国家安全
international cooperation|国际合作
mutual understanding|相互理解
`);

  addDeck("同义替换与改写", `
significant → considerable / notable|显著的
crucial → vital / essential|关键的
decline → decrease / diminish|下降
increase → rise / grow|上升
cause → lead to / result in|导致
affect → influence|影响
method → approach / technique|方法
aim → objective / goal|目标
problem → issue / challenge|问题
solution → measure / response|解决方案
important → of importance|重要的
show → demonstrate / indicate|表明
think → believe / argue|认为
use → utilize / employ|使用
get → obtain / acquire|获得
help → assist / facilitate|帮助
need → require / necessitate|需要
stop → cease / halt|停止
start → commence / initiate|开始
change → alter / modify|改变
build → construct / establish|建立
reduce → mitigate / alleviate|减少
maintain → sustain / preserve|维持
develop → evolve|发展
find → discover / identify|发现
choose → select / opt for|选择
explain → illustrate / clarify|解释
enough → sufficient / adequate|足够
big → enormous / substantial|巨大的
small → minimal / marginal|小的
danger → threat / risk|危险
chance → opportunity / prospect|机会
result → outcome / consequence|结果
idea → notion / concept|想法
reason → rationale / justification|理由
standard → criterion / benchmark|标准
limit → restriction / constraint|限制
job → occupation / profession|职业
home → accommodation / residence|住所
money → capital / funding|资金
law → legislation / regulation|法律
right → entitlement|权利
duty → obligation / responsibility|责任
aim to → seek to / intend to|旨在
more and more → increasingly|越来越
because of → owing to / due to|由于
in order to → so as to|为了
in my view → from my perspective|在我看来
people → individuals / the public|人们
`);

  addDeck("学术抽象名词", `
accountability|问责制
transparency|透明度
credibility|可信度
feasibility|可行性
viability|可行性
resilience|韧性；恢复力
adaptability|适应能力
autonomy|自主权
sovereignty|主权
legitimacy|合法性
integrity|诚信；完整性
compliance|遵从；合规
coherence|连贯性
consistency|一致性
precision|精确性
reliability|可靠性
validity|有效性
objectivity|客观性
subjectivity|主观性
neutrality|中立性
impartiality|公正性
equity|公平；公正
fairness|公平
inclusiveness|包容性
accessibility|可及性
affordability|可负担性
availability|可获得性
scalability|可扩展性
sustainability|可持续性
productivity|生产率
efficiency|效率
effectiveness|有效性
efficacy|效力
competence|能力；胜任
proficiency|熟练程度
expertise|专业知识
awareness|意识
consensus|共识
cohesion|凝聚力
integration|整合；融合
harmony|和谐
stability|稳定
continuity|连续性
diversity|多样性
complexity|复杂性
ambiguity|歧义
uncertainty|不确定性
variability|变异性
inequality|不平等
disparity|差距
discrepancy|差异
correlation|相关性
causality|因果关系
probability|概率
likelihood|可能性
tendency|倾向
prevalence|流行程度
incidence|发生率
mortality|死亡率
morbidity|发病率
longevity|长寿
prosperity|繁荣
affluence|富裕
deprivation|贫困；匮乏
disadvantage|劣势
privilege|特权
entitlement|应得权利
obligation|义务
liability|责任；负债
asset|资产
infrastructure|基础设施
governance|治理
bureaucracy|官僚体系
`);

  addDeck("雅思话题：健康与医疗", `
well-being|幸福感；健康状态
life expectancy|预期寿命
life satisfaction|生活满意度
sedentary lifestyle|久坐的生活方式
physical activity|身体活动
regular exercise|规律锻炼
balanced diet|均衡饮食
nutrient|营养素
malnutrition|营养不良
obesity|肥胖
overweight|超重
chronic disease|慢性病
cardiovascular disease|心血管疾病
diabetes|糖尿病
hypertension|高血压
infectious disease|传染病
epidemic|流行病
pandemic|大流行病
vaccination|疫苗接种
immunity|免疫力
prevention|预防
early diagnosis|早期诊断
treatment|治疗
therapy|疗法
rehabilitation|康复
palliative care|姑息治疗
healthcare system|医疗体系
universal healthcare|全民医疗
health insurance|医疗保险
medical expenditure|医疗支出
pharmaceutical|药品
antibiotic resistance|抗生素耐药
mental health|心理健康
depression|抑郁
anxiety|焦虑
stress management|压力管理
work-related stress|工作压力
addiction|成瘾
substance abuse|药物滥用
tobacco control|烟草控制
food safety|食品安全
nutritional value|营养价值
processed food|加工食品
organic food|有机食品
sedentary behaviour|久坐行为
sleep deprivation|睡眠不足
wellness|健康；养生
`);

  addDeck("雅思话题：城市、政府与文化", `
urbanization|城市化
suburb|郊区
rural area|农村地区
metropolitan|大都市的
population density|人口密度
congestion|拥堵
traffic congestion|交通拥堵
commute|通勤
public transit|公共交通
pedestrian|行人
cycling lane|自行车道
car ownership|汽车保有量
affordable housing|保障性住房
slum|贫民窟
urban sprawl|城市无序扩张
zoning|分区规划
heritage|遗产
historic site|历史遗址
monument|纪念碑
museum|博物馆
art gallery|美术馆
performing arts|表演艺术
mainstream media|主流媒体
mass media|大众传媒
news coverage|新闻报道
misinformation|错误信息
disinformation|虚假信息
propaganda|宣传
censorship|审查
freedom of speech|言论自由
press freedom|新闻自由
public opinion|舆论
pop culture|流行文化
cultural identity|文化认同
global culture|全球文化
local customs|本地习俗
festival|节日
ritual|仪式
tradition|传统
modernity|现代性
secular|世俗的
religious freedom|宗教自由
governance|治理
policy-making|政策制定
legislation|立法
regulation|监管
public sector|公共部门
government subsidy|政府补贴
social welfare|社会福利
pension|养老金
unemployment benefit|失业救济
tax revenue|税收收入
public spending|公共支出
defence spending|国防开支
foreign policy|外交政策
diplomacy|外交
international relations|国际关系
multilateral|多边的
human rights|人权
civil rights|公民权利
rule of law|法治
democracy|民主
`);
})();
